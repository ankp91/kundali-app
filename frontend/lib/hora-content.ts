// Educational content for the Hora and Choghadiya tabs (en + hi).

type L = 'en' | 'hi'
export interface HoraInfo { quality: string; best: string; avoid: string; gem: string; effective: string }
export interface ChogInfo { meaning: string; use: string }

const HORA_EN: Record<string, HoraInfo> = {
  Sun: {
    quality: 'Vigorous',
    best: 'Government and political work, court matters, meeting officials, tenders, taking up responsibility, joining a government job.',
    avoid: 'Romance and creative leisure.',
    gem: 'Ruby (Manik)',
    effective: 'Stronger on Sunday, Tuesday, Thursday; weaker on Friday, Saturday.',
  },
  Moon: {
    quality: 'Gentle',
    best: 'Most everyday activities. Gardening, food, sea-related work, pearls, conch-shell, silver, feminine and nurturing work.',
    avoid: 'Anything needing firm, unwavering decisions (the Moon fluctuates).',
    gem: 'Pearl (Moti)',
    effective: 'Stronger on Monday, Thursday; weaker on Saturday, Sunday.',
  },
  Mars: {
    quality: 'Aggressive',
    best: 'Courage, sports and competition, electrical and mechanical work, fire-related work, construction, pursuing litigation.',
    avoid: 'Auspicious beginnings, important agreements, anything needing patience.',
    gem: 'Red Coral (Moonga) and Cat\'s Eye (Lahsuniya)',
    effective: 'Stronger on Tuesday, Thursday, Sunday; detrimental on Wednesday, Saturday.',
  },
  Mercury: {
    quality: 'Quick',
    best: 'Education, learning new skills, finalising written agreements, travel, changing place, media, publishing, trade.',
    avoid: 'Matters that need to stay fixed or stable.',
    gem: 'Emerald (Panna)',
    effective: 'Stronger on Wednesday, Friday, Saturday; weaker on Tuesday.',
  },
  Jupiter: {
    quality: 'Fruitful',
    best: 'Most auspicious activities: travel, money and financial dealings, starting house construction, entering a new home, spiritual and religious work.',
    avoid: 'Very little. This is the most generally favourable hora.',
    gem: 'Yellow Sapphire (Pukharaj)',
    effective: 'Stronger on Tuesday, Thursday, Sunday.',
  },
  Venus: {
    quality: 'Beneficial',
    best: 'Love, romance, marriage, art, music, dance, recreation, beauty, luxury and comfort purchases.',
    avoid: 'Strict, austere or aggressive undertakings.',
    gem: 'Diamond or Opal',
    effective: 'Stronger on Wednesday, Friday, Saturday; weaker on Sunday.',
  },
  Saturn: {
    quality: 'Sluggish',
    best: 'Slow, long-term work: laying foundations, opening a fixed deposit, entering a new house, agriculture, oil, lead, glass and iron.',
    avoid: 'Anything needing speed or quick results.',
    gem: 'Blue Sapphire (Neelam) and Hessonite (Gomed)',
    effective: 'Stronger on Wednesday, Friday, Saturday; detrimental on Sunday, Monday, Tuesday.',
  },
}

