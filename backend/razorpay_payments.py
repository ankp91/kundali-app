import os, hmac, hashlib
import razorpay
from datetime import datetime
from firebase_auth import _db

RAZORPAY_KEY_ID = os.getenv('RAZORPAY_KEY_ID', '')
RAZORPAY_SECRET = os.getenv('RAZORPAY_SECRET', '')

PLAN_TO_TIER = {
    'plan_Tuj9xovrhpUgRb': 'basic',
    'plan_TukIwxfdbm3Tbd': 'pro',
    'plan_TukJbUTzSoHERD': 'basic',
    'plan_TukKRz7YTcgyvv': 'pro',
}

TIER_LIMITS = {'free': 5, 'basic': 20, 'pro': 999999}
CHAT_LIMITS = {'free': 5}  # separate monthly chat-message allowance (free tier)


def _client():
    return razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_SECRET))


def create_subscription(plan_id: str, customer_email: str, uid: str, total_count: int = 12) -> dict:
    plan_period = 'yearly' if plan_id in ('plan_TukJbUTzSoHERD', 'plan_TukKRz7YTcgyvv') else 'monthly'
    count = 1 if plan_period == 'yearly' else total_count
    return _client().subscription.create({
        'plan_id': plan_id,
        'total_count': count,
        'notify_info': {'notify_email': customer_email},
        'notes': {'uid': uid, 'email': customer_email},
    })


def verify_webhook_signature(payload_body: bytes, signature: str) -> bool:
    expected = hmac.new(RAZORPAY_SECRET.encode(), payload_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)


def handle_webhook_event(event: str, payload: dict) -> None:
    """Update Firestore tier based on subscription events."""
    sub = payload.get('subscription', {}).get('entity', {})
    plan_id = sub.get('plan_id', '')
    uid = sub.get('notes', {}).get('uid', '')

    if not uid:
        return

    ref = _db.collection('users').document(uid)

    if event == 'subscription.activated':
        tier = PLAN_TO_TIER.get(plan_id, 'basic')
        ref.set({'tier': tier, 'subscription_id': sub.get('id', ''), 'plan_id': plan_id}, merge=True)

    elif event in ('subscription.cancelled', 'subscription.expired', 'subscription.completed'):
        ref.set({'tier': 'free'}, merge=True)


def _read_usage(uid: str):
    ref = _db.collection('users').document(uid)
    snap = ref.get()
    user = snap.to_dict() if snap.exists else {}
    tier = user.get('tier', 'free')
    month = datetime.now().strftime('%Y-%m')
    usage = user.get('usage', {})
    same = usage.get('month', '') == month
    return ref, tier, month, (usage.get('count', 0) if same else 0), (usage.get('chat_count', 0) if same else 0)


def check_and_increment_usage(uid: str) -> tuple[bool, dict]:
    """Check reading limit and increment. Returns (allowed, info_dict)."""
    ref, tier, month, count, chat_count = _read_usage(uid)
    limit = TIER_LIMITS.get(tier, 2)
    if tier != 'pro' and count >= limit:
        return False, {'tier': tier, 'count': count, 'limit': limit, 'month': month, 'kind': 'reading'}
    # write chat_count too so a month rollover never leaves a stale chat counter behind
    ref.set({'usage': {'month': month, 'count': count + 1, 'chat_count': chat_count}}, merge=True)
    return True, {'tier': tier, 'count': count + 1, 'limit': limit, 'month': month, 'kind': 'reading'}


def check_and_increment_chat(uid: str) -> tuple[bool, dict]:
    """Chat messages have their own monthly allowance on tiers listed in CHAT_LIMITS (free).
    Other tiers keep counting chat as a normal reading, exactly as before."""
    ref, tier, month, count, chat_count = _read_usage(uid)
    if tier not in CHAT_LIMITS:
        return check_and_increment_usage(uid)
    limit = CHAT_LIMITS[tier]
    if chat_count >= limit:
        return False, {'tier': tier, 'count': chat_count, 'limit': limit, 'month': month, 'kind': 'chat'}
    ref.set({'usage': {'month': month, 'count': count, 'chat_count': chat_count + 1}}, merge=True)
    return True, {'tier': tier, 'count': chat_count + 1, 'limit': limit, 'month': month, 'kind': 'chat'}


def get_usage(uid: str) -> dict:
    _, tier, month, count, chat_count = _read_usage(uid)
    out = {'tier': tier, 'usage_count': count, 'limit': TIER_LIMITS.get(tier, 2), 'month': month}
    if tier in CHAT_LIMITS:
        out.update({'chat_count': chat_count, 'chat_limit': CHAT_LIMITS[tier]})
    return out