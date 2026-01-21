// Product descriptions data for SUQA OUD
// Contains detailed descriptions and fragrance notes for each product

export interface ProductDescription {
  tagline: string;
  description: string;
  notes?: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  features?: {
    label: string;
  }[];
}

export interface ProductDescriptionData {
  en: ProductDescription;
  ar: ProductDescription;
}

export const productDescriptions: Record<string, ProductDescriptionData> = {
  'discovery-set': {
    en: {
      tagline: 'An invitation to experience SUQA OUD in its purest form.',
      description: `The Discovery Set brings together five distinctive creations, each crafted to reflect a different expression of character, power, and elegance. From refined freshness to deep, commanding oud, this collection allows you to explore the soul of the brand before choosing your signature.

Perfect for those who appreciate variety, travel with intention, or wish to discover which scent truly represents them. Each fragrance delivers the same concentration, longevity, and luxury as the full-size bottles.

This is not a sample set.

It is a complete experience.

Includes: 5 × 5ml perfumes

Performance: Long-lasting & high concentration

Packaging: Elegant, gift-ready presentation

Delivery: Free worldwide shipping

TO BE ROYAL IS TO BREATHE THE KINGDOM OF OUD

SUQA OUD

Where presence is felt, not announced.`,
      topNotes: '5 × 5ml Perfumes',
      heartNotes: 'Long-lasting & High Concentration',
      baseNotes: 'Elegant, Gift-ready Presentation',
      features: [
        { label: '5 × 5ml Perfumes' },
        { label: 'High Concentration' },
        { label: 'Gift-ready Packaging' },
        { label: 'Free Worldwide Shipping' },
      ],
    },
    ar: {
      tagline: 'دعوة لتجربة سوقا عود في أنقى صورها.',
      description: `تجمع مجموعة الاكتشاف خمسة إبداعات مميزة، كل منها صُمم ليعكس تعبيرًا مختلفًا عن الشخصية والقوة والأناقة. من الانتعاش الراقي إلى عمق العود الآسر، تتيح لك هذه المجموعة استكشاف روح العلامة التجارية قبل اختيار عطرك المميز.

مثالية لمن يقدرون التنوع، أو يسافرون بنية، أو يرغبون في اكتشاف العطر الذي يمثلهم حقًا. كل عطر يقدم نفس التركيز والثبات والفخامة كالزجاجات كاملة الحجم.

هذه ليست مجموعة عينات.

إنها تجربة كاملة.

تتضمن: 5 × 5 مل عطور

الأداء: ثبات طويل وتركيز عالي

التغليف: أنيق وجاهز للإهداء

التوصيل: شحن مجاني عالمي

أَنْ تَكُونَ مَلِكًا هُوَ أَنْ تَتَنَفَّسَ مَمْلَكَةَ الْعُودِ

سوقا عود

حيث الحضور يُشعر به، لا يُعلن عنه.`,
      topNotes: '5 × 5 مل عطور',
      heartNotes: 'ثبات طويل وتركيز عالي',
      baseNotes: 'تغليف أنيق جاهز للإهداء',
      features: [
        { label: '5 × 5 مل عطور' },
        { label: 'تركيز عالي' },
        { label: 'تغليف جاهز للإهداء' },
        { label: 'شحن مجاني عالمي' },
      ],
    },
  },

  'privilege': {
    en: {
      tagline: 'A fragrance of contrasts: luminous fruit meets the dark mystery of oud.',
      description: `Pear and raspberry ignite the opening, touched by saffron and incense.

At the heart, rose and orange blossom bloom with soft musk.

The trail reveals rich oud, leather, and glowing amber. A powerful and unforgettable signature.`,
      notes: 'Pear, Raspberry, Saffron, Incense, Rose, Orange Blossom, Musk, Oud, Leather, Patchouli, Amber, Dry Woods',
      topNotes: 'Pear, Raspberry, Saffron, Incense',
      heartNotes: 'Rose, Orange Blossom, Musk',
      baseNotes: 'Oud, Leather, Patchouli, Amber, Dry Woods',
    },
    ar: {
      tagline: 'عطر التناقضات: فواكه مضيئة تلتقي بغموض العود الداكن.',
      description: `يشتعل الكمثرى والتوت في الافتتاحية، ملموسة بالزعفران والبخور.

في القلب، يتفتح الورد وزهر البرتقال مع المسك الناعم.

يكشف الدرب عن عود غني وجلد وعنبر متوهج. توقيع قوي لا يُنسى.`,
      notes: 'كمثرى، توت، زعفران، بخور، ورد، زهر البرتقال، مسك، عود، جلد، باتشولي، عنبر، أخشاب جافة',
      topNotes: 'كمثرى، توت، زعفران، بخور',
      heartNotes: 'ورد، زهر البرتقال، مسك',
      baseNotes: 'عود، جلد، باتشولي، عنبر، أخشاب جافة',
    },
  },

  'vida': {
    en: {
      tagline: 'An endless desert night captured in fragrance.',
      description: `Incense and tobacco rise in smoky swirls, touched by saffron's golden warmth.

Amber and leather weave a velvety heart, while oud and musk linger in the air like shadows on the sand.

Mysterious, sensual, and timeless.`,
      notes: 'Tobacco, Incense, Saffron, Amber, Leather, Oud, Musk',
      topNotes: 'Tobacco, Incense, Saffron',
      heartNotes: 'Amber, Leather',
      baseNotes: 'Oud, Musk',
    },
    ar: {
      tagline: 'ليلة صحراوية لا نهاية لها مأسورة في عطر.',
      description: `يتصاعد البخور والتبغ في دوامات دخانية، ملموسة بدفء الزعفران الذهبي.

يُنسج العنبر والجلد قلبًا مخمليًا، بينما يبقى العود والمسك في الهواء كظلال على الرمال.

غامض، حسي، وخالد.`,
      notes: 'تبغ، بخور، زعفران، عنبر، جلد، عود، مسك',
      topNotes: 'تبغ، بخور، زعفران',
      heartNotes: 'عنبر، جلد',
      baseNotes: 'عود، مسك',
    },
  },

  'elite': {
    en: {
      tagline: 'A journey into shadow and light.',
      description: `Mystical oud entwines with a burst of raspberry, softened by rose and saffron.

Resins and incense rise like desert smoke, before melting into amber, leather, and woods.

A fragrance of depth and elegance, leaving behind a trail as infinite as the horizon.`,
      notes: 'Oud Wood, Raspberry, Rose, Saffron, Incense, Benzoin, Leather, Amberwood, Birch, Resins',
      topNotes: 'Oud Wood, Raspberry, Rose, Saffron',
      heartNotes: 'Incense, Benzoin, Resins',
      baseNotes: 'Leather, Amberwood, Birch',
    },
    ar: {
      tagline: 'رحلة في الظل والنور.',
      description: `يتشابك العود الصوفي مع انفجار التوت، ملطفًا بالورد والزعفران.

تتصاعد الراتنجات والبخور كدخان الصحراء، قبل أن تذوب في العنبر والجلد والأخشاب.

عطر العمق والأناقة، يترك وراءه أثرًا لا نهائيًا كالأفق.`,
      notes: 'خشب العود، توت، ورد، زعفران، بخور، بنزوين، جلد، خشب العنبر، بتولا، راتنجات',
      topNotes: 'خشب العود، توت، ورد، زعفران',
      heartNotes: 'بخور، بنزوين، راتنجات',
      baseNotes: 'جلد، خشب العنبر، بتولا',
    },
  },

  'royal': {
    en: {
      tagline: 'An olfactory journey where contrasts collide.',
      description: `The radiant sweetness of passion fruit meets the profound depth of oud wood.

Spices and roses shimmer at the opening, while resins, patchouli, and leather create a textured heart.

The trail lingers with amber, vanilla, and smoky woods. A rare harmony between brightness and shadow.`,
      notes: 'Passion Fruit, Saffron, Turkish Rose, Oud, Benzoin, Patchouli, Cistus, Leather, Akigalawood, Amber, Vanilla',
      topNotes: 'Passion Fruit, Saffron, Turkish Rose',
      heartNotes: 'Oud, Benzoin, Patchouli, Cistus, Leather',
      baseNotes: 'Akigalawood, Amber, Vanilla',
    },
    ar: {
      tagline: 'رحلة عطرية حيث تتصادم التناقضات.',
      description: `تلتقي حلاوة فاكهة الآلام المشعة بعمق خشب العود العميق.

تتلألأ التوابل والورود في الافتتاحية، بينما تخلق الراتنجات والباتشولي والجلد قلبًا ملمسيًا.

يبقى الأثر مع العنبر والفانيليا والأخشاب الدخانية. تناغم نادر بين الإشراق والظل.`,
      notes: 'فاكهة الآلام، زعفران، ورد تركي، عود، بنزوين، باتشولي، لادن، جلد، أكيغالاوود، عنبر، فانيليا',
      topNotes: 'فاكهة الآلام، زعفران، ورد تركي',
      heartNotes: 'عود، بنزوين، باتشولي، لادن، جلد',
      baseNotes: 'أكيغالاوود، عنبر، فانيليا',
    },
  },

  'highness': {
    en: {
      tagline: 'A daring flight across endless horizons.',
      description: `Saffron sparks the air with golden fire, melting into warm resins and smoky birch.

Suede leather unfolds at the heart, rich and untamed, tempered by soft florals.

Amber, oud, and musk settle into the night, leaving a trail of power, freedom, and elegance.`,
      notes: 'Saffron, Birch, Resin, Suede Leather, Florals, Amber, Oud, Musk',
      topNotes: 'Saffron, Birch, Resin',
      heartNotes: 'Suede Leather, Florals',
      baseNotes: 'Amber, Oud, Musk',
    },
    ar: {
      tagline: 'طيران جريء عبر آفاق لا نهاية لها.',
      description: `يشعل الزعفران الهواء بنار ذهبية، يذوب في راتنجات دافئة وبتولا دخانية.

ينكشف جلد الشمواه في القلب، غني وجامح، ملطف بزهور ناعمة.

يستقر العنبر والعود والمسك في الليل، تاركًا أثرًا من القوة والحرية والأناقة.`,
      notes: 'زعفران، بتولا، راتنج، جلد شمواه، زهور، عنبر، عود، مسك',
      topNotes: 'زعفران، بتولا، راتنج',
      heartNotes: 'جلد شمواه، زهور',
      baseNotes: 'عنبر، عود، مسك',
    },
  },

  'gcc-signature': {
    en: {
      tagline: 'Born from the heart of the Gulf, a symbol of timeless nobility.',
      description: `Born from the heart of the Gulf, GCC embodies the pride of its people and the elegance of its heritage.

A golden harmony of saffron and oud, touched by lavender, ambergris, and sandalwood. A fragrance that unites strength with sophistication.

Crafted with passion and rooted in legacy, GCC stands as a symbol of timeless nobility and enduring allure.`,
      notes: 'Saffron, Lavender, Bergamot, Artemisia (Wormwood), Coriander, Davana, Mandarin Orange, Rose, Cedarwood, Vetiver, Immortelle (Everlasting Flower), Orris (Iris Root), Geranium, Nutmeg, Agarwood (Oud), Leather, Ambergris, Praline, Tonka Bean, Musk, Sandalwood, Amyris, Styrax, Labdanum, Patchouli, Cypriol (Nagarmotha), Vanilla, Benzoin, Ambroxin',
      topNotes: 'Saffron, Lavender, Bergamot, Artemisia, Coriander, Davana, Mandarin Orange',
      heartNotes: 'Rose, Cedarwood, Vetiver, Immortelle, Orris, Geranium, Nutmeg',
      baseNotes: 'Oud, Leather, Ambergris, Praline, Tonka Bean, Musk, Sandalwood, Amyris, Styrax, Labdanum, Patchouli, Cypriol, Vanilla, Benzoin, Ambroxin',
    },
    ar: {
      tagline: 'وُلد من قلب الخليج، رمز للنبل الخالد.',
      description: `وُلد من قلب الخليج، يجسد GCC فخر شعبه وأناقة تراثه.

تناغم ذهبي من الزعفران والعود، ملموس باللافندر والعنبر الرمادي وخشب الصندل. عطر يوحد القوة مع الرقي.

صُنع بشغف ومتجذر في الإرث، يقف GCC كرمز للنبل الخالد والجاذبية الدائمة.`,
      notes: 'زعفران، لافندر، برغموت، شيح، كزبرة، دافانا، يوسفي، ورد، خشب الأرز، فيتيفر، خلود، سوسن، إبرة الراعي، جوزة الطيب، عود، جلد، عنبر رمادي، براليني، لوبيا تونكا، مسك، صندل، أميريس، ستيراكس، لادنوم، باتشولي، سايبريول، فانيليا، بنزوين، أمبروكسين',
      topNotes: 'زعفران، لافندر، برغموت، شيح، كزبرة، دافانا، يوسفي',
      heartNotes: 'ورد، خشب الأرز، فيتيفر، خلود، سوسن، إبرة الراعي، جوزة الطيب',
      baseNotes: 'عود، جلد، عنبر رمادي، براليني، لوبيا تونكا، مسك، صندل، أميريس، ستيراكس، لادنوم، باتشولي، سايبريول، فانيليا، بنزوين، أمبروكسين',
    },
  },
};

// Helper function to get description by product handle
export const getProductDescription = (handle: string, language: 'en' | 'ar'): ProductDescription | null => {
  const normalizedHandle = handle.toLowerCase();
  const data = productDescriptions[normalizedHandle];
  if (!data) return null;
  return data[language];
};

// Check if product is discovery set (special handling)
export const isDiscoverySet = (handle: string): boolean => {
  return handle.toLowerCase() === 'discovery-set';
};
