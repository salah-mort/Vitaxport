/**
 * Product catalogue — single source of truth.
 *
 * Names/descriptions live here rather than in i18n.ts because they are data, not
 * UI copy: keeping them together means a product can never drift out of sync with
 * its image, category or origin the way a positional array merge allows.
 *
 * `price` is NIS (₪) per kilogram, from the company's official price list.
 */

export type Bilingual = { ar: string; en: string };

export type CategoryKey = 'whole' | 'ground' | 'enhancers';

export type BadgeKey = 'bestseller' | 'new' | 'premium';

export interface Product {
    id: number;
    /** matches the filename in /public/shop/<slug>.jpg */
    slug: string;
    name: Bilingual;
    desc: Bilingual;
    category: CategoryKey;
    origin?: Bilingual;
    badge?: BadgeKey;
    /** NIS per kilogram */
    price: number;
}

export const CATEGORIES: { key: CategoryKey; label: Bilingual }[] = [
    { key: 'whole', label: { ar: 'حب وصحيح', en: 'Whole' } },
    { key: 'ground', label: { ar: 'مجروش ومطحون', en: 'Ground & Crushed' } },
    { key: 'enhancers', label: { ar: 'مكسبات طعام', en: 'Flavour Enhancers' } },
];

export const BADGES: Record<BadgeKey, Bilingual> = {
    bestseller: { ar: 'الأكثر طلباً', en: 'Best Seller' },
    new: { ar: 'جديد', en: 'New' },
    premium: { ar: 'نخب أول', en: 'Premium Grade' },
};

export const formatPrice = (price: number, language: 'ar' | 'en') =>
    language === 'ar' ? `${price} ₪ / كغ` : `₪${price} / kg`;

