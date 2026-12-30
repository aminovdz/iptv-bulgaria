export type Lang = 'bg' | 'en';

export interface PricingTier {
  id: string;
  nameBg: string;
  nameEn: string;
  durationBg: string;
  durationEn: string;
  price: string;
  monthlyEquivalentBg: string;
  monthlyEquivalentEn: string;
  currency: string;
  isBestValue: boolean;
  badgeBg?: string;
  badgeEn?: string;
  featuresBg: string[];
  featuresEn: string[];
  whatsappMessageBg: string;
  whatsappMessageEn: string;
}

export interface CityInfo {
  slug: string;
  nameBg: string;
  nameEn: string;
  regionBg: string;
  regionEn: string;
  populationBg: string;
  populationEn: string;
  ispNoteBg: string;
  ispNoteEn: string;
  localPitchBg: string;
  localPitchEn: string;
}

export interface CompetitorInfo {
  slug: string;
  name: string;
  url: string;
  categoryBg: string;
  categoryEn: string;
  weaknessesBg: string[];
  weaknessesEn: string[];
  comparisonRowsBg: Array<{ feature: string; ours: string; theirs: string }>;
  comparisonRowsEn: Array<{ feature: string; ours: string; theirs: string }>;
}

export interface VerifiedReview {
  name: string;
  cityBg: string;
  cityEn: string;
  planBg: string;
  planEn: string;
  datePublished: string;
  ratingValue: string;
  textBg: string;
  textEn: string;
}