const HORA_HI: Record<string, HoraInfo> = {
  Sun: {
    quality: 'ओजस्वी',
    best: 'सरकारी व राजनीतिक कार्य, न्यायालय के मामले, अधिकारियों से भेंट, निविदा, ज़िम्मेदारी लेना, सरकारी नौकरी जॉइन करना।',
    avoid: 'प्रेम-प्रसंग व मनोरंजन।',
    gem: 'माणिक',
    effective: 'रवि, मंगल, गुरु को अधिक प्रभावी; शुक्र, शनि को कमज़ोर।',
  },
  Moon: {
    quality: 'सौम्य',
    best: 'अधिकांश दैनिक कार्य। बागवानी, भोजन, समुद्र संबंधी कार्य, मोती, शंख, चाँदी व स्त्री/पोषण संबंधी कार्य।',
    avoid: 'दृढ़ निर्णय वाले कार्य (चंद्रमा चंचल है)।',
    gem: 'मोती',
    effective: 'सोम, गुरु को अधिक प्रभावी; शनि, रवि को कमज़ोर।',
  },
  Mars: {
    quality: 'उग्र',
    best: 'साहस, खेल व प्रतियोगिता, विद्युत व यांत्रिक कार्य, अग्नि संबंधी कार्य, निर्माण, मुकदमेबाज़ी।',
    avoid: 'शुभ आरंभ, महत्वपूर्ण समझौते, धैर्य वाले कार्य।',
    gem: 'मूँगा व लहसुनिया',
    effective: 'मंगल, गुरु, रवि को अधिक प्रभावी; बुध, शनि को हानिकारक।',
  },
  Mercury: {
    quality: 'तीव्र',
    best: 'शिक्षा, नई कला सीखना, लिखित अनुबंध पक्का करना, यात्रा, स्थान परिवर्तन, मीडिया, प्रकाशन, व्यापार।',
    avoid: 'ऐसे कार्य जिन्हें स्थिर रहना है।',
    gem: 'पन्ना',
    effective: 'बुध, शुक्र, शनि को अधिक प्रभावी; मंगल को कमज़ोर।',
  },
  Jupiter: {
    quality: 'फलदायी',
    best: 'अधिकांश शुभ कार्य: यात्रा, धन-लेनदेन, गृह निर्माण आरंभ, गृह प्रवेश, आध्यात्मिक व धार्मिक कार्य।',
    avoid: 'लगभग कुछ नहीं। यह सबसे अनुकूल होरा है।',
    gem: 'पुखराज',
    effective: 'मंगल, गुरु, रवि को अधिक प्रभावी।',
  },
  Venus: {
    quality: 'लाभकारी',
    best: 'प्रेम, विवाह, कला, संगीत, नृत्य, मनोरंजन, सौंदर्य व सुख-सुविधा की खरीदारी।',
    avoid: 'कठोर या उग्र कार्य।',
    gem: 'हीरा या ओपल',
    effective: 'बुध, शुक्र, शनि को अधिक प्रभावी; रवि को कमज़ोर।',
  },
  Saturn: {
    quality: 'मंद',
    best: 'धीमे व दीर्घकालिक कार्य: नींव डालना, एफ़डी खोलना, गृह प्रवेश, कृषि, तेल, सीसा, काँच व लोहा।',
    avoid: 'शीघ्रता या त्वरित परिणाम वाले कार्य।',
    gem: 'नीलम व गोमेद',
    effective: 'बुध, शुक्र, शनि को अधिक प्रभावी; रवि, सोम, मंगल को हानिकारक।',
  },
}

const CHOG_EN: Record<string, ChogInfo> = {
  Amrita: { meaning: 'Nectar. Best choghadiya.', use: 'Good for all work, especially auspicious starts.' },
  Shubha: { meaning: 'Auspicious.', use: 'Good for weddings, ceremonies, education, anything virtuous.' },
  Labha:  { meaning: 'Gain.', use: 'Good for business, trade, profit-making and money matters.' },
  Chara:  { meaning: 'Moving. Neutral.', use: 'Fine for travel; avoid starting things meant to be permanent.' },
  Roga:   { meaning: 'Disease. Inauspicious.', use: 'Avoid new beginnings; fine for routine or medical-related tasks.' },
  Kala:   { meaning: 'Time / loss. Inauspicious.', use: 'Avoid important work and new ventures.' },
  Udvega: { meaning: 'Anxiety. Inauspicious.', use: 'Only suits government/official dealings; avoid other new work.' },
}

const CHOG_HI: Record<string, ChogInfo> = {
  Amrita: { meaning: 'अमृत। सर्वश्रेष्ठ चौघड़िया।', use: 'सभी कार्यों के लिए उत्तम, विशेषकर शुभ आरंभ।' },
  Shubha: { meaning: 'शुभ।', use: 'विवाह, अनुष्ठान, शिक्षा व पुण्य कार्यों के लिए अच्छा।' },
  Labha:  { meaning: 'लाभ।', use: 'व्यापार, लाभ व धन संबंधी कार्यों के लिए अच्छा।' },
  Chara:  { meaning: 'चर। सामान्य।', use: 'यात्रा के लिए ठीक; स्थायी कार्य आरंभ न करें।' },
  Roga:   { meaning: 'रोग। अशुभ।', use: 'नया कार्य टालें; दैनिक/चिकित्सा संबंधी कार्य चल सकते हैं।' },
  Kala:   { meaning: 'काल / हानि। अशुभ।', use: 'महत्वपूर्ण कार्य व नए उद्यम टालें।' },
  Udvega: { meaning: 'उद्वेग। अशुभ।', use: 'केवल सरकारी/आधिकारिक कार्यों के लिए; अन्य नए कार्य टालें।' },
}

export const horaInfo = (planet: string, lang: string): HoraInfo | undefined =>
  (lang === 'hi' ? HORA_HI : HORA_EN)[planet]
export const chogInfo = (name: string, lang: string): ChogInfo | undefined =>
  (lang === 'hi' ? CHOG_HI : CHOG_EN)[name]

