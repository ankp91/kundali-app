"""Protects the (login-free) /api/parse-chart endpoint, which costs real money per Claude vision call.

1. ChartCache: identical file uploaded again -> same parsed chart, zero API cost.
   Bounded (max entries + TTL) so it can never grow memory without limit.
2. RateLimiter: per-client-IP cap on *uncached* uploads (cache hits are free and never counted).
"""
import copy
import hashlib
import threading
import time
from collections import OrderedDict, deque


class ChartCache:
    def __init__(self, max_entries: int = 200, ttl_seconds: int = 24 * 3600):
        self._d: "OrderedDict[str, tuple[float, dict]]" = OrderedDict()
        self._max, self._ttl = max_entries, ttl_seconds
        self._lock = threading.Lock()

    @staticmethod
    def key(content: bytes, mime: str) -> str:
        return hashlib.sha256(mime.encode() + b"\0" + content).hexdigest()

    def get(self, key: str):
        with self._lock:
            item = self._d.get(key)
            if not item:
                return None
            ts, chart = item
            if time.time() - ts > self._ttl:
                del self._d[key]
                return None
            self._d.move_to_end(key)
            return copy.deepcopy(chart)

    def put(self, key: str, chart: dict) -> None:
        with self._lock:
            self._d[key] = (time.time(), copy.deepcopy(chart))
            self._d.move_to_end(key)
            while len(self._d) > self._max:
                self._d.popitem(last=False)


class RateLimiter:
    """Allow `per_hour` and `per_day` uncached uploads per client IP."""

    def __init__(self, per_hour: int = 10, per_day: int = 30, max_ips: int = 5000):
        self._hits: "dict[str, deque]" = {}
        self._per_hour, self._per_day, self._max_ips = per_hour, per_day, max_ips
        self._lock = threading.Lock()

    def allow(self, ip: str) -> bool:
        now = time.time()
        with self._lock:
            if len(self._hits) > self._max_ips:  # purge idle IPs so memory stays bounded
                for k in [k for k, q in self._hits.items() if not q or now - q[-1] > 86400]:
                    del self._hits[k]
            q = self._hits.setdefault(ip, deque())
            while q and now - q[0] > 86400:
                q.popleft()
            if len(q) >= self._per_day or sum(1 for t in q if now - t <= 3600) >= self._per_hour:
                return False
            q.append(now)
            return True
