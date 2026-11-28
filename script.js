const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

const translations = {
  uz: {
    navHome:'Bosh sahifa',navAbout:'Biz haqimizda',navProducts:'Mahsulotlar',navProcess:'Ishlab chiqarish',navFarm:'Yem-xashak bazasi',navTeam:'Jamoamiz',navDelivery:'Yetkazib berish',navContact:'Aloqa',navLocation:'Bizning manzilimiz',locationKicker:'BIZNING MANZILIMIZ',locationTitle:'Bizni <em>xaritadan toping.</em>',locationText:'Vodiy Organic fabrikasining joylashuvini xaritadan ko‘ring va bizga yo‘nalish oling.',locationName:'Vodiy Organic fabrikasi',locationAddress:'Fabrika joylashuvi',locationButton:'Google Maps’da yo‘nalish olish ↗',headerCta:"Bog'lanish",
    farmKicker:'O‘Z YERLARIMIZ',farmTitle:'500 gektar yer — <em>o‘z yem-xashak bazamiz.</em>',farmIntro:'Parrandalar uchun zarur yem-xashakni o‘z dalalarimizda yetishtiramiz.',farmLandTitle:'500 gektar yer maydoni',farmLandText:'Kompaniyaning o‘z yer maydonlari',farmFeedTitle:'Yem-xashak ta’minoti',farmFeedText:'Yetishtirilgan hosil parrandalar ozuqasi uchun',cornTitle:'Makkajo‘xori',cornText:'Parrandalar uchun ozuqa tayyorlashda foydalaniladi.',wheatTitle:'Bug‘doy',wheatText:'O‘z dalalarimizda yetishtiriladigan don mahsuloti.',
    techKicker:'ZAMONAVIY TEXNOLOGIYA',techTitle:'Parrandachilikda <em>Hellmann texnologiyalari.</em>',techIntro:'Parrandalarni boqish jarayonida Germaniyaning Hellmann Poultry Equipment kompaniyasi texnologiyalaridan foydalaniladi.',techSilosCaption:'Yem saqlash siloslari',techBrandCaption:'Hellmann Poultry Equipment',techNote:'Ushbu bo‘limda korxonada foydalanilayotgan uskunalarning taqdim etilgan fotosuratlari joylashtirilgan.',
    directorRole:'DIREKTOR',directorCaption:'Vodiy Organic rahbari',salesManagerRole:'SOTUV MENEJERI',teamKicker:'BIZNING JAMOA',teamTitle:'Har bir yo‘nalishda <em>o‘z mutaxassislari.</em>',teamIntro:'Ishlab chiqarishning turli bosqichlarida tajribali jamoa faoliyat yuritadi.',teamSales:'Sotuv bo‘limi',teamSalesText:'Mijozlar bilan ishlash va buyurtmalarni muvofiqlashtirish.',teamFarmers:'Dehqonlar',teamFarmersText:'Dalalarda bug‘doy va makkajo‘xori yetishtirish.',teamVets:'Veterinarlar',teamVetsText:'Parrandalar salomatligi va parvarishini nazorat qilish.',teamQuality:'Tuxum nazoratchilari',teamQualityText:'Tuxumlarni tekshirish, saralash va sifatini nazorat qilish.',
    deliveryKicker:'YETKAZIB BERISH',deliveryTitle:'O‘zbekiston bo‘ylab <em>yetkazib berish xizmati.</em>',deliveryText:'Buyurtmalarni O‘zbekistonning turli hududlariga yetkazib berish xizmati mavjud. Yetkazib berish shartlarini bilish uchun sotuv bo‘limimiz bilan bog‘laning.',deliveryButton:'Buyurtma va yetkazib berish',deliveryBadge:'O‘zbekiston bo‘ylab',deliverySub:'Buyurtmalarni yetkazib berish',
    heroEyebrow:'VODIY ORGANIC BILAN TANISHING',heroTitle:'Tabiat ne’mati.<br><em>Har kuni yangi sifat.</em>',heroText:"Dasturxoningiz uchun tuxum mahsulotlari. Biz har bir bosqichda sifat, mas'uliyat va ishonchga e'tibor qaratamiz.",heroButton:'Mahsulotlarimiz',learnMore:"Batafsil ma'lumot",heroNote:'Tabiatdan ilhomlangan yondashuv',
    aboutKicker:'KOMPANIYA HAQIDA',aboutOverline:'BIZNING QADRIYATLARIMIZ',aboutTitle:'Yaxshi mahsulot<br>ishonchdan boshlanadi.',aboutText:"Vodiy Organic — tuxum yetishtirish yo'nalishida faoliyat yurituvchi kompaniya. Biz mahsulot sifati, mas'uliyatli ishlab chiqarish va mijozlar ishonchini o'z faoliyatimizning muhim tamoyillari deb bilamiz.",discoverProcess:'Jarayonimiz bilan tanishing',value1Title:"Sifatga e'tibor",value1Text:'Har bir bosqichda mas’uliyatli yondashuv.',value2Title:'Ishonch',value2Text:'Hamkorlar va mijozlar bilan ochiq munosabat.',value3Title:'Tabiiylik',value3Text:'Tabiatga hurmat bilan qarash.',
    productsKicker:'MAHSULOTLAR',productsTitle:'Oddiylikdagi <em>mukammallik.</em>',productsIntro:'Mahsulotlarimiz haqida ma’lumot oling va hamkorlik bo‘yicha biz bilan bog‘laning.',featured:'ASOSIY MAHSULOT',packaging:'QADOQLASH',eggTitle:'Tuxum mahsulotlari',eggText:'Kundalik iste’mol uchun mo‘ljallangan tuxum mahsulotlari.',packTitle:'Qadoqlash yechimlari',packText:'Mahsulotni saqlash va yetkazish uchun qadoqlash turlari.',productDisclaimer:'Mahsulot turlari, o‘lchamlari va qadoqlash tafsilotlari kompaniya tomonidan tasdiqlangach yangilanadi.',
    processCaption:'Sifatga e’tibor — har bir bosqichda.',processKicker:'ISHLAB CHIQARISH',processTitle:'Jarayonga e’tibor.<br><em>Natijaga ishonch.</em>',processText:'Mas’uliyatli ishlab chiqarish — mahsulotni yetishtirishdan tortib, saralash va qadoqlashgacha bo‘lgan barcha bosqichlarga e’tibor berishdir.',step1:'Parvarish va nazorat',step2:'Yig‘ish va saralash',step3:'Qadoqlash va yetkazish',processDisclaimer:'Jarayon tafsilotlari kompaniyaning amaldagi ishlab chiqarish amaliyotiga muvofiq to‘ldiriladi.',
    qualityKicker:'BIZNING YONDASHUV',qualityTitle:'Ishonch — <em>har bir tanlovda.</em>',qualityText:'Biz uchun sifat shunchaki so‘z emas. U kundalik ishimizda e’tibor qaratadigan muhim tamoyildir.',quality1Title:'Mas’uliyat',quality1Text:'Ishlab chiqarish jarayoniga mas’uliyat bilan yondashish.',quality2Title:'Shaffoflik',quality2Text:'Mahsulot va kompaniya haqida aniq ma’lumot berish.',quality3Title:'Hamkorlik',quality3Text:'Uzoq muddatli va ishonchli munosabatlarni qadrlash.',
    partnerOverline:'BIRGALIKDA ISHLAYMIZ',partnerTitle:'Hamkorlikni boshlashga tayyormisiz?',contactUs:'Biz bilan bog‘laning',contactKicker:'ALOQA',contactTitle:'Keling,<br><em>suhbatlashamiz.</em>',contactText:'Mahsulotlar, hamkorlik yoki boshqa savollaringiz bo‘lsa, bizga xabar yuboring.',phoneLabel:'TELEFON',phonePlaceholder:'Telefon raqami kiritiladi',addressLabel:'MANZIL',addressPlaceholder:'Kompaniya manzili kiritiladi',formName:'Ismingiz',formPhone:'Telefon raqamingiz',formTopic:'Murojaat mavzusi',formMessage:'Xabaringiz',sendMessage:'Xabarni tayyorlash',formHint:'Tugmani bosganingizda xabar Telegram orqali yuborishga tayyorlanadi.',footerText:'Tabiat ne’mati. Har kuni yangi sifat.',backTop:'Yuqoriga',footerRights:'Barcha huquqlar himoyalangan.'
  },
  ru: {
    navHome:'Главная',navAbout:'О компании',navProducts:'Продукция',navProcess:'Производство',navFarm:'Кормовая база',navTeam:'Наша команда',navDelivery:'Доставка',navContact:'Контакты',navLocation:'Наш адрес',locationKicker:'НАШ АДРЕС',locationTitle:'Найдите нас <em>на карте.</em>',locationText:'Посмотрите расположение фабрики Vodiy Organic и проложите маршрут.',locationName:'Фабрика Vodiy Organic',locationAddress:'Расположение фабрики',locationButton:'Маршрут в Google Maps ↗',headerCta:'Связаться',
    farmKicker:'СОБСТВЕННЫЕ ЗЕМЛИ',farmTitle:'500 гектаров — <em>собственная кормовая база.</em>',farmIntro:'Мы выращиваем кормовые культуры на собственных полях для птицы.',farmLandTitle:'500 гектаров земли',farmLandText:'Собственные земельные участки компании',farmFeedTitle:'Кормовое обеспечение',farmFeedText:'Выращенный урожай предназначен для кормления птицы',cornTitle:'Кукуруза',cornText:'Используется для приготовления корма для птицы.',wheatTitle:'Пшеница',wheatText:'Зерновая культура, выращиваемая на собственных полях.',
    techKicker:'СОВРЕМЕННЫЕ ТЕХНОЛОГИИ',techTitle:'Технологии <em>Hellmann в птицеводстве.</em>',techIntro:'В процессе кормления птицы используются технологии немецкой компании Hellmann Poultry Equipment.',techSilosCaption:'Силосы для хранения корма',techBrandCaption:'Hellmann Poultry Equipment',techNote:'В этом разделе размещены предоставленные фотографии оборудования, используемого на предприятии.',
    directorRole:'ДИРЕКТОР',directorCaption:'Руководитель Vodiy Organic',salesManagerRole:'МЕНЕДЖЕР ПО ПРОДАЖАМ',teamKicker:'НАША КОМАНДА',teamTitle:'В каждом направлении — <em>свои специалисты.</em>',teamIntro:'На разных этапах производства работает команда специалистов.',teamSales:'Отдел продаж',teamSalesText:'Работа с клиентами и координация заказов.',teamFarmers:'Аграрии',teamFarmersText:'Выращивание пшеницы и кукурузы на полях.',teamVets:'Ветеринары',teamVetsText:'Контроль здоровья и ухода за птицей.',teamQuality:'Контролёры яиц',teamQualityText:'Проверка, сортировка и контроль качества яиц.',
    deliveryKicker:'ДОСТАВКА',deliveryTitle:'Доставка <em>по всему Узбекистану.</em>',deliveryText:'Доступна доставка заказов в различные регионы Узбекистана. Чтобы узнать условия доставки, свяжитесь с отделом продаж.',deliveryButton:'Заказ и доставка',deliveryBadge:'По всему Узбекистану',deliverySub:'Доставка заказов',
    heroEyebrow:'ЗНАКОМЬТЕСЬ С VODIY ORGANIC',heroTitle:'Дар природы.<br><em>Качество каждый день.</em>',heroText:'Яичная продукция для вашего стола. На каждом этапе мы уделяем внимание качеству, ответственности и доверию.',heroButton:'Наша продукция',learnMore:'Подробнее',heroNote:'Подход, вдохновлённый природой',
    aboutKicker:'О КОМПАНИИ',aboutOverline:'НАШИ ЦЕННОСТИ',aboutTitle:'Хороший продукт<br>начинается с доверия.',aboutText:'Vodiy Organic — компания, работающая в сфере производства яиц. Качество продукции, ответственное производство и доверие клиентов являются важными принципами нашей деятельности.',discoverProcess:'Узнать о нашем процессе',value1Title:'Внимание к качеству',value1Text:'Ответственный подход на каждом этапе.',value2Title:'Доверие',value2Text:'Открытые отношения с партнёрами и клиентами.',value3Title:'Естественность',value3Text:'Уважительное отношение к природе.',
    productsKicker:'ПРОДУКЦИЯ',productsTitle:'Совершенство <em>в простоте.</em>',productsIntro:'Узнайте о нашей продукции и свяжитесь с нами по вопросам сотрудничества.',featured:'ОСНОВНОЙ ПРОДУКТ',packaging:'УПАКОВКА',eggTitle:'Яичная продукция',eggText:'Яичная продукция для повседневного потребления.',packTitle:'Варианты упаковки',packText:'Варианты упаковки для хранения и доставки продукции.',productDisclaimer:'Виды продукции, размеры и детали упаковки будут обновлены после подтверждения компанией.',
    processCaption:'Внимание к качеству на каждом этапе.',processKicker:'ПРОИЗВОДСТВО',processTitle:'Внимание к процессу.<br><em>Уверенность в результате.</em>',processText:'Ответственное производство предполагает внимание ко всем этапам — от выращивания до сортировки и упаковки продукции.',step1:'Уход и контроль',step2:'Сбор и сортировка',step3:'Упаковка и доставка',processDisclaimer:'Описание процесса будет дополнено в соответствии с фактической практикой компании.',
    qualityKicker:'НАШ ПОДХОД',qualityTitle:'Доверие — <em>в каждом выборе.</em>',qualityText:'Для нас качество — не просто слово, а важный принцип ежедневной работы.',quality1Title:'Ответственность',quality1Text:'Ответственный подход к производственному процессу.',quality2Title:'Прозрачность',quality2Text:'Предоставление точной информации о продукции и компании.',quality3Title:'Партнёрство',quality3Text:'Ценим долгосрочные и надёжные отношения.',
    partnerOverline:'РАБОТАЕМ ВМЕСТЕ',partnerTitle:'Готовы начать сотрудничество?',contactUs:'Связаться с нами',contactKicker:'КОНТАКТЫ',contactTitle:'Давайте<br><em>поговорим.</em>',contactText:'Напишите нам, если у вас есть вопросы о продукции или сотрудничестве.',phoneLabel:'ТЕЛЕФОН',phonePlaceholder:'Добавьте номер телефона',addressLabel:'АДРЕС',addressPlaceholder:'Добавьте адрес компании',formName:'Ваше имя',formPhone:'Ваш номер телефона',formTopic:'Тема обращения',formMessage:'Ваше сообщение',sendMessage:'Подготовить сообщение',formHint:'После нажатия кнопки сообщение будет подготовлено для отправки через Telegram.',footerText:'Дар природы. Качество каждый день.',backTop:'Наверх',footerRights:'Все права защищены.'
  },
  en: {
    navHome:'Home',navAbout:'About us',navProducts:'Products',navProcess:'Production',navFarm:'Feed crops',navTeam:'Our team',navDelivery:'Delivery',navContact:'Contact',navLocation:'Our location',locationKicker:'OUR LOCATION',locationTitle:'Find us <em>on the map.</em>',locationText:'View the location of the Vodiy Organic facility and get directions.',locationName:'Vodiy Organic facility',locationAddress:'Factory location',locationButton:'Get directions in Google Maps ↗',headerCta:'Get in touch',
    farmKicker:'OUR OWN LAND',farmTitle:'500 hectares — <em>our own feed supply.</em>',farmIntro:'We grow feed crops on our own fields for our poultry.',farmLandTitle:'500 hectares of land',farmLandText:'The company’s own land plots',farmFeedTitle:'Feed supply',farmFeedText:'The harvested crops are used as poultry feed',cornTitle:'Corn',cornText:'Used in preparing feed for poultry.',wheatTitle:'Wheat',wheatText:'A grain crop grown on our own fields.',
    techKicker:'MODERN TECHNOLOGY',techTitle:'<em>Hellmann technologies</em> in poultry farming.',techIntro:'Technologies from Germany’s Hellmann Poultry Equipment are used in the poultry feeding process.',techSilosCaption:'Feed storage silos',techBrandCaption:'Hellmann Poultry Equipment',techNote:'This section features the equipment photographs supplied for the facility.',
    directorRole:'DIRECTOR',directorCaption:'Head of Vodiy Organic',salesManagerRole:'SALES MANAGER',teamKicker:'OUR TEAM',teamTitle:'<em>Specialists</em> in every area.',teamIntro:'A dedicated team works across the different stages of production.',teamSales:'Sales department',teamSalesText:'Customer relations and order coordination.',teamFarmers:'Farmers',teamFarmersText:'Growing wheat and corn in the fields.',teamVets:'Veterinarians',teamVetsText:'Monitoring poultry health and care.',teamQuality:'Egg quality inspectors',teamQualityText:'Checking, sorting and monitoring egg quality.',
    deliveryKicker:'DELIVERY',deliveryTitle:'<em>Delivery service</em> throughout Uzbekistan.',deliveryText:'Orders can be delivered to different regions of Uzbekistan. Contact our sales department to learn about delivery terms.',deliveryButton:'Orders and delivery',deliveryBadge:'Throughout Uzbekistan',deliverySub:'Order delivery',
    heroEyebrow:'DISCOVER VODIY ORGANIC',heroTitle:'Nature’s goodness.<br><em>Quality, every day.</em>',heroText:'Egg products for your table. We focus on quality, responsibility and trust at every stage.',heroButton:'Our products',learnMore:'Learn more',heroNote:'An approach inspired by nature',
    aboutKicker:'ABOUT THE COMPANY',aboutOverline:'OUR VALUES',aboutTitle:'A good product<br>begins with trust.',aboutText:'Vodiy Organic is a company operating in the egg production sector. Product quality, responsible production and customer trust are important principles of our work.',discoverProcess:'Discover our process',value1Title:'Focus on quality',value1Text:'A responsible approach at every stage.',value2Title:'Trust',value2Text:'Open relationships with partners and customers.',value3Title:'Natural approach',value3Text:'Respect for nature.',
    productsKicker:'OUR PRODUCTS',productsTitle:'Perfection <em>in simplicity.</em>',productsIntro:'Learn about our products and contact us to discuss cooperation.',featured:'FEATURED PRODUCT',packaging:'PACKAGING',eggTitle:'Egg products',eggText:'Egg products intended for everyday consumption.',packTitle:'Packaging options',packText:'Packaging options for product storage and delivery.',productDisclaimer:'Product types, sizes and packaging details will be updated once confirmed by the company.',
    processCaption:'Attention to quality at every stage.',processKicker:'PRODUCTION',processTitle:'Care in the process.<br><em>Confidence in the result.</em>',processText:'Responsible production means paying attention to every stage, from raising and collection to sorting and packaging.',step1:'Care and supervision',step2:'Collection and sorting',step3:'Packaging and delivery',processDisclaimer:'Production details will be completed according to the company’s actual practices.',
    qualityKicker:'OUR APPROACH',qualityTitle:'Trust — <em>in every choice.</em>',qualityText:'For us, quality is more than a word. It is an important principle in our everyday work.',quality1Title:'Responsibility',quality1Text:'A responsible approach to the production process.',quality2Title:'Transparency',quality2Text:'Providing clear information about products and the company.',quality3Title:'Partnership',quality3Text:'We value long-term and trusted relationships.',
    partnerOverline:'LET’S WORK TOGETHER',partnerTitle:'Ready to start a partnership?',contactUs:'Contact us',contactKicker:'CONTACT',contactTitle:'Let’s<br><em>talk.</em>',contactText:'Send us a message if you have questions about our products or cooperation.',phoneLabel:'PHONE',phonePlaceholder:'Phone number to be added',addressLabel:'ADDRESS',addressPlaceholder:'Company address to be added',formName:'Your name',formPhone:'Your phone number',formTopic:'Inquiry topic',formMessage:'Your message',sendMessage:'Prepare message',formHint:'Clicking the button prepares your message to be sent via Telegram.',footerText:'Nature’s goodness. Quality, every day.',backTop:'Back to top',footerRights:'All rights reserved.'
  }
};