export const PRODUCTS: Product[] = [
    {
        id: 1,
        slug: 'sumac',
        price: 29,
        name: { ar: 'سماق سوري حب', en: 'Syrian Sumac, Whole' },
        desc: {
            ar: 'سماق سوري حب كامل، لون أحمر داكن وحموضة متوازنة. يُطحن عند الطلب للحفاظ على الزيوت العطرية.',
            en: 'Whole Syrian sumac berries with a deep red colour and balanced tartness. Ground on demand to preserve the aromatic oils.',
        },
        category: 'whole',
        origin: { ar: 'سوريا', en: 'Syria' },
        badge: 'bestseller',
    },
    {
        id: 2,
        slug: 'allspice',
        price: 29,
        name: { ar: 'بهار طبيخ حب مكسيكي', en: 'Mexican Allspice, Whole' },
        desc: {
            ar: 'بهار طبيخ حب من المكسيك، نكهة دافئة تجمع القرفة والقرنفل وجوزة الطيب. أساس خلطات الطبخ الشامية.',
            en: 'Whole Mexican allspice berries — a warm note between cinnamon, clove and nutmeg. The base of Levantine cooking blends.',
        },
        category: 'whole',
        origin: { ar: 'المكسيك', en: 'Mexico' },
    },
    {
        id: 3,
        slug: 'black-pepper',
        price: 27,
        name: { ar: 'فلفل أسود حب برازيلي', en: 'Brazilian Black Pepper, Whole' },
        desc: {
            ar: 'فلفل أسود حب برازيلي، حبة ممتلئة وزيت طيّار عالٍ يعطي حرارة نظيفة وعطراً قوياً.',
            en: 'Brazilian black peppercorns — full, heavy berries with high volatile oil for clean heat and a strong aroma.',
        },
        category: 'whole',
        origin: { ar: 'البرازيل', en: 'Brazil' },
        badge: 'bestseller',
    },
    {
        id: 4,
        slug: 'white-pepper',
        price: 45,
        name: { ar: 'فلفل أبيض حب', en: 'White Pepper, Whole' },
        desc: {
            ar: 'فلفل أبيض حب، حرارة أنعم من الأسود بدون تغيير لون الطبخة. مثالي للشوربات والصلصات البيضاء.',
            en: 'Whole white peppercorns — softer heat than black, without darkening the dish. Ideal for soups and white sauces.',
        },
        category: 'whole',
    },
    {
        id: 5,
        slug: 'cloves',
        price: 36,
        name: { ar: 'قرنفل زهر مدغشقر', en: 'Madagascar Clove Buds' },
        desc: {
            ar: 'قرنفل زهر من مدغشقر، براعم كاملة غنية بالأوجينول برائحة نفّاذة تدوم طويلاً في التخزين.',
            en: 'Whole clove buds from Madagascar, rich in eugenol with a penetrating aroma that holds up in long storage.',
        },
        category: 'whole',
        origin: { ar: 'مدغشقر', en: 'Madagascar' },
        badge: 'premium',
    },
    {
        id: 6,
        slug: 'mahlab',
        price: 125,
        name: { ar: 'محلب أبيض حب', en: 'White Mahlab, Whole' },
        desc: {
            ar: 'محلب أبيض حب، نواة كرز عطرية بنكهة بين اللوز المر والفانيليا. أساسي في المعمول والكعك.',
            en: 'Whole white mahlab — aromatic cherry kernels tasting between bitter almond and vanilla. Essential in maamoul and festive breads.',
        },
        category: 'whole',
    },
    {
        id: 7,
        slug: 'onion-slices',
        price: 21,
        name: { ar: 'بصل شرائح', en: 'Dried Onion Slices' },
        desc: {
            ar: 'بصل مجفف شرائح، يعود لقوامه بالماء خلال دقائق ويحتفظ بحلاوته. بديل عملي للبصل الطازج في التصنيع.',
            en: 'Dried onion slices that rehydrate in minutes and keep their sweetness — a practical substitute for fresh onion in processing.',
        },
        category: 'whole',
    },
    {
        id: 8,
        slug: 'onion-powder',
        price: 18,
        name: { ar: 'بصل بودرة مصري', en: 'Egyptian Onion Powder' },
        desc: {
            ar: 'بصل بودرة مصري ناعم، ذوبان فوري وتوزيع متجانس في الخلطات الجافة والتتبيلات.',
            en: 'Fine Egyptian onion powder — instant dissolve and even distribution through dry blends and marinades.',
        },
        category: 'ground',
        origin: { ar: 'مصر', en: 'Egypt' },
    },
    {
        id: 9,
        slug: 'garlic-cloves',
        price: 21,
        name: { ar: 'توم حب فصوص', en: 'Garlic Cloves, Whole' },
        desc: {
            ar: 'توم حب فصوص مجفف، فصوص كاملة بنكهة مركزة وعمر تخزين طويل مقارنة بالطازج.',
            en: 'Whole dried garlic cloves — concentrated flavour and a far longer shelf life than fresh.',
        },
        category: 'whole',
    },
    {
        id: 10,
        slug: 'garlic-powder',
        price: 18,
        name: { ar: 'توم بودرة مصري', en: 'Egyptian Garlic Powder' },
        desc: {
            ar: 'توم بودرة مصري، طحن ناعم بدون تكتّل، نكهة ثابتة من شحنة لأخرى.',
            en: 'Egyptian garlic powder — a fine, non-caking grind with flavour consistent from batch to batch.',
        },
        category: 'ground',
        origin: { ar: 'مصر', en: 'Egypt' },
        badge: 'bestseller',
    },
    {
        id: 11,
        slug: 'mint',
        price: 35,
        name: { ar: 'نعناع مجروش', en: 'Crushed Mint' },
        desc: {
            ar: 'نعناع مجروش مجفف بالظل للحفاظ على اللون الأخضر والزيت العطري. للشاي واللبنة والشوربات.',
            en: 'Shade-dried crushed mint that keeps its green colour and essential oil. For tea, labneh and soups.',
        },
        category: 'ground',
    },
    {
        id: 12,
        slug: 'ginger-whole',
        price: 22,
        name: { ar: 'زنجبيل حب حصى', en: 'Whole Ginger Pieces' },
        desc: {
            ar: 'زنجبيل حب حصى، قطع جذر مجففة كاملة تحتفظ بحدّتها حتى الطحن.',
            en: 'Whole dried ginger root pieces that hold their pungency right up to grinding.',
        },
        category: 'whole',
    },
    {
        id: 13,
        slug: 'ginger-ground',
        price: 22,
        name: { ar: 'زنجبيل مطحون', en: 'Ground Ginger' },
        desc: {
            ar: 'زنجبيل مطحون ناعم، لون ذهبي فاتح وحدّة متوازنة. جاهز للمخبوزات والمشروبات الساخنة.',
            en: 'Finely ground ginger with a pale golden colour and balanced pungency — ready for baking and hot drinks.',
        },
        category: 'ground',
    },
    {
        id: 14,
        slug: 'bay-leaves',
        price: 23,
        name: { ar: 'ورق غار', en: 'Bay Leaves' },
        desc: {
            ar: 'ورق غار كامل غير مكسّر، لون أخضر باهت ورائحة راتنجية تتحرر ببطء في الطبخ الطويل.',
            en: 'Whole unbroken bay leaves with a pale green colour and resinous aroma that releases slowly in long cooking.',
        },
        category: 'whole',
    },
    {
        id: 15,
        slug: 'oregano',
        price: 26,
        name: { ar: 'زعتر أورجيانو', en: 'Oregano' },
        desc: {
            ar: 'زعتر أورجيانو مجفف، ورق مفروط بنكهة حادة ومميزة. للبيتزا والصلصات والمشاوي.',
            en: 'Dried oregano leaf, rubbed and sharp-flavoured. For pizza, sauces and grills.',
        },
        category: 'whole',
    },
    {
        id: 16,
        slug: 'chili-flakes',
        price: 26,
        name: { ar: 'شطة مجروشة نخب', en: 'Crushed Chilli, Premium Grade' },
        desc: {
            ar: 'شطة مجروشة نخب أول، لون أحمر زاهٍ ونسبة بذور متحكم بها لحرارة ثابتة في كل شحنة.',
            en: 'Premium-grade crushed chilli with a vivid red colour and controlled seed ratio for consistent heat every shipment.',
        },
        category: 'ground',
        badge: 'premium',
    },
    {
        id: 17,
        slug: 'fe-ketchup',
        price: 28,
        name: { ar: 'مُكسب طعام كاتشب جيوفيدان', en: 'Giovidan Ketchup Seasoning' },
        desc: {
            ar: 'مُكسب طعام بنكهة الكاتشب من جيوفيدان، مسحوق للرش على الشيبس والمقرمشات والوجبات السريعة.',
            en: 'Giovidan ketchup-flavour seasoning — a dusting powder for crisps, snacks and fast food.',
        },
        category: 'enhancers',
    },
    {
        id: 18,
        slug: 'fe-chili',
        price: 28,
        name: { ar: 'مُكسب طعام شطة جيوفيدان', en: 'Giovidan Chilli Seasoning' },
        desc: {
            ar: 'مُكسب طعام بنكهة الشطة من جيوفيدان، حرارة متوازنة مع لون أحمر جذاب يثبت على المنتج.',
            en: 'Giovidan chilli-flavour seasoning — balanced heat with an appealing red colour that clings to the product.',
        },
        category: 'enhancers',
    },
    {
        id: 19,
        slug: 'fe-cheese',
        price: 28,
        name: { ar: 'مُكسب طعام جبنة جيوفيدان', en: 'Giovidan Cheese Seasoning' },
        desc: {
            ar: 'مُكسب طعام بنكهة الجبنة من جيوفيدان، نكهة كريمية مالحة تناسب المقرمشات والبوشار.',
            en: 'Giovidan cheese-flavour seasoning — a creamy, savoury note suited to crisps and popcorn.',
        },
        category: 'enhancers',
    },
    {
        id: 20,
        slug: 'fe-bbq',
        price: 45,
        name: { ar: 'مُكسب طعام باربكيو جيوفيدان', en: 'Giovidan Barbecue Seasoning' },
        desc: {
            ar: 'مُكسب طعام بنكهة الباربكيو من جيوفيدان، مزيج مدخّن حلو-مالح للوجبات الخفيفة والمشاوي.',
            en: 'Giovidan barbecue-flavour seasoning — a smoky sweet-savoury blend for snacks and grills.',
        },
        category: 'enhancers',
        badge: 'new',
    },
];
