import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    ar: {
        translation: {
            nav: {
                home: 'الرئيسية',
                story: 'قصتنا',
                shop: 'المتجر',
                services: 'كيف نعمل',
                contact: 'اتصل بنا'
            },
            hero: {
                badge: 'موثوقية وجودة من غزة للعالم',
                title: 'غذاء موثوق يصل لكم',
                subtitle: 'دون مساومة على الجودة',
                desc: 'نستورد وندير الشحن ونضمن وصول أجود المنتجات الغذائية إلى تجار الجملة والمؤسسات في غزة — بثقة وشفافية تامة.',
                cta: 'نعم، أريد حلاً موثوقاً',
                cta_sub: 'مجاناً — استشارة بدون التزام',
                trust_1: 'منذ 2018',
                trust_2: '+150 نقطة توريد',
                trust_3: '100% جودة مضمونة'
            },
            problem: {
                badge: 'هل تعاني من هذه المشاكل؟',
                title: 'الإمدادات الغذائية في غزة',
                highlight: 'غير مستقرة',
                items: [
                    { icon: '⏰', text: 'تأخير في وصول الشحنات يسبب خسائر مالية وثقة العملاء' },
                    { icon: '📉', text: 'جودة غير ثابتة — مرة ممتازة ومرة سيئة' },
                    { icon: '💰', text: 'أسعار مرتفعة بسبب قلة الخيارات الموثوقة' },
                    { icon: '🤷', text: 'لا أحد يضمن لك وصول البضاعة في الوقت المحدد' }
                ],
                cta: 'نعم، هذا هو وضعي بالضبط'
            },
            solution: {
                badge: 'كيف نعمل',
                title: 'التوريد مع فيتاكسبورت',
                highlight: 'في 3 خطوات',
                steps: [
                    { num: '01', title: 'نختار المنتج', desc: 'من أفضل المصادر العالمية حسب طلبك — زيت زيتون، تمر، بقوليات، بهارات.' },
                    { num: '02', title: 'نشحن ونضمن', desc: 'فريقنا في مصر يدير التخليص الجمركي والشحن حتى غزة بجودة مضمونة.' },
                    { num: '03', title: 'نوصل لبابك', desc: 'نوصلك الطلب لمخزنك أو مؤسستك في الوقت المتفق عليه.' }
                ],
                note: 'كل شحنة تخضع لفحص جودة قبل التوصيل'
            },
            benefits: {
                badge: 'لماذا فيتاكسبورت؟',
                title: 'التعامل معنا معناه',
                items: [
                    { icon: '⏱️', title: 'وفر وقتك وجهدك', desc: 'احنا ندير كل شيء من الاستيراد حتى التوصيل. أنت فقط تركز على نشاطك التجاري.' },
                    { icon: '🛡️', title: 'قلل المخاطرة', desc: 'جودة مضمونة مع فحص دقيق لكل شحنة. ما تستلمش بضاعة إلا بعد التأكد من مطابقتها للمواصفات.' },
                    { icon: '🌍', title: 'نوع مصادرك', desc: 'خيارات عالمية مش محدودة بالسوق المحلي. احصل على منتجات تنافس أفضل الماركات.' }
                ]
            },
            testimonials: {
                badge: 'ثقة شركائنا',
                title: 'نفس المشكلة التي تواجهها',
                highlight: 'وصلوا لحل',
                items: [
                    { name: 'أحمد عيد', role: 'تاجر جملة — غزة', content: 'كنا نواجه مشاكل في استقرار التوريد طول الوقت. من أول شحنة مع فيتاكسبورت، تغير كل شيء. الجودة ثابتة والمواعيد مضبوطة. ما عدنا نبحث عن مورد غيره.' },
                    { name: 'ليلى حسن', role: 'مديرة مشتريات — مؤسسة إغاثية', content: 'فريق محترف وتواصل شفاف. فيتاكسبورت خلانا نوفر وقت وجهد كبير في البحث عن موردين موثوقين. أنصح فيهم كل المؤسسات.' },
                    { name: 'خالد يوسف', role: 'مدير فرع — غزة', content: 'منتجاتهم تنافس أفضل الماركات العالمية. اشتغلنا معهم من 3 سنين وما فيهم أي ملاحظة. التزام ومواعيد وجودة.' }
                ]
            },
            plan: {
                badge: 'خطة العمل',
                title: 'تبدأ معنا',
                highlight: 'في 3 خطوات فقط',
                steps: [
                    { icon: '💬', title: 'تواصل معنا', desc: 'واتساب أو نموذج الاتصال — أي طريقة تناسبك' },
                    { icon: '📋', title: 'أخبرنا باحتياجاتك', desc: 'المنتجات، الكمية، الموعد المطلوب' },
                    { icon: '🚀', title: 'نبدأ التوريد', desc: 'نؤكد لك الجودة وموعد التسليم قبل البدء' }
                ],
                cta: 'أبدأ الآن'
            },
            comparison: {
                badge: 'فكرت تنتظر أكثر؟',
                title: 'فيتاكسبورت ولا',
                highlight: 'الإنتظار والمورد العشوائي',
                rows: [
                    { label: 'جودة ثابتة', us: true, them: false },
                    { label: 'التزام بالمواعيد', us: true, them: false },
                    { label: 'تشكيلة واسعة', us: true, them: false },
                    { label: 'شفافية تامة', us: true, them: false },
                    { label: 'ضمان استبدال أو استرجاع', us: true, them: false }
                ],
                footer: 'الفرق واضح. لا تخاطر بسمعتك.'
            },
            urgency: {
                badge: 'لا تؤجل',
                title: 'لماذا',
                highlight: 'نبدأ الآن؟',
                reasons: [
                    'مواسم الشحن تتغير كل شهر — الأسعار في ارتفاع',
                    'نعمل بطاقة استيعاب محدودة كل شهر (شحنات)',
                    'كل شهر تأخير = خسارة مبيعات وثقة عملائك'
                ],
                cta: 'احجز استشارتك المجانية الآن',
                cta_sub: 'بدون أي التزام — مجرد محادثة'
            },
            faq: {
                badge: 'أسئلة تخطر ببالك',
                title: 'إجابات',
                highlight: 'واضحة ومباشرة',
                items: [
                    { q: 'كيف أتأكد من جودة المنتجات قبل الاستلام؟', a: 'نقوم بفحص كل شحنة قبل شحنها من بلد المنشأ، ونرسل لك تقرير الجودة. إذا المنتج ما طابق المواصفات، لك حق الاستبدال أو الاسترجاع.' },
                    { q: 'ما هي طريقة الدفع؟', a: 'نقدم خيارات دفع مرنة تناسب طبيعة عملك. نناقشها معك في المكالمة الأولى ونختار الأنسب.' },
                    { q: 'كم يستغرق وصول الطلب من وقت الطلب؟', a: 'حسب المنتج والكمية، لكن معظم الشحنات تصل خلال 7-14 يوم عمل من تاريخ التأكيد. نخبرك بالوقت المحدد قبل البدء.' },
                    { q: 'هل تتعاملون مع المؤسسات الخيرية والإغاثية؟', a: 'نعم، هذا جزء أساسي من عملنا. نقدم حلولاً مخصصة للمؤسسات لدعم العائلات في غزة بجودة عالية.' },
                    { q: 'ماذا لو تأخرت الشحنة أو وصلت بجودة مختلفة؟', a: 'نضمن لك وصول المنتج بالمواصفات المتفق عليها. إذا حدث تأخير أو اختلاف بالجودة، نتحمل المسؤولية ونعوضك.' }
                ]
            },
            final_cta: {
                badge: 'الخطوة الأخيرة',
                title: 'جاهز لتجربة توريد مختلفة؟',
                desc: 'لا تنتظر حتى تتعطل أعمالك. تواصل معنا اليوم وفريقنا سيرد عليك خلال 24 ساعة.',
                guarantee: 'غير راضٍ عن الجودة؟ نستبدل المنتج أو نعيد لك المبلغ بالكامل.',
                cta_whatsapp: 'تواصل عبر واتساب',
                cta_form: 'أرسل استفسارك',
                phone: '+970 59 999 4455'
            },
            contact: {
                title: 'أرسل لنا',
                highlight: 'استفسارك',
                desc: 'املأ النموذج وفريقنا سيرد عليك خلال 24 ساعة.',
                form: {
                    name: 'الاسم بالكامل',
                    name_placeholder: 'مثال: أحمد محمد',
                    email: 'البريد الإلكتروني',
                    email_placeholder: 'name@example.com',
                    message: 'كيف نساعدك؟',
                    message_placeholder: 'أخبرنا عن احتياجاتك...',
                    submit: 'إرسال'
                },
                info: {
                    offices: 'مكاتبنا',
                    offices_desc: 'غزة — فلسطين | القاهرة — مصر',
                    email: 'البريد الإلكتروني',
                    phone: 'رقم الهاتف',
                    phone_val: '+970 59 999 4455',
                    whatsapp: 'واتساب'
                },
                success_title: 'تم الإرسال بنجاح!',
                success_desc: 'سنرد عليك في أقرب وقت ممكن.'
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
                about: 'الشركة الرائدة في مجال استيراد وتوريد المواد الغذائية إلى قطاع غزة، ملتزمون بالجودة والشفافية والصمود لأجل عائلاتنا.',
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
            }
        }
    },
    en: {
        translation: {
            nav: {
                home: 'Home',
                story: 'Our Story',
                shop: 'Shop',
                services: 'How It Works',
                contact: 'Contact'
            },
            hero: {
                badge: 'Trust & Quality from Gaza to the World',
                title: 'Reliable Food Supply',
                subtitle: 'Without Compromising Quality',
                desc: 'We import, ship, and deliver the finest food products to wholesalers and institutions in Gaza — with trust and full transparency.',
                cta: 'Yes, I Want a Reliable Supplier',
                cta_sub: 'Free — no-obligation consultation',
                trust_1: 'Since 2018',
                trust_2: '150+ Supply Points',
                trust_3: '100% Quality Guaranteed'
            },
            problem: {
                badge: 'Does This Sound Like You?',
                title: 'Food Supply in Gaza',
                highlight: 'Is Unpredictable',
                items: [
                    { icon: '⏰', text: 'Shipment delays that cost you sales and customer trust' },
                    { icon: '📉', text: 'Inconsistent quality — good one time, bad the next' },
                    { icon: '💰', text: 'High prices because reliable options are scarce' },
                    { icon: '🤷', text: 'No one guarantees your goods arrive on time' }
                ],
                cta: 'Yes, This Is Exactly Me'
            },
            solution: {
                badge: 'How We Work',
                title: 'Supply with VitaXport',
                highlight: 'In 3 Steps',
                steps: [
                    { num: '01', title: 'We Source', desc: 'From the best global suppliers based on your needs — olive oil, dates, legumes, spices.' },
                    { num: '02', title: 'We Ship & Check', desc: 'Our Egypt-based team handles customs clearance and shipping, quality-checking every shipment.' },
                    { num: '03', title: 'We Deliver', desc: 'Straight to your warehouse or institution on the agreed date.' }
                ],
                note: 'Every shipment is quality-inspected before delivery'
            },
            benefits: {
                badge: 'Why VitaXport?',
                title: 'Working With Us Means',
                items: [
                    { icon: '⏱️', title: 'Save Time & Effort', desc: 'We handle everything from import to delivery. You focus on your business.' },
                    { icon: '🛡️', title: 'Reduce Risk', desc: 'Guaranteed quality with strict checks on every shipment. You only receive goods that meet specs.' },
                    { icon: '🌍', title: 'More Options', desc: 'Global products, not just local stock. Get items that compete with top international brands.' }
                ]
            },
            testimonials: {
                badge: 'Trusted by Partners',
                title: 'They Had the Same Problem',
                highlight: 'Here\'s Their Solution',
                items: [
                    { name: 'Ahmed Eid', role: 'Wholesaler — Gaza', content: 'We had constant supply issues. From the first shipment with VitaXport, everything changed. Consistent quality, on-time delivery. We haven\'t looked for another supplier since.' },
                    { name: 'Laila Hassan', role: 'Procurement Manager — Relief Org', content: 'Professional team, transparent communication. VitaXport saved us so much time and effort finding reliable suppliers. I recommend them to every organization.' },
                    { name: 'Khaled Youssef', role: 'Branch Manager — Gaza', content: 'Their products compete with top global brands. We\'ve worked with them for 3 years without a single issue. Commitment, timing, and quality — they deliver on all three.' }
                ]
            },
            plan: {
                badge: 'The Plan',
                title: 'Get Started',
                highlight: 'In 3 Simple Steps',
                steps: [
                    { icon: '💬', title: 'Contact Us', desc: 'WhatsApp or the form below — whatever works for you' },
                    { icon: '📋', title: 'Tell Us Your Needs', desc: 'Products, quantity, timeline' },
                    { icon: '🚀', title: 'We Start Supplying', desc: 'We confirm quality and delivery date before we begin' }
                ],
                cta: 'Start Now'
            },
            comparison: {
                badge: 'Thinking of Waiting Longer?',
                title: 'VitaXport vs',
                highlight: 'DIY & Unreliable Suppliers',
                rows: [
                    { label: 'Consistent Quality', us: true, them: false },
                    { label: 'On-Time Delivery', us: true, them: false },
                    { label: 'Wide Product Selection', us: true, them: false },
                    { label: 'Full Transparency', us: true, them: false },
                    { label: 'Replacement or Refund Guarantee', us: true, them: false }
                ],
                footer: 'The difference is clear. Don\'t risk your reputation.'
            },
            urgency: {
                badge: 'Don\'t Wait',
                title: 'Why Start',
                highlight: 'Now?',
                reasons: [
                    'Shipping seasons change every month — rates are rising',
                    'We have limited monthly capacity',
                    'Every month of delay = lost sales and customer trust'
                ],
                cta: 'Book Your Free Consultation',
                cta_sub: 'No commitment — just a conversation'
            },
            faq: {
                badge: 'Questions You Might Have',
                title: 'Clear',
                highlight: 'Answers',
                items: [
                    { q: 'How do I know the quality is good before I receive it?', a: 'We inspect every shipment before it leaves the origin country and send you a quality report. If the product doesn\'t meet specs, you can replace or return it.' },
                    { q: 'What are the payment terms?', a: 'We offer flexible payment options based on your business needs. We\'ll discuss them in our first call and choose what works best.' },
                    { q: 'How long does delivery take from order?', a: 'Depending on the product and quantity, most shipments arrive within 7-14 business days from confirmation. We tell you the exact timeline before starting.' },
                    { q: 'Do you work with charities and NGOs?', a: 'Yes — this is a core part of our mission. We provide custom solutions for organizations supporting families in Gaza with high-quality food.' },
                    { q: 'What if my shipment is delayed or not as expected?', a: 'We guarantee the product meets the agreed specs. If there\'s a delay or quality issue, we take responsibility and make it right.' }
                ]
            },
            final_cta: {
                badge: 'Last Step',
                title: 'Ready for a Better Supply Experience?',
                desc: 'Don\'t wait until your business is disrupted. Contact us today and our team will respond within 24 hours.',
                guarantee: 'Not satisfied with quality? We\'ll replace the product or refund you in full.',
                cta_whatsapp: 'Contact Us on WhatsApp',
                cta_form: 'Send Your Inquiry',
                phone: '+970 59 999 4455'
            },
            contact: {
                title: 'Send Us',
                highlight: 'Your Inquiry',
                desc: 'Fill the form and our team will respond within 24 hours.',
                form: {
                    name: 'Full Name',
                    name_placeholder: 'Example: Ahmed Mohamed',
                    email: 'Email',
                    email_placeholder: 'name@example.com',
                    message: 'How can we help?',
                    message_placeholder: 'Tell us about your needs...',
                    submit: 'Send'
                },
                info: {
                    offices: 'Our Offices',
                    offices_desc: 'Gaza — Palestine | Cairo — Egypt',
                    email: 'Email',
                    phone: 'Phone',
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
                about: 'The leading company in importing and supplying food materials to the Gaza Strip, committed to quality, transparency, and resilience for our families.',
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