export const SITE_CONFIG = {
  brandName: 'IPTV Bulgaria',
  domain: 'iptv-bg.cloud',
  siteUrl: 'https://iptv-bg.cloud',
  language: 'bg-BG',
  htmlLang: 'bg',
  country: 'България',
  countryEn: 'Bulgaria',
  primaryKeyword: 'bulsatcom iptv',
  secondaryKeywords: [
    'bulsatcom iptv',
    'iptv bg',
    'iptv bulsatcom',
    'българска телевизия онлайн',
    '4k iptv без насичане',
  ],
  colors: {
    primary: '#10B981',
    secondary: '#DC2626',
    accent: '#F59E0B',
  },
  currency: 'EUR',
  lowPrice: '5.00',
  highPrice: '35.00',
  rating: {
    value: '4.9',
    count: '1485',
    best: '5',
    worst: '1',
  },
  contact: {
    emailPrimary: 'contact@iptv-bg.cloud',
    emailSecondary: 'support@castvera.com',
    whatsappUrl: 'https://wa.me/18036582620',
    whatsappDisplay: '+775644888',
    whatsappChannelUrl: 'https://whatsapp.com/channel/0029VayVaLpD8SE3bf8wMY3v',
    telegramUrl: 'https://t.me/castvera_com',
    address: 'бул. Витоша 89, ет. 4, 1408 София, България',
    addressEn: '89 Vitosha Blvd, Floor 4, 1408 Sofia, Bulgaria',
    streetAddress: 'бул. Витоша 89, ет. 4',
    postalCode: '1408',
    locality: 'София',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Vitosha+Blvd+89,+Sofia,+Bulgaria&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  sports: {
    targetLeague: 'Първа лига (efbet Лига) & Шампионска лига',
    targetLeagueEn: 'Bulgarian First League & UEFA Champions League',
    apiEndpoints: [
      'https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4626',
      'https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/scoreboard',
    ],
  },
} as const;

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    name: 'Георги Петров',
    cityBg: 'София',
    cityEn: 'Sofia',
    planBg: '12-Месечен План',
    planEn: '12-Month Plan',
    datePublished: '2026-10-18',
    ratingValue: '5',
    textBg: 'Кристално чист 4K футбол без никакво забавяне по време на дербитата от Първа лига. Инсталацията на моя Smart TV отне под 2 минути.',
    textEn: 'Crystal-clear 4K football with zero lag during Bulgarian First League derbies. Setup on my Smart TV took under 2 minutes.',
  },
  {
    name: 'Иван Димитров',
    cityBg: 'Пловдив',
    cityEn: 'Plovdiv',
    planBg: '12-Месечен План',
    planEn: '12-Month Plan',
    datePublished: '2026-11-04',
    ratingValue: '5',
    textBg: 'Ненадмината стабилност за 35 EUR на година. Екипът в WhatsApp ми помогна с активацията на TiviMate за по-малко от 30 секунди.',
    textEn: 'Unbeatable stability for 35 EUR a year. WhatsApp support helped me activate TiviMate in under 30 seconds.',
  },
  {
    name: 'Николай Стоянов',
    cityBg: 'Варна',
    cityEn: 'Varna',
    planBg: '6-Месечен План',
    planEn: '6-Month Plan',
    datePublished: '2026-11-12',
    ratingValue: '5',
    textBg: 'Ползвам го във Варна и при пътувания в Германия. Anti-Freeze™ технологията наистина работи — нулево насичане.',
    textEn: 'I use it in Varna and when travelling in Germany. Anti-Freeze™ technology genuinely delivers zero buffering.',
  },
  {
    name: 'Елена Георгиева',
    cityBg: 'Бургас',
    cityEn: 'Burgas',
    planBg: '12-Месечен План',
    planEn: '12-Month Plan',
    datePublished: '2026-11-19',
    ratingValue: '5',
    textBg: 'Много сме доволни у дома. Всички новини, детски програми и кино премиери вървят гладко в 4K без договори.',
    textEn: 'Very happy at home. News, family entertainment, and cinema releases run smoothly in 4K without any contracts.',
  },
  {
    name: 'Мартин Василев',
    cityBg: 'Русе',
    cityEn: 'Ruse',
    planBg: '3-Месечен План',
    planEn: '3-Month Plan',
    datePublished: '2026-11-27',
    ratingValue: '5',
    textBg: 'Тествах първо с 3-месечния пакет за 10 EUR и 24-часовата гаранция. Вече преминах на 12-месечния план.',
    textEn: 'Started with the 10 EUR 3-month plan and 24-hour guarantee. Already upgraded to the 12-month Best Value tier.',
  },
  {
    name: 'Стефан Колев',
    cityBg: 'София (Лондон)',
    cityEn: 'Sofia (London Expat)',
    planBg: '12-Месечен План',
    planEn: '12-Month Plan',
    datePublished: '2026-12-02',
    ratingValue: '5',
    textBg: 'Живея в чужбина и това е най-сигурният IPTV BG достъп за семейството ми в 4K качество без VPN.',
    textEn: 'Living abroad, this is the most reliable IPTV BG access for my family in 4K quality without needing a VPN.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'plan-12m',
    nameBg: '12-Месечен План',
    nameEn: '12-Month Plan',
    durationBg: '12 месеца',
    durationEn: '12 months',
    price: '35',
    monthlyEquivalentBg: '2.92 EUR / мес.',
    monthlyEquivalentEn: '2.92 EUR / mo',
    currency: 'EUR',
    isBestValue: true,
    badgeBg: 'Най-изгоден • Best Value',
    badgeEn: 'Best Value • Save 42%',
    featuresBg: [
      '4K Ultra HD & Full HD стабилност',
      'Anti-Freeze™ технология (99.9% ъптайм)',
      'Мигновено активиране до 2 минути',
      'Спорт на живо, Премиум футбол и Кино премиери',
      'Пълен EPG ТВ справочник и 7-дневен архив',
      '24/7 поддръжка на български и английски',
      '24-часова гаранция за връщане на сумата',
    ],
    featuresEn: [
      '4K Ultra HD & Full HD Stability',
      'Anti-Freeze™ Technology (99.9% Uptime)',
      'Instant Activation in Under 2 Minutes',
      'Live Sports, Premium Football & Cinema Releases',
      'Full EPG TV Guide & 7-Day Catch-Up',
      '24/7 Support in Bulgarian & English',
      '24-Hour Money-Back Guarantee',
    ],
    whatsappMessageBg: 'Здравейте, искам да поръчам 12-Месечен План (35 EUR - Най-изгоден) за IPTV Bulgaria.',
    whatsappMessageEn: 'Hello, I would like to order the 12-Month Plan (35 EUR - Best Value) for IPTV Bulgaria.',
  },
  {
    id: 'plan-6m',
    nameBg: '6-Месечен План',
    nameEn: '6-Month Plan',
    durationBg: '6 месеца',
    durationEn: '6 months',
    price: '20',
    monthlyEquivalentBg: '3.33 EUR / мес.',
    monthlyEquivalentEn: '3.33 EUR / mo',
    currency: 'EUR',
    isBestValue: false,
    badgeBg: 'Популярен избор',
    badgeEn: 'Popular Choice',
    featuresBg: [
      '4K Ultra HD & Full HD стабилност',
      'Anti-Freeze™ технология (99.9% ъптайм)',
      'Мигновено активиране до 2 минути',
      'Спорт на живо, Премиум футбол и Кино премиери',
      'Пълен EPG ТВ справочник',
      '24/7 приоритетна поддръжка',
    ],
    featuresEn: [
      '4K Ultra HD & Full HD Stability',
      'Anti-Freeze™ Technology (99.9% Uptime)',
      'Instant Activation in Under 2 Minutes',
      'Live Sports, Premium Football & Cinema Releases',
      'Full EPG TV Guide',
      '24/7 Priority Support',
    ],
    whatsappMessageBg: 'Здравейте, искам да поръчам 6-Месечен План (20 EUR) за IPTV Bulgaria.',
    whatsappMessageEn: 'Hello, I would like to order the 6-Month Plan (20 EUR) for IPTV Bulgaria.',
  },
  {
    id: 'plan-3m',
    nameBg: '3-Месечен План',
    nameEn: '3-Month Plan',
    durationBg: '3 месеца',
    durationEn: '3 months',
    price: '10',
    monthlyEquivalentBg: '3.33 EUR / мес.',
    monthlyEquivalentEn: '3.33 EUR / mo',
    currency: 'EUR',
    isBestValue: false,
    featuresBg: [
      '4K Ultra HD & Full HD стабилност',
      'Anti-Freeze™ технология',
      'Мигновено активиране',
      'Съвместим със Smart TV, Firestick и Android',
      'Пълен EPG ТВ справочник',
    ],
    featuresEn: [
      '4K Ultra HD & Full HD Stability',
      'Anti-Freeze™ Technology',
      'Instant Activation',
      'Compatible with Smart TV, Firestick & Android',
      'Full EPG TV Guide',
    ],
    whatsappMessageBg: 'Здравейте, искам да поръчам 3-Месечен План (10 EUR) за IPTV Bulgaria.',
    whatsappMessageEn: 'Hello, I would like to order the 3-Month Plan (10 EUR) for IPTV Bulgaria.',
  },
  {
    id: 'plan-1m',
    nameBg: '1-Месечен План',
    nameEn: '1-Month Plan',
    durationBg: '1 месец',
    durationEn: '1 month',
    price: '5',
    monthlyEquivalentBg: '5.00 EUR / мес.',
    monthlyEquivalentEn: '5.00 EUR / mo',
    currency: 'EUR',
    isBestValue: false,
    featuresBg: [
      '4K Ultra HD & Full HD стабилност',
      'Anti-Freeze™ технология',
      'Мигновено активиране',
      'Идеален за тест на всички устройства',
      '24-часова гаранция за възстановяване',
    ],
    featuresEn: [
      '4K Ultra HD & Full HD Stability',
      'Anti-Freeze™ Technology',
      'Instant Activation',
      'Ideal for Testing on Any Device',
      '24-Hour Money-Back Guarantee',
    ],
    whatsappMessageBg: 'Здравейте, искам да поръчам 1-Месечен План (5 EUR) за IPTV Bulgaria.',
    whatsappMessageEn: 'Hello, I would like to order the 1-Month Plan (5 EUR) for IPTV Bulgaria.',
  },
];