const languageSelect = document.getElementById('language');
languageSelect.addEventListener('change', e => {
  const lang = translations[e.target.value] ? e.target.value : 'uz';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
});

document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const hint = document.getElementById('formHint');
  const data = new FormData(form);
  const payload = {
    name: String(data.get('name') || '').trim(),
    phone: String(data.get('phone') || '').trim(),
    orderType: String(data.get('topic') || '').trim(),
    message: String(data.get('message') || '').trim()
  };

  if (!payload.name || !payload.phone) {
    hint.textContent = 'Iltimos, ism va telefon raqamingizni kiriting.';
    return;
  }

  button.disabled = true;
  const originalButtonText = button.innerHTML;
  button.innerHTML = 'Yuborilmoqda…';
  hint.textContent = 'Xabaringiz yuborilmoqda…';

  try {
    const response = await fetch('https://project--d284b598-0fbb-5900-9544-1c93def268c2-dev.lovable.app/api/public/send-telegram-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success !== true) {
      throw new Error(result.error || 'Xabarni yuborishda xatolik yuz berdi.');
    }
    hint.textContent = 'Xabaringiz Telegram guruhiga muvaffaqiyatli yuborildi. Rahmat!';
    form.reset();
  } catch (error) {
    hint.textContent = error.message || 'Xabar yuborilmadi. Iltimos, keyinroq urinib ko‘ring.';
  } finally {
    button.disabled = false;
    button.innerHTML = originalButtonText;
  }
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
