(function () {
  "use strict";

  const serviceCategories = {
    content: {
      title: "تولید محتوا",
      image: "media/service-content.webp",
      alt: "تولید و آماده‌سازی محتوای تصویری",
      caption: "از ایده تا روایت",
      summary: "از برنامه‌ریزی و روایت تا تولید و آماده‌سازی انتشار؛ محتوا را به هدف ارتباطی کسب‌وکار وصل می‌کنیم.",
      services: [
        { id: "website-content", label: "محتوای وب‌سایت", kicker: "CONTENT / WEB", title: "حرفه‌ات را<br><em>روشن و درست روایت کن.</em>", description: "متن صفحه‌های سایت را بر پایهٔ نیاز مخاطب و مسیر واقعی کسب‌وکارت می‌نویسیم؛ از معرفی خدمات تا صفحهٔ فرود کمپین.", deliverables: ["ساختار و نقشهٔ محتوا", "متن صفحه‌های اصلی و خدمات", "عنوان‌ها و دعوت به اقدام", "ویرایش و آماده‌سازی انتشار"], outcome: "بازدیدکننده راحت‌تر بفهمد چه می‌کنی و قدم بعدی چیست." },
        { id: "social-content", label: "شبکه‌های اجتماعی", kicker: "CONTENT / SOCIAL", title: "حضور پیوسته،<br><em>با حرفی برای گفتن.</em>", description: "برای شبکه‌های اجتماعی کسب‌وکار، موضوع و قالب محتوایی مشخص می‌کنیم تا هر پست به یک صدای منسجم تعلق داشته باشد.", deliverables: ["ستون‌های محتوایی و تقویم", "ایده و متن پست‌ها", "سناریوی ریلز و استوری", "راهنمای لحن و انتشار"], outcome: "یک برنامهٔ محتوایی منظم که تولید و انتشار را ساده‌تر می‌کند." },
        { id: "video-content", label: "ویدئو و یوتیوب", kicker: "CONTENT / VIDEO", title: "ایده را به<br><em>تصویرِ ماندگار تبدیل کن.</em>", description: "از انتخاب زاویهٔ روایت تا سناریو و تدوین، برای ویدئوهای کوتاه و محتوای کانال مسیر تولید می‌چینیم.", deliverables: ["ایده‌پردازی و سناریو", "ساختار ویدئو و شات‌لیست", "تدوین و آماده‌سازی نسخه‌ها", "عنوان و متن همراه انتشار"], outcome: "ویدئویی آمادهٔ انتشار با شروع گیرا و پیام مشخص." }
      ]
    },
    development: {
      title: "طراحی و توسعه",
      image: "media/service-web.webp",
      alt: "طراحی محصول دیجیتال روی نمایشگر لپ‌تاپ",
      caption: "ساخت برای استفادهٔ واقعی",
      summary: "وب‌سایت، نرم‌افزار و اتصال ابزارها را از نیاز واقعی شروع می‌کنیم و تا تحویل قابل استفاده پیش می‌بریم.",
      services: [
        { id: "websites", label: "وب‌سایت و فروشگاه", kicker: "DESIGN / WEB", title: "فضای دیجیتال تو،<br><em>برای آدم‌های واقعی.</em>", description: "وب‌سایت و فروشگاه را از ساختار و تجربهٔ کاربر تا پیاده‌سازی واکنش‌گرا طراحی می‌کنیم.", deliverables: ["معماری صفحه‌ها و مسیر کاربر", "طراحی رابط و پیاده‌سازی", "نمایش درست روی موبایل و دسکتاپ", "آماده‌سازی برای محتوا و جست‌وجو"], outcome: "وب‌سایتی روشن و قابل استفاده که مسیر ارتباط یا خرید را کوتاه می‌کند." },
        { id: "software", label: "نرم‌افزار و پنل", kicker: "DESIGN / SOFTWARE", title: "ابزاری که<br><em>با کار تو جور است.</em>", description: "برای فرایندهایی که ابزار آماده جواب نمی‌دهد، پنل و نرم‌افزار تحت وب را متناسب با نقش‌ها و نیازهای روزمره می‌سازیم.", deliverables: ["تعریف نقش‌ها و نیازها", "طراحی گردش‌کار و رابط", "پیاده‌سازی پنل تحت وب", "اتصال به سرویس‌ها و داده‌ها"], outcome: "یک ابزار متمرکز برای انجام کارهای مشخص و پیگیری وضعیت آن‌ها." },
        { id: "apps-integrations", label: "اپلیکیشن و یکپارچه‌سازی", kicker: "DESIGN / CONNECT", title: "سرویس‌ها را<br><em>به هم متصل کن.</em>", description: "اپلیکیشن و اتصال میان ابزارها را بر اساس سناریوی استفاده و داده‌هایی که باید جابه‌جا شوند طراحی و پیاده‌سازی می‌کنیم.", deliverables: ["تعریف سناریو و نیاز فنی", "طراحی تجربهٔ اپلیکیشن", "اتصال API و پایگاه داده", "مستندسازی و تحویل"], outcome: "تجربه‌ای پیوسته‌تر میان کاربر، اپلیکیشن و ابزارهای کسب‌وکار." },
        { id: "databases", label: "دیتابیس و API", kicker: "BUILD / DATA", title: "داده‌های پروژه را<br><em>منظم و در دسترس کن.</em>", description: "ساختار داده، دسترسی‌ها و رابط‌های برنامه‌نویسی را متناسب با نیاز محصول طراحی می‌کنیم تا اطلاعات قابل‌اعتماد و قابل‌استفاده بمانند.", deliverables: ["مدل‌سازی داده و روابط", "طراحی API و دسترسی‌ها", "اتصال سرویس و پایگاه داده", "مستندسازی ساختار"], outcome: "پایهٔ داده‌ای مرتب برای توسعه و نگهداری مطمئن‌تر محصول." },
        { id: "bots", label: "ربات‌های کاربردی", kicker: "BUILD / BOTS", title: "کارهای پرتکرار را<br><em>به ربات بسپار.</em>", description: "ربات‌های پیام‌رسان و ابزارهای سادهٔ تعاملی می‌سازیم تا دریافت درخواست، ارائهٔ اطلاعات یا پیگیری کارهای مشخص آسان‌تر شود.", deliverables: ["تعریف فرمان‌ها و سناریوها", "ساخت ربات پیام‌رسان", "اتصال به API یا پایگاه داده", "راهنمای مدیریت و تحویل"], outcome: "یک مسیر تعاملی ساده برای انجام کارهای مشخص و پرتکرار." }
      ]
    },
    automation: {
      title: "اتوماسیون و هوش مصنوعی",
      image: "media/service-automation.webp",
      alt: "نمونه‌ای از ابزارهای هوشمند و اتوماسیون",
      caption: "هوشمندی در جریان کار",
      summary: "دستیارهای هوشمند و جریان‌های کاری را با محدودهٔ روشن، دادهٔ معتبر و امکان نظارت انسانی طراحی می‌کنیم.",
      services: [
        { id: "ai-assistant", label: "دستیار پاسخ‌گو و سفارش‌گیر", kicker: "AI / ASSISTANT", title: "پاسخ‌گویی بهتر،<br><em>در زمان مناسب.</em>", description: "دستیار هوشمند را بر پایهٔ محتوای تأییدشده و مرزهای مشخص طراحی می‌کنیم تا پرسش‌های پرتکرار را پاسخ دهد، درخواست یا سفارش را ثبت کند و موارد لازم را ارجاع دهد.", deliverables: ["تعریف دامنه و منابع پاسخ", "طراحی گفت‌وگو و لحن", "ثبت درخواست یا سفارش", "مسیر ارجاع به نیروی انسانی"], outcome: "پاسخ‌های یکدست‌تر و راهی روشن برای ثبت و پیگیری درخواست‌ها." },
        { id: "workflows", label: "جریان‌های کاری", kicker: "AUTOMATION / FLOW", title: "قدم‌های تکراری را<br><em>خودکار پیش ببر.</em>", description: "فرم‌ها، اعلان‌ها و ابزارهای روزمره را به هم وصل می‌کنیم تا کارهای تکراری با خطای کمتر و پیگیری روشن‌تر انجام شوند.", deliverables: ["ترسیم فرایند فعلی", "طراحی قواعد و اتصال ابزارها", "اعلان و ثبت وضعیت خودکار", "ثبت خطا و مسیر رسیدگی"], outcome: "گردش‌کاری شفاف‌تر با کار دستی کمتر در مرحله‌های تکراری." },
        { id: "smart-business", label: "هوشمندسازی کسب‌وکار فیزیکی", kicker: "AUTOMATION / BUSINESS", title: "داده و عملیات را<br><em>هم‌مسیر کن.</em>", description: "برای فروشگاه‌ها، فضاهای خدماتی و کسب‌وکارهای حضوری، ابزارها و داده‌ها را به جریان عملیات پیوند می‌دهیم؛ با حفظ امکان نظارت و تصمیم انسانی.", deliverables: ["بررسی ابزارها و نقاط اتصال", "تعریف هشدار و پیگیری", "یکپارچه‌سازی داده‌ها", "داشبورد یا گزارش عملیاتی"], outcome: "دید بهتر نسبت به وضعیت کار و تصمیم‌گیری ساده‌تر در عملیات روزانه." }
      ]
    },
    growth: {
      title: "تبلیغات و رشد",
      image: "media/service-growth.webp",
      alt: "برنامه‌ریزی کمپین و رشد دیجیتال",
      caption: "از دیده‌شدن تا اقدام",
      summary: "جست‌وجو، معرفی و کمپین را در یک مسیر قابل پیگیری می‌چینیم تا مخاطب بداند قدم بعدی چیست.",
      services: [
        { id: "google-seo", label: "SEO گوگل", kicker: "GROW / GOOGLE", title: "در جست‌وجوی گوگل<br><em>دیده شو.</em>", description: "ساختار فنی و محتوای سایت را بررسی می‌کنیم و برای عبارت‌های مرتبط، مسیر بهبود مرحله‌ای می‌چینیم.", deliverables: ["بررسی فنی و محتوایی", "تحقیق عبارت‌های جست‌وجو", "نقشهٔ صفحه و محتوا", "گزارش و اولویت‌های بعدی"], outcome: "پایه‌ای منظم برای بهتر دیده‌شدن در جست‌وجوی مرتبط." },
        { id: "instagram-seo", label: "SEO اینستاگرام", kicker: "GROW / INSTAGRAM", title: "پروفایل را برای<br><em>پیدا شدن بساز.</em>", description: "نام، معرفی، محتوا و نشانه‌های موضوعی صفحه را منسجم می‌کنیم تا مخاطب مرتبط راحت‌تر حساب را پیدا و دنبال کند.", deliverables: ["بازبینی نام و معرفی صفحه", "راهبرد موضوع و واژه‌ها", "بهینه‌سازی قالب و کپشن", "برنامهٔ انتشار و ارزیابی"], outcome: "صفحه‌ای روشن‌تر برای کشف‌شدن و دنبال‌کردن محتوای مرتبط." },
        { id: "geo-ai", label: "GEO و هوش مصنوعی", kicker: "GROW / AI DISCOVERY", title: "دانشت را برای<br><em>پاسخ‌های تازه آماده کن.</em>", description: "محتوا و اطلاعات معتبر کسب‌وکار را ساختار می‌دهیم تا موتورهای پاسخ‌گو و ابزارهای هوش مصنوعی بتوانند موضوع و منبع را دقیق‌تر درک کنند.", deliverables: ["بررسی حضور و منابع برند", "ساختاردهی محتوای پاسخ‌محور", "هماهنگی اطلاعات کلیدی", "پایش و به‌روزرسانی محتوا"], outcome: "اطلاعات منسجم‌تر برای مسیرهای نوظهور جست‌وجو و پاسخ‌گویی." },
        { id: "campaigns", label: "تبلیغات و کمپین", kicker: "GROW / CAMPAIGN", title: "هر کمپین،<br><em>با هدف روشن.</em>", description: "برای تبلیغات دیجیتال، مخاطب، پیام و مقصد را مشخص می‌کنیم تا اجرای کمپین قابل‌سنجش و بهبودپذیر باشد.", deliverables: ["تعریف هدف و مخاطب", "طراحی پیام و صفحهٔ فرود", "چیدمان کانال و بودجه", "بررسی عملکرد و پیشنهاد بهبود"], outcome: "کمپینی با مسیر قابل‌ردیابی از پیام تا اقدام مخاطب." },
        { id: "social-outreach", label: "پیام‌رسانی در شبکه‌ها", kicker: "GROW / OUTREACH", title: "ارتباط را<br><em>به گفت‌وگو تبدیل کن.</em>", description: "برای معرفی خدمت و پیگیری ارتباط‌های کاری، پیام‌های روشن و متناسب با مخاطب طراحی می‌کنیم؛ با رعایت انتخاب و حریم مخاطبان.", deliverables: ["تعریف مخاطب و موقعیت ارتباط", "قالب پیام‌های کوتاه", "تنظیم روند پیگیری", "ثبت پاسخ‌ها و آموخته‌ها"], outcome: "گفت‌وگوی هدفمند و قابل‌پیگیری با مخاطبان مرتبط." }
      ]
    }
  };
  const portfolioGroups = [
    { key: "web", title: "وب‌سایت‌ها", image: "media/service-web.webp", alt: "محصول دیجیتال روی نمایشگر لپ‌تاپ", caption: "تجربه‌های وب و فروشگاه", accent: "#79cbd4", icon: "code", summary: "نه تجربهٔ وب زنده، از معرفی برند تا فروشگاه، پلتفرم و دموی تعاملی؛ هر پروژه با پیش‌نمایش، شرح کوتاه و پیوند مستقیم.", items: [
      { id: "brand-sites", label: "همهٔ وب‌سایت‌ها", image: "media/portfolio-brand-sites.webp", alt: "وب‌سایت معرفی معماری روی لپ‌تاپ در استودیو", accent: "#79cbd4", kicker: "PORTFOLIO / BRAND", title: "هویت کسب‌وکار،<br><em>در تجربهٔ وب.</em>", description: "پیش‌نمایش زنده، خلاصهٔ هر تجربه و پیوند مستقیم به سایت را در این گالری ببین.", deliverables: ["تصویر شاخص پروژه", "هدف و مسئلهٔ طراحی", "جزئیات تجربه و اجرا", "پیوند مشاهدهٔ سایت"], outcome: "هیچ پروژهٔ فرضی نمایش داده نمی‌شود؛ این چیدمان جایگاه آمادهٔ اثر واقعی است." },
      { id: "stores", label: "فروشگاه‌ها", image: "media/portfolio-stores.webp", alt: "فروشگاه آنلاین روی گوشی در کنار بسته‌بندی محصولات", accent: "#e4a267", kicker: "PORTFOLIO / COMMERCE", title: "مسیر خرید را<br><em>ساده و روشن کن.</em>", description: "فروشگاه و تجربه‌های خرید را با تصویر واقعی، توضیح مسیر کاربر و لینک مشاهدهٔ هر پروژه ببین.", deliverables: ["نمای فروشگاه", "ساختار دسته‌بندی", "مسیر انتخاب و خرید", "پیوند مشاهدهٔ پروژه"], outcome: "نمونهٔ واقعی بعد از دریافت اطلاعات صاحب سایت نمایش داده می‌شود." },
      { id: "web-products", label: "محصولات وب", image: "media/portfolio-web-products.webp", alt: "داشبورد محصول وب روی نمایشگر در استودیو", accent: "#b9a2f2", kicker: "PORTFOLIO / PRODUCT", title: "از ایده تا<br><em>محصول قابل استفاده.</em>", description: "پلتفرم‌های وب را همراه با بخش‌های مهم، تصویر صفحهٔ اصلی و پیوند مشاهدهٔ زنده معرفی می‌کنیم.", deliverables: ["تصویر رابط", "نقش‌ها و مسیر کاربر", "فناوری و قابلیت‌ها", "پیوند نسخهٔ زنده"], outcome: "این دسته هنوز نمونهٔ ثبت‌شده ندارد و با دریافت اثر تکمیل می‌شود." }
    ] },
    { key: "video", title: "ویدئوها", image: "media/hero-workbench.png", alt: "دوربین و ابزار تولید تصویر روی میز کار", caption: "از روایت تا تدوین", accent: "#ef9d7d", icon: "play", summary: "۳۶ ویدئو؛ ۲۰ نمونهٔ کوتاه، ۳ قاب افقی، ۷ روایت برند و لوگوموشن و ۶ لوپ پس‌زمینه، با نشان A.", items: [
      { id: "short-video", label: "ویدئوهای کوتاه", kicker: "PORTFOLIO / SHORT VIDEO", title: "روایت‌های کوتاه،<br><em>برای تماشا.</em>", description: "۲۰ ویدئوی کوتاه از مجموعه‌های هورآوید و Abedini AI را با پیش‌نمایش اختصاصی و پخش درون گالری ببین.", deliverables: ["۲۰ ویدئوی کوتاه", "پیش‌نمایش اختصاصی", "پخش مستقیم در گالری", "نشان تصویری Abedini AI"], outcome: "قاب هر ویدئو متناسب با نسبت تصویر اصلی آن نمایش داده می‌شود." },
      { id: "youtube", label: "نسخه‌های افقی", kicker: "PORTFOLIO / LANDSCAPE VIDEO", title: "تصویر گسترده،<br><em>روایت پیوسته.</em>", description: "سه نسخهٔ افقی برای نمایش روی قاب‌های عریض؛ با پخش مستقیم و حفظ نسبت تصویر اصلی.", deliverables: ["سه ویدئوی افقی", "قاب اصلی ۱۶:۹", "صدای اصلی", "نشان تصویری Abedini AI"], outcome: "نسخهٔ افقی هر اثر در کنار روایت تصویری آن نمایش داده می‌شود." },
      { id: "campaign-film", label: "روایت و لوگوموشن", kicker: "PORTFOLIO / BRAND FILM", title: "هویت برند را<br><em>به حرکت درآور.</em>", description: "هفت نمونه از روایت برند، فیلم معرفی و لوگوموشن؛ از ورود به بازار سرمایه تا تازه‌ترین روایت زیباکس و لوگوموشن Asadi Express.", deliverables: ["روایت برند", "فیلم معرفی", "لوگوموشن", "پخش مستقیم در گالری"], outcome: "روایت‌های برند با قاب و نسبت تصویر اصلی در گالری پخش می‌شوند." },
      { id: "background-loop", label: "لوپ‌های پس‌زمینه", kicker: "PORTFOLIO / BACKGROUND LOOPS", title: "حرکت پیوسته،<br><em>برای پس‌زمینه.</em>", description: "نمونه‌های کوتاه ویدیویی برای پس‌زمینهٔ وب‌سایت، پنل و تجربه‌های دیجیتال؛ با حرکت و رنگ متناسب با هویت هر برند.", deliverables: ["نمونه‌های لوپ تصویری", "بهینه‌سازی برای وب", "هماهنگی با هویت بصری برند", "آمادهٔ استفاده در پس‌زمینه"], outcome: "با طراحی ریتم و نقطهٔ اتصال، تکرار تصویر تا حد امکان طبیعی و کم‌جلب‌توجه می‌شود." }
    ] },
    { key: "content", title: "محتوا و روایت", image: "media/service-content.webp", alt: "دفتر و تصاویر تولید محتوا روی میز", caption: "محتوای قابل مشاهده", accent: "#d6c477", icon: "note", initialItem: "editorial", summary: "دو گالری محتوایی زنده از خبرهای زیبایی لنا بحری و اتاق خبر MG FitClub.", items: [
      { id: "social", label: "شبکه‌های اجتماعی", kicker: "PORTFOLIO / SOCIAL", title: "یک صدای منسجم،<br><em>در چند قالب.</em>", description: "نمونهٔ محتوا، قالب انتشار و نقش هر بخش را کنار هم می‌چینیم تا سهم کار و شکل خروجی روشن باشد.", deliverables: ["نمونهٔ تصویری", "قالب انتشار", "نقش در تولید", "پیوند یا بستر انتشار"], outcome: "آثار واقعی این دسته بعد از دریافت از صاحب سایت اضافه می‌شوند." },
      { id: "campaign-content", label: "محتوای کمپین", kicker: "PORTFOLIO / CAMPAIGN", title: "از پیام تا<br><em>مجموعهٔ محتوا.</em>", description: "قاب هر کمپین برای کنار هم دیدن پیام، قالب‌ها و خروجی‌های تولیدشده آماده است.", deliverables: ["هدف ارتباطی", "ایدهٔ محوری", "نمونهٔ قالب‌ها", "خروجی‌های منتشرشده"], outcome: "در این نسخه، نمونهٔ فرضی به‌جای اثر واقعی نشان داده نمی‌شود." },
      { id: "editorial", label: "روایت و متن", kicker: "PORTFOLIO / EDITORIAL", title: "حرف اصلی را<br><em>شفاف بیان کن.</em>", description: "دو نمونهٔ واقعی از انتشار محتوا را ببین: خبرهای زیبایی Lena Bahri و خبرها و راهنماهای ورزشی MG FitClub.", deliverables: ["نوع متن", "مخاطب و هدف", "نمونهٔ کوتاه", "پیوند یا تصویر خروجی"], outcome: "این بخش با انتخاب و تأیید نمونه‌ها کامل می‌شود." }
    ] },
    { key: "digital-tools", title: "ابزارهای دیجیتال", image: "media/service-automation.webp", alt: "بازوی رباتیک و تجهیزات هوشمند", caption: "ابزار و اتوماسیون", accent: "#b9a2f2", icon: "spark", summary: "پیش‌نمایش محصولات دیجیتال و اتوماسیون؛ از پنل پیامکی تا ابزارهای اختصاصی.", items: [
      { id: "automation-work", label: "اتوماسیون", kicker: "PORTFOLIO / AUTOMATION", title: "کار تکراری را<br><em>به جریان هوشمند بسپار.</em>", description: "پنل پیامکی ABEDINI AI را در شش نمای تصویری مرور کن و برای دیدن نسخهٔ آزمایشی وارد محیط محصول شو.", deliverables: ["داشبورد و مدیریت حساب‌ها", "صف انتشار ویدئو", "تنظیم کمپین پیامکی", "مقایسهٔ پلن‌ها"], outcome: "این پروژه نسخهٔ آزمایشی است؛ داده‌ها نمایشی‌اند و ارسال واقعی پیامک یا اتصال به API فعال نیست." },
      { id: "ai-work", label: "هوش مصنوعی", kicker: "PORTFOLIO / AI", title: "هوش مصنوعی،<br><em>در جای درست.</em>", description: "نمونه‌های هوش مصنوعی همراه با مسئله، مرز پاسخ و تجربهٔ استفاده معرفی می‌شوند.", deliverables: ["مسئلهٔ هدف", "مسیر استفاده", "منبع و مرز پاسخ", "خروجی تأییدشده"], outcome: "هیچ نتیجه یا قابلیت تأییدنشده‌ای ادعا نمی‌شود." },
      { id: "software-work", label: "نرم‌افزار و پنل", kicker: "PORTFOLIO / SOFTWARE", title: "ابزار متناسب با<br><em>نیاز روزمره.</em>", description: "قاب معرفی ابزارهای سفارشی آماده است تا تصویر، قابلیت‌ها و پیوند پروژهٔ واقعی در آن درج شود.", deliverables: ["نمای رابط", "سناریوی استفاده", "قابلیت‌های ساخته‌شده", "پیوند پروژه"], outcome: "برای تکمیل، تصویر و اطلاعات واقعی پروژه لازم است." }
    ] }
  ];

  const collaborationGroups = [
    { key: "process", title: "روند همکاری", image: "media/hero-workbench.png", alt: "میز کار خلاق با دفتر، دوربین و ابزار دیجیتال", caption: "یک مسیر روشن، قدم به قدم", accent: "#b9a2f2", icon: "steps", summary: "از شناخت نیاز تا تحویل، قدم بعدی روشن می‌ماند.", items: [
      { id: "discover", label: "شناخت", image: "media/collab-discover.webp", alt: "یادداشت‌ها و کارت‌های ایده روی میز در نور سبز", accent: "#63c79c", kicker: "STEP 01 / DISCOVER", title: "اول مسئله را<br><em>درست می‌شناسیم.</em>", description: "هدف، مخاطب، ابزارهای موجود و محدودیت‌های پروژه را مرور می‌کنیم تا نقطهٔ شروع دقیق باشد.", deliverables: ["هدف پروژه", "مخاطب اصلی", "محدودیت‌ها و نیازها", "معیار موفقیت"], outcome: "با تعریف مسئله، محدوده و مسیر اجرا روشن می‌شود." },
      { id: "direction", label: "طرح مسیر", image: "media/collab-direction.webp", alt: "نقشهٔ برنامه‌ریزی و خط‌کشی مسیر در نور رز", accent: "#e586a4", kicker: "STEP 02 / DIRECTION", title: "راه‌حل و محدوده را<br><em>با هم روشن می‌کنیم.</em>", description: "پیشنهاد اجرا، خروجی‌ها، زمان‌بندی و مسئولیت‌ها را متناسب با مسئله مشخص می‌کنیم.", deliverables: ["راهکار پیشنهادی", "محدودهٔ کار", "زمان‌بندی و گام‌ها", "مسئولیت‌ها"], outcome: "پیش از اجرا، تصویر مشترکی از خروجی داریم." },
      { id: "build-review", label: "ساخت و بازبینی", image: "media/collab-build-review.webp", alt: "دست‌ها در حال بازبینی نمونهٔ اولیهٔ محصول دیجیتال", accent: "#789bef", kicker: "STEP 03 / BUILD", title: "کار را می‌سازیم،<br><em>بازخورد می‌گیریم.</em>", description: "اجرا را در گام‌های قابل‌مشاهده پیش می‌بریم تا بازبینی و اصلاح به‌موقع انجام شود.", deliverables: ["تحویل‌های مرحله‌ای", "بازبینی مشترک", "اصلاح بر پایهٔ بازخورد", "ثبت تصمیم‌ها"], outcome: "روند کار قابل پیگیری می‌ماند و تغییرها دیده می‌شوند." },
      { id: "handover", label: "تحویل و ادامه", image: "media/collab-handover.webp", alt: "جعبهٔ آمادهٔ تحویل و دفترچهٔ راهنما با نور لیمویی", accent: "#cbd85b", kicker: "STEP 04 / HANDOVER", title: "خروجی را آمادهٔ<br><em>استفاده تحویل می‌دهیم.</em>", description: "نسخهٔ نهایی، راهنمای لازم و قدم‌های بعدی را با هم مرور می‌کنیم.", deliverables: ["تحویل خروجی", "راهنمای استفاده", "جمع‌بندی موارد باز", "پیشنهاد گام بعد"], outcome: "پروژه با خروجی قابل استفاده و مسیر ادامه جمع‌بندی می‌شود." }
    ] },
    { key: "about", title: "دربارهٔ من", image: "media/about/portrait-main.jpg", alt: "پرترهٔ آرمان عابدینی در فضایی گرم", caption: "برنامه‌نویسی، طراحی و هوش مصنوعی", accent: "#d79670", icon: "spark", summary: "مسیرم از ساخت نخستین فروشگاه اینترنتی شروع شد و با برنامه‌نویسی، طراحی و هوش مصنوعی ادامه دارد.", items: [
      { id: "profile-story", label: "داستان من", image: "media/about/portrait-main.jpg", alt: "پرترهٔ آرمان عابدینی", accent: "#e0a477", kicker: "ABOUT / ARMAN ABEDINI", title: "از نخستین فروشگاه<br><em>تا ساختن راه‌حل‌های هوشمند.</em>", description: "من آرمان عابدینی‌ام؛ متولد تیر ۱۳۷۳ در شیراز. مسیر حرفه‌ای‌ام را در ۱۸سالگی با ساخت اولین فروشگاه اینترنتی آغاز کردم. امروز علاقه‌ام به برنامه‌نویسی، طراحی و هوش مصنوعی را در ساختن تجربه‌هایی به هم می‌رسانم که برای استفادهٔ واقعی طراحی می‌شوند.", deliverables: ["تیر ۱۳۷۳ · تولد در شیراز", "۱۳۹۱ · نخستین فروشگاه اینترنتی", "۱۳۹۴ · نرم‌افزار حسابداری پاندا", "۱۳۹۶ · تأسیس شرکت سهامی خاص"], outcome: "از ایده تا اجرا، ساختن چیزهای کاربردی همچنان نیروی محرک من است.", profileView: "story" },
      { id: "profile-resume", label: "رزومه", image: "media/about/look-classic.jpg", alt: "نمای منتخب از کاراکترشیت آرمان عابدینی", accent: "#78c5c2", kicker: "CAREER / SELECTED EXPERIENCE", title: "هر تجربه، بخشی از<br><em>مسیر ساختن من است.</em>", description: "برنامه‌نویسی و طراحی محور مسیر من بوده‌اند؛ تجربه‌های دیگر هم نگاه عملی‌ام به فناوری و کسب‌وکار را شکل داده‌اند.", deliverables: ["۱۳۹۱ · فروشگاه اینترنتی", "۱۳۹۴ · حسابداری پاندا", "۱۳۹۶ · آرمان گستر مدرن ساپرا", "گواهی برنامه‌نویسی · آکادمی استرالیا"], outcome: "تعمیر سخت‌افزار، آموزش بازارهای مالی و مدیریت پروژه‌ای حساب نیز بخشی از تجربهٔ من‌اند.", profileView: "resume" },
      { id: "profile-gallery", label: "گالری و سند", image: "media/about/look-profile.jpg", alt: "نمای نیم‌رخ از کاراکترشیت آرمان عابدینی", accent: "#c48678", kicker: "ARCHIVE / PORTRAITS & RECORD", title: "چند قاب از مسیر،<br><em>یک روایت شخصی.</em>", description: "پرتره‌ها و نماهای منتخب از کاراکترشیت، همراه با جای نگهداری عکس اصل آگهی تأسیس شرکت.", deliverables: ["پرترهٔ شخصی", "سه نمای منتخب از کاراکترشیت", "جایگاه تصویر خام روزنامه", "تماس مستقیم با آرمان"], outcome: "تصویر آگهی پس از دریافت نسخهٔ اصل و بدون بازنویسی متن به گالری افزوده می‌شود.", profileView: "gallery" }
    ] },
    { key: "start", title: "شروع پروژه", image: "media/service-growth.webp", alt: "طرح و نمودار رشد روی میز کار", caption: "قدم بعدی را مشخص کنیم", accent: "#d6c477", icon: "arrow", summary: "برای شروع، هدف و نیاز پروژه را کوتاه و روشن تعریف می‌کنیم.", items: [
      { id: "content-brief", label: "محتوا", image: "media/collab-content-brief.webp", alt: "استوری‌بورد و ضبط‌صوت روی میز تدوین", accent: "#e46c58", kicker: "START / CONTENT", title: "محتوای موردنیاز را<br><em>با هدف شروع کن.</em>", description: "موضوع، مخاطب و محل انتشار را مشخص می‌کنیم تا قالب و مسیر تولید محتوا روشن شود.", deliverables: ["هدف ارتباط", "مخاطب اصلی", "قالب و کانال", "زمان موردنیاز"], outcome: "یک شرح کوتاه از نیاز، گفت‌وگوی اول را متمرکز می‌کند." },
      { id: "digital-brief", label: "وب و نرم‌افزار", image: "media/collab-digital-brief.webp", alt: "تبلت با شبکهٔ هندسی و خط‌کش در نور آبی", accent: "#4c7acc", kicker: "START / DIGITAL", title: "کاری که باید انجام شود<br><em>توصیف کن.</em>", description: "کاربر، نیاز و فرایندی را که باید بهتر شود شرح می‌دهیم؛ بعد محدودهٔ مناسب را پیدا می‌کنیم.", deliverables: ["کاربر و نیاز", "مسیر فعلی", "قابلیت‌های اصلی", "ابزارهای موجود"], outcome: "با چند نمونه از کار روزمره، مسئلهٔ فنی بهتر مشخص می‌شود." },
      { id: "automation-brief", label: "هوشمندسازی", image: "media/collab-automation-brief.webp", alt: "سازوکار دقیق و حسگرهای صنعتی در نور سبز", accent: "#a0c957", kicker: "START / AUTOMATION", title: "از کار تکراری<br><em>یک نمونه بیاور.</em>", description: "گام‌های تکراری، ابزارهای درگیر و استثناها را مرور می‌کنیم تا محل مناسب خودکارسازی پیدا شود.", deliverables: ["مراحل تکراری", "ابزارهای فعلی", "نقاط خطا یا انتظار", "مرزهای تصمیم"], outcome: "یک نمونهٔ واقعی از فرایند، نقطهٔ شروع خوبی است." },
      { id: "growth-brief", label: "رشد و تبلیغات", image: "media/collab-growth-brief.webp", alt: "میز برنامه‌ریزی رشد با کارت‌های رنگی در نور بنفش", accent: "#bd75e0", kicker: "START / GROWTH", title: "هدف رشد را<br><em>قابل سنجش تعریف کن.</em>", description: "هدف کمپین، مخاطب و مسیر اقدام را مرور می‌کنیم تا نوع اجرای مناسب مشخص شود.", deliverables: ["هدف و شاخص", "مخاطب", "کانال‌های موجود", "زمان اجرا"], outcome: "هدف روشن کمک می‌کند نتیجهٔ کار درست ارزیابی شود." }
    ] },
    { key: "questions", title: "پیش از شروع", image: "media/service-web.webp", alt: "فضای دیجیتال آمادهٔ بررسی روی لپ‌تاپ", caption: "چند پاسخ برای شروع", accent: "#79cbd4", icon: "note", summary: "اطلاعات اولیه کمک می‌کند پیشنهاد همکاری دقیق‌تر باشد.", items: [
      { id: "prepare", label: "چه چیزی آماده کنم؟", image: "media/collab-prepare.webp", alt: "دفترچه و پوشهٔ مرتب برای آماده‌سازی گفت‌وگوی اول", accent: "#d7d768", kicker: "BEFORE WE START / INPUT", title: "با چند نکتهٔ ساده<br><em>شروع کنیم.</em>", description: "شرح کوتاه از هدف، مخاطب، زمان دلخواه و نمونه‌هایی که دوست داری، برای گفت‌وگوی اول کافی است.", deliverables: ["هدف یا مسئله", "مخاطب و بازار", "زمان موردنظر", "نمونهٔ الهام‌بخش"], outcome: "اگر همهٔ جزئیات آماده نیست، مسئلهٔ اصلی را توضیح بده." },
      { id: "scope", label: "محدوده چگونه است؟", image: "media/collab-scope.webp", alt: "نقشهٔ فنی با مرزبندی صورتی و خط‌کش", accent: "#e35baa", kicker: "BEFORE WE START / SCOPE", title: "محدوده را با هم<br><em>تعریف می‌کنیم.</em>", description: "پس از شناخت نیاز، بخش‌های کار، خروجی‌ها و وابستگی‌ها را مشخص می‌کنیم.", deliverables: ["خروجی‌های موردنیاز", "موارد خارج از محدوده", "وابستگی‌های پروژه", "نحوهٔ بازبینی"], outcome: "محدودهٔ روشن کمک می‌کند زمان و مسئولیت‌ها دقیق‌تر شوند." },
      { id: "contact-route", label: "تماس مستقیم", image: "media/collab-contact-route.webp", alt: "تلفن آمادهٔ تماس کنار میز کار", accent: "#5eabd6", kicker: "CONTACT / DIRECT", title: "گفت‌وگو را<br><em>مستقیم شروع کنیم.</em>", description: "برای گفت‌وگو دربارهٔ نیاز پروژه و هماهنگی قدم اول، با آرمان عابدینی تماس بگیر: ۰۹۱۷۴۹۲۲۶۷۷.", deliverables: ["تماس مستقیم با آرمان", "شرح کوتاه نیاز پروژه", "هماهنگی گفت‌وگوی اول", "بررسی قدم بعد"], outcome: "شمارهٔ تماس در دسترس است؛ ایمیل و واتساپ عمومی هنوز ثبت نشده‌اند." }
    ] }
  ];

  const explorers = {
    home: {
      label: "WELCOME / ABEDINI AI",
      navLabel: "شروع",
      actionHref: "#services",
      actionLabel: "دیدن خدمات",
      initial: "content",
      fields: [
        {
          key: "content", title: "تولید محتوا", image: "media/service-content.webp", alt: "تولید و آماده‌سازی محتوای دیجیتال",
          caption: "از ایده تا روایت", summary: "محتوا و روایت را به یک مسیر روشن برای ارتباط با مخاطب تبدیل می‌کنیم.", accent: "#ef9d7d", icon: "note",
          items: [
            { id: "brand-story", label: "روایت برند", image: "media/home-brand-story.webp", alt: "چیدمان کاغذ و فرم‌های شیشه‌ای برای ساخت روایت برند", accent: "#f26b83", kicker: "START / STORY", title: "حرف برندت را<br><em>روشن و ماندگار بگو.</em>", description: "از شناخت مخاطب تا انتخاب پیام و لحن، برای روایت منسجم برند مسیر می‌چینیم.", deliverables: ["شناخت مخاطب و هدف", "تعریف پیام و لحن", "ساختار محتوا", "راهنمای اجرا"], outcome: "مخاطب بهتر می‌فهمد چه چیزی را ارائه می‌کنی." },
            { id: "video-social", label: "ویدئو و شبکه", image: "media/home-video-social.webp", alt: "تلفن و میکروفن در استودیوی ضبط محتوای اجتماعی", accent: "#45cde0", kicker: "START / VIDEO", title: "ایده‌ات را<br><em>به تصویر تبدیل کن.</em>", description: "برای ویدئو و محتوای شبکه‌های اجتماعی، از ایده‌پردازی و سناریو تا آماده‌سازی انتشار پیش می‌رویم.", deliverables: ["ایده و سناریو", "تقویم محتوایی", "شات‌لیست و روایت", "نسخه‌های آمادهٔ انتشار"], outcome: "تولید و انتشار محتوا با پیام و ریتم مشخص پیش می‌رود." }
          ]
        },
        {
          key: "digital", title: "طراحی و توسعه", image: "media/service-web.webp", alt: "طراحی محصول دیجیتال روی نمایشگر لپ‌تاپ",
          caption: "ساخت برای استفادهٔ واقعی", summary: "وب‌سایت و ابزار دیجیتال را از نیاز واقعی شروع می‌کنیم و تا تحویل پیش می‌بریم.", accent: "#79cbd4", icon: "code",
          items: [
            { id: "digital-site", label: "وب‌سایت", kicker: "START / WEB", title: "حضور دیجیتال،<br><em>برای آدم‌های واقعی.</em>", description: "وب‌سایت را بر پایهٔ هدف، محتوا و مسیر کاربر طراحی و پیاده‌سازی می‌کنیم.", deliverables: ["ساختار صفحه‌ها", "طراحی رابط", "پیاده‌سازی واکنش‌گرا", "آماده‌سازی انتشار"], outcome: "بازدیدکننده راه روشن‌تری برای شناخت و ارتباط پیدا می‌کند." },
            { id: "digital-product", label: "محصول دیجیتال", kicker: "START / PRODUCT", title: "ابزاری که<br><em>با کار تو جور است.</em>", description: "برای فرایندهای مشخص، پنل و ابزارهای تحت وب متناسب با نیاز کسب‌وکار می‌سازیم.", deliverables: ["تعریف نیاز و نقش‌ها", "طراحی گردش‌کار", "ساخت ابزار تحت وب", "تحویل و مستندسازی"], outcome: "کارهای روزمره در یک مسیر متمرکزتر انجام می‌شوند." }
          ]
        },
        {
          key: "intelligence", title: "هوش مصنوعی", image: "media/service-automation.webp", alt: "بازوی رباتیک در فضای کار صنعتی",
          caption: "هوشمندتر و پیوسته‌تر", summary: "هوش مصنوعی را به نیاز و فرایندهای واقعی کسب‌وکار وصل می‌کنیم.", accent: "#b9a2f2", icon: "spark",
          items: [
            { id: "smart-assistant", label: "دستیار هوشمند", kicker: "START / AI", title: "پاسخ‌گویی بهتر،<br><em>در زمان مناسب.</em>", description: "دستیار را بر پایهٔ منابع تأییدشده و مرزهای روشن طراحی می‌کنیم تا پرسش‌ها درست پاسخ بگیرند یا ارجاع شوند.", deliverables: ["تعریف نیاز و مرزها", "آماده‌سازی منبع دانش", "طراحی مسیر پاسخ", "بازبینی نمونه‌ها"], outcome: "درخواست‌ها به پاسخ یا مسیر پیگیری مناسب می‌رسند." },
            { id: "smart-workflow", label: "اتوماسیون کارها", kicker: "START / AUTOMATION", title: "کارهای تکراری را<br><em>به جریان بسپار.</em>", description: "گام‌های تکراری را شناسایی می‌کنیم و ابزارها را طوری به هم وصل می‌کنیم که کارها روان‌تر جلو بروند.", deliverables: ["نقشهٔ فرایند", "تعریف نقاط اتصال", "ساخت گردش‌کار", "آزمایش و مستندسازی"], outcome: "اجرای کارهای مشخص، منظم‌تر و قابل پیگیری می‌شود." }
          ]
        },
        {
          key: "growth", title: "رشد دیجیتال", image: "media/service-growth.webp", alt: "ابزارهای برنامه‌ریزی و تحلیل برای رشد دیجیتال",
          caption: "دیده‌شدن با برنامه", summary: "برای دیده‌شدن و جذب مخاطب، محتوا و ابزارهای دیجیتال را هم‌مسیر می‌کنیم.", accent: "#d6c477", icon: "chart",
          items: [
            { id: "growth-search", label: "جست‌وجو و دیده‌شدن", kicker: "START / DISCOVERY", title: "مخاطب تو را<br><em>راحت‌تر پیدا کند.</em>", description: "ساختار و محتوای دیجیتال را برای پاسخ‌دادن به نیاز مخاطب و دیده‌شدن بهتر سامان می‌دهیم.", deliverables: ["بررسی وضعیت محتوا", "ساختار موضوعی", "بهبود صفحه‌ها", "معیارهای پیگیری"], outcome: "مسیر دیده‌شدن و ارزیابی پیشرفت، روشن‌تر می‌شود." },
            { id: "growth-campaign", label: "کمپین و محتوا", kicker: "START / CAMPAIGN", title: "هر محتوا را<br><em>به هدفی وصل کن.</em>", description: "برای کمپین‌ها، پیام و قالب محتوا را با هدف ارتباطی و مسیر اقدام مخاطب هماهنگ می‌کنیم.", deliverables: ["تعریف هدف کمپین", "پیام و ایدهٔ محوری", "قالب و برنامهٔ انتشار", "بررسی نتیجه"], outcome: "هر خروجی نقشی مشخص در ارتباط با مخاطب دارد." }
          ]
        }
      ]
    },
    services: {
      label: "WHAT I BUILD",
      navLabel: "خدمات",
      actionHref: "#work",
      actionLabel: "دیدن نمونه‌کارها",
      initial: "automation",
      fields: Object.keys(serviceCategories).map(function (key) {
        const category = serviceCategories[key];
        return {
          key: key, title: category.title, image: category.image, alt: category.alt, caption: category.caption,
          summary: category.summary, accent: ({content:"#ef9d7d",development:"#79cbd4",automation:"#b9a2f2",growth:"#d6c477"})[key],
          icon: ({content:"note",development:"code",automation:"spark",growth:"chart"})[key],
          items: category.services.map(function (service) {
            return { id: service.id, label: service.label, kicker: service.kicker, title: service.title, description: service.description, deliverables: service.deliverables, outcome: service.outcome };
          })
        };
      })
    },
    work: {
      label: "SELECTED WORK",
      navLabel: "نمونه‌کارها",
      actionHref: "#collaboration",
      actionLabel: "پیشنهاد یک پروژه",
      initial: "web",
      fields: portfolioGroups
    },
    collaboration: {
      label: "LET’S CONNECT",
      navLabel: "همکاری",
      actionHref: "#services",
      actionLabel: "مرور مسیرهای خدمات",
      initial: "process",
      fields: collaborationGroups
    }
  };

  const portfolioProjects = {
    web: [
      { id: "abedini-ai-shop", category: "web-products", title: "ABEDINI AI Shop — Persian Neon", domain: "AbediniAI.ir / Shop", image: "media/portfolio/sites/abedini-ai-shop.jpg", alt: "پیش‌نمایش تجربهٔ مد سه‌بعدی ABEDINI AI Shop", href: "/nemonesite/abedini-ai-shop/", action: "ورود به نسخهٔ آزمایشی", summary: "تجربهٔ تعاملی نمایش مد سه‌بعدی با هویت Persian Neon؛ نسخهٔ آزمایشی در حال توسعه و بدون فرایند خرید واقعی.", tags: ["مطالعهٔ شخصی", "در حال توسعه", "WebGL / Three.js"] },
      { id: "ari-ai-game-v724", category: "web-products", title: "ARI AI GAME — Infinite Tunnel · v8.00 CINEMA MILESTONE", domain: "AbediniAi.ir / ARI AI GAME · Web v8.00 · APK v8.00", image: "media/portfolio/sites/ari-ai-game-v724.png", alt: "پیش‌نمایش بازی سه‌بعدی ARI AI GAME با ربات پروازکننده در تونل نئونی", href: "/nemonesite/ari-ai-game-v724/", androidDownload: "/nemonesite/ari-ai-game-v724/download/ari-ai-game-v800-Android.apk", action: "دیدن صفحه و شروع بازی", summary: "بستهٔ v8.00 CINEMA MILESTONE با شش راندِ تازه: مدارِ ریتمیک، تنظیمات یک‌دکمه‌ای موبایل، HUD پنهان‌شونده، کریستال‌های بازطراحی‌شده، پنج موسیقی آفلاین و APK سازگار با نسخهٔ قبلی.", tags: ["بازی وب ۸٫۰۰", "APK اندروید ۸٫۰۰", "Three.js / WebGL"] },
      { id: "abedini-3d-objects", category: "brand-sites", title: "Abedini AI — 3D Objects", domain: "AbediniAi.ir / 3dObjects", image: "media/portfolio/sites/abedini-3d-objects.webp", alt: "پیش‌نمایش جهان سه‌بعدی تعاملی استودیوی عابدینی", href: "/nemonesite/3dObjects/", action: "ورود به تجربهٔ سه‌بعدی", summary: "استودیوی خلاق دوزبانه با پنج جهان سه‌بعدی؛ کاوش تعاملی، تغییر فرم با نگه‌داشتن دکمهٔ انرژی و راهنمای شروع پروژه.", tags: ["سه‌بعدی تعاملی", "فارسی و انگلیسی", "WebGL / Three.js"] },
      { id: "abedini-music-studio", category: "brand-sites", title: "Abedini Music Studio", domain: "AbediniAi.ir / Music Studio", image: "media/portfolio/sites/abedini-music-studio.png", alt: "پیش‌نمایش استودیوی سه‌بعدی موسیقی‌محور ABEDINI AI", href: "/nemonesite/abedini-music-studio/", action: "ورود به استودیوی موسیقی", summary: "استودیوی سه‌بعدی واکنش‌گرا به صدا با پرواز در تونلی بی‌پایان، هفت قطعهٔ ساخته‌شده، پخش زندهٔ موسیقی و نمای کلاسیک ذره‌ای.", tags: ["WebGL / Three.js", "تجربهٔ صوتی تعاملی", "استودیوی سه‌بعدی"] },
      { id: "balut", category: "brand-sites", title: "بلوط — راهنمای دیجیتال درخت زندگی", domain: "AbediniAi.ir / Balut", image: "media/portfolio/sites/balut.webp", alt: "پیش‌نمایش تجربهٔ فارسی بلوط، راهنمای دیجیتال درخت بلوط ایران", href: "/nemonesite/balut/", action: "ورود به تجربهٔ بلوط", summary: "راهنمای فارسی و تعاملی بلوط‌های ایران با هیروی ویدیویی، پنج فصل سینمایی، هفت مدیتیشن با فایل صوتی اختصاصی و کاوش ۳۱۲ گونه در شش دسته", tags: ["کاوش ۳۱۲ گونه", "مدیتیشن و PWA", "راهنمای دیجیتال"] },
      { id: "forma", category: "web-products", title: "FORMA — کت‌واک سه‌بعدی", domain: "AbediniAi.ir / FORMA", image: "media/portfolio/sites/forma.webp", alt: "پیش‌نمایش صحنهٔ کت‌واک سه‌بعدی تعاملی FORMA", href: "/nemonesite/forma/", action: "ورود به نمایش FORMA", summary: "دموی مستقل نمایش مد سه‌بعدی با شش مدل بدون چهره و هجده ست لباس و کفش؛ انتخاب مدل و پوشش، دوربین سینمایی و نورپردازی متحرک صحنه.", tags: ["دموی مستقل", "کت‌واک تعاملی", "WebGL / Three.js"] },
      { id: "mgfitclub", category: "web-products", title: "MG FitClub", domain: "MGfitclub.ir", image: "media/portfolio/sites/mgfitclub-home.webp", alt: "پیش‌نمایش صفحهٔ اصلی باشگاه بانوان MG FitClub", href: "https://mgfitclub.ir/", action: "مشاهدهٔ سایت", summary: "تجربهٔ دیجیتال باشگاه بانوان در شیراز؛ معرفی فضا، عضویت و رزرو، همراه با مجلهٔ ورزشی.", tags: ["باشگاه بانوان", "عضویت و رزرو", "مجله و خبر"] },
      { id: "lenabahri", category: "brand-sites", title: "Lena Bahri", domain: "LenaBahri.ir", image: "media/portfolio/sites/lena-home.webp", alt: "پیش‌نمایش وب‌سایت لنا بحری و خدمات آرایش دائم", href: "https://lenabahri.ir/", action: "مشاهدهٔ سایت", summary: "وب‌سایت برند زیبایی با معرفی خدمات و آموزش PMU، ویدئوهای نمونه‌کار و مسیر رزرو.", tags: ["برند زیبایی", "نمونه‌کار", "رزرو و آموزش"] },
      { id: "deihimi", category: "brand-sites", title: "Mr Deihimi Studio", domain: "Deihimi.ir", image: "media/portfolio/sites/deihimi-home.webp", alt: "پیش‌نمایش استودیوی دیجیتال Mr Deihimi", href: "https://deihimi.ir/", action: "مشاهدهٔ سایت", summary: "استودیوی دیجیتال با مسیر روشن برای انتخاب خدمت، دیدن پروژه‌ها و ثبت سفارش.", tags: ["استودیوی دیجیتال", "خدمات و پروژه‌ها", "ثبت سفارش"] },
      { id: "zandbazar", category: "stores", title: "بازرگانی زند", domain: "Zandbazar.ir", image: "media/portfolio/sites/zandbazar-home.webp", alt: "پیش‌نمایش کاتالوگ عمدهٔ بازرگانی زند", href: "https://zandbazar.ir/", action: "مشاهدهٔ سایت", summary: "کاتالوگ عمده با دسته‌بندی کالا، جست‌وجو، قیمت و حداقل سفارش مشخص و مسیر پشتیبانی.", tags: ["کاتالوگ عمده", "جست‌وجو و دسته‌بندی", "سفارش و پشتیبانی"] },
      { id: "bodyfa", category: "web-products", title: "Bodyfa", domain: "Bodyfa.ir", image: "media/portfolio/sites/bodyfa-home.webp", alt: "پیش‌نمایش پلتفرم دیجیتال Bodyfa برای باشگاه‌ها", href: "https://bodyfa.ir/", action: "مشاهدهٔ سایت", summary: "پلتفرم باشگاه‌ها با سایت اختصاصی، اپلیکیشن اعضا و پنل مدیریت.", tags: ["پلتفرم باشگاه", "سایت و اپ", "پنل مدیریت"] },
      { id: "arkav", category: "brand-sites", title: "ARKAV", domain: "Arkav.ir", image: "media/portfolio/sites/arkav-home.webp", alt: "پیش‌نمایش تجربهٔ سینمایی وب‌سایت Arkav", href: "https://arkav.ir/", action: "مشاهدهٔ سایت", summary: "تجربهٔ سینمایی دیجیتال برای معرفی وب، اپلیکیشن، اتوماسیون و هوش مصنوعی.", tags: ["تجربهٔ سینمایی", "وب و اپ", "اتوماسیون و AI"] },
      { id: "sarzamin-coffee", category: "stores", title: "سرزمین قهوه", domain: "SarzaminGhahve.ir", image: "media/portfolio/sites/sarzamin-coffee-home.webp", alt: "پیش‌نمایش تجربهٔ برند سرزمین قهوه", href: "https://sarzaminghahve.ir/", action: "مشاهدهٔ سایت", summary: "تجربهٔ برند قهوه از داستان دانه تا انتخاب و ساخت ترکیب دلخواه.", tags: ["روایت برند", "ترکیب‌ساز قهوه", "تجربهٔ خرید"] }
    ],
    video: [
      { id: "hooravid-01", category: "short-video", mode: "video", frame: "portrait", title: "هورآوید؛ همراه هدفمند", domain: "HOOR AVID / BRAND STORY 01", src: "media/portfolio/video/hooravid/hooravid-01.mp4", image: "media/portfolio/video/hooravid/hooravid-01.webp", alt: "پیش‌نمایش ویدئوی هورآوید؛ همراه هدفمند", duration: "۰۱:۳۴", summary: "روایت همراهی هدفمند · نسخهٔ عمودی", tags: ["هورآوید", "ویدئوی عمودی", "روایت برند"] },
      { id: "hooravid-02", category: "campaign-film", mode: "video", frame: "portrait", title: "ورود شرکت به بازار سرمایه", domain: "HOOR AVID / CAPITAL MARKET 02", src: "media/portfolio/video/hooravid/hooravid-02.mp4", image: "media/portfolio/video/hooravid/hooravid-02.webp", alt: "پیش‌نمایش ویدئوی ورود شرکت به بازار سرمایه", duration: "۰۱:۲۳", summary: "روایت ورود به بازار سرمایه", tags: ["هورآوید", "روایت برند", "بازار سرمایه"] },
      { id: "hooravid-03", category: "short-video", mode: "video", frame: "portrait", title: "هورآوید؛ هشت مسیر، یک همراه", domain: "HOOR AVID / EIGHT PATHS 03", src: "media/portfolio/video/hooravid/hooravid-03.mp4", image: "media/portfolio/video/hooravid/hooravid-03.webp", alt: "پیش‌نمایش ویدئوی هشت مسیر، یک همراه", duration: "۰۱:۰۰", summary: "معرفی هشت مسیر خدمات · نسخهٔ عمودی", tags: ["هورآوید", "معرفی خدمات", "ویدئوی عمودی"] },
      { id: "hooravid-04", category: "short-video", mode: "video", frame: "portrait", title: "مدیریت دارایی", domain: "HOOR AVID / ASSET MANAGEMENT 04", src: "media/portfolio/video/hooravid/hooravid-04.mp4", image: "media/portfolio/video/hooravid/hooravid-04.webp", alt: "پیش‌نمایش ویدئوی مدیریت دارایی هورآوید", duration: "۰۱:۰۰", summary: "روایت مدیریت دارایی · نسخهٔ عمودی", tags: ["هورآوید", "مدیریت دارایی", "ویدئوی عمودی"] },
      { id: "hooravid-05", category: "youtube", mode: "video", frame: "landscape", title: "خدمات هشت مسیر؛ نسخهٔ افقی", domain: "HOOR AVID / SERVICES 05", src: "media/portfolio/video/hooravid/hooravid-05.mp4", image: "media/portfolio/video/hooravid/hooravid-05.webp", alt: "پیش‌نمایش افقی ویدئوی خدمات هشت مسیر", duration: "۰۱:۰۰", summary: "معرفی هشت مسیر خدمات · قاب افقی", tags: ["هورآوید", "قاب افقی", "معرفی خدمات"] },
      { id: "hooravid-06", category: "campaign-film", mode: "video", frame: "portrait", title: "لوگوموشن بازار سرمایه", domain: "HOOR AVID / LOGOMOTION 06", src: "media/portfolio/video/hooravid/hooravid-06.mp4", image: "media/portfolio/video/hooravid/hooravid-06.webp", alt: "پیش‌نمایش لوگوموشن بازار سرمایه با نریشن", duration: "۰۱:۲۰", summary: "لوگوموشن بازار سرمایه با نریشن و زیرنویس", tags: ["هورآوید", "لوگوموشن", "نریشن و زیرنویس"] },
      { id: "hooravid-07", category: "campaign-film", mode: "video", frame: "portrait", title: "لوگوموشن بازار سرمایه؛ نسخهٔ V4", domain: "HOOR AVID / LOGOMOTION V4 07", src: "media/portfolio/video/hooravid/hooravid-07.mp4", image: "media/portfolio/video/hooravid/hooravid-07.webp", alt: "پیش‌نمایش نسخهٔ V4 لوگوموشن بازار سرمایه", duration: "۰۱:۲۰", summary: "نسخهٔ نهایی V4 لوگوموشن · خروجی عمودی", tags: ["هورآوید", "نسخهٔ V4", "لوگوموشن"] },
      { id: "hooravid-08", category: "short-video", mode: "video", frame: "portrait", title: "اقیانوس؛ افق", domain: "HOOR AVID / OFOGH 08", src: "media/portfolio/video/hooravid/hooravid-08.mp4", image: "media/portfolio/video/hooravid/hooravid-08.webp", alt: "پیش‌نمایش ویدئوی افق از مجموعهٔ اقیانوس", duration: "۰۱:۰۰", summary: "روایت افق · نسخهٔ عمودی", tags: ["هورآوید", "افق", "ویدئوی عمودی"] },
      { id: "hooravid-09", category: "short-video", mode: "video", frame: "portrait", title: "الماس؛ نسخهٔ عمودی", domain: "HOOR AVID / DIAMOND 09:16", src: "media/portfolio/video/hooravid/hooravid-09.mp4", image: "media/portfolio/video/hooravid/hooravid-09.webp", alt: "پیش‌نمایش عمودی ویدئوی الماس هورآوید", duration: "۰۱:۱۰", summary: "روایت الماس · قاب عمودی ۹:۱۶", tags: ["هورآوید", "الماس", "نسخهٔ عمودی"] },
      { id: "hooravid-10", category: "youtube", mode: "video", frame: "landscape", title: "الماس؛ نسخهٔ افقی", domain: "HOOR AVID / DIAMOND 16:9", src: "media/portfolio/video/hooravid/hooravid-10.mp4", image: "media/portfolio/video/hooravid/hooravid-10.webp", alt: "پیش‌نمایش افقی ویدئوی الماس هورآوید", duration: "۰۱:۱۰", summary: "روایت الماس · قاب افقی ۱۶:۹", tags: ["هورآوید", "الماس", "نسخهٔ افقی"] },
      { id: "hooravid-11", category: "short-video", mode: "video", frame: "portrait", title: "کریستال؛ افسانه‌ای از نور", domain: "HOOR AVID / GEMINI FANTASY 11", src: "media/portfolio/video/hooravid/hooravid-11.mp4", image: "media/portfolio/video/hooravid/hooravid-11.webp", alt: "پیش‌نمایش کریستالی نورانی در فضایی فانتزی", duration: "۰۰:۱۰", summary: "روایت فانتزی کوتاه با کریستالی نورانی و بازتاب‌های طلایی.", tags: ["هورآوید", "روایت فانتزی", "ویدئوی عمودی"] },
      { id: "hooravid-12", category: "youtube", mode: "video", frame: "landscape", title: "نگاهی به جهانِ پیش‌رو", domain: "HOOR AVID / GEMINI OMNI 12", src: "media/portfolio/video/hooravid/hooravid-12.mp4", image: "media/portfolio/video/hooravid/hooravid-12.webp", alt: "پیش‌نمایش مردی در برابر کرهٔ زمین و رابطی آینده‌نگر", duration: "۰۰:۱۰", summary: "قاب افقی آینده‌نگر با کرهٔ زمین، پرتوهای نور و فضای تکنولوژیک.", tags: ["هورآوید", "روایت آینده‌نگر", "قاب افقی"] },
      { id: "hooravid-13", category: "campaign-film", mode: "video", frame: "portrait", title: "روایت کمیک؛ قهرمان در حرکت", domain: "HOOR AVID / COMIC ANIME 13", src: "media/portfolio/video/hooravid/hooravid-13.mp4", image: "media/portfolio/video/hooravid/hooravid-13.webp", alt: "پیش‌نمایش شخصیت کمیک در صحنه‌ای سینمایی و پرتحرک", duration: "۰۰:۵۵", summary: "روایت تصویری کمیک با شخصیت قهرمان و حرکت‌های اکشن در فضایی سینمایی.", tags: ["هورآوید", "روایت کمیک", "فیلم کمپین"] },
      { id: "hooravid-14", category: "short-video", mode: "video", frame: "portrait", title: "مشاور مالی؛ تصویر رشد", domain: "HOOR AVID / FINANCIAL ADVISOR 14", src: "media/portfolio/video/hooravid/hooravid-14.mp4", image: "media/portfolio/video/hooravid/hooravid-14.webp", alt: "پیش‌نمایش انیمیشن مشاور مالی در فضایی روشن و آینده‌نگر", duration: "۰۰:۱۰", summary: "روایت انیمیشنی کوتاه دربارهٔ همراهی مشاور مالی در مسیر رشد.", tags: ["هورآوید", "مشاورهٔ مالی", "انیمیشن"] },
      { id: "hooravid-15", category: "short-video", mode: "video", frame: "portrait", title: "مشاور مالی؛ همراه تصمیم‌ها", domain: "HOOR AVID / FINANCIAL ADVISOR 15", src: "media/portfolio/video/hooravid/hooravid-15.mp4", image: "media/portfolio/video/hooravid/hooravid-15.webp", alt: "پیش‌نمایش انیمیشن عمودی مشاور مالی در محیطی مدرن", duration: "۰۰:۱۰", summary: "تصویری کوتاه و شخصیت‌محور از همراهی در تصمیم‌های مالی.", tags: ["هورآوید", "مشاورهٔ مالی", "ویدئوی عمودی"] },
      { id: "hooravid-16", category: "short-video", mode: "video", frame: "portrait", title: "مشاور مالی؛ مسیر روشن", domain: "HOOR AVID / FINANCIAL ADVISOR 16", src: "media/portfolio/video/hooravid/hooravid-16.mp4", image: "media/portfolio/video/hooravid/hooravid-16.webp", alt: "پیش‌نمایش ویدئوی انیمیشنی مشاور مالی با رنگ‌های زنده", duration: "۰۰:۱۰", summary: "روایت عمودی دربارهٔ برنامه‌ریزی مالی و انتخاب آگاهانه.", tags: ["هورآوید", "برنامه‌ریزی مالی", "ویدئوی عمودی"] },
      { id: "hooravid-17", category: "short-video", mode: "video", frame: "portrait", title: "مشاور مالی؛ روایت انیمیشنی", domain: "HOOR AVID / FINANCIAL ADVISOR 17", src: "media/portfolio/video/hooravid/hooravid-17.mp4", image: "media/portfolio/video/hooravid/hooravid-17.webp", alt: "پیش‌نمایش روایت انیمیشنی کوتاه دربارهٔ مشاورهٔ مالی", duration: "۰۰:۰۵", summary: "یک روایت انیمیشنی فشرده برای معرفی تجربهٔ مشاورهٔ مالی.", tags: ["هورآوید", "روایت انیمیشنی", "مشاورهٔ مالی"] },
      { id: "hooravid-18", category: "short-video", mode: "video", frame: "portrait", title: "از مشاوره تا تصمیم", domain: "HOOR AVID / FINANCIAL ADVISOR 18", src: "media/portfolio/video/hooravid/hooravid-18.mp4", image: "media/portfolio/video/hooravid/hooravid-18.webp", alt: "پیش‌نمایش ویدئوی واقع‌گرایانهٔ مشاورهٔ مالی در دفتر کار", duration: "۰۰:۴۰", summary: "روایت واقع‌گرایانه از گفت‌وگوی مشاور و مراجعه‌کننده برای رسیدن به تصمیم مالی.", tags: ["هورآوید", "مشاورهٔ مالی", "روایت واقع‌گرا"] },
      { id: "abedini-ai-11", category: "short-video", mode: "video", frame: "portrait", title: "روایت استایل؛ از قاب تا حرکت", domain: "ABEDINI AI / STYLE FILM 11", src: "media/portfolio/video/abedini-ai/abedini-ai-11.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-11.webp", alt: "پیش‌نمایش ویدئوی عمودی معرفی استایل در استودیوی ساده", duration: "۰۰:۱۰", summary: "ویدئوی عمودی با تمرکز بر معرفی استایل و حرکت کاراکتر در قاب استودیویی.", tags: ["ویدئوی کوتاه", "معرفی استایل", "قاب عمودی"] },
      { id: "abedini-ai-12", category: "short-video", mode: "video", frame: "portrait", title: "تعقیب نور در شهر", domain: "ABEDINI AI / CITY RIDE 12", src: "media/portfolio/video/abedini-ai/abedini-ai-12.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-12.webp", alt: "پیش‌نمایش ویدئوی سینمایی موتورسوار در خیابان شبانه", duration: "۰۰:۲۰", summary: "روایت شهری پرتحرک با موتورسیکلت، بازتاب باران و نورهای نئونی.", tags: ["فیلم سینمایی کوتاه", "روایت شهری", "نورپردازی نئونی"] },
      { id: "abedini-ai-13", category: "short-video", mode: "video", frame: "portrait", title: "سردار بازار؛ استایل خیابانی", domain: "ABEDINI AI / SARDAR BAZAR 13", src: "media/portfolio/video/abedini-ai/abedini-ai-13.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-13.webp", alt: "پیش‌نمایش ویدئوی معرفی استایل در لوکیشن شهری", duration: "۰۰:۳۰", summary: "روایت عمودی معرفی استایل با لوکیشن شهری و نورپردازی سینمایی.", tags: ["سردار بازار", "معرفی استایل", "ویدئوی عمودی"] },
      { id: "abedini-ai-14", category: "short-video", mode: "video", frame: "square", title: "Runow؛ جشن در جاده", domain: "ABEDINI AI / RUNOW 14", src: "media/portfolio/video/abedini-ai/abedini-ai-14.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-14.webp", alt: "پیش‌نمایش ویدئوی جشن کنار خودرو در غروب کویری", duration: "۰۰:۰۷", summary: "یک لحظهٔ جشن در جاده؛ ترکیب خودرو، غروب و تصویرسازی گرم.", tags: ["Runow", "روایت تصویری", "ویدئوی کوتاه"] },
      { id: "abedini-ai-15", category: "short-video", mode: "video", frame: "portrait", title: "پرترهٔ سینمایی؛ نگاه اول", domain: "ABEDINI AI / CINEMATIC PORTRAIT 15", src: "media/portfolio/video/abedini-ai/abedini-ai-15.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-15.webp", alt: "پیش‌نمایش پرترهٔ سینمایی با نور گرم و ذرات نورانی", duration: "۰۰:۲۰", summary: "پرترهٔ عمودی با نور گرم، عمق میدان نرم و جزئیات نزدیک چهره.", tags: ["پرترهٔ سینمایی", "نورپردازی گرم", "قاب عمودی"] },
      { id: "abedini-ai-16", category: "short-video", mode: "video", frame: "portrait", title: "پرترهٔ سینمایی؛ قاب دوم", domain: "ABEDINI AI / CINEMATIC PORTRAIT 16", src: "media/portfolio/video/abedini-ai/abedini-ai-16.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-16.webp", alt: "پیش‌نمایش پرترهٔ سینمایی دوم با پس‌زمینهٔ طلایی", duration: "۰۰:۲۰", summary: "روایت پرتره در نمای نزدیک با پس‌زمینهٔ طلایی و کنتراست سینمایی.", tags: ["پرترهٔ سینمایی", "نمای نزدیک", "قاب عمودی"] },
      { id: "abedini-ai-17", category: "short-video", mode: "video", frame: "portrait", title: "هوش مصنوعی؛ از ایده تا تصویر", domain: "ABEDINI AI / AI CONTENT VIDEO 17", src: "media/portfolio/video/abedini-ai/abedini-ai-17.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-17.webp", alt: "پیش‌نمایش جلسهٔ تولید محتوا با نمایشگرهای هوش مصنوعی", duration: "۰۱:۳۵", summary: "روایت تصویری دربارهٔ کاربرد هوش مصنوعی در فرایند تولید محتوا و کار تیمی.", tags: ["هوش مصنوعی", "تولید محتوا", "قاب عمودی"] },
      { id: "abedini-ai-18", category: "short-video", mode: "video", frame: "portrait", title: "روایت سینمایی؛ مسیر روشن", domain: "ABEDINI AI / CINEMATIC STORY 18", src: "media/portfolio/video/abedini-ai/abedini-ai-18.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-18.webp", alt: "پیش‌نمایش کاراکتری در تالاری بلند و مسیرهای نورانی", duration: "۰۰:۴۰", summary: "تصویری سینمایی از یک کاراکتر در تالاری بلند با خطوط نوری روی زمین.", tags: ["روایت سینمایی", "تصویرسازی", "قاب عمودی"] },
      { id: "abedini-ai-19", category: "short-video", mode: "video", frame: "portrait", title: "استودیوی تولید ویدئو با هوش مصنوعی", domain: "ABEDINI AI / AI VIDEO STUDIO 19", src: "media/portfolio/video/abedini-ai/abedini-ai-19.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-19.webp", alt: "پیش‌نمایش استودیوی تدوین و نمایش تصاویر تولیدشده", duration: "۰۱:۰۰", summary: "نمایی از استودیوی خلاق با دوربین، نمایشگر تدوین و قاب‌های تصویری.", tags: ["هوش مصنوعی", "ساخت ویدئو", "قاب عمودی"] },
      { id: "zibax-brand-film", category: "campaign-film", mode: "video", frame: "landscape", title: "زیباکس؛ زیبایی در قاب آینده", domain: "ZIBAX.IR / BRAND FILM", src: "media/portfolio/video/abedini-ai/abedini-ai-20.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-20.webp", alt: "پیش‌نمایش فیلم معرفی زیباکس با فضای آینده‌نگر و مشاورهٔ زیبایی", duration: "۰۰:۱۵", summary: "فیلم معرفی زیباکس با فضایی آینده‌نگر و صحنه‌هایی از مشاورهٔ زیبایی.", tags: ["زیباکس", "فیلم معرفی برند", "قاب افقی"] },
      { id: "asadi-express-logomotion", category: "campaign-film", mode: "video", frame: "portrait", title: "لوگوموشن Asadi Express", domain: "ASADI EXPRESS / LOGOMOTION", src: "media/portfolio/video/abedini-ai/abedini-ai-21.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-21.webp", alt: "پیش‌نمایش لوگوی طلایی Asadi Express با نشان شیر و تاج روی زمینهٔ بنفش", duration: "۰۰:۱۲", summary: "لوگوموشن عمودی Asadi Express با نشان شیر و تاج در ترکیب بنفش و طلایی.", tags: ["Asadi Express", "لوگوموشن", "قاب عمودی"] },
      { id: "zibax-brand-film-v14", category: "campaign-film", mode: "video", frame: "landscape", title: "زیباکس؛ ورود به جهان تازه", domain: "ZIBAX.IR / BRAND FILM V14", src: "media/portfolio/video/abedini-ai/abedini-ai-22.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-22.webp", alt: "پیش‌نمایش فیلم معرفی زیباکس با نشان نئونی Z! و قاب‌های قبل و بعد زیبایی", duration: "۰۰:۱۵", summary: "فیلم معرفی زیباکس با فضای نئونی، قاب‌های قبل و بعد زیبایی و نمایش راه‌های ارتباط با برند.", tags: ["زیباکس", "فیلم معرفی برند", "قاب افقی"] },
      { id: "background-loop-01", category: "background-loop", mode: "video", frame: "portrait", title: "لوپ تونل مربع‌های نئونی", domain: "ABEDINI AI / BACKGROUND LOOP 01", src: "media/portfolio/video/abedini-ai/abedini-ai-23.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-23.webp", alt: "پیش‌نمایش تونل عمودی مربع‌های نئونی فیروزه‌ای و سرخابی", duration: "۰۰:۲۰", summary: "شبکهٔ مربع‌های فیروزه‌ای و سرخابی در تونلی متحرک؛ نمونه‌ای پرانرژی برای پس‌زمینهٔ دیجیتال.", tags: ["لوپ پس‌زمینه", "تونل نئونی", "۲۰ ثانیه"] },
      { id: "background-loop-02", category: "background-loop", mode: "video", frame: "portrait", title: "لوپ مسیر حلقه‌ای", domain: "ABEDINI AI / BACKGROUND LOOP 02", src: "media/portfolio/video/abedini-ai/abedini-ai-24.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-24.webp", alt: "پیش‌نمایش تونل حلقه‌ای فیروزه‌ای با مسیر نورانی در میانه", duration: "۰۰:۳۰", summary: "حلقه‌های فیروزه‌ای و مسیر رنگی نور در عمق؛ با حس حرکت رو به جلو و فضای معماری نئونی.", tags: ["لوپ پس‌زمینه", "حلقه‌های نوری", "۳۰ ثانیه"] },
      { id: "background-loop-03", category: "background-loop", mode: "video", frame: "portrait", title: "لوپ شبکهٔ نئونی رنگی", domain: "ABEDINI AI / BACKGROUND LOOP 03", src: "media/portfolio/video/abedini-ai/abedini-ai-25.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-25.webp", alt: "پیش‌نمایش شبکهٔ مربعی صورتی و نارنجی در تونل نئونی", duration: "۰۰:۲۰", summary: "شبکهٔ مربعی صورتی، نارنجی و فیروزه‌ای با عمق مرکزی؛ نسخه‌ای دیگر از ریتم هندسی تونل.", tags: ["لوپ پس‌زمینه", "شبکهٔ هندسی", "۲۰ ثانیه"] },
      { id: "background-loop-04", category: "background-loop", mode: "video", frame: "portrait", title: "لوپ ذرات نورانی", domain: "ABEDINI AI / BACKGROUND LOOP 04", src: "media/portfolio/video/abedini-ai/abedini-ai-26.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-26.webp", alt: "پیش‌نمایش ذرات زرد و فیروزه‌ای در تونلی تاریک", duration: "۰۰:۳۰", summary: "ذرات زرد و فیروزه‌ای در زمینهٔ تیره؛ حرکتی سبک‌تر برای پنل‌ها و فضاهای محتوایی.", tags: ["لوپ پس‌زمینه", "ذرات نور", "۳۰ ثانیه"] },
      { id: "background-loop-05", category: "background-loop", mode: "video", frame: "portrait", title: "لوپ تونل LED چندلایه", domain: "ABEDINI AI / BACKGROUND LOOP 05", src: "media/portfolio/video/abedini-ai/abedini-ai-27.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-27.webp", alt: "پیش‌نمایش تونل چندلایهٔ LED با خطوط صورتی، آبی و نارنجی", duration: "۰۰:۳۰", summary: "تونل هندسی LED با خطوط صورتی، آبی و نارنجی؛ قاب پرتحرکی برای هدر یا صفحهٔ کمپین.", tags: ["لوپ پس‌زمینه", "تونل LED", "۳۰ ثانیه"] },
      { id: "background-loop-06", category: "background-loop", mode: "video", frame: "portrait", title: "لوپ مدارهای نور و ذرات", domain: "ABEDINI AI / BACKGROUND LOOP 06", src: "media/portfolio/video/abedini-ai/abedini-ai-28.mp4", image: "media/portfolio/video/abedini-ai/abedini-ai-28.webp", alt: "پیش‌نمایش حلقه‌های نور آبی و یاسی همراه با ذرات درخشان", duration: "۰۰:۳۰", summary: "حلقه‌های پی‌درپی نور آبی و یاسی با ذرات درخشان؛ تونلی عمیق با حرکت یکنواخت.", tags: ["لوپ پس‌زمینه", "مدار نوری", "۳۰ ثانیه"] }
    ],
    content: [
      { id: "lena-beauty-news", category: "editorial", title: "خبرهای دنیای زیبایی", domain: "LENA BAHRI / BEAUTY JOURNAL", image: "media/portfolio/content/lena-beauty-news.webp", alt: "پیش‌نمایش صفحهٔ خبرهای زیبایی لنا بحری", href: "https://lenabahri.ir/khabar/beauty/", action: "دیدن خبرهای زیبایی", summary: "گالری خبر و راهنما دربارهٔ ترندهای زیبایی، ابرو، آرایش دائم و مراقبت.", tags: ["تحریریهٔ زیبایی", "خبر و راهنما", "آرایش دائم"] },
      { id: "mg-news", category: "editorial", title: "اتاق خبر MG", domain: "MG FITCLUB / SPORTS DESK", image: "media/portfolio/content/mg-news.webp", alt: "پیش‌نمایش اتاق خبر ورزشی MG FitClub", href: "https://mgfitclub.ir/news.html", action: "دیدن خبرها و مقاله‌ها", summary: "خبرهای ورزش بانوان و مقاله‌های کاربردی دربارهٔ تمرین، باشگاه و سلامت ورزشی.", tags: ["خبر ورزش بانوان", "مقالهٔ آموزشی", "منابع قابل پیگیری"] }
    ],
    "digital-tools": [
      { id: "abedini-sms-panel", category: "automation-work", title: "آژانس تولید محتوا و پنل پیامکی ABEDINI AI", domain: "ABEDINI AI / CONTENT & AUTOMATION", image: "media/portfolio/automation/sms-dashboard.webp", alt: "نمای داشبورد محصول محتوایی ABEDINI AI روی لپ‌تاپ و گوشی", href: "/nemonesite/sms-panel/", action: "دیدن پیش‌نمایش تعاملی", pdf: "/nemonesite/sms-panel/product-introduction.pdf", pdfAction: "مشاهدهٔ بروشور و تعرفه‌ها (PDF)", summary: "از کشف ترند و ایده‌پردازی تا تولید ویدئو، زمان‌بندی انتشار و کنترل کیفیت؛ یک جریان کاری محتوایی در کنار پنل پیامکی هدفمند. پیش‌نمایش تعاملی، رابط آزمایشی پنل است.", highlights: ["تحلیل ترند و کشف فرصت محتوا", "ایده، سناریو و تولید ویدئو", "زمان‌بندی انتشار و کنترل کیفیت", "کمپین پیامکی با مسیرهای هدف‌گیری"], pricing: [{ name: "معمولی", setup: "۶۰ م" }, { name: "حرفه‌ای", setup: "۸۰ م" }, { name: "پیشرفته", setup: "۱۲۴ م" }, { name: "فراتر از تصور", setup: "۱۹۸ م" }], renewal: "۱۵ / ۲۵ / ۴۰ / ۵۰ میلیون تومان تخفیف تمدید ماه بعد؛ مبلغ پایهٔ اشتراک ماهانه اعلام نشده است.", tags: ["تحلیل تا انتشار محتوا", "تولید ویدئو", "پنل پیامکی هدفمند", "تعرفهٔ راه‌اندازی از ۶۰ میلیون"], gallery: [
        { image: "media/portfolio/automation/sms-dashboard.webp", alt: "نمای داشبورد و مدیریت حساب‌ها روی لپ‌تاپ و گوشی", caption: "داشبورد" },
        { image: "media/portfolio/automation/sms-video.webp", alt: "نمای صف تولید و زمان‌بندی ویدئو در پنل", caption: "تولید ویدئو" },
        { image: "media/portfolio/automation/sms-publishing.webp", alt: "نمای صف انتشار و کنترل‌های پیش از انتشار محتوا", caption: "صف انتشار" },
        { image: "media/portfolio/automation/sms-campaign.webp", alt: "نمای نمونهٔ ساخت کمپین و انتخاب محدودهٔ مخاطبان در پنل پیامکی", caption: "پنل پیامکی" },
        { image: "media/portfolio/automation/sms-pricing-overview.webp", alt: "نمای کلی چهار پلن نمونه در بخش تعرفه‌های پنل", caption: "مرور پلن‌ها" },
        { image: "media/portfolio/automation/sms-pricing-details.webp", alt: "نمای جزئیات مقایسهٔ قابلیت‌های پلن‌های آزمایشی", caption: "جزئیات پلن‌ها" }
      ] }
    ]
  };

  const fieldVisuals = {
    home: {
      content: { image: "media/backgrounds/field-home-content.webp", alt: "یادداشت ایده و کاغذهای رنگی برای شکل‌دادن به روایت برند" },
      digital: { image: "media/backgrounds/field-home-digital.webp", alt: "لپ‌تاپ و فرم‌های هندسی در استودیوی طراحی دیجیتال" },
      intelligence: { image: "media/backgrounds/field-home-intelligence.webp", alt: "شبکهٔ عصبی شیشه‌ای با رشته‌های نور در فضای تیره" },
      growth: { image: "media/backgrounds/field-home-growth.webp", alt: "قطب‌نما و حلقه‌های رشد روی میز سنگی" }
    },
    services: {
      content: { image: "media/service-content.webp", alt: "دفتر و تصاویر چاپی برای آماده‌سازی محتوای تصویری" },
      development: { image: "media/service-web.webp", alt: "نمایشگر محصول دیجیتال در فضای کار طراحی" },
      automation: { image: "media/service-automation.webp", alt: "بازوی رباتیک و تجهیزات هوشمند در فضای صنعتی" },
      growth: { image: "media/service-growth.webp", alt: "ابزارهای برنامه‌ریزی و تحلیل رشد دیجیتال" }
    },
    work: {
      web: { image: "media/backgrounds/field-work-web.webp", alt: "ورودی معماری مدرن در ساعت آبی با انعکاس نور" },
      video: { image: "media/backgrounds/field-work-video.webp", alt: "دوربین و ابزار تولید تصویر روی میز کار" },
      content: { image: "media/backgrounds/field-work-content.webp", alt: "نمونه‌صفحهٔ چاپی و ابزار تدوین روی میز تیره" },
      "digital-tools": { image: "media/backgrounds/field-work-digital-tools.webp", alt: "قطعات الکترونیکی دقیق و حسگرهای دیجیتال روی سنگ تیره" }
    },
    collaboration: {
      process: { image: "media/collab-practice.webp", alt: "چیدمان نمونه‌ها و بافت‌ها برای بررسی مسیر همکاری" },
      about: { image: "media/collab-independent.webp", alt: "میز کار شخصی کنار پنجره در روشنای غروب" },
      start: { image: "media/collab-capabilities.webp", alt: "فضای طراحی و ابزارهای بررسی قابلیت‌های پروژه" },
      questions: { image: "media/backgrounds/field-collaboration-questions.webp", alt: "فضای آرام استودیو برای گفت‌وگوی آغاز همکاری" }
    }
  };

  const tabVisuals = {
    "brand-story": ["media/home-brand-story.webp", "کاغذ و فرم‌های شیشه‌ای برای ساخت روایت برند"],
    "video-social": ["media/home-video-social.webp", "تلفن و میکروفن در استودیوی ضبط محتوای اجتماعی"],
    "digital-site": ["media/backgrounds/tab-digital-site.webp", "لپ‌تاپ طراحی وب کنار ماکت معماری"],
    "digital-product": ["media/backgrounds/tab-digital-product.webp", "کنترل‌گر دیجیتال شیشه‌ای روی سکوی سنگی"],
    "smart-assistant": ["media/backgrounds/tab-smart-assistant.webp", "چراغ شیشه‌ای و کتاب‌های مرجع روی میز دستیار هوشمند"],
    "smart-workflow": ["media/backgrounds/tab-smart-workflow.webp", "مسیر مکانیکی هدایت گوی‌های شیشه‌ای میان چند مرحله"],
    "growth-search": ["media/backgrounds/tab-growth-search.webp", "ذره‌بین روی نقشهٔ مسیر و نقطهٔ روشن مقصد"],
    "growth-campaign": ["media/backgrounds/tab-growth-campaign.webp", "سه قاب نورانی هماهنگ در خیابان خیس شبانه"],
    "website-content": ["media/backgrounds/tab-website-content.webp", "کاغذ نمونه و ابزار چاپ برای نگارش محتوای سایت"],
    "social-content": ["media/backgrounds/tab-social-content.webp", "چیدمان ضبط ویدئوی عمودی در استودیوی محتوا"],
    "video-content": ["media/backgrounds/tab-video-content.webp", "دوربین سینمایی و نوار فیلم در نور استودیو"],
    "websites": ["media/backgrounds/tab-websites.webp", "گذرگاه معماری مدرن با حوض باریک در روشنای غروب"],
    "software": ["media/backgrounds/tab-software.webp", "ایستگاه برنامه‌نویسی شبانه با نمایشگر انتزاعی"],
    "apps-integrations": ["media/backgrounds/tab-apps-integrations.webp", "دو اتصال فلزی پیوسته با رشتهٔ نوری بافته‌شده"],
    "databases": ["media/backgrounds/tab-databases.webp", "بلوک‌های شیشه‌ای لایه‌لایه با چراغ وضعیت داده"],
    "bots": ["media/backgrounds/tab-bots.webp", "ربات خدماتی کوچک در راهروی کتابخانهٔ مدرن"],
    "ai-assistant": ["media/backgrounds/tab-ai-assistant.webp", "میکروفن و چراغ حلقه‌ای برای دستیار پاسخ‌گو"],
    "workflows": ["media/backgrounds/tab-workflows.webp", "نقشهٔ فرایند روی کاغذ با رشته‌های مسی و زمان‌سنج"],
    "smart-business": ["media/backgrounds/tab-smart-business.webp", "پیشخوان فروشگاه با حسگر، چاپگر و بستهٔ آماده"],
    "google-seo": ["media/backgrounds/tab-google-seo.webp", "کتاب روشن میان قفسه‌های تاریک برای کشف پاسخ"],
    "instagram-seo": ["media/backgrounds/tab-instagram-seo.webp", "چیدمان عکاسی عمودی برای معرفی یک صفحهٔ اجتماعی"],
    "geo-ai": ["media/backgrounds/tab-geo-ai.webp", "کرهٔ شیشه‌ای با لایه‌های نقشه و نقاط مکانی نورانی"],
    "campaigns": ["media/backgrounds/tab-campaigns.webp", "پرتوهای رنگی هم‌گرا از میان منشورهای شیشه‌ای"],
    "social-outreach": ["media/backgrounds/tab-social-outreach.webp", "دعوت‌نامهٔ بی‌نوشته روی میز کافه برای شروع گفت‌وگو"],
    "brand-sites": ["media/portfolio-brand-sites.webp", "وب‌سایت معرفی معماری روی لپ‌تاپ در استودیو"],
    stores: ["media/portfolio-stores.webp", "فروشگاه آنلاین روی گوشی در کنار بسته‌بندی محصولات"],
    "web-products": ["media/portfolio-web-products.webp", "داشبورد محصول وب روی نمایشگر در استودیو"],
    "short-video": ["media/backgrounds/tab-short-video.webp", "دوربین سینمایی در حال ثبت قطرهٔ آب در حرکت"],
    youtube: ["media/backgrounds/tab-youtube.webp", "دوربین تولید کانال و نور استودیویی با چراغ ضبط"],
    "campaign-film": ["media/backgrounds/tab-campaign-film.webp", "دوربین فیلم‌برداری رو به خیابان بارانی در ساعت آبی"],
    "background-loop": ["media/backgrounds/tab-background-loop.webp", "تونل حلقه‌ای آبی و فیروزه‌ای با عمق نوری نرم برای مسیر لوپ‌های پس‌زمینه"],
    social: ["media/backgrounds/tab-social.webp", "کنتاکت‌شیت و کارت رنگ برای روایت اجتماعی"],
    "campaign-content": ["media/backgrounds/tab-campaign-content.webp", "نوارهای رنگی و قطب‌نما برای برنامه‌ریزی کمپین"],
    editorial: ["media/backgrounds/tab-editorial.webp", "دفتر هنری باز و کاغذهای خام در نور رز"],
    "automation-work": ["media/backgrounds/tab-automation-work.webp", "سازهٔ مکانیکی زمان‌بندی با چرخ‌دنده‌های برنجی"],
    "ai-work": ["media/backgrounds/tab-ai-work.webp", "رشته‌های نور که درون بلور شیشه‌ای به هم می‌رسند"],
    "software-work": ["media/backgrounds/tab-software-work.webp", "دست در حال نصب قطعه روی برد الکترونیکی سفارشی"],
    discover: ["media/collab-discover.webp", "یادداشت‌ها و کارت‌های ایده برای شناخت نیاز پروژه"],
    direction: ["media/collab-direction.webp", "نقشهٔ برنامه‌ریزی و ترسیم مسیر اجرای پروژه"],
    "build-review": ["media/collab-build-review.webp", "بازبینی نمونهٔ اولیهٔ محصول دیجیتال"],
    handover: ["media/collab-handover.webp", "جعبهٔ آمادهٔ تحویل و دفترچهٔ راهنمای پروژه"],
    "profile-story": ["media/backgrounds/tab-profile-story.webp", "مسیر باریک روی فلات در روشنای آغاز روز"],
    "profile-resume": ["media/backgrounds/tab-profile-resume.webp", "پوشهٔ چرمی و سندهای خام در اتاق کار"],
    "profile-gallery": ["media/backgrounds/tab-profile-gallery.webp", "نگاتیوهای عکاسی و ذره‌بین روی میز نور"],
    "content-brief": ["media/collab-content-brief.webp", "استوری‌بورد و ضبط‌صوت روی میز تدوین"],
    "digital-brief": ["media/collab-digital-brief.webp", "تبلت و خط‌کش برای تعریف نیاز دیجیتال"],
    "automation-brief": ["media/collab-automation-brief.webp", "سازوکار و حسگرهای صنعتی برای بررسی خودکارسازی"],
    "growth-brief": ["media/collab-growth-brief.webp", "میز برنامه‌ریزی رشد با کارت‌های رنگی"],
    prepare: ["media/collab-prepare.webp", "دفترچه و پوشه برای آماده‌سازی گفت‌وگوی اول"],
    scope: ["media/collab-scope.webp", "نقشهٔ فنی و خط‌کش برای تعیین محدودهٔ کار"],
    "contact-route": ["media/collab-contact-route.webp", "تلفن آمادهٔ تماس کنار میز کار"]
  };

  const visualAccentPalette = [
    "#fe9a99", "#4de19a", "#b89cfe", "#ffb23a", "#10cfe9", "#fa8ac5", "#abd858", "#88b0fe", "#fea483", "#0cddc0", "#d690f1", "#e9c21a",
    "#37c4fe", "#ff93a7", "#77df82", "#a5a4fe", "#fead65", "#10d4db", "#ee8bd7", "#c6d03f", "#73b7ff", "#ff9e91", "#28e1a9", "#c595ff",
    "#fab71a", "#05cbf3", "#ff8bb9", "#99db68", "#94abff", "#ffa879", "#03dacb", "#e08ee8", "#ddc826", "#56bfff", "#ff979e", "#5fe091",
    "#b19fff", "#ffb04f", "#13d1e3", "#f68acc", "#b6d54e", "#81b2fe", "#ffa288", "#0ddfb8", "#d092f7", "#f0be16", "#09c8fe", "#fe91ad",
    "#84de78", "#9fa7fe", "#ffab6d", "#05d7d5", "#e98cde", "#cfcd35", "#6abafe", "#ff9c95", "#41e1a0", "#bd99ff", "#ffb326", "#0cceed",
    "#fd8ac0", "#a4d95e", "#8daefe", "#fea680", "#01dcc4", "#da8fee", "#50e6d4"
  ];

  const assignedVisualImages = new Set();
  let accentIndex = 0;
  Object.entries(explorers).forEach(function ([chapterKey, chapter]) {
    chapter.fields.forEach(function (field) {
      const fieldVisual = fieldVisuals[chapterKey] && fieldVisuals[chapterKey][field.key];
      if (!fieldVisual) throw new Error("Missing background image for " + chapterKey + "/" + field.key);
      if (assignedVisualImages.has(fieldVisual.image)) throw new Error("Repeated background image: " + fieldVisual.image);
      assignedVisualImages.add(fieldVisual.image);
      Object.assign(field, fieldVisual, { accent: visualAccentPalette[accentIndex++] });
      field.items.forEach(function (item) {
        const tabVisual = tabVisuals[item.id];
        if (!tabVisual) throw new Error("Missing background image for tab " + item.id);
        if (assignedVisualImages.has(tabVisual[0])) throw new Error("Repeated background image: " + tabVisual[0]);
        assignedVisualImages.add(tabVisual[0]);
        Object.assign(item, { image: tabVisual[0], alt: tabVisual[1], accent: visualAccentPalette[accentIndex++] });
      });
    });
  });
  const dockBackgrounds = [
    "media/hero-backdrop.webp",
    "media/backgrounds/dock-services.webp",
    "media/backgrounds/dock-work.webp",
    "media/backgrounds/dock-collaboration.webp"
  ];
  dockBackgrounds.forEach(function (image) {
    if (assignedVisualImages.has(image)) throw new Error("Repeated background image: " + image);
    assignedVisualImages.add(image);
  });
  if (accentIndex !== visualAccentPalette.length || new Set(visualAccentPalette).size !== visualAccentPalette.length || assignedVisualImages.size !== visualAccentPalette.length + dockBackgrounds.length) {
    throw new Error("The unique background and accent registry must cover every section and tab.");
  }

  const iconPaths = {
    note: "M6 4.5h9.5L19 8v11.5H6zM15.5 4.5V8H19M9 11h7M9 14h7M9 17h4",
    code: "m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
    spark: "m12 3 2.1 5.2L19 10l-4.9 1.8L12 17l-2.1-5.2L5 10l4.9-1.8L12 3ZM19 16v5M16.5 18.5h5",
    chart: "M4 19.5h16M6.5 16v-4M11.5 16V7M16.5 16V4",
    play: "M5 4.8v14.4L19 12 5 4.8Z",
    grid: "M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z",
    stack: "M12 4 20 8l-8 4-8-4 8-4ZM4 12l8 4 8-4M4 16l8 4 8-4",
    steps: "M5 6h2M11 6h8M5 12h2M11 12h8M5 18h2M11 18h8",
    arrow: "M5 12h13M12 6l6 6-6 6"
  };

  const tabIconSymbols = {
    "website-content": "cu3-content", "social-content": "cu3-chat", "video-content": "cu3-video",
    websites: "cu3-website", software: "cu3-code", "apps-integrations": "cu3-app", databases: "cu3-database",
    bots: "cu3-robot", "ai-assistant": "cu3-ai", workflows: "cu3-automation", "smart-business": "cu3-factory",
    "google-seo": "cu3-search", "instagram-seo": "cu3-social-growth", "geo-ai": "cu3-geo", campaigns: "cu3-broadcast",
    "social-outreach": "cu3-whatsapp", "brand-sites": "cu3-portfolio", stores: "cu3-order", "web-products": "cu3-product",
    "short-video": "cu3-play", youtube: "cu3-youtube", "campaign-film": "cu3-film", "background-loop": "cu3-loop", social: "cu3-social-feed",
    "campaign-content": "cu3-post", editorial: "cu3-editorial", "automation-work": "cu3-refresh", "ai-work": "cu3-brain",
    "software-work": "cu3-menu", discover: "cu3-compass", direction: "cu3-process", "build-review": "cu3-check",
    handover: "cu3-exit", practice: "cu3-home", capabilities: "cu3-star", independent: "cu3-account",
    "profile-story": "cu3-account", "profile-resume": "cu3-editorial", "profile-gallery": "cu3-film",
    "content-brief": "cu3-save", "digital-brief": "cu3-expand", "automation-brief": "cu3-next", "growth-brief": "cu3-arrow-up",
    prepare: "cu3-checklist", scope: "cu3-boundary", "contact-route": "cu3-call", "brand-story": "cu3-brand",
    "video-social": "cu3-mic", "digital-site": "cu3-site", "digital-product": "cu3-widget", "smart-assistant": "cu3-help",
    "smart-workflow": "cu3-workflow", "growth-search": "cu3-rank", "growth-campaign": "cu3-notification"
  };

  const chapters = Array.from(document.querySelectorAll(".story-slide"));
  const chapterLinks = Array.from(document.querySelectorAll("[data-dock-section]"));
  const track = document.querySelector(".story-track");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const byRole = function (root, role) { return root.querySelector('[data-role="' + role + '"]'); };

  function makeText(tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value != null) element.textContent = value;
    return element;
  }

  function createFieldButton(field, index, group) {
    const slot = document.createElement("div");
    slot.className = "field-slot";
    const pageNumber = String(Math.max(1, chapters.indexOf(group) + 1)).padStart(2, "0");
    const routeNumber = makeText("span", "field-route-number", pageNumber + "/" + (index + 1));
    routeNumber.dir = "ltr";
    routeNumber.setAttribute("aria-hidden", "true");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "field-card";
    button.dataset.category = field.key;
    button.dataset.baseAccent = field.accent;
    button.style.setProperty("--card-accent", field.accent);
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", field.title + "؛ " + field.caption + "؛ مسیر " + pageNumber + "/" + (index + 1));
    const image = document.createElement("img");
    image.src = field.image;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    const glyph = document.createElement("span");
    glyph.className = "field-icon";
    glyph.setAttribute("aria-hidden", "true");
    glyph.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + (iconPaths[field.icon] || iconPaths.spark) + '"></path></svg>';
    const copy = makeText("span", "field-copy");
    copy.append(makeText("span", "field-name", field.title), makeText("span", "field-caption", field.caption));
    const arrow = makeText("span", "field-arrow", "↙");
    arrow.setAttribute("aria-hidden", "true");
    button.append(image, glyph, copy, arrow);
    slot.append(routeNumber, button);
    button.addEventListener("click", function () { goToRoute(chapters.indexOf(group) * 4 + index, true); });
    button.addEventListener("keydown", function (event) {
      const buttons = Array.from(button.closest(".field-grid").querySelectorAll(".field-card"));
      const at = buttons.indexOf(button);
      let next = at;
      if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = (at + 1) % buttons.length;
      if (event.key === "ArrowRight" || event.key === "ArrowUp") next = (at - 1 + buttons.length) % buttons.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = buttons.length - 1;
      if (next !== at) { event.preventDefault(); buttons[next].focus(); }
    });
    return slot;
  }

  const states = new Map();

  function updateBackdrop(section, selectionKey, imageSrc) {
    const backdrop = section.querySelector(".workspace-backdrop");
    if (!backdrop || !imageSrc) return;
    const request = String(Number(section.dataset.backdropRequest || 0) + 1);
    const currentSelection = section.dataset.backdropSelection;
    section.dataset.backdropRequest = request;
    if (currentSelection && currentSelection !== selectionKey) backdrop.classList.add("is-changing");

    const image = new Image();
    const applyImage = function () {
      if (section.dataset.backdropRequest !== request) return;
      const apply = function () {
        if (section.dataset.backdropRequest !== request) return;
        section.style.setProperty("--active-backdrop-image", 'url("' + imageSrc + '")');
        section.dataset.backdropSelection = selectionKey;
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () { backdrop.classList.remove("is-changing"); });
        });
      };
      window.setTimeout(apply, currentSelection && currentSelection !== selectionKey ? 220 : 0);
    };
    image.onload = applyImage;
    image.onerror = applyImage;
    image.src = imageSrc;
  }

  function renderSubnav(section, group, field, state) {
    state.field = field.key;
    state.itemIndex = 0;
    const tabs = byRole(section, "tabs");
    if (section.dataset.explorer === "home") {
      section.classList.toggle("has-subnav", field.items.length > 0);
      byRole(section, "subnav-label").textContent = "مسیرهای " + field.title;
    }

    const initialItem = field.items.find(function (candidate) { return candidate.id === field.initialItem; }) || field.items[0];
    const initialIndex = field.items.indexOf(initialItem);
    tabs.replaceChildren();
    tabs.setAttribute("aria-label", "مسیرهای " + field.title);
    field.items.forEach(function (item, index) {
      const isInitial = index === initialIndex;
      const tab = makeText("button", "field-tab" + (isInitial ? " is-active" : ""));
      const symbolId = tabIconSymbols[item.id] || "cu3-notification";
      const accent = item.accent || field.accent || group.accent || "#79cbd4";
      const iconFrame = makeText("span", "field-tab-icon");
      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      icon.classList.add("field-tab-symbol");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("aria-hidden", "true");
      icon.setAttribute("focusable", "false");
      use.setAttribute("href", "media/cupiditas-dimensional-icons.svg?v=20261202#" + symbolId);
      icon.appendChild(use);
      const glint = makeText("span", "field-tab-icon-glint");
      const bloom = makeText("span", "field-tab-icon-bloom");
      iconFrame.setAttribute("aria-hidden", "true");
      iconFrame.append(icon, glint, bloom);
      const label = makeText("span", "field-tab-label", item.label);
      tab.append(iconFrame, label);
      tab.type = "button";
      tab.id = section.id + "-tab-" + item.id;
      tab.dataset.itemId = item.id;
      tab.dataset.iconSymbol = symbolId;
      tab.style.setProperty("--tab-accent", accent);
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", section.id + "-detail");
      tab.setAttribute("aria-selected", String(isInitial));
      tab.tabIndex = isInitial ? 0 : -1;
      tab.addEventListener("click", function () { selectItem(section, field.key, index, false); });
      tab.addEventListener("keydown", function (event) {
        const total = field.items.length;
        let next = index;
        if (event.key === "ArrowLeft") next = (index + 1) % total;
        if (event.key === "ArrowRight") next = (index - 1 + total) % total;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = total - 1;
        if (next !== index) { event.preventDefault(); selectItem(section, field.key, next, true); }
      });
      tabs.appendChild(tab);
    });
    const detailStage = section.querySelector(".detail-stage");
    detailStage.id = section.id + "-detail";
    const activeTab = tabs.querySelector('[role="tab"][aria-selected="true"]');
    if (activeTab) detailStage.setAttribute("aria-labelledby", activeTab.id);
    paintDetail(section, group, field, initialItem);
  }

  const profilePhotos = [
    { src: "media/about/portrait-main.jpg", alt: "پرترهٔ آرمان عابدینی در فضایی گرم", label: "پرتره", caption: "یک قاب نزدیک و صمیمی", index: "01 / PORTRAIT" },
    { src: "media/about/look-classic.jpg", alt: "نمای روبه‌رو از کاراکترشیت با پوشش تیره و زرشکی", label: "نمای کلاسیک", caption: "نمای روبه‌رو · پوشش کلاسیک", index: "02 / CLASSIC" },
    { src: "media/about/look-profile.jpg", alt: "نمای نیم‌رخ از کاراکترشیت با کت قهوه‌ای", label: "نیم‌رخ", caption: "نمای نیم‌رخ · جزئیات استایل", index: "03 / PROFILE" },
    { src: "media/about/look-casual.jpg", alt: "نمای روبه‌رو از کاراکترشیت با پوشش روزمره", label: "روزمره", caption: "استایل روزمره · نمای روبه‌رو", index: "04 / CASUAL" }
  ];

  function profileContactMarkup() {
    return '<a class="profile-contact" href="tel:+989174922677" aria-label="تماس با آرمان عابدینی، ۰۹۱۷۴۹۲۲۶۷۷"><span class="profile-contact-copy"><small>CONTACT / DIRECT</small><strong dir="ltr">۰۹۱۷۴۹۲۲۶۷۷</strong></span><span class="profile-contact-arrow" aria-hidden="true">↙</span></a>';
  }

  function profileGalleryMarkup() {
    const first = profilePhotos[0];
    const thumbs = profilePhotos.map(function (photo, index) {
      return '<button class="profile-gallery-thumb' + (index === 0 ? ' is-active' : '') + '" type="button" data-gallery-src="' + photo.src + '" data-gallery-alt="' + photo.alt + '" data-gallery-caption="' + photo.caption + '" data-gallery-index="' + photo.index + '" aria-label="نمایش عکس ' + photo.label + '" aria-pressed="' + String(index === 0) + '"><img src="' + photo.src + '" alt="" loading="lazy" decoding="async"><span>' + photo.label + '</span></button>';
    }).join("");
    return '<div class="profile-photo-gallery" data-role="profile-gallery"><figure class="profile-gallery-feature"><img class="profile-gallery-backdrop" data-role="profile-gallery-backdrop" src="' + first.src + '" alt="" aria-hidden="true" decoding="async"><img class="profile-gallery-portrait" data-role="profile-gallery-feature" src="' + first.src + '" alt="' + first.alt + '" decoding="async"><span class="profile-gallery-corner" aria-hidden="true">AB / 01</span><figcaption><span data-role="profile-gallery-index">' + first.index + '</span><strong data-role="profile-gallery-caption">' + first.caption + '</strong></figcaption></figure><div class="profile-gallery-rail" role="group" aria-label="انتخاب قاب گالری">' + thumbs + '</div></div>';
  }

  function renderProfilePanel(panel, mode) {
    const gallery = profileGalleryMarkup();
    const contact = profileContactMarkup();
    const views = {
      story: '<div class="about-profile about-profile--story" role="region" aria-label="داستان آرمان عابدینی">' + gallery + '<div class="profile-biography"><p class="profile-overline">ABOUT / ARMAN ABEDINI</p><h2>از نخستین فروشگاه<br><em>تا ساختن راه‌حل‌های هوشمند.</em></h2><p class="profile-lead">من آرمان عابدینی‌ام؛ متولد تیر ۱۳۷۳ در شیراز. مسیر حرفه‌ای‌ام را در ۱۸سالگی با ساخت اولین فروشگاه اینترنتی آغاز کردم. امروز علاقه‌ام به برنامه‌نویسی، طراحی و هوش مصنوعی را در ساختن تجربه‌هایی به هم می‌رسانم که برای استفادهٔ واقعی طراحی می‌شوند.</p><div class="profile-story-beats"><div><small>۱۳۹۱</small><strong>اولین فروشگاه</strong></div><div><small>۱۳۹۴</small><strong>نرم‌افزار پاندا</strong></div><div><small>۱۳۹۶</small><strong>تأسیس شرکت</strong></div></div><div class="profile-birth-note"><span>زادگاه</span><strong>شیراز · تیر ۱۳۷۳</strong></div>' + contact + '</div></div>',
      resume: '<div class="about-profile about-profile--resume" role="region" aria-label="رزومهٔ آرمان عابدینی">' + gallery + '<div class="profile-resume-main"><p class="profile-overline">CAREER / SELECTED EXPERIENCE</p><h2>چند ایستگاه از<br><em>مسیر حرفه‌ای من.</em></h2><ol class="profile-timeline"><li><time>تیر ۱۳۷۳</time><div><strong>تولد در شیراز</strong><span>آغاز مسیری که بعدها به فناوری رسید.</span></div></li><li><time>۱۳۹۱</time><div><strong>نخستین فروشگاه اینترنتی</strong><span>در ۱۸سالگی، اولین سایت فروشگاهی‌ام را راه‌اندازی کردم.</span></div></li><li><time>۱۳۹۴</time><div><strong>نرم‌افزار حسابداری پاندا</strong><span>طراحی و برنامه‌نویسی یک نرم‌افزار حسابداری.</span></div></li><li><time>۱۳۹۶</time><div><strong>آرمان گستر مدرن ساپرا</strong><span>تأسیس شرکت سهامی خاص.</span></div></li></ol><div class="profile-resume-notes"><div><small>آموزش</small><p>نخستین گواهی برنامه‌نویسی از آکادمی استرالیا.</p></div><div><small>تجربه‌های دیگر</small><p>تعمیر و ارتقای رایانه؛ آموزش فارکس و رمزارز؛ مدیریت حساب و نوسان‌گیری پروژه‌ای برای شرکت‌های بزرگ امارات.</p></div></div>' + contact + '</div></div>',
      gallery: '<div class="about-profile about-profile--gallery" role="region" aria-label="گالری شخصی و جای نگهداری تصویر آگهی">' + gallery + '<aside class="profile-record"><div class="profile-record-index"><span>PERSONAL ARCHIVE / 1396</span><i aria-hidden="true"></i></div><div class="profile-record-placeholder" role="note" aria-label="تصویر اصل آگهی هنوز در این نسخه موجود نیست"><span class="profile-record-paper" aria-hidden="true"><i></i><i></i><i></i></span><div class="profile-record-placeholder-copy"><small>ORIGINAL SCAN / NOT ON FILE</small><strong>تصویر اصل روزنامه</strong><span>برای نمایش دقیق، خود عکس سند لازم است.</span></div></div><h2>سند اصلی<br><em>در انتظار تصویر.</em></h2><p>بازسازی متنی از نمایش سایت برداشته شد.</p><small class="profile-record-note">بعد از دریافت عکس، همان نسخهٔ خام را بدون بازنویسی متن می‌گذارم.</small>' + contact + '</aside></div>'
    };
    panel.innerHTML = views[mode] || views.story;
    panel.hidden = false;
    panel.querySelectorAll(".profile-gallery-thumb").forEach(function (button) {
      button.addEventListener("click", function () {
        const feature = panel.querySelector('[data-role="profile-gallery-feature"]');
        byRole(panel, "profile-gallery-index").textContent = button.dataset.galleryIndex;
        byRole(panel, "profile-gallery-caption").textContent = button.dataset.galleryCaption;
        feature.classList.add("is-switching");
        window.setTimeout(function () {
          feature.src = button.dataset.gallerySrc;
          feature.alt = button.dataset.galleryAlt;
          byRole(panel, "profile-gallery-backdrop").src = button.dataset.gallerySrc;
          feature.classList.remove("is-switching");
        }, 120);
        panel.querySelectorAll(".profile-gallery-thumb").forEach(function (candidate) {
          const active = candidate === button;
          candidate.classList.toggle("is-active", active);
          candidate.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  function escapePortfolioValue(value) {
    return String(value || "").replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[character];
    });
  }

  function portfolioProjectsFor(field, item) {
    const projects = portfolioProjects[field.key] || [];
    if (field.key === "web") {
      return item.id === "brand-sites" ? projects : projects.filter(function (project) { return project.category === item.id; });
    }
    return projects.filter(function (project) { return project.category === item.id; });
  }

  function portfolioEmptyMessage(field, item) {
    const messages = {
      "video:youtube": ["ویدئوهای بلند و گفتگو", "نمونه‌های یوتیوب و گفتگو را هر وقت آماده باشند، با تصویر شاخص و پیوند تماشا در همین گالری می‌چینیم."],
      "video:campaign-film": ["فیلم‌های برند و لوگوموشن", "روایت‌های معرفی برند، فیلم‌های کمپین و لوگوموشن را در این گالری ببین."],
      "content:social": ["محتوای شبکه‌های اجتماعی", "نمونه‌های شبکه‌های اجتماعی پس از انتخاب و تأیید، در این گالری تصویری قرار می‌گیرند."],
      "content:campaign-content": ["محتوای کمپین", "برای نمایش مجموعه‌های محتوایی کمپین، نمونه‌های واقعی را بعداً به همین گالری اضافه می‌کنیم."],
      "digital-tools:ai-work": ["پروژه‌های هوش مصنوعی", "نمونه‌های این مسیر پس از دریافت شرح و تصویرهای تأییدشده معرفی می‌شوند."],
      "digital-tools:software-work": ["نرم‌افزار و پنل", "تصویرهای محیط نرم‌افزار و معرفی دقیق Abedini Pro 01 پس از دریافت به این گالری افزوده می‌شوند."]
    };
    return messages[field.key + ":" + item.id] || ["نمونه‌های بعدی", "نمونه‌های تأییدشدهٔ این مسیر بعداً به گالری اضافه می‌شوند."];
  }

  function findPortfolioProject(projectId) {
    const groups = Object.keys(portfolioProjects);
    for (let groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
      const found = portfolioProjects[groups[groupIndex]].find(function (project) { return project.id === projectId; });
      if (found) return found;
    }
    return null;
  }

  function portfolioLightbox() {
    let dialog = document.getElementById("portfolio-preview-dialog");
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.id = "portfolio-preview-dialog";
    dialog.className = "portfolio-lightbox";
    dialog.setAttribute("aria-labelledby", "portfolio-preview-title");
    dialog.innerHTML = '<div class="portfolio-lightbox-head"><span class="portfolio-lightbox-brand">ABEDINI AI / PROJECT PREVIEW</span><button type="button" class="portfolio-lightbox-close" data-portfolio-close aria-label="بستن پیش‌نمایش">×</button></div><figure class="portfolio-lightbox-figure"><img data-portfolio-lightbox-image alt=""><figcaption><span data-portfolio-lightbox-domain></span><strong id="portfolio-preview-title" data-portfolio-lightbox-title></strong><p data-portfolio-lightbox-summary></p></figcaption></figure><a class="portfolio-lightbox-link" data-portfolio-lightbox-link target="_blank" rel="noopener noreferrer">مشاهدهٔ پروژه ↗</a>';
    document.body.appendChild(dialog);
    dialog.querySelector("[data-portfolio-close]").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
    return dialog;
  }

  function openPortfolioPreview(project) {
    if (!project || !project.image || project.mode === "video" || project.mode === "pending") return;
    const dialog = portfolioLightbox();
    const image = dialog.querySelector("[data-portfolio-lightbox-image]");
    image.src = project.image;
    image.alt = project.alt || "پیش‌نمایش " + project.title;
    dialog.querySelector("[data-portfolio-lightbox-domain]").textContent = project.domain || "PROJECT PREVIEW";
    dialog.querySelector("[data-portfolio-lightbox-title]").textContent = project.title;
    dialog.querySelector("[data-portfolio-lightbox-summary]").textContent = project.summary;
    const link = dialog.querySelector("[data-portfolio-lightbox-link]");
    if (project.href) {
      link.href = project.href;
      link.textContent = project.action || "مشاهدهٔ پروژه ↗";
      link.hidden = false;
    } else {
      link.hidden = true;
    }
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function portfolioMediaMarkup(project) {
    if (project.mode === "video") {
      const videoFrame = project.frame === "landscape" || project.frame === "square" ? project.frame : "portrait";
      return '<div class="portfolio-media-frame portfolio-media-frame--video portfolio-media-frame--video-' + videoFrame + '"><img class="portfolio-video-atmosphere" src="' + escapePortfolioValue(project.image) + '" alt="" aria-hidden="true" decoding="async"><div class="portfolio-video-device portfolio-video-device--' + videoFrame + '"><video controls preload="none" playsinline poster="' + escapePortfolioValue(project.image) + '" aria-label="پخش ' + escapePortfolioValue(project.title) + '"><source src="' + escapePortfolioValue(project.src) + '" type="video/mp4"></video></div><span class="portfolio-video-duration">' + escapePortfolioValue(project.duration) + '</span></div>';
    }
    if (project.mode === "pending") {
      return '<div class="portfolio-media-frame portfolio-media-frame--pending"><div class="portfolio-pending-art"><span class="portfolio-pending-code">ABEDINI / AUTOMATION</span><strong>PRO<em>01</em></strong><span class="portfolio-pending-rule"></span><p>تصویرهای محیط نرم‌افزار<br>به‌زودی اضافه می‌شوند</p><span class="portfolio-pending-orbit" aria-hidden="true"></span></div></div>';
    }
    return '<div class="portfolio-media-frame portfolio-media-frame--image"><div class="portfolio-browser-bar" aria-hidden="true"><span class="portfolio-browser-dots"><i></i><i></i><i></i></span><span>' + escapePortfolioValue(project.domain) + '</span><span>↗</span></div><button class="portfolio-preview-button" type="button" data-portfolio-preview="' + escapePortfolioValue(project.id) + '" aria-label="بزرگ‌نمایی پیش‌نمایش ' + escapePortfolioValue(project.title) + '"><img src="' + escapePortfolioValue(project.image) + '" alt="' + escapePortfolioValue(project.alt) + '" loading="eager" decoding="async"><span>بزرگ‌نمایی پیش‌نمایش</span></button></div>';
  }

  function renderPortfolioGallery(section, group, field, item) {
    const gallery = section.querySelector('[data-role="portfolio-gallery"]');
    if (!gallery) return;
    const oldVideo = gallery.querySelector("video");
    if (oldVideo) oldVideo.pause();
    const oldRail = gallery.querySelector(".portfolio-gallery-rail");
    const oldScrollLeft = oldRail ? oldRail.scrollLeft : 0;
    const scope = field.key + ":" + item.id;
    const projects = portfolioProjectsFor(field, item);
    section._portfolioGalleryContext = { group: group, field: field, item: item };
    section._portfolioGallerySelections = section._portfolioGallerySelections || {};
    gallery.dataset.scope = scope;
    gallery.dataset.field = field.key;
    gallery.hidden = false;
    gallery.setAttribute("aria-label", "گالری " + field.title + "، " + item.label);
    if (!gallery.dataset.bound) {
      gallery.dataset.bound = "true";
      gallery.addEventListener("click", function (event) {
        const chooseScreen = event.target.closest("[data-portfolio-screen]");
        if (chooseScreen) {
          const context = section._portfolioGalleryContext;
          if (!context) return;
          section._portfolioGalleryScreens = section._portfolioGalleryScreens || {};
          section._portfolioGalleryScreens[gallery.dataset.scope] = Number(chooseScreen.dataset.portfolioScreen);
          renderPortfolioGallery(section, context.group, context.field, context.item);
          const activeButton = gallery.querySelector('[data-portfolio-screen="' + chooseScreen.dataset.portfolioScreen + '"]');
          if (activeButton) {
            try { activeButton.focus({ preventScroll: true }); } catch (error) { activeButton.focus(); }
          }
          return;
        }
        const choose = event.target.closest("[data-portfolio-project]");
        if (choose) {
          const context = section._portfolioGalleryContext;
          if (!context) return;
          section._portfolioGallerySelections[gallery.dataset.scope] = choose.dataset.portfolioProject;
          renderPortfolioGallery(section, context.group, context.field, context.item);
          const activeButton = gallery.querySelector('[data-portfolio-project="' + choose.dataset.portfolioProject + '"]');
          if (activeButton) {
            try { activeButton.focus({ preventScroll: true }); } catch (error) { activeButton.focus(); }
          }
          return;
        }
        const preview = event.target.closest("[data-portfolio-preview]");
        if (preview) {
          const project = findPortfolioProject(preview.dataset.portfolioPreview);
          const screenIndex = section._portfolioGalleryScreens && section._portfolioGalleryScreens[gallery.dataset.scope];
          const selectedScreen = project && project.gallery && project.gallery[screenIndex || 0];
          openPortfolioPreview(selectedScreen ? Object.assign({}, project, selectedScreen) : project);
        }
      });
    }
    const labels = {
      web: ["WEB / PROJECT ARCHIVE", new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(portfolioProjects.web.length) + " سایت"],
      video: ["MOTION / FILM ARCHIVE", new Intl.NumberFormat("fa-IR").format(portfolioProjects.video.length) + " ویدئو"],
      content: ["EDITORIAL / CONTENT", "۰۲ گالری"],
      "digital-tools": ["AUTOMATION / PRODUCT", "۰۶ نما"]
    };
    const header = labels[field.key] || ["SELECTED WORK", String(projects.length).padStart(2, "0") + " آثار"];
    if (!projects.length) {
      const empty = portfolioEmptyMessage(field, item);
      gallery.innerHTML = '<div class="portfolio-gallery-topline"><span>' + escapePortfolioValue(header[0]) + '</span><strong>' + escapePortfolioValue(header[1]) + '</strong></div><div class="portfolio-gallery-empty"><span class="portfolio-empty-index">' + escapePortfolioValue(item.id.toUpperCase()) + '</span><div class="portfolio-empty-mark" aria-hidden="true"><i></i><i></i><i></i></div><h3>' + escapePortfolioValue(empty[0]) + '</h3><p>' + escapePortfolioValue(empty[1]) + '</p><span class="portfolio-empty-note">گالری برای نمونه‌های تازه آماده است</span></div>';
      return;
    }
    const selectionKey = section._portfolioGallerySelections[scope];
    let activeIndex = projects.findIndex(function (project) { return project.id === selectionKey; });
    if (activeIndex < 0) activeIndex = 0;
    const active = projects[activeIndex];
    section._portfolioGallerySelections[scope] = active.id;
    section._portfolioGalleryScreens = section._portfolioGalleryScreens || {};
    const screenshots = active.gallery || [];
    let screenshotIndex = Number(section._portfolioGalleryScreens[scope] || 0);
    if (!Number.isInteger(screenshotIndex) || screenshotIndex < 0 || screenshotIndex >= screenshots.length) screenshotIndex = 0;
    const selectedScreenshot = screenshots[screenshotIndex];
    const featuredProject = selectedScreenshot ? Object.assign({}, active, selectedScreenshot, { domain: active.domain + " / " + selectedScreenshot.caption }) : active;
    byRole(section, "detail-kicker").textContent = active.domain || item.kicker;
    byRole(section, "detail-title").textContent = active.title;
    byRole(section, "detail-description").textContent = active.summary;
    const detailsList = byRole(section, "deliverables");
    detailsList.replaceChildren.apply(detailsList, (active.highlights || active.tags || []).map(function (line) { return makeText("li", "", line); }));
    byRole(section, "detail-outcome").textContent = active.mode === "pending"
      ? "برای تکمیل معرفی، تصاویر محیط نرم‌افزار و فهرست قابلیت‌های تأییدشده لازم است."
      : active.pdf
        ? "تخفیف تمدید ماه بعد بر اساس پلن از ۱۵ تا ۵۰ میلیون تومان است؛ مبلغ پایهٔ اشتراک ماهانه در بروشور اعلام نشده. امکانات شرح‌داده‌شده متعلق به معرفی محصول‌اند؛ پیش‌نمایش پیامکی این صفحه آزمایشی است و ارسال واقعی یا اتصال API ندارد."
      : screenshots.length
        ? "این نماها تصاویر نمونهٔ رابط‌اند؛ محیط پنل نسخهٔ آزمایشی است و ارسال واقعی پیامک یا اتصال API ندارد."
      : active.href
        ? "پیش‌نمایش این صفحه از نسخهٔ زنده ثبت شده؛ برای دیدن تجربهٔ کامل، سایت را باز کن."
        : "نمونه را همین‌جا پخش کن؛ کلیپ با بارگذاری تنبل آماده می‌شود.";
    const detailAction = byRole(section, "detail-action");
    if (active.href) {
      detailAction.href = active.href;
      detailAction.target = "_blank";
      detailAction.rel = "noopener noreferrer";
      byRole(section, "action-label").textContent = active.action || "مشاهدهٔ پروژه";
    } else {
      detailAction.href = group.actionHref;
      detailAction.removeAttribute("target");
      detailAction.removeAttribute("rel");
      byRole(section, "action-label").textContent = group.actionLabel;
    }
    const detailPdfAction = byRole(section, "detail-pdf-action");
    if (detailPdfAction) {
      detailPdfAction.classList.toggle("is-visible", Boolean(active.pdf));
      if (active.pdf) detailPdfAction.href = active.pdf;
      else detailPdfAction.removeAttribute("href");
    }
    const detailPricing = byRole(section, "detail-pricing");
    if (detailPricing) {
      if (active.pricing && active.pricing.length) {
        detailPricing.classList.add("is-visible");
        detailPricing.innerHTML = '<span>هزینهٔ راه‌اندازی</span><div>' + active.pricing.map(function (plan) { return '<span><small>' + escapePortfolioValue(plan.name) + '</small><strong>' + escapePortfolioValue(plan.setup) + '</strong></span>'; }).join("") + '</div>';
      } else {
        detailPricing.classList.remove("is-visible");
        detailPricing.replaceChildren();
      }
    }
    const tags = (active.tags || []).map(function (tag) { return '<span>' + escapePortfolioValue(tag) + '</span>'; }).join("");
    const pricing = active.pricing && active.pricing.length
      ? '<div class="portfolio-project-pricing" aria-label="تعرفهٔ راه‌اندازی پلن‌ها"><span>هزینهٔ راه‌اندازی</span><div>' + active.pricing.map(function (plan) { return '<span><small>' + escapePortfolioValue(plan.name) + '</small><strong>' + escapePortfolioValue(plan.setup) + '</strong></span>'; }).join("") + '</div><small>' + escapePortfolioValue(active.renewal || "") + '</small></div>'
      : "";
    const actions = [
      active.href ? '<a class="portfolio-project-link" href="' + escapePortfolioValue(active.href) + '" target="_blank" rel="noopener noreferrer">' + escapePortfolioValue(active.action || "مشاهدهٔ پروژه") + '<span aria-hidden="true">↗</span></a>' : "",
      active.androidDownload ? '<a class="portfolio-project-link portfolio-project-download" href="' + escapePortfolioValue(active.androidDownload) + '" download aria-label="دریافت نسخهٔ Android بازی آری آی">دانلود نسخهٔ اندروید <span aria-hidden="true">↓</span></a>' : "",
      active.pdf ? '<a class="portfolio-project-link portfolio-project-pdf" href="' + escapePortfolioValue(active.pdf) + '" target="_blank" rel="noopener noreferrer" aria-label="' + escapePortfolioValue(active.pdfAction || "مشاهدهٔ فایل PDF") + '">' + escapePortfolioValue(active.pdfAction || "مشاهدهٔ PDF") + '<span aria-hidden="true">↗</span></a>' : "",
      active.image && active.mode !== "video" && active.mode !== "pending" ? '<button class="portfolio-project-zoom" type="button" data-portfolio-preview="' + escapePortfolioValue(active.id) + '">پیش‌نمایش کامل</button>' : ""
    ].join("");
    const track = screenshots.length > 1
      ? '<div class="portfolio-gallery-rail portfolio-gallery-rail--screens" role="group" aria-label="انتخاب نمای پنل">' + screenshots.map(function (screen, index) {
        return '<button class="portfolio-gallery-thumb portfolio-gallery-screen-thumb' + (index === screenshotIndex ? ' is-active' : '') + '" type="button" data-portfolio-screen="' + index + '" aria-label="نمایش نمای ' + escapePortfolioValue(screen.caption) + '" aria-pressed="' + String(index === screenshotIndex) + '"><img src="' + escapePortfolioValue(screen.image) + '" alt="" loading="lazy" decoding="async"><span><small>ABEDINI AI / SMS</small><strong>' + escapePortfolioValue(screen.caption) + '</strong></span></button>';
      }).join("") + '</div>'
      : projects.length > 1 ? '<div class="portfolio-gallery-rail" role="group" aria-label="انتخاب نمونهٔ گالری">' + projects.map(function (project, index) {
      const thumb = project.mode === "pending" ? '<span class="portfolio-thumb-pending" aria-hidden="true">P' + String(index + 1).padStart(2, "0") + '</span>' : '<img src="' + escapePortfolioValue(project.image) + '" alt="" loading="lazy" decoding="async">';
      return '<button class="portfolio-gallery-thumb' + (index === activeIndex ? ' is-active' : '') + '" type="button" data-portfolio-project="' + escapePortfolioValue(project.id) + '" aria-label="نمایش ' + escapePortfolioValue(project.title) + '" aria-pressed="' + String(index === activeIndex) + '">' + thumb + '<span><small>' + escapePortfolioValue(project.domain || project.duration || "PROJECT") + '</small><strong>' + escapePortfolioValue(project.title) + '</strong></span></button>';
      }).join("") + '</div>' : '<div class="portfolio-gallery-single-note">یک پروژه در این مسیر · آمادهٔ افزودن نمونه‌های بعدی</div>';
    const note = field.key === "web" ? '<p class="portfolio-gallery-note">چندین وب‌سایت دیگر نیز به‌تدریج به این آرشیو اضافه می‌شوند.</p>' : "";
    const currentCount = String(activeIndex + 1).padStart(2, "0") + '<span>/</span>' + String(projects.length).padStart(2, "0");
    gallery.innerHTML = '<div class="portfolio-gallery-topline"><span>' + escapePortfolioValue(header[0]) + '</span><strong>' + escapePortfolioValue(header[1]) + '</strong></div><div class="portfolio-gallery-feature">' + portfolioMediaMarkup(featuredProject) + '<div class="portfolio-project-info"><div class="portfolio-project-heading"><span>' + escapePortfolioValue(active.domain || "PROJECT SAMPLE") + '</span><strong>' + escapePortfolioValue(currentCount) + '</strong></div><h3>' + escapePortfolioValue(active.title) + '</h3><p>' + escapePortfolioValue(active.summary) + '</p><div class="portfolio-project-tags">' + tags + '</div>' + pricing + '<div class="portfolio-project-actions">' + actions + '</div></div></div>' + track + note;
    const newRail = gallery.querySelector(".portfolio-gallery-rail");
    if (newRail) newRail.scrollLeft = oldScrollLeft;
  }

  function paintDetail(section, group, field, item) {
    const visual = section.querySelector(".detail-visual");
    if (visual) visual.classList.add("is-changing");
    if (section.dataset.explorer === "home" || section.dataset.explorer === "work" || section.dataset.explorer === "collaboration") {
      const itemAccent = item.accent || field.accent;
      const itemImage = item.image || field.image;
      section.style.setProperty("--field-accent", itemAccent);
      const activeCategory = section.querySelector(".field-card.is-active");
      if (activeCategory) activeCategory.style.setProperty("--card-accent", itemAccent);
      const dockSection = section.dataset.explorer === "home" ? "top" : section.dataset.explorer;
      const chapterLink = document.querySelector('.chapter-dock-link[data-dock-section="' + dockSection + '"]');
      if (chapterLink) chapterLink.style.setProperty("--chapter-accent", itemAccent);
      updateBackdrop(section, item.id, itemImage);
    }
    byRole(section, "detail-kicker").textContent = item.kicker;
    byRole(section, "detail-title").innerHTML = item.title;
    byRole(section, "detail-description").textContent = item.description;
    if (visual) {
      byRole(section, "visual-index").textContent = item.kicker;
      byRole(section, "visual-caption").textContent = field.caption;
      byRole(section, "detail-image").src = item.image || field.image;
      byRole(section, "detail-image").alt = item.alt || field.alt;
    }
    const list = byRole(section, "deliverables");
    list.replaceChildren.apply(list, item.deliverables.map(function (line) { return makeText("li", "", line); }));
    byRole(section, "detail-outcome").textContent = item.outcome;
    byRole(section, "detail-action").href = group.actionHref;
    byRole(section, "detail-action").removeAttribute("target");
    byRole(section, "detail-action").removeAttribute("rel");
    byRole(section, "action-label").textContent = group.actionLabel;
    const detailStage = section.querySelector(".detail-stage");
    const profilePanel = byRole(section, "profile-panel");
    const profileMode = section.dataset.explorer === "collaboration" && field.key === "about";
    section.classList.toggle("is-profile-story", profileMode && item.id === "profile-story");
    section.classList.toggle("is-profile-resume", profileMode && item.id === "profile-resume");
    section.classList.toggle("is-profile-gallery", profileMode && item.id === "profile-gallery");
    if (detailStage) detailStage.classList.toggle("is-profile-mode", profileMode);
    if (profilePanel) {
      if (profileMode) renderProfilePanel(profilePanel, item.profileView);
      else profilePanel.hidden = true;
    }
    if (section.dataset.explorer === "work") {
      renderPortfolioGallery(section, group, field, item);
    }
    if (section.dataset.explorer === "collaboration" && item.id === "contact-route") {
      byRole(section, "detail-action").href = "tel:+989174922677";
      byRole(section, "action-label").textContent = "تماس مستقیم با آرمان";
    }
    if (visual) window.setTimeout(function () { visual.classList.remove("is-changing"); }, 100);
    section.classList.add("motion-ready");
  }

  function selectItem(section, fieldKey, itemIndex, focusTab) {
    const group = explorers[section.dataset.explorer];
    const field = group.fields.find(function (candidate) { return candidate.key === fieldKey; });
    if (!field || !field.items[itemIndex]) return;
    const state = states.get(section);
    const tabs = Array.from(byRole(section, "tabs").querySelectorAll('[role="tab"]'));
    tabs.forEach(function (tab, index) {
      const active = index === itemIndex;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focusTab) tab.focus();
    });
    section.querySelector(".detail-stage").id = section.id + "-detail";
    const activeTab = tabs[itemIndex];
    if (activeTab) section.querySelector(".detail-stage").setAttribute("aria-labelledby", activeTab.id);
    state.itemIndex = itemIndex;
    paintDetail(section, group, field, field.items[itemIndex]);
  }

  function selectField(section, fieldKey, focusButton) {
    const group = explorers[section.dataset.explorer];
    const field = group.fields.find(function (candidate) { return candidate.key === fieldKey; });
    if (!field) return;
    const state = states.get(section);
    section.style.setProperty("--field-accent", field.accent);
    byRole(section, "group-label").textContent = group.label;
    byRole(section, "selection-title").textContent = field.title;
    byRole(section, "selection-summary").textContent = field.summary;
    byRole(section, "subnav-label").textContent = section.dataset.explorer === "work" ? "دسته‌های " + field.title : "مسیرهای " + field.title;
    const buttons = Array.from(byRole(section, "categories").querySelectorAll(".field-card"));
    buttons.forEach(function (button) {
      const active = button.dataset.category === field.key;
      button.style.setProperty("--card-accent", button.dataset.baseAccent || field.accent);
      button.classList.toggle("is-active", active);
      button.parentElement.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
      if (active && focusButton) button.focus();
    });
    state.field = field.key;
    renderSubnav(section, group, field, state);
  }

  function mountExplorer(section) {
    const group = explorers[section.dataset.explorer];
    const state = { field: group.initial, itemIndex: 0 };
    states.set(section, state);
    const categoryRoot = byRole(section, "categories");
    group.fields.forEach(function (field, index) { categoryRoot.appendChild(createFieldButton(field, index, section)); });
    selectField(section, group.initial, false);
  }

  function setupHeroDepthInteraction() {
    const title = document.querySelector("#top [data-role='detail-title']");
    if (!title) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let resetTimer = 0;

    function clearDepth() {
      window.clearTimeout(resetTimer);
      title.style.setProperty("--hero-tilt-x", "0deg");
      title.style.setProperty("--hero-tilt-y", "0deg");
      title.style.setProperty("--hero-specular-x", "0px");
      title.style.setProperty("--hero-specular-y", "-1px");
    }
    function trackDepth(event) {
      window.clearTimeout(resetTimer);
      const bounds = title.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1));
      const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1));
      const isTouch = event.pointerType === "touch";
      const tilt = motionPreference.matches ? 0 : isTouch ? 2.4 : event.pointerType === "pen" ? 4.2 : 6;
      const shineMotion = motionPreference.matches ? 0 : 1;
      title.style.setProperty("--hero-tilt-x", (-y * tilt).toFixed(2) + "deg");
      title.style.setProperty("--hero-tilt-y", (x * tilt).toFixed(2) + "deg");
      title.style.setProperty("--hero-specular-x", (-x * 2.2 * shineMotion).toFixed(2) + "px");
      title.style.setProperty("--hero-specular-y", (-y * 1.6 * shineMotion - 1).toFixed(2) + "px");
    }
    function settleTouch() {
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(clearDepth, 520);
    }

    title.addEventListener("pointermove", trackDepth, { passive: true });
    title.addEventListener("pointerdown", trackDepth, { passive: true });
    title.addEventListener("pointerup", settleTouch, { passive: true });
    title.addEventListener("pointercancel", clearDepth, { passive: true });
    title.addEventListener("pointerleave", function (event) {
      if (event.pointerType !== "touch") clearDepth();
    }, { passive: true });
    window.addEventListener("blur", clearDepth);
    window.addEventListener("resize", clearDepth, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) clearDepth();
    });
    motionPreference.addEventListener("change", function (event) {
      if (event.matches) clearDepth();
    });
  }

  chapters.forEach(mountExplorer);
  setupHeroDepthInteraction();

  const scheduleBrandMark = function () {
    import("./brand-mark.js").then(function (module) {
      module.mountBrandMarks();
    }).catch(function () {
      // The static brand mark remains available if the optional 3D layer cannot load.
    });
  };
  if (document.querySelector("[data-brand-mark]")) {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(scheduleBrandMark, { timeout: 1800 });
    } else {
      window.setTimeout(scheduleBrandMark, 1100);
    }
  }

  const scheduleCompanion = function () {
    import("./companion.js").then(function (module) {
      module.mountCompanion({ chapters: chapters, track: track, getActiveChapter: function () { return activeChapter; } });
    }).catch(function () {
      // The site remains usable if this optional interaction cannot load.
    });
  };
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(scheduleCompanion, { timeout: 1800 });
  } else {
    window.setTimeout(scheduleCompanion, 1200);
  }

  function nearestChapterIndex() {
    return Math.max(0, Math.min(chapters.length - 1, Math.round(track.scrollLeft / Math.max(track.clientWidth, 1))));
  }

  let activeChapter = -1;
  const fieldsPerChapter = 4;
  let routeCursor = 0;
  let pendingChapterTarget = -1;
  let pendingChapterTimer = 0;

  function routeHash(index) {
    const chapterIndex = Math.floor(index / fieldsPerChapter);
    const fieldNumber = index % fieldsPerChapter + 1;
    return "#" + chapters[chapterIndex].id + "/" + fieldNumber;
  }

  function initialRouteForChapter(index) {
    const section = chapters[index];
    const group = explorers[section.dataset.explorer];
    const state = states.get(section);
    const selected = group.fields.findIndex(function (field) { return field.key === (state && state.field || group.initial); });
    return index * fieldsPerChapter + Math.max(0, selected);
  }

  function syncDock(index, updateHash) {
    if (index < 0 || index >= chapters.length) return;
    if (activeChapter !== index) {
      activeChapter = index;
      chapterLinks.forEach(function (link) {
        const active = link.dataset.dockSection === chapters[index].id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      document.documentElement.style.setProperty("--dock-current-accent", getComputedStyle(chapters[index]).getPropertyValue("--field-accent").trim());
    }
    if (updateHash) {
      const hash = routeHash(routeCursor);
      if (window.location.hash !== hash) window.history.replaceState(null, "", hash);
    }
  }

  function goToChapter(index, pushHistory) {
    index = Math.max(0, Math.min(chapters.length - 1, index));
    goToRoute(initialRouteForChapter(index), pushHistory);
  }

  function goToRoute(index, pushHistory) {
    const routeCount = chapters.length * fieldsPerChapter;
    index = ((index % routeCount) + routeCount) % routeCount;
    const chapterIndex = Math.floor(index / fieldsPerChapter);
    const fieldIndex = index % fieldsPerChapter;
    const section = chapters[chapterIndex];
    const group = explorers[section.dataset.explorer];
    const field = group.fields[fieldIndex];
    if (!field) return;

    const changed = routeCursor !== index;
    routeCursor = index;
    selectField(section, field.key, false);
    syncDock(chapterIndex, false);
    const hash = routeHash(index);
    if (pushHistory && changed) window.history.pushState(null, "", hash);
    else if (window.location.hash !== hash) window.history.replaceState(null, "", hash);

    if (chapterIndex !== nearestChapterIndex()) {
      pendingChapterTarget = chapterIndex;
      window.clearTimeout(pendingChapterTimer);
      pendingChapterTimer = window.setTimeout(function () {
        pendingChapterTarget = -1;
        syncRouteFromScroll();
      }, reduceMotion ? 80 : 1400);
      track.scrollTo({ left: chapterIndex * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  function syncRouteFromScroll() {
    const chapterIndex = nearestChapterIndex();
    if (pendingChapterTarget >= 0 && chapterIndex !== pendingChapterTarget) return;
    if (pendingChapterTarget >= 0) {
      pendingChapterTarget = -1;
      window.clearTimeout(pendingChapterTimer);
    }
    const section = chapters[chapterIndex];
    const group = explorers[section.dataset.explorer];
    const state = states.get(section);
    const fieldIndex = group.fields.findIndex(function (field) { return field.key === state.field; });
    routeCursor = chapterIndex * fieldsPerChapter + Math.max(0, fieldIndex);
    syncDock(chapterIndex, false);
    const hash = routeHash(routeCursor);
    if (window.location.hash !== hash) window.history.replaceState(null, "", hash);
  }

  chapterLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const targetIndex = chapters.findIndex(function (section) { return section.id === link.dataset.dockSection; });
      goToChapter(targetIndex, true);
    });
  });
  document.querySelectorAll(".detail-action, .dock-signature").forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = link.getAttribute("href");
      if (!target || target.charAt(0) !== "#") return;
      const targetIndex = chapters.findIndex(function (section) { return "#" + section.id === target; });
      if (targetIndex < 0) return;
      event.preventDefault();
      goToChapter(targetIndex, true);
    });
  });

  let scrollFrame = 0;
  track.addEventListener("scroll", function () {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(function () {
      scrollFrame = 0;
      syncRouteFromScroll();
    });
  }, { passive: true });

  function gestureTarget(target) {
    return target instanceof Element ? target : target && target.parentElement;
  }

  function findNestedScroller(target, axis) {
    let element = gestureTarget(target);
    while (element && element !== track) {
      const style = getComputedStyle(element);
      const overflow = axis === "x" ? style.overflowX : style.overflowY;
      const extent = axis === "x" ? element.scrollWidth - element.clientWidth : element.scrollHeight - element.clientHeight;
      if (/(auto|scroll|overlay)/.test(overflow) && extent > 2) return element;
      element = element.parentElement;
    }
    return null;
  }

  function nestedScrollerCanMove(element, axis, contentDelta) {
    if (!element) return false;
    if (axis === "y") {
      const max = Math.max(0, element.scrollHeight - element.clientHeight);
      return contentDelta > 0 ? element.scrollTop < max - 1 : element.scrollTop > 1;
    }
    const max = Math.max(0, element.scrollWidth - element.clientWidth);
    const isRtl = getComputedStyle(element).direction === "rtl";
    const position = isRtl ? clamp(-element.scrollLeft, 0, max) : clamp(element.scrollLeft, 0, max);
    return contentDelta > 0 ? position < max - 1 : position > 1;
  }

  function dominantGestureAxis(deltaX, deltaY) {
    return Math.abs(deltaY) > Math.abs(deltaX) * 1.12 ? "y" : "x";
  }

  function isDesktopWheelNavigationZone(target) {
    const element = gestureTarget(target);
    if (!element) return false;
    if (element.closest(".field-grid")) return true;
    if (element.closest(".chapter-dock, .subnav-bar, .selection-band, .detail-stage, #site-companion, .skip-link, button, a, input, textarea, select, [contenteditable='true']")) return false;
    return Boolean(element.closest(".story-slide"));
  }

  function resetWheelState(state) {
    state.axis = "";
    state.accumulator = 0;
    state.source = null;
  }

  function consumeWheelStep(event, axis, delta, state, source, onStep) {
    event.preventDefault();
    const now = performance.now();
    if (now - state.lastAt > 220 || state.axis !== axis || state.source !== source) state.accumulator = 0;
    state.axis = axis;
    state.source = source;
    state.lastAt = now;
    if (now < state.lockedUntil) return;
    state.accumulator += axis === "y" ? delta : -delta;
    if (Math.abs(state.accumulator) < 34) return;
    const direction = state.accumulator > 0 ? 1 : -1;
    state.accumulator = 0;
    state.lockedUntil = now + 460;
    onStep(direction);
  }

  function scrollRailByItem(rail, direction) {
    if (!rail) return;
    const style = getComputedStyle(rail);
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
    if (max < 2) return;
    const isRtl = style.direction === "rtl";
    const position = isRtl ? clamp(-rail.scrollLeft, 0, max) : clamp(rail.scrollLeft, 0, max);
    const firstItem = rail.firstElementChild;
    const gap = parseFloat(style.columnGap || style.gap) || 0;
    const step = firstItem ? firstItem.getBoundingClientRect().width + gap : Math.max(100, rail.clientWidth * .65);
    const nextPosition = clamp(position + direction * step, 0, max);
    rail.scrollTo({ left: isRtl ? -nextPosition : nextPosition, behavior: reduceMotion ? "auto" : "smooth" });
  }

  function stepPortfolioGallery(feature, direction) {
    const gallery = feature && feature.closest(".portfolio-gallery");
    if (!gallery) return;
    const projects = Array.from(gallery.querySelectorAll("[data-portfolio-project]"));
    if (projects.length < 2) return;
    const current = projects.findIndex(function (project) { return project.classList.contains("is-active"); });
    const next = ((current < 0 ? 0 : current) + direction + projects.length) % projects.length;
    projects[next].click();
    const active = gallery.querySelector("[data-portfolio-project].is-active");
    if (active) active.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function stepPortfolioScreens(feature, direction) {
    const gallery = feature && feature.closest(".portfolio-gallery");
    const screens = gallery ? Array.from(gallery.querySelectorAll("[data-portfolio-screen]")) : [];
    if (screens.length < 2) return false;
    const current = screens.findIndex(function (screen) { return screen.classList.contains("is-active"); });
    const next = ((current < 0 ? 0 : current) + direction + screens.length) % screens.length;
    screens[next].click();
    return true;
  }

  function stepPortfolioTabs(tabs, direction) {
    const buttons = tabs ? Array.from(tabs.querySelectorAll('[role="tab"]')) : [];
    if (buttons.length < 2) return false;
    const current = buttons.findIndex(function (button) { return button.classList.contains("is-active"); });
    const next = ((current < 0 ? 0 : current) + direction + buttons.length) % buttons.length;
    buttons[next].click();
    return true;
  }

  let touchGesture = null;
  let lastTouchNavigationAt = 0;
  track.addEventListener("touchstart", function (event) {
    if (event.touches.length !== 1) { touchGesture = null; return; }
    const touch = event.touches[0];
    touchGesture = {
      id: touch.identifier,
      startX: touch.clientX,
      startY: touch.clientY,
      target: gestureTarget(event.target),
      axis: "",
      scroller: null,
      initialScroll: 0
    };
  }, { passive: true });

  track.addEventListener("touchmove", function (event) {
    if (!touchGesture || event.touches.length !== 1) { touchGesture = null; return; }
    const touch = event.touches[0];
    const deltaX = touch.clientX - touchGesture.startX;
    const deltaY = touch.clientY - touchGesture.startY;
    if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 9) return;
    if (!touchGesture.axis) {
      touchGesture.axis = dominantGestureAxis(deltaX, deltaY);
      touchGesture.scroller = findNestedScroller(touchGesture.target, touchGesture.axis);
      if (touchGesture.scroller) {
        touchGesture.initialScroll = touchGesture.axis === "x" ? touchGesture.scroller.scrollLeft : touchGesture.scroller.scrollTop;
      }
    }
    const contentDelta = -(touchGesture.axis === "x" ? deltaX : deltaY);
    if (nestedScrollerCanMove(touchGesture.scroller, touchGesture.axis, contentDelta)) return;
    if (event.cancelable) event.preventDefault();
  }, { passive: false });

  track.addEventListener("touchend", function (event) {
    if (!touchGesture) return;
    let touch = null;
    for (let i = 0; i < event.changedTouches.length; i += 1) {
      if (event.changedTouches[i].identifier === touchGesture.id) { touch = event.changedTouches[i]; break; }
    }
    if (!touch) { touchGesture = null; return; }
    const gesture = touchGesture;
    touchGesture = null;
    const deltaX = touch.clientX - gesture.startX;
    const deltaY = touch.clientY - gesture.startY;
    const axis = gesture.axis || dominantGestureAxis(deltaX, deltaY);
    const axisDelta = axis === "x" ? deltaX : deltaY;
    const threshold = Math.max(42, Math.min(68, Math.min(window.innerWidth, window.innerHeight) * .065));
    if (Math.abs(axisDelta) < threshold) return;

    const scroller = gesture.scroller || findNestedScroller(gesture.target, axis);
    if (scroller) {
      const finalScroll = axis === "x" ? scroller.scrollLeft : scroller.scrollTop;
      if (Math.abs(finalScroll - gesture.initialScroll) > 2) return;
      const contentDelta = -axisDelta;
      if (nestedScrollerCanMove(scroller, axis, contentDelta)) return;
    }
    const now = performance.now();
    if (now - lastTouchNavigationAt < 420) return;
    lastTouchNavigationAt = now;
    const nextDirection = axis === "x" ? axisDelta < 0 : axisDelta > 0;
    goToRoute(routeCursor + (nextDirection ? 1 : -1), true);
  }, { passive: true });
  track.addEventListener("touchcancel", function () { touchGesture = null; }, { passive: true });

  const routeWheelState = { axis: "", accumulator: 0, lastAt: 0, lockedUntil: 0, source: null };
  const railWheelState = { axis: "", accumulator: 0, lastAt: 0, lockedUntil: 0, source: null };
  const dockWheelState = { axis: "", accumulator: 0, lastAt: 0, lockedUntil: 0, source: null };
  track.addEventListener("wheel", function (event) {
    const axis = dominantGestureAxis(event.deltaX, event.deltaY);
    const delta = axis === "x" ? event.deltaX : event.deltaY;
    if (!delta) return;
    const hoveredTarget = document.elementFromPoint(event.clientX, event.clientY) || event.target;

    const desktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const portfolio = gestureTarget(hoveredTarget).closest(".workspace--portfolio");
    if (desktopPointer && portfolio) {
      const portfolioTabs = gestureTarget(hoveredTarget).closest(".workspace--portfolio .field-tabs");
      if (portfolioTabs) {
        resetWheelState(routeWheelState);
        consumeWheelStep(event, axis, delta, railWheelState, portfolioTabs, function (direction) {
          stepPortfolioTabs(portfolioTabs, direction);
        });
        return;
      }

      const projectRail = gestureTarget(hoveredTarget).closest(".workspace--portfolio .portfolio-gallery-rail:not(.portfolio-gallery-rail--screens)");
      if (projectRail) {
        resetWheelState(routeWheelState);
        consumeWheelStep(event, axis, delta, railWheelState, projectRail, function (direction) {
          stepPortfolioGallery(projectRail, direction);
        });
        return;
      }

      const portfolioFeature = gestureTarget(hoveredTarget).closest(".workspace--portfolio .portfolio-gallery-feature");
      if (portfolioFeature) {
        resetWheelState(routeWheelState);
        const gallery = portfolioFeature.closest(".portfolio-gallery");
        const screenCount = gallery ? gallery.querySelectorAll("[data-portfolio-screen]").length : 0;
        if (screenCount > 1) {
          consumeWheelStep(event, axis, delta, railWheelState, portfolioFeature, function (direction) {
            stepPortfolioScreens(portfolioFeature, direction);
          });
        }
        return;
      }
    }

    const portfolioFeature = gestureTarget(hoveredTarget).closest(".workspace--portfolio .portfolio-gallery-feature");
    if (portfolioFeature) {
      resetWheelState(routeWheelState);
      resetWheelState(railWheelState);
      consumeWheelStep(event, axis, delta, railWheelState, portfolioFeature, function (direction) {
        stepPortfolioGallery(portfolioFeature, direction);
      });
      return;
    }

    const horizontalRail = gestureTarget(hoveredTarget).closest(".field-tabs, .portfolio-gallery-rail, .profile-gallery-rail");
    if (horizontalRail) {
      resetWheelState(routeWheelState);
      consumeWheelStep(event, axis, delta, railWheelState, horizontalRail, function (direction) {
        scrollRailByItem(horizontalRail, direction);
      });
      return;
    }

    const nestedScroller = findNestedScroller(hoveredTarget, axis);
    if (nestedScrollerCanMove(nestedScroller, axis, delta)) {
      resetWheelState(routeWheelState);
      resetWheelState(railWheelState);
      return;
    }
    if (!isDesktopWheelNavigationZone(hoveredTarget)) {
      resetWheelState(routeWheelState);
      resetWheelState(railWheelState);
      if (event.cancelable) event.preventDefault();
      return;
    }
    resetWheelState(railWheelState);
    consumeWheelStep(event, axis, delta, routeWheelState, track, function (direction) {
      goToRoute(routeCursor + direction, true);
    });
  }, { passive: false });

  const chapterDock = document.querySelector(".chapter-dock");
  if (chapterDock) {
    chapterDock.addEventListener("wheel", function (event) {
      const axis = dominantGestureAxis(event.deltaX, event.deltaY);
      const delta = axis === "x" ? event.deltaX : event.deltaY;
      if (!delta) return;
      resetWheelState(routeWheelState);
      resetWheelState(railWheelState);
      consumeWheelStep(event, axis, delta, dockWheelState, chapterDock, function (direction) {
        const chapterIndex = nearestChapterIndex();
        const nextChapter = (chapterIndex + direction + chapters.length) % chapters.length;
        goToChapter(nextChapter, true);
      });
    }, { passive: false });
  }

  window.addEventListener("keydown", function (event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest("button, a, input, textarea, select, [contenteditable='true']")) return;
    let next = routeCursor;
    if (event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "PageDown" || event.key === " ") next += 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown" || event.key === "PageUp") next -= 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = chapters.length * fieldsPerChapter - 1;
    if (next !== routeCursor) { event.preventDefault(); goToRoute(next, true); }
  });

  function restoreFromHash() {
    const match = /^#([^/]+)(?:\/([1-4]))?$/.exec(window.location.hash);
    const targetChapter = match ? chapters.findIndex(function (section) { return section.id === match[1]; }) : -1;
    const chapterIndex = targetChapter < 0 ? 0 : targetChapter;
    const route = match && match[2]
      ? chapterIndex * fieldsPerChapter + Number(match[2]) - 1
      : initialRouteForChapter(chapterIndex);
    const boundedRoute = Math.max(0, Math.min(chapters.length * fieldsPerChapter - 1, route));
    const section = chapters[Math.floor(boundedRoute / fieldsPerChapter)];
    const field = explorers[section.dataset.explorer].fields[boundedRoute % fieldsPerChapter];
    routeCursor = boundedRoute;
    selectField(section, field.key, false);
    pendingChapterTarget = -1;
    window.clearTimeout(pendingChapterTimer);
    track.scrollLeft = Math.floor(boundedRoute / fieldsPerChapter) * track.clientWidth;
    syncDock(Math.floor(boundedRoute / fieldsPerChapter), false);
    const hash = routeHash(boundedRoute);
    if (window.location.hash !== hash) window.history.replaceState(null, "", hash);
  }
  window.addEventListener("popstate", restoreFromHash);
  window.addEventListener("hashchange", restoreFromHash);
  window.addEventListener("resize", function () {
    track.scrollTo({ left: Math.max(0, activeChapter) * track.clientWidth, behavior: "auto" });
  }, { passive: true });
  window.addEventListener("load", restoreFromHash);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  restoreFromHash();
  document.documentElement.classList.add("motion-ready");
})();
