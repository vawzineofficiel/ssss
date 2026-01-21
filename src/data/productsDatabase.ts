/**
 * SUQA OUD Complete Products Database
 * نسخة احتياطية شاملة لجميع بيانات المنتجات
 * This is the single source of truth for all product data
 */

export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface ProductDescription {
  tagline: string;
  description: string;
  notes: string;
  fragrance: FragranceNotes;
}

export interface ProductData {
  handle: string;
  name: { en: string; ar: string };
  price: number;
  currency: string;
  description: { en: ProductDescription; ar: ProductDescription };
  images: string[];
  recommendations: string[];
  isCore: boolean;
}

// Complete Products Database
export const productsDatabase: ProductData[] = [
  {
    handle: 'gcc-signature',
    name: { en: 'GCC', ar: 'جي سي سي' },
    price: 900,
    currency: 'AED',
    description: {
      en: {
        tagline: 'The Pinnacle of Arabian Luxury',
        description: 'GCC Signature represents the ultimate expression of Gulf luxury. This masterpiece captures the essence of Arabian heritage with a contemporary twist, featuring the finest Cambodian Oud aged to perfection.',
        notes: 'A sophisticated blend that opens with precious saffron and bergamot, evolves into a heart of Bulgarian rose and jasmine, and settles into a profound base of aged oud, sandalwood, and amber.',
        fragrance: {
          top: ['Saffron', 'Bergamot', 'Pink Pepper'],
          heart: ['Bulgarian Rose', 'Jasmine', 'Orris'],
          base: ['Aged Cambodian Oud', 'Sandalwood', 'Amber', 'Musk']
        }
      },
      ar: {
        tagline: 'قمة الفخامة العربية',
        description: 'جي سي سي سيجنتشر يمثل التعبير الأسمى عن الفخامة الخليجية. هذه التحفة الفنية تجسد جوهر التراث العربي بلمسة معاصرة، مع أجود أنواع العود الكمبودي المعتق.',
        notes: 'مزيج راقٍ يفتتح بالزعفران الثمين والبرغموت، يتطور إلى قلب من الورد البلغاري والياسمين، ويستقر على قاعدة عميقة من العود المعتق وخشب الصندل والعنبر.',
        fragrance: {
          top: ['زعفران', 'برغموت', 'فلفل وردي'],
          heart: ['ورد بلغاري', 'ياسمين', 'سوسن'],
          base: ['عود كمبودي معتق', 'صندل', 'عنبر', 'مسك']
        }
      }
    },
    images: [
      'gcc-main-new.png',
      'gcc.png',
      'gcc-with-box-new.jpg',
      'gcc-with-box.png',
      'gcc-full-set.png',
      'gcc-open-box.png',
      'gcc-box-bottle-oud.jpg',
      'gcc-box-oud-5.png',
      'gcc-golden-rocks.jpg',
      'gcc-oud-wood-1.jpg',
      'gcc-oud-wood-2.jpg',
      'gcc-oud-wood-3.jpg',
      'gcc-oud-wood-8.png',
      'gcc-sand-smoke.jpg',
      'gcc-smoke-gold-9.png'
    ],
    recommendations: ['royal', 'elite'],
    isCore: true
  },
  {
    handle: 'highness',
    name: { en: 'Highness', ar: 'هاينس' },
    price: 735,
    currency: 'AED',
    description: {
      en: {
        tagline: 'Royal Elegance Redefined',
        description: 'Highness embodies the grace and sophistication of royalty. A majestic composition that commands attention while maintaining an air of refined elegance.',
        notes: 'Opens with sparkling citrus and spices, blooms into a regal heart of oud and florals, and concludes with a noble base of precious woods and resins.',
        fragrance: {
          top: ['Bergamot', 'Cardamom', 'Saffron'],
          heart: ['Royal Oud', 'Turkish Rose', 'Incense'],
          base: ['Sandalwood', 'Benzoin', 'White Musk']
        }
      },
      ar: {
        tagline: 'الأناقة الملكية بتعريف جديد',
        description: 'هاينس يجسد الرقي والفخامة الملكية. تركيبة مهيبة تستحوذ على الانتباه مع الحفاظ على هالة من الأناقة الراقية.',
        notes: 'يفتتح بالحمضيات المتألقة والتوابل، يزدهر إلى قلب ملكي من العود والزهور، ويختتم بقاعدة نبيلة من الأخشاب والراتنجات الثمينة.',
        fragrance: {
          top: ['برغموت', 'هيل', 'زعفران'],
          heart: ['عود ملكي', 'ورد تركي', 'بخور'],
          base: ['صندل', 'جاوي', 'مسك أبيض']
        }
      }
    },
    images: [
      'highness.png',
      'highness-with-box.png',
      'highness-full-set.png',
      'highness-open-box.png',
      'highness-desert-camels.jpg',
      'highness-oud-wood-1.jpg',
      'highness-oud-wood-2.jpg'
    ],
    recommendations: ['gcc', 'privilege'],
    isCore: true
  },
  {
    handle: 'royal',
    name: { en: 'Royal', ar: 'رويال' },
    price: 675,
    currency: 'AED',
    description: {
      en: {
        tagline: 'The Crown of Perfumery',
        description: 'Royal is a testament to the art of fine perfumery. This distinguished fragrance weaves together the most precious ingredients to create an aura of timeless nobility.',
        notes: 'A regal opening of rare spices leads to a heart of precious oud and exotic florals, settling into a magnificent base of rare woods and precious resins.',
        fragrance: {
          top: ['Pink Pepper', 'Nutmeg', 'Elemi'],
          heart: ['Oud Assafi', 'Damask Rose', 'Geranium'],
          base: ['Cedarwood', 'Vetiver', 'Labdanum']
        }
      },
      ar: {
        tagline: 'تاج صناعة العطور',
        description: 'رويال شهادة على فن صناعة العطور الراقية. هذا العطر المميز ينسج أثمن المكونات لخلق هالة من النبل الخالد.',
        notes: 'افتتاحية ملكية من التوابل النادرة تقود إلى قلب من العود الثمين والزهور الغريبة، يستقر على قاعدة رائعة من الأخشاب النادرة والراتنجات الثمينة.',
        fragrance: {
          top: ['فلفل وردي', 'جوزة الطيب', 'إليمي'],
          heart: ['عود أصفي', 'ورد دمشقي', 'جيرانيوم'],
          base: ['خشب الأرز', 'فيتيفر', 'لابدانوم']
        }
      }
    },
    images: [
      'royal.png',
      'royal-with-box.png',
      'royal-full-set.png',
      'royal-open-box.png',
      'royal-desert-sunset-1.jpg',
      'royal-desert-sunset-2.jpg',
      'royal-oud-wood-1.jpg',
      'royal-oud-wood-2.jpg'
    ],
    recommendations: ['gcc', 'highness'],
    isCore: true
  },
  {
    handle: 'elite',
    name: { en: 'Elite', ar: 'إليت' },
    price: 660,
    currency: 'AED',
    description: {
      en: {
        tagline: 'Refined Excellence',
        description: 'Elite captures the essence of sophisticated refinement. A fragrance for those who appreciate the finer things in life, crafted with meticulous attention to detail.',
        notes: 'Opens with fresh aromatics and citrus, develops into an elegant heart of oud and white flowers, and concludes with a smooth, refined base.',
        fragrance: {
          top: ['Grapefruit', 'Lavender', 'Sage'],
          heart: ['Oud', 'Jasmine Sambac', 'Lily of the Valley'],
          base: ['White Musk', 'Cashmere Wood', 'Ambroxan']
        }
      },
      ar: {
        tagline: 'التميز الراقي',
        description: 'إليت يجسد جوهر الرقي المتطور. عطر لمن يقدرون أرقى الأشياء في الحياة، صُنع باهتمام دقيق بالتفاصيل.',
        notes: 'يفتتح بالعطور المنعشة والحمضيات، يتطور إلى قلب أنيق من العود والزهور البيضاء، ويختتم بقاعدة ناعمة راقية.',
        fragrance: {
          top: ['جريب فروت', 'لافندر', 'مريمية'],
          heart: ['عود', 'ياسمين سامباك', 'زنبق الوادي'],
          base: ['مسك أبيض', 'خشب الكشمير', 'أمبروكسان']
        }
      }
    },
    images: [
      'elite.png',
      'elite-with-box.png',
      'elite-full-set.png',
      'elite-open-box.png',
      'elite-desert-sand.jpg',
      'elite-oud-pieces.jpg',
      'elite-oud-wood-1.jpg',
      'elite-oud-wood-2.jpg',
      'elite-oud-wood-3.jpg',
      'elite-oud-wood-4.png',
      'elite-sunset-pedestal.jpg'
    ],
    recommendations: ['vida', 'gcc'],
    isCore: true
  },
  {
    handle: 'vida',
    name: { en: 'Vida', ar: 'فيدا' },
    price: 645,
    currency: 'AED',
    description: {
      en: {
        tagline: 'Life in Full Bloom',
        description: 'Vida celebrates the vibrant energy of life. A joyful and uplifting fragrance that captures the essence of vitality and the beauty of living fully.',
        notes: 'Bursts open with fresh fruits and flowers, blossoms into a lively heart of rose and oud, and settles into a warm, embracing base.',
        fragrance: {
          top: ['Raspberry', 'Pear', 'Freesia'],
          heart: ['Turkish Rose', 'Oud', 'Peony'],
          base: ['Vanilla', 'Sandalwood', 'Praline']
        }
      },
      ar: {
        tagline: 'الحياة في أبهى صورها',
        description: 'فيدا يحتفي بطاقة الحياة النابضة. عطر مفرح ومنعش يجسد جوهر الحيوية وجمال العيش بكامل معانيه.',
        notes: 'ينفجر بالفواكه والزهور المنعشة، يزدهر إلى قلب حيوي من الورد والعود، ويستقر على قاعدة دافئة محتضنة.',
        fragrance: {
          top: ['توت العليق', 'كمثرى', 'فريزيا'],
          heart: ['ورد تركي', 'عود', 'فاوانيا'],
          base: ['فانيليا', 'صندل', 'برالين']
        }
      }
    },
    images: [
      'vida.png',
      'vida-with-box.png',
      'vida-full-set.png',
      'vida-open-box.png',
      'vida-desert-camels.jpg',
      'vida-oud-wood.jpg',
      'vida-roses.jpg',
      'vida-sunset-rocks.jpg'
    ],
    recommendations: ['elite', 'privilege'],
    isCore: true
  },
  {
    handle: 'privilege',
    name: { en: 'Privilege', ar: 'بريفيليج' },
    price: 630,
    currency: 'AED',
    description: {
      en: {
        tagline: 'The Art of Distinction',
        description: 'Privilege is for those who understand that true luxury is earned. A distinguished fragrance that speaks of achievement, taste, and the privilege of excellence.',
        notes: 'Opens with sophisticated spices and woods, reveals a heart of rich oud and leather, and concludes with a powerful base of amber and precious resins.',
        fragrance: {
          top: ['Black Pepper', 'Cinnamon', 'Ginger'],
          heart: ['Oud', 'Leather', 'Iris'],
          base: ['Amber', 'Benzoin', 'Tonka Bean']
        }
      },
      ar: {
        tagline: 'فن التميز',
        description: 'بريفيليج لمن يدركون أن الفخامة الحقيقية تُكتسب. عطر مميز يتحدث عن الإنجاز والذوق وامتياز التفوق.',
        notes: 'يفتتح بالتوابل والأخشاب الراقية، يكشف عن قلب غني من العود والجلد، ويختتم بقاعدة قوية من العنبر والراتنجات الثمينة.',
        fragrance: {
          top: ['فلفل أسود', 'قرفة', 'زنجبيل'],
          heart: ['عود', 'جلد', 'سوسن'],
          base: ['عنبر', 'جاوي', 'فول التونكا']
        }
      }
    },
    images: [
      'privilege.png',
      'privilege-with-box.png',
      'privilege-full-set.png',
      'privilege-open-box.png',
      'privilege-desert.jpg',
      'privilege-oud-tree.png',
      'privilege-oud-wood-1.jpg',
      'privilege-oud-wood-2.jpg',
      'privilege-spray.jpg'
    ],
    recommendations: ['vida', 'royal'],
    isCore: true
  },
  {
    handle: 'discovery-set',
    name: { en: 'Discovery Set', ar: 'مجموعة الاكتشاف' },
    price: 265,
    currency: 'AED',
    description: {
      en: {
        tagline: 'Begin Your Oud Journey',
        description: 'The Discovery Set is your gateway to the world of SUQA OUD. Experience our signature collection with this carefully curated set of miniature bottles, perfect for exploring the range.',
        notes: 'A collection featuring samples of our most beloved fragrances, allowing you to discover your perfect signature scent.',
        fragrance: {
          top: ['Various signature openings'],
          heart: ['Curated oud expressions'],
          base: ['Distinctive dry-downs']
        }
      },
      ar: {
        tagline: 'ابدأ رحلة العود',
        description: 'مجموعة الاكتشاف هي بوابتك إلى عالم سوقة عود. اختبر مجموعتنا المميزة مع هذه المجموعة المنتقاة بعناية من الزجاجات المصغرة.',
        notes: 'مجموعة تضم عينات من أكثر عطورنا المحبوبة، تتيح لك اكتشاف عطرك المميز المثالي.',
        fragrance: {
          top: ['افتتاحيات مميزة متنوعة'],
          heart: ['تعبيرات عود منتقاة'],
          base: ['قواعد مميزة']
        }
      }
    },
    images: [
      'discovery-set.png',
      'discovery-set-with-box.png',
      'discovery-set-box.png',
      'discovery-set-open-box.png',
      'discovery-set-all-boxes.png',
      'discovery-set-box-bottles.png',
      'discovery-set-box-bottles-black.png',
      'discovery-set-open-box-oud.png',
      'discovery-set-bottles-oud.jpg',
      'discovery-set-closeup.jpg',
      'discovery-set-desert.jpg',
      'discovery-set-oud-wood-1.png',
      'discovery-set-oud-wood-2.jpg'
    ],
    recommendations: ['gcc', 'highness'],
    isCore: true
  },
  // Additional Products (Non-Core)
  {
    handle: 'guidance',
    name: { en: 'Guidance', ar: 'جايدنس' },
    price: 0, // Price to be determined
    currency: 'AED',
    description: {
      en: {
        tagline: 'Find Your Path',
        description: 'Guidance is a contemplative fragrance that helps you find your inner direction.',
        notes: 'A meditative blend of precious woods and spiritual notes.',
        fragrance: {
          top: ['Incense', 'Bergamot'],
          heart: ['Oud', 'Rose'],
          base: ['Sandalwood', 'Musk']
        }
      },
      ar: {
        tagline: 'اعثر على طريقك',
        description: 'جايدنس عطر تأملي يساعدك على إيجاد اتجاهك الداخلي.',
        notes: 'مزيج تأملي من الأخشاب الثمينة والنوتات الروحانية.',
        fragrance: {
          top: ['بخور', 'برغموت'],
          heart: ['عود', 'ورد'],
          base: ['صندل', 'مسك']
        }
      }
    },
    images: [
      'guidance.jpg',
      'guidance-box.jpg'
    ],
    recommendations: ['gcc', 'royal'],
    isCore: false
  },
  {
    handle: 'purpose',
    name: { en: 'Purpose 50', ar: 'بيربوز 50' },
    price: 0,
    currency: 'AED',
    description: {
      en: {
        tagline: 'Live with Intention',
        description: 'Purpose 50 embodies the drive and determination of a purposeful life.',
        notes: 'A bold and confident fragrance for the goal-oriented.',
        fragrance: {
          top: ['Spices', 'Citrus'],
          heart: ['Oud', 'Leather'],
          base: ['Amber', 'Woods']
        }
      },
      ar: {
        tagline: 'عِش بهدف',
        description: 'بيربوز 50 يجسد الإرادة والعزيمة للحياة الهادفة.',
        notes: 'عطر جريء وواثق لأصحاب الأهداف.',
        fragrance: {
          top: ['توابل', 'حمضيات'],
          heart: ['عود', 'جلد'],
          base: ['عنبر', 'أخشاب']
        }
      }
    },
    images: [
      'purpose-50.png',
      'purpose-50-box.jpg'
    ],
    recommendations: ['privilege', 'elite'],
    isCore: false
  },
  {
    handle: 'reflection',
    name: { en: 'Reflection Man', ar: 'ريفليكشن مان' },
    price: 0,
    currency: 'AED',
    description: {
      en: {
        tagline: 'See Your True Self',
        description: 'Reflection Man is a sophisticated fragrance for the introspective gentleman.',
        notes: 'An elegant composition that reveals layers of character.',
        fragrance: {
          top: ['Neroli', 'Pepper'],
          heart: ['Jasmine', 'Oud'],
          base: ['Sandalwood', 'Musk']
        }
      },
      ar: {
        tagline: 'اكتشف ذاتك الحقيقية',
        description: 'ريفليكشن مان عطر راقٍ للرجل المتأمل.',
        notes: 'تركيبة أنيقة تكشف طبقات من الشخصية.',
        fragrance: {
          top: ['نيرولي', 'فلفل'],
          heart: ['ياسمين', 'عود'],
          base: ['صندل', 'مسك']
        }
      }
    },
    images: [
      'reflection-man.jpg',
      'reflection-man-box.jpg'
    ],
    recommendations: ['elite', 'highness'],
    isCore: false
  },
  {
    handle: 'existence',
    name: { en: 'Existence', ar: 'إكزستنس' },
    price: 0,
    currency: 'AED',
    description: {
      en: {
        tagline: 'Embrace Being',
        description: 'Existence is a philosophical fragrance that celebrates the beauty of being.',
        notes: 'A profound blend that connects the earthly with the ethereal.',
        fragrance: {
          top: ['Saffron', 'Cardamom'],
          heart: ['Oud', 'Rose'],
          base: ['Amber', 'Benzoin']
        }
      },
      ar: {
        tagline: 'احتضن الوجود',
        description: 'إكزستنس عطر فلسفي يحتفي بجمال الوجود.',
        notes: 'مزيج عميق يربط بين الأرضي والأثيري.',
        fragrance: {
          top: ['زعفران', 'هيل'],
          heart: ['عود', 'ورد'],
          base: ['عنبر', 'جاوي']
        }
      }
    },
    images: [
      'existence.jpg',
      'existence-box.jpg'
    ],
    recommendations: ['gcc', 'royal'],
    isCore: false
  }
];

// Helper Functions
export const getAllProducts = (): ProductData[] => productsDatabase;

export const getCoreProducts = (): ProductData[] => 
  productsDatabase.filter(p => p.isCore);

export const getProductByHandle = (handle: string): ProductData | null => 
  productsDatabase.find(p => p.handle === handle.toLowerCase()) || null;

export const getProductImages = (handle: string): string[] => {
  const product = getProductByHandle(handle);
  return product ? product.images : [];
};

export const getProductPrice = (handle: string): number | null => {
  const product = getProductByHandle(handle);
  return product ? product.price : null;
};

export const getProductRecommendations = (handle: string): string[] => {
  const product = getProductByHandle(handle);
  return product ? product.recommendations : ['gcc', 'highness'];
};

// Export as JSON for backup
export const exportProductsJSON = (): string => 
  JSON.stringify(productsDatabase, null, 2);

// Image path helper
export const getImagePath = (imageName: string): string => 
  `/src/assets/products/${imageName}`;