export const HORA_ABOUT: Record<L, { title: string; paras: string[] }> = {
  en: {
    title: 'About Hora',
    paras: [
      'Hora (from Ahoratra, one sunrise to the next) divides the Vedic day into 24 planetary hours. The 12 day horas split sunrise to sunset equally, and the 12 night horas split sunset to the next sunrise equally, so day horas are not 60 minutes long, and day and night horas differ in length (except at the equinoxes).',
      'The seven planets rule the horas in a fixed cycle (Sun, Venus, Mercury, Moon, Saturn, Jupiter, Mars). The first hora of the day belongs to the lord of that weekday, so Monday begins with Moon hora and Friday with Venus hora.',
      'Hora is best for timing a specific activity: match the work to the nature of the planet ruling that hour.',
    ],
  },
  hi: {
    title: 'होरा के बारे में',
    paras: [
      'होरा (अहोरात्र से, एक सूर्योदय से अगले सूर्योदय तक) वैदिक दिन को 24 ग्रह-घंटों में बाँटती है। 12 दिन की होराएँ सूर्योदय से सूर्यास्त तक और 12 रात की होराएँ सूर्यास्त से अगले सूर्योदय तक बराबर बाँटी जाती हैं, इसलिए ये ठीक 60 मिनट की नहीं होतीं और दिन व रात की होराओं की अवधि अलग होती है।',
      'सात ग्रह एक निश्चित क्रम (सूर्य, शुक्र, बुध, चंद्र, शनि, गुरु, मंगल) में होराओं के स्वामी हैं। दिन की पहली होरा उस वार के स्वामी की होती है, जैसे सोमवार को चंद्र होरा और शुक्रवार को शुक्र होरा।',
      'किसी विशेष कार्य का समय चुनने के लिए होरा सर्वोत्तम है: कार्य को उस घंटे के ग्रह के स्वभाव से मिलाएँ।',
    ],
  },
}

export const WHEN_GUIDE: Record<L, { title: string; chogTitle: string; chog: string[]; horaTitle: string; hora: string[]; tip: string }> = {
  en: {
    title: 'Choghadiya or Hora: which should I use?',
    chogTitle: 'Use Choghadiya for',
    chog: [
      'Quick, practical decisions: travel, shopping, a meeting, signing papers.',
      'A simple good / bad answer for this moment (Amrita, Shubha, Labha good; Roga, Kala, Udvega avoid).',
      'Very popular in north and west India (Gujarat, Rajasthan, Maharashtra).',
    ],
    horaTitle: 'Use Hora for',
    hora: [
      'Matching a specific activity to a planet: money (Jupiter), love (Venus), study (Mercury), construction (Mars).',
      'Choosing the best hour within a day more precisely.',
      'Gem wearing and planet-specific remedies.',
    ],
    tip: 'Tip: when both are needed, first avoid Rahu Kalam, Yamaganda and Gulika, then pick a good Choghadiya, then fine-tune with the Hora of the planet that suits your task. Neither is a substitute for a full muhurta for weddings or house-warming. Use the Muhurta tab or consult a pandit for those.',
  },
  hi: {
    title: 'चौघड़िया या होरा: कब क्या देखें?',
    chogTitle: 'चौघड़िया देखें',
    chog: [
      'त्वरित व्यावहारिक निर्णयों के लिए: यात्रा, खरीदारी, बैठक, कागज़ात पर हस्ताक्षर।',
      'इस क्षण के लिए सरल शुभ/अशुभ उत्तर (अमृत, शुभ, लाभ अच्छे; रोग, काल, उद्वेग टालें)।',
      'उत्तर व पश्चिम भारत (गुजरात, राजस्थान, महाराष्ट्र) में अधिक प्रचलित।',
    ],
    horaTitle: 'होरा देखें',
    hora: [
      'किसी विशेष कार्य को ग्रह से मिलाने के लिए: धन (गुरु), प्रेम (शुक्र), पढ़ाई (बुध), निर्माण (मंगल)।',
      'दिन में सबसे उपयुक्त घंटा अधिक सटीकता से चुनने के लिए।',
      'रत्न धारण व ग्रह-विशेष उपायों के लिए।',
    ],
    tip: 'सुझाव: दोनों चाहिए तो पहले राहु काल, यमगंड व गुलिक से बचें, फिर शुभ चौघड़िया चुनें, फिर अपने कार्य के अनुकूल ग्रह की होरा से बारीकी से तय करें। विवाह या गृह प्रवेश जैसे कार्यों के लिए पूर्ण मुहूर्त ज़रूरी है। उसके लिए मुहूर्त टैब देखें या पंडित से परामर्श करें।',
  },
}