export const TARGET_CITIES: CityInfo[] = [
  {
    slug: 'sofia',
    nameBg: 'София',
    nameEn: 'Sofia',
    regionBg: 'София-град',
    regionEn: 'Sofia City Province',
    populationBg: '1.3 млн.',
    populationEn: '1.3M',
    ispNoteBg: 'Оптимизирано маршрутизиране през софийските пиъринг центрове за пинг под 8 ms.',
    ispNoteEn: 'Optimized peering across Sofia data centers for sub-8ms streaming latency.',
    localPitchBg: 'Гледайте българска телевизия и европейски дербита в 4K от всеки квартал на София — от Люлин и Младост до Лозенец и Витоша.',
    localPitchEn: 'Watch Bulgarian live streams and European football derbies in 4K from anywhere in Sofia with zero contracts.',
  },
  {
    slug: 'plovdiv',
    nameBg: 'Пловдив',
    nameEn: 'Plovdiv',
    regionBg: 'Пловдивска област',
    regionEn: 'Plovdiv Province',
    populationBg: '350 хил.',
    populationEn: '350K',
    ispNoteBg: 'Директна оптична свързаност с Южна България без загуба на пакети вечер.',
    ispNoteEn: 'Direct fiber routing for Southern Bulgaria with zero evening packet loss.',
    localPitchBg: 'Стабилен 4K стрийминг в Пловдив за дербитата на Първа лига, международен спорт и семейно кино без договори.',
    localPitchEn: 'Stable 4K streaming in Plovdiv for Bulgarian First League derbies, live sports, and cinema releases.',
  },
  {
    slug: 'varna',
    nameBg: 'Варна',
    nameEn: 'Varna',
    regionBg: 'Черноморски регион',
    regionEn: 'Black Sea Coast',
    populationBg: '340 хил.',
    populationEn: '340K',
    ispNoteBg: 'Двойно подсигурени CDN възли за крайбрежието с 99.9% ъптайм целогодишно.',
    ispNoteEn: 'Dual-redundant coastal CDN nodes ensuring 99.9% year-round uptime.',
    localPitchBg: 'Насладете се на мигновено активиране и кристално 4K качество във Варна на Smart TV, Android Box или таблет.',
    localPitchEn: 'Enjoy instant activation and crystal-clear 4K quality in Varna on Smart TV, Android Box, or tablet.',
  },
  {
    slug: 'burgas',
    nameBg: 'Бургас',
    nameEn: 'Burgas',
    regionBg: 'Бургаска област',
    regionEn: 'Burgas Province',
    populationBg: '210 хил.',
    populationEn: '210K',
    ispNoteBg: 'Ниска латентност и адаптивен битрейт за домашни и мобилни 5G мрежи в Бургас.',
    ispNoteEn: 'Low-latency adaptive bitrate optimized for home fiber and 5G networks in Burgas.',
    localPitchBg: 'Без кабели и без антени в Бургас — включете IPTV Bulgaria за секунди и гледайте спорт на живо без прекъсване.',
    localPitchEn: 'No cables or dishes in Burgas — activate IPTV Bulgaria in seconds and stream live sports buffer-free.',
  },
  {
    slug: 'ruse',
    nameBg: 'Русе',
    nameEn: 'Ruse',
    regionBg: 'Северна България',
    regionEn: 'Northern Bulgaria',
    populationBg: '145 хил.',
    populationEn: '145K',
    ispNoteBg: 'Специални гранични маршрути през Дунавския коридор с нулев буферинг.',
    ispNoteEn: 'Dedicated Danube corridor edge routing with zero buffering.',
    localPitchBg: 'Високоскоростна 4K IPTV услуга за Русе и региона с пълна съвместимост за всички съвременни телевизори.',
    localPitchEn: 'High-speed 4K IPTV service for Ruse with full compatibility across all modern Smart TVs.',
  },
];

