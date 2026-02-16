import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    ar: {
        translation: {
            nav: {
                home: 'الرئيسية',
                story: 'قصتنا',
                shop: 'المتجر',
                services: 'خدماتنا',
                values: 'قيمنا',
                contact: 'اتصل بنا'
            },
            hero: {
                badge: 'الجودة و الصمود في غزة',
                title_prefix: '🌱 فيتاكسبورت',
                title_main: 'جسر الأمل يربط',
                title_highlight: 'غزة بالعالم',
                desc: 'نحن الخيار الأول في استيراد وتوريد المواد الغذائية الموثوقة. نجمع بين الخبرة الدولية والروح الفلسطينية الأصيلة لضمان حياة كريمة لأهلنا.',
                cta_start: 'ابدأ معنا الآن',
                cta_services: 'خدماتنا',
                stats: {
                    points: 'نقطة توريد',
                    support: 'دعم متكامل',
                    quality: 'جودة موثوقة'
                },
                status: {
                    new_shipment: 'شحنة جديدة',
                    shipment_desc: 'تمت معالجة التوريد بنجاح',
                    quality_check: 'فحص الجودة',
                    quality_desc: 'مطابق للمعايير الدولية'
                }
            },
            services: {
                badge: 'حلولنا المتكاملة',
                title: 'ماذا نقدم؟',
                desc: 'نوفر حلولاً تبدأ من اختيار المنتج في بلد المنشأ وحتى وصوله إلى مائدة المستهلك في غزة رغم كل التحديات.',
                items: [
                    {
                        title: 'الاستيراد والتوريد',
                        text: 'نستورد أجود المواد الغذائية من مصادر موثوقة عالمياً ونضمن وصولها بأفضل الحالات.'
                    },
                    {
                        title: 'إدارة الشحن واللوجستيات',
                        text: 'فريقنا المحترف في مصر يدير كل مراحل الشحن والتخليص لضمان سرعة التسليم.'
                    },
                    {
                        title: 'دعم المؤسسات',
                        text: 'حلول مخصصة للمؤسسات المجتمعية والخيرية في غزة لتوفير الغذاء للعائلات.'
                    }
                ],
                readMore: 'اقرأ المزيد'
            },
            story_preview: {
                badge: 'قصتنا وبإختصار',
                title: 'رسالة صمود',
                highlight: 'من قلب غزة',
                text1: 'في بيت بسيط بقلب غزة، بدأت رؤيتنا لإطعام أهلنا بجودة لا تساوم. فيتاكسبورت لم تكن مجرد تجارة، بل كانت محاولة لكسر الحواجز وتأمين غدٍ أفضل.',
                text2: 'كل منتج يصل إليكم هو قصة نجاح لفريقنا الذي يواجه المستحيلات يومياً من أجلكم.',
                cta: 'تصفح القصة الكاملة',
                since: 'منذ ٢٠١٨'
            },
            values: {
                badge: 'قيم تمنحنا القوة',
                title: 'قيمنا الأساسية',
                desc: 'المبادئ التي تقود كل قرار نتخذه في فيتاكسبورت لتعزيز صمودنا.',
                items: [
                    { title: 'موثوقية مطلقة', desc: 'نضمن جودة كل منتج يمر عبر مكاتبنا في مصر وغزة بمعايير فحص صارمة.' },
                    { title: 'شفافية كاملة', desc: 'نتواصل بوضوح مع عملائنا وشركائنا في كل خطوة من رحلة التوريد.' },
                    { title: 'صمود فلسطيني', desc: 'نعمل بروح الإصرار لتجاوز كل العقبات اللوجستية وتأمين الغذاء لأهلنا.' }
                ]
            },
            contact: {
                title: 'لنكن شركاء في',
                highlight: 'رحلة النجاح',
                desc: 'سواء كنت تاجراً أو مؤسسة، نحن هنا لتقديم أفضل الحلول الغذائية لك. تواصل معنا اليوم لنبدأ العمل معاً.',
                form: {
                    name: 'الاسم بالكامل',
                    name_placeholder: 'مثال: أحمد محمد',
                    email: 'البريد الإلكتروني',
                    email_placeholder: 'name@example.com',
                    message: 'رسالتك',
                    message_placeholder: 'كيف يمكننا مساعدتك؟',
                    submit: 'إرسال الرسالة'
                },
                info: {
                    offices: 'مكاتبنا',
                    offices_desc: 'غزة - فلسطين | القاهرة - مصر',
                    email: 'البريد الإلكتروني',
                    phone: 'رقم الهاتف',
                    phone_val: '+970 59 999 4455',
                    whatsapp: 'واتساب'
                },
                success_title: 'تم الإرسال بنجاح!',
                success_desc: 'سنقوم بالرد عليك في أقرب وقت ممكن.'
            },
            shop: {
                title: 'تسوق الجودة',
                desc: 'اكتشف أجود المنتجات الغذائية المختارة بعناية من غزة وإليها.',
                search: 'ابحث عن منتج...',
                filter: 'الكل',
                buy: 'إضافة للسلة',
                categories: ['الكل', 'البقوليات', 'المعلبات', 'الزيوت', 'التمور'],
                products: [
                    { name: 'زيت زيتون بكر فائق', category: 'الزيوت', badge: 'الأكثر مبيعاً', desc: 'زيت زيتون فلسطيني أصلي، معصور على البارد، يتميز بنكهة غنية وجودة استثنائية من مزارعنا.' },
                    { name: 'تمر مدجول فاخر', category: 'التمور', badge: 'جديد', desc: 'تمور مدجول ملكية ضخمة، طبيعية 100% بدون إضافات، غنية بالطاقة والمعادن.' },
                    { name: 'فول مدمس درجة أولى', category: 'البقوليات', desc: 'بقوليات مختارة بعناية لسهولة الطبخ وضمان أفضل مذاق لمائدتكم.' },
                    { name: 'حمص حب فاخر', category: 'البقوليات', desc: 'حمص عالي الجودة، مثالي للتحضير المنزلي والمطاعم، غني بالبروتين النباتي.' },
                    { name: 'زعتر فلسطيني أصلي', category: 'بهارات', badge: 'عضوي', desc: 'خلطة الزعتر الفلسطيني التقليدية مع السمسم والسماق، طعم لا يُنسى.' }
                ],
                empty: {
                    title: 'لا توجد منتجات حالياً',
                    desc: 'جرب اختيار فئة أخرى أو تأكد من كتابة اسم المنتج بشكل صحيح.',
                    reset: 'إعادة ضبط البحث'
                }
            },
            story_page: {
                badge: 'قصتنا الكاملة',
                title: 'نحن لسنا مجرد شركة،',
                highlight: 'نحن رسالة صمود',
                back: 'العودة للرئيسية',
                intro_title: 'في قلب غزة...',
                intro_text1: 'وُلدت فيتاكسبورت من حلم بسيط: أن يحصل كل بيت في غزة على غذاء صحي وموثوق رغم كل التحديات. كانت البداية متواضعة، ولكن الإصرار كان بلا حدود.',
                intro_text2: 'نحن نؤمن بأن الغذاء الجيد حق أساسي وليس رفاهية. كل حاوية نستوردها هي ثمرة جهد مشترك بين فريقنا في غزة وشركائنا في مصر، لضمان وصول أجود المنتجات العالمية لمائدتكم.',
                quote: 'رغم كل الصعاب، نواصل العمل كجسر أمل يربط بين غزة والعالم، ملتزمين بأعلى معايير الجودة والشفافية.',
                established: 'عام التأسيس الفعلي',
                pillars_badge: 'ثوابت لا تتغير',
                pillars_title_why: 'لماذا',
                pillars_title_us: 'نحن؟',
                pillars_desc: 'الركائز التي بنينا عليها فيتاكسبورت وما زلنا نتمسك بها في كل خطوة.',
                mission: {
                    title: 'رؤيتنا',
                    desc: 'أن نكون الشركة الرائدة عالمياً في توفير الحلول الغذائية للمناطق الصعبة بموثوقية واحترافية.'
                },
                team: {
                    title: 'فريقنا',
                    desc: 'نمتلك فريقاً من المتخصصين في غزة ومصر يعملون على مدار الساعة لضمان سلاسة وتدفق عمليات التوريد.'
                },
                values: {
                    title: 'قيمنا',
                    desc: 'الشفافية الكاملة، الصمود اللانهائي، والمسؤولية المجتمعية هي الركائز الأساسية لشركتنا.'
                }
            },
            footer: {
                about: 'الشركة الرائدة في مجال استيراد وتوريد المواد الغذائية إلى قطاع غزة، ملتزمون بالجود والشفافية والصمود لأجل عائلاتنا.',
                sitemap: 'خارطة الموقع',
                direct: 'تواصل مباشر',
                offices: 'مكاتبنا',
                location: 'غزة، فلسطين',
                rights: 'جميع الحقوق محفوظة',
                made: 'صنع بـ',
                in: 'في فلسطين'
            },
            cart: {
                title: 'سلة التسوق',
                empty: 'سلتك فارغة حالياً',
                checkout: 'إتمام الطلب',
                total: 'المجموع الإجمالي',
                items: 'منتجات',
                remove: 'حذف',
                continue: 'متابعة التسوق',
                checkout_msg: 'مرحباً فيتاكسبورت، أود طلب المنتجات التالية:'
            },
            faq: {
                badge: 'الأسئلة الشائعة',
                title: 'لديك استفسار؟',
                highlight: 'نحن هنا للإجابة',
                items: [
                    { q: 'كيف يمكنني الطلب؟', a: 'يمكنك اختيار المنتجات من المتجر وإضافتها للسلة، ثم الضغط على إتمام الطلب ليتم تحويلك مباشرة لمحادثة واتساب مع فريقنا لتأكيد الطلب.' },
                    { q: 'هل توفرون خدمة التوصيل؟', a: 'نعم، نوفر خدمة التوصيل لجميع مناطق قطاع غزة، ونضمن وصول المنتجات بأفضل جودة.' },
                    { q: 'هل المنتجات مطابقة للمواصفات العالمية؟', a: 'بكل تأكيد، جميع منتجاتنا مستوردة من أفضل المصادر العالمية وتخضع لرقابة صارمة لضمان الجودة.' }
                ]
            },
            testimonials: {
                badge: 'ثقة شركائنا',
                title: 'ماذا يقولون عن',
                highlight: 'فيتاكسبورت',
                items: [
                    { name: 'محمد الأحمد', role: 'تاجر جملة - غزة', content: 'فيتاكسبورت ليست مجرد مورد، بل هي شريك حقيقي في تجاوز الأزمات وتأمين الغذاء بجودة لم نعهدها من قبل.' },
                    { name: 'د. سارة محمود', role: 'منظمة إغاثية', content: 'الالتزام بالمواعيد والشفافية العالية في التعامل جعلت فيتاكسبورت خيارنا الأول في المشاريع الإنسانية.' },
                    { name: 'خالد يوسف', role: 'مدير سلسلة كارفور', content: 'جودة المنتجات المستوردة من خلالهم تنافس المعايير العالمية، نحن فخورون بهذا التعاون الفلسطيني.' }
                ]
            }
        }
    },
    en: {
        translation: {
            nav: {
                home: 'Home',
                story: 'Our Story',
                shop: 'Shop',
                services: 'Services',
                values: 'Values',
                contact: 'Contact'
            },
            hero: {
                badge: 'Quality & Resilience in Gaza',
                title_prefix: '🌱 VitaXport',
                title_main: 'Bridge of Hope Connecting',
                title_highlight: 'Gaza to the World',
                desc: 'We are the first choice in reliable food import and supply. We combine international expertise with the authentic Palestinian spirit to ensure a decent life for our people.',
                cta_start: 'Start Now',
                cta_services: 'Our Services',
                stats: {
                    points: 'Supply Points',
                    support: 'Full Support',
                    quality: 'Trusted Quality'
                },
                status: {
                    new_shipment: 'New Shipment',
                    shipment_desc: 'Supply processed successfully',
                    quality_check: 'Quality Check',
                    quality_desc: 'Matches International Standards'
                }
            },
            services: {
                badge: 'Integrated Solutions',
                title: 'What We Offer?',
                desc: 'We provide solutions starting from selecting the product in the country of origin until it reaches the consumer\'s table in Gaza despite all challenges.',
                items: [
                    {
                        title: 'Import & Supply',
                        text: 'We import the finest food materials from trusted global sources and ensure they arrive in the best condition.'
                    },
                    {
                        title: 'Shipping & Logistics',
                        text: 'Our professional team in Egypt manages all stages of shipping and clearance to ensure fast delivery.'
                    },
                    {
                        title: 'Institutional Support',
                        text: 'Customized solutions for community and charitable organizations in Gaza to provide food for families.'
                    }
                ],
                readMore: 'Read More'
            },
            story_preview: {
                badge: 'Our Story in Brief',
                title: 'Message of Resilience',
                highlight: 'From the Heart of Gaza',
                text1: 'In a simple house in the heart of Gaza, our vision began to feed our people with uncompromising quality. VitaXport was not just a trade, but an attempt to break barriers and secure a better tomorrow.',
                text2: 'Every product that reaches you is a success story for our team that faces the impossible daily for you.',
                cta: 'Browse Full Story',
                since: 'Since 2018'
            },
            values: {
                badge: 'Values That Give Us Strength',
                title: 'Our Core Values',
                desc: 'The principles that guide every decision we make at VitaXport to enhance our resilience.',
                items: [
                    { title: 'Absolute Reliability', desc: 'We guarantee the quality of every product that passes through our offices in Egypt and Gaza with strict inspection standards.' },
                    { title: 'Full Transparency', desc: 'We communicate clearly with our customers and partners at every step of the supply journey.' },
                    { title: 'Palestinian Resilience', desc: 'We work with a spirit of determination to overcome all logistical obstacles and secure food for our people.' }
                ]
            },
            contact: {
                title: 'Let\'s Be Partners in',
                highlight: 'The Journey of Success',
                desc: 'Whether you are a merchant or an institution, we are here to provide the best food solutions for you. Contact us today to start working together.',
                form: {
                    name: 'Full Name',
                    name_placeholder: 'Example: Ahmed Mohamed',
                    email: 'Email Address',
                    email_placeholder: 'name@example.com',
                    message: 'Your Message',
                    message_placeholder: 'How can we help you?',
                    submit: 'Send Message'
                },
                info: {
                    offices: 'Our Offices',
                    offices_desc: 'Gaza - Palestine | Cairo - Egypt',
                    email: 'Email',
                    phone: 'Phone Number',
                    phone_val: '+970 59 999 4455',
                    whatsapp: 'WhatsApp'
                },
                success_title: 'Sent Successfully!',
                success_desc: 'We will get back to you as soon as possible.'
            },
            shop: {
                title: 'Shop Quality',
                desc: 'Discover the finest food products carefully selected from and to Gaza.',
                search: 'Search for product...',
                filter: 'All',
                buy: 'Add to Cart',
                categories: ['All', 'Legumes', 'Canned Goods', 'Oils', 'Dates'],
                products: [
                    { name: 'Extra Virgin Olive Oil', category: 'Oils', badge: 'Best Seller', desc: 'Authentic Palestinian olive oil, cold-pressed, featuring a rich flavor and exceptional quality from our farms.' },
                    { name: 'Premium Medjool Dates', category: 'Dates', badge: 'New', desc: 'Royal Medjool dates, large and 100% natural with no additives, rich in energy and minerals.' },
                    { name: 'First Class Fava Beans', category: 'Legumes', desc: 'Carefully selected legumes for easy cooking and ensuring the best taste for your table.' },
                    { name: 'Premium Chickpeas', category: 'Legumes', desc: 'High-quality chickpeas, perfect for home preparation and restaurants, rich in plant protein.' },
                    { name: 'Original Palestinian Zaatar', category: 'Spices', badge: 'Organic', desc: 'Traditional Palestinian thyme mix with sesame and sumac, an unforgettable taste.' }
                ],
                empty: {
                    title: 'No products found',
                    desc: 'Try another category or make sure the product name is spelled correctly.',
                    reset: 'Reset Search'
                }
            },
            story_page: {
                badge: 'The Full Story',
                title: 'We are not just a company,',
                highlight: 'We are a message of resilience',
                back: 'Back to Home',
                intro_title: 'In the Heart of Gaza...',
                intro_text1: 'VitaXport was born from a simple dream: that every home in Gaza gets healthy and reliable food despite all challenges. The beginning was modest, but the determination was limitless.',
                intro_text2: 'We believe that good food is a basic right, not a luxury. Every container we import is the fruit of a joint effort between our team in Gaza and our partners in Egypt, to ensure the best global products reach your table.',
                quote: 'Despite all odds, we continue to work as a bridge of hope connecting Gaza and the world, committed to the highest standards of quality and transparency.',
                established: 'Actual Foundation Year',
                pillars_badge: 'Unchanging Constants',
                pillars_title_why: 'Why',
                pillars_title_us: 'Us?',
                pillars_desc: 'The pillars upon which we built VitaXport and still hold on to in every step.',
                mission: {
                    title: 'Our Vision',
                    desc: 'To be the world\'s leading company in providing food solutions for difficult areas with reliability and professionalism.'
                },
                team: {
                    title: 'Our Team',
                    desc: 'We have a team of specialists in Gaza and Egypt working around the clock to ensure the smoothness and flow of supply operations.'
                },
                values: {
                    title: 'Our Values',
                    desc: 'Full transparency, infinite resilience, and social responsibility are the core pillars of our company.'
                }
            },
            footer: {
                about: 'The leading company in the field of importing and supplying food materials to the Gaza Strip, committed to quality, transparency, and resilience for our families.',
                sitemap: 'Sitemap',
                direct: 'Direct Contact',
                offices: 'Our Offices',
                location: 'Gaza, Palestine',
                rights: 'All rights reserved',
                made: 'Made with',
                in: 'in Palestine'
            },
            cart: {
                title: 'Shopping Cart',
                empty: 'Your cart is currently empty',
                checkout: 'Checkout',
                total: 'Total Amount',
                items: 'items',
                remove: 'Remove',
                continue: 'Continue Shopping',
                checkout_msg: 'Hello VitaXport, I would like to order the following products:'
            },
            faq: {
                badge: 'FAQ',
                title: 'Have questions?',
                highlight: 'We have answers',
                items: [
                    { q: 'How can I order?', a: 'You can choose products from the shop, add them to the cart, then click checkout to be redirected to a WhatsApp chat with our team to confirm the order.' },
                    { q: 'Do you provide delivery service?', a: 'Yes, we provide delivery to all areas of the Gaza Strip, and we guarantee that products arrive in the best quality.' },
                    { q: 'Are the products compliant with international standards?', a: 'Definitely, all our products are imported from the best global sources and subject to strict quality control.' }
                ]
            },
            testimonials: {
                badge: 'Partners Trust',
                title: 'What they say about',
                highlight: 'VitaXport',
                items: [
                    { name: 'Mohamed Al-Ahmed', role: 'Wholesaler - Gaza', content: 'VitaXport is not just a supplier, but a true partner in overcoming crises and securing food with unprecedented quality.' },
                    { name: 'Dr. Sarah Mahmoud', role: 'Relief Organization', content: 'Punctuality and high transparency in dealing made VitaXport our first choice in humanitarian projects.' },
                    { name: 'Khaled Youssef', role: 'Carrefour Manager', content: 'The quality of products imported through them competes with international standards, we are proud of this Palestinian collaboration.' }
                ]
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'ar',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