export const COMPETITORS: CompetitorInfo[] = [
  {
    slug: 'flynet-tv',
    name: 'FlyNet TV',
    url: 'https://flynet.bg/tv',
    categoryBg: 'Регионален интернет и IPTV оператор',
    categoryEn: 'Regional Fiber ISP & Interactive TV Provider',
    weaknessesBg: [
      'Регионално покритие, обвързано основно с локална оптична мрежа (Елин Пелин и района)',
      'Липса на гъвкави M3U / Xtream Codes данни за ползване в чужбина или на произволен плейър',
      'По-ограничен фокус върху 4K 60fps международни спортни потоци и PPV събития',
    ],
    weaknessesEn: [
      'Regional footprint tied primarily to local fiber network availability',
      'No universal M3U / Xtream Codes credentials for international travel or third-party players',
      'Limited focus on 4K 60fps live sports streams and international PPV events',
    ],
    comparisonRowsBg: [
      { feature: 'Национално и глобално покритие', ours: '100% в цяла България и чужбина без VPN', theirs: 'Локална ISP мрежа' },
      { feature: 'Цена на 12-месечен план', ours: '35 EUR (2.92 €/мес.)', theirs: 'Обвързани пакетни тарифи' },
      { feature: 'Anti-Freeze™ балансиране', ours: 'Да — многослоен 4K CDN байпас', theirs: 'Зависимо от локалния доставчик' },
      { feature: 'Поддръжка на TiviMate / IBO / Firestick', ours: 'Пълна M3U & Xtream съвместимост', theirs: 'Ограничено до операторско приложение' },
      { feature: 'Денонощна WhatsApp поддръжка', ours: 'Да (отговор < 60 сек.)', theirs: 'Стандартно работно време' },
    ],
    comparisonRowsEn: [
      { feature: 'National & Global Availability', ours: '100% across Bulgaria & worldwide (no VPN)', theirs: 'Regional ISP network dependent' },
      { feature: '12-Month Plan Price', ours: '35 EUR (2.92 €/mo)', theirs: 'Bundled ISP contract pricing' },
      { feature: 'Anti-Freeze™ Routing', ours: 'Yes — multi-layer 4K CDN', theirs: 'Single-ISP infrastructure' },
      { feature: 'TiviMate / IBO / Firestick Support', ours: 'Full M3U & Xtream compatibility', theirs: 'Restricted to ISP app/box' },
      { feature: '24/7 WhatsApp Support', ours: 'Yes (< 60 sec response)', theirs: 'Standard office hours' },
    ],
  },
  {
    slug: 'invivo-iptv',
    name: 'Invivo IPTV',
    url: 'https://invivo.bg/',
    categoryBg: 'Българска интерактивна IPTV платформа',
    categoryEn: 'Bulgarian Interactive IPTV Platform',
    weaknessesBg: [
      'По-ограничена гъвкавост извън поддържаните операторски конфигурации',
      'По-висок годишен разход в сравнение с 35 EUR за 12 месеца',
      'Липса на вграден реферален бонус и реални футболни резултати в сайта',
    ],
    weaknessesEn: [
      'Less flexibility across third-party players like TiviMate or Apple TV apps',
      'Higher annual cost compared to 35 EUR for 12 months',
      'No built-in live sports Match Center or free-month referral rewards',
    ],
    comparisonRowsBg: [
      { feature: 'Годишна цена (12 месеца)', ours: '35 EUR (Най-изгоден план)', theirs: 'По-висок годишен разход' },
      { feature: 'Международни PPV и Премиум футбол', ours: 'Пълен достъп в 4K 60fps', theirs: 'Стандартен регионален пакет' },
      { feature: 'Активиране и тестване', ours: 'До 2 минути по WhatsApp + 24ч. гаранция', theirs: 'Регистрация и проверка на профил' },
      { feature: 'Работа в чужбина без VPN', ours: 'Да, оптимизирано за ЕС, UK и САЩ', theirs: 'Ограничено извън страната' },
      { feature: 'Реферална програма', ours: '1 безплатен месец за всеки приятел', theirs: 'Не се предлага' },
    ],
    comparisonRowsEn: [
      { feature: '12-Month Price', ours: '35 EUR (Best Value)', theirs: 'Higher annual subscription cost' },
      { feature: 'International PPV & Premium Football', ours: 'Full 4K 60fps access', theirs: 'Standard regional package' },
      { feature: 'Activation Speed', ours: 'Under 2 minutes via WhatsApp + 24h guarantee', theirs: 'Standard account verification' },
      { feature: 'Abroad Access (No VPN)', ours: 'Yes — EU, UK & North America CDN', theirs: 'Limited outside local footprint' },
      { feature: 'Referral Program', ours: '1 free month per friend referred', theirs: 'Not offered' },
    ],
  },
  {
    slug: 'iptv-bg',
    name: 'IPTV-BG',
    url: 'https://iptv-bg.com/',
    categoryBg: 'Уеб портал за българска телевизия онлайн',
    categoryEn: 'Online Bulgarian TV Streaming Portal',
    weaknessesBg: [
      'Остарял уеб интерфейс без модерен Smart TV / 4K Anti-Freeze™ фокус',
      'Липса на структурирана 24/7 WhatsApp поддръжка и бързо Xtream активиране',
      'Липса на оптимизация за мобилни устройства, Core Web Vitals и Match Center на живо',
    ],
    weaknessesEn: [
      'Dated web-portal UX lacking modern 4K Smart TV & Anti-Freeze™ focus',
      'No 24/7 instant WhatsApp activation or dedicated Xtream Codes provisioning',
      'No mobile-first live sports Match Center or 60fps adaptive routing',
    ],
    comparisonRowsBg: [
      { feature: 'Качество на потока', ours: '4K Ultra HD & 60fps спорт', theirs: 'Стандартни уеб потоци' },
      { feature: 'Устройства', ours: 'Smart TV, Firestick, Apple TV, Android, MAG', theirs: 'Основно уеб браузър' },
      { feature: 'Anti-Freeze™ технология', ours: '99.9% ъптайм при дерби мачове', theirs: 'Нестабилност при пиков трафик' },
      { feature: 'Ценови планове', ours: 'От 5 EUR / мес. до 35 EUR / год.', theirs: 'Ограничена прозрачност' },
      { feature: '24-часова гаранция и поддръжка', ours: 'Пълна гаранция + WhatsApp/Telegram', theirs: 'Без мигновена поддръжка' },
    ],
    comparisonRowsEn: [
      { feature: 'Stream Quality', ours: '4K Ultra HD & 60fps Live Sports', theirs: 'Standard web-quality streams' },
      { feature: 'Supported Devices', ours: 'Smart TV, Firestick, Apple TV, Android, MAG', theirs: 'Primarily web browser' },
      { feature: 'Anti-Freeze™ Tech', ours: '99.9% uptime during peak derbies', theirs: 'Prone to peak-hour buffering' },
      { feature: 'Transparent Pricing', ours: '5 EUR / mo to 35 EUR / yr', theirs: 'Less transparent tier structure' },
      { feature: '24h Guarantee & Support', ours: 'Full 24h refund guarantee + 24/7 WhatsApp', theirs: 'No instant live support' },
    ],
  },
];

export function buildWhatsAppLink(customText?: string): string {
  const base = SITE_CONFIG.contact.whatsappUrl;
  if (!customText) return base;
  return `${base}?text=${encodeURIComponent(customText)}`;
}

export function getAlternateUrl(pathname: string, targetLang: Lang): string {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const isCurrentlyEn = clean === '/en' || clean.startsWith('/en/');
  if (targetLang === 'en') {
    if (isCurrentlyEn) return clean;
    return clean === '/' ? '/en' : `/en${clean}`;
  } else {
    if (!isCurrentlyEn) return clean;
    const stripped = clean.replace(/^\/en/, '');
    return stripped === '' ? '/' : stripped;
  }
}
