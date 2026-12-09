<script>
"use strict";
/* =========================================================================
   DATA  (every text field is { en, zh })
   ========================================================================= */
const SITE = {
  name: 'VVIP Malaysia Team Services',
  nameZh: 'VVIP 马来西亚精英团队服务',
  wa: '60145243477',
  waDisplay: '014-524 3477',
  waLink: 'https://wa.link/thwstq',
};

/* Rates live here only (confirmed by the client, Nov 2026). */
const RATE_BODYGUARD = 'RM450';
const RATE_OT = 'RM40';
const RATE_OUT = 'RM150';
const RATE_ALPHARD = 'RM110';
const RATE_ALPHARD_NIGHT = 'RM130';

const WORK = 'scenarios';
const KLIA_TRANSFER = '/klia-airport-transfer/';

/* Service area, worded the same everywhere */
const AREAS = { en: 'KL, JB, Batu Pahat, Penang, Thailand<small>Other places: ask us first</small>', zh: '吉隆坡、新山、峇株巴辖、槟城、泰国<small>其他地区请先问我们</small>' };
const BG_RATE = { en: `${RATE_BODYGUARD} for 8 hours<small>Overtime ${RATE_OT}/hour<br>Outstation +${RATE_OUT}/day</small>`, zh: `${RATE_BODYGUARD} / 8 小时<small>超时 ${RATE_OT} / 小时<br>外地出差 +${RATE_OUT} / 天</small>` };

/* Scenario cards: a real photo with live type over it. */
const PROJECTS = [
  {
    slug: 'business', cat: 'protection', icon: 'briefcase',
    img: '/images/sclass-rear.webp', focus: '50% 40%',
    alt: { en: 'Rear seat of a Mercedes S-Class with a VVIP chauffeur at the wheel', zh: 'VVIP 司机驾驶奔驰 S-Class，从后座看出去' },
    title: { en: 'Executive Business Protection', zh: '行政商务护卫' },
    lines: { en: ['Executive', 'Business Protection'], zh: ['行政商务', '护卫'] },
    summary: { en: 'Discreet executive protection and premium transportation for high-level meetings, private transactions, corporate engagements and business travel.', zh: '为高层会议、私密交易、企业活动和商务出行，提供低调的行政护卫和高端交通。' },
    arrange: { en: ['Dedicated bodyguard cum driver for your business engagements', 'Premium vehicle arrangements tailored to your requirements', 'Secure point‑to‑point transport between meetings and venues', 'Discreet personal protection during important appointments and transactions'], zh: ['专属保镖兼司机，跟随你的商务行程', '按你的需求安排高端车辆', '会议与场地之间安全点对点接送', '重要会面和交易期间低调贴身保护'] },
    setup: { en: [['Service', 'Bodyguard cum driver (car not included)'], ['Rate guide', BG_RATE.en], ['Areas', AREAS.en], ['Tell us', 'Date, venue, number of guests']], zh: [['服务', '保镖兼司机（不包车）'], ['价格参考', BG_RATE.zh], ['地区', AREAS.zh], ['请告诉我们', '日期、地点、人数']] },
    second: { img: '/images/alphard-seats.webp', alt: { en: 'Alphard captain seats in black leather', zh: 'Alphard 黑色真皮航空座椅' } },
  },
  {
    slug: 'celebrity', cat: 'protection', icon: 'star',
    img: '/images/celebrity-escort.webp', focus: '50% 35%',
    alt: { en: 'Two VVIP bodyguards in uniform standing beside a guest at a venue entrance', zh: '两位穿制服的 VVIP 保镖站在嘉宾两旁，在场地入口' },
    title: { en: 'Celebrity & VVIP Protection', zh: '明星与 VVIP 护卫' },
    lines: { en: ['Celebrity &', 'VVIP Protection'], zh: ['明星与', 'VVIP 护卫'] },
    summary: { en: 'Discreet close protection and personalised security arrangements for celebrities, artists and high‑profile individuals across public appearances, private events and travel.', zh: '为明星、艺人和知名人士在公开亮相、私人活动和出行中，提供低调的贴身保护和个人化安保安排。' },
    arrange: { en: ['Dedicated close protection throughout the assignment', 'Discreet crowd navigation and personal security', 'Pre‑arranged VIP arrivals and secure departure coordination', 'Dedicated vehicle standby and private transportation', 'Personal escort between hotels, event venues and airports'], zh: ['任务全程专属贴身保护', '低调带你穿过人群，保障人身安全', '提前安排 VIP 进场，协调安全离场', '专属车辆待命，私人交通接送', '酒店、活动场地、机场之间亲自护送'] },
    setup: { en: [['Service', 'Executive protection team'], ['Rate guide', 'Quote on request'], ['Areas', AREAS.en], ['Tell us', 'Event, date, crowd size']], zh: [['服务', '精英保镖团队'], ['价格参考', '按需求报价'], ['地区', AREAS.zh], ['请告诉我们', '活动、日期、人流']] },
    second: { img: '/images/fleet-kl.webp', alt: { en: 'VVIP fleet parked in Kuala Lumpur', zh: 'VVIP 车队停在吉隆坡' } },
  },
  {
    slug: 'high-value', cat: 'protection', icon: 'gem',
    img: '/images/alphard-black-close.webp', focus: '35% 50%',
    alt: { en: 'Close-up of a black Alphard at the kerb with more vehicles behind', zh: '黑色 Alphard 停在路边，后面还有车队' },
    title: { en: 'Luxury Asset & Secure Transaction Escort', zh: '贵重资产与安全交易护送' },
    lines: { en: ['High‑Value Asset', 'Protection'], zh: ['贵重资产', '护送'] },
    summary: { en: 'Discreet security and dedicated escort for luxury watches, fine jewellery, high‑value assets and cash‑related transactions, from collection to final destination.', zh: '名表、珠宝、贵重资产和现金交易，从取件到送达，全程低调安保、专人护送。' },
    arrange: { en: ['Dedicated personal protection throughout the transaction', 'Professional escort to and from designated locations', 'Chauffeur and vehicle on standby throughout the assignment', 'Advance route planning and security coordination', 'Discreet transportation arrangements on request'], zh: ['交易全程专属人身保护', '专业护送往返指定地点', '任务期间司机和车辆全程待命', '提前规划路线，协调安保', '可要求低调的交通安排'] },
    setup: { en: [['Service', 'Bodyguard escort'], ['Rate guide', BG_RATE.en], ['Areas', AREAS.en], ['Tell us', 'Date, pick-up and meeting point']], zh: [['服务', '外出保镖护航'], ['价格参考', BG_RATE.zh], ['地区', AREAS.zh], ['请告诉我们', '日期、接送点、交易地点']] },
    second: { img: '/images/fleet-kl.webp', alt: { en: 'VVIP vehicles lined up and ready', zh: 'VVIP 车队整装待命' } },
  },
  {
    slug: 'events', cat: 'protection', icon: 'flag',
    img: '/images/team-four.webp', focus: '58% 52%',
    alt: { en: 'Four VVIP bodyguards in black standing together at an event venue', zh: '四位 VVIP 保镖穿黑衣，在活动场地站在一起' },
    title: { en: 'Executive Corporate & Event Security', zh: '企业与活动安保' },
    lines: { en: ['Corporate &', 'Event Security'], zh: ['企业活动', '安保'] },
    summary: { en: 'Professional close protection, personal security and premium transportation for VVIPs, executives, business professionals and private clients.', zh: '为 VVIP、企业高层、商务人士和私人客户，提供专业贴身保护、人身安保和高端交通。' },
    arrange: { en: ['Escort clients during arrivals, departures and throughout the event', 'A professional and discreet security presence', 'Monitoring the surroundings and identifying potential risks', 'Managing crowd movement and controlling unauthorised access', 'Strict confidentiality of clients’ personal information and movements'], zh: ['进场、离场和活动全程陪同护卫', '专业、低调的安保在场', '观察周边环境，识别潜在风险', '协助疏导人流，管控未经授权的进入', '严格保密客户的个人资料和行踪'] },
    setup: { en: [['Service', 'Protection + fleet'], ['Rate guide', 'Quote on request'], ['Areas', AREAS.en], ['Tell us', 'Event, date, guest count']], zh: [['服务', '安保 + 车队'], ['价格参考', '按需求报价'], ['地区', AREAS.zh], ['请告诉我们', '活动、日期、宾客人数']] },
    second: { img: '/images/fleet-kl.webp', alt: { en: 'VVIP fleet parked in a row', zh: 'VVIP 车队一字排开' } },
  },
  {
    slug: 'cross-border', cat: 'transport', icon: 'globe',
    img: '/images/alphard-thai-black.webp', focus: '50% 70%',
    alt: { en: 'Three black Alphards parked in front of wind turbines in Thailand', zh: '三辆黑色 Alphard 停在泰国的风车前' },
    title: { en: 'Cross‑Border Travel & Protection', zh: '跨境出行与护卫' },
    lines: { en: ['Cross‑Border', 'Travel & Protection'], zh: ['跨境出行', '与护卫'] },
    summary: { en: 'Premium ground transportation and professional close protection for cross‑border journeys between Malaysia and Thailand.', zh: '马来西亚和泰国之间的跨境行程，提供高端陆上交通和专业贴身保护。' },
    arrange: { en: ['Private chauffeur and dedicated vehicle for your journey to Thailand', 'Professional bodyguard and close protection on request', 'Cross‑border VIP transportation and travel coordination', 'Thailand ground transportation arrangements', 'Private jet and airport transfer coordination'], zh: ['前往泰国全程私人司机和专属车辆', '可加配专业保镖贴身保护', '跨境 VIP 交通与行程协调', '泰国当地陆上交通安排', '私人飞机与机场接送衔接'] },
    setup: { en: [['Service', 'Chauffeur + protection'], ['Rate guide', 'Quote on request'], ['Areas', AREAS.en], ['Tell us', 'Route, dates, passengers']], zh: [['服务', '司机 + 安保'], ['价格参考', '按需求报价'], ['地区', AREAS.zh], ['请告诉我们', '路线、日期、人数']] },
    second: { img: '/images/alphard-bangkok.webp', alt: { en: 'White Alphards on a street in Bangkok', zh: '白色 Alphard 在曼谷街头' } },
  },
  {
    slug: 'airport-transfers', cat: 'transport', icon: 'plane',
    img: '/images/driver-rain.webp', focus: '60% 45%',
    alt: { en: 'VVIP chauffeur driving an Alphard on a rainy highway, navigation on the dashboard', zh: 'VVIP 司机在雨天驾驶 Alphard，仪表台上开着导航' },
    title: { en: 'Premium Airport Transfers', zh: '尊享机场接送' },
    lines: { en: ['Premium Airport', 'Transfers'], zh: ['尊享', '机场接送'] },
    summary: { en: 'Airport transportation with professional chauffeurs, premium vehicles and personalised VIP service. Reliable pick‑up and drop‑off, quoted per trip.', zh: '专业司机、高端车辆加上贴心的 VIP 服务，稳妥的机场接送。按趟报价。' },
    arrange: { en: ['Experienced professional chauffeurs', 'Toyota Alphard or equivalent premium vehicle', 'Real‑time flight monitoring and arrival coordination', 'Personalised airport meet‑and‑greet', 'Professional bodyguard service on request'], zh: ['资深专业司机', 'Toyota Alphard 或同级豪华车', '实时跟进航班，协调抵达时间', '机场专人接机', '可加配专业保镖'] },
    setup: { en: [['Service', 'Airport transfer with Alphard'], ['Rate guide', 'Quoted per trip, by airport and destination'], ['Areas', AREAS.en], ['Tell us', 'Flight number, date, pick-up or drop-off address']], zh: [['服务', '机场接送（Alphard）'], ['价格参考', '按趟报价，看机场和目的地'], ['地区', AREAS.zh], ['请告诉我们', '航班号、日期、接送地址']] },
    second: { img: '/images/alphard-seats.webp', alt: { en: 'Alphard captain seats', zh: 'Alphard 航空座椅' } },
  },
  {
    slug: 'city-alphard', cat: 'transport', icon: 'car',
    img: '/images/alphard-arch.webp', focus: '50% 85%',
    alt: { en: 'White Alphards lined up under a concrete arch', zh: '白色 Alphard 在水泥拱门下排成一列' },
    title: { en: 'Private Chauffeur Service', zh: '私人司机 · 市区包车' },
    lines: { en: ['Private', 'Chauffeur'], zh: ['私人司机', '按小时'] },
    summary: { en: `Premium city transport with a dedicated professional chauffeur, ideal for business meetings, shopping, dining and personal appointments. ${RATE_ALPHARD} per hour (minimum 3 hours), ${RATE_ALPHARD_NIGHT} per hour after midnight. Long‑distance travel is quoted separately.`, zh: `专属专业司机，市区高端出行，适合商务会议、购物、用餐和私人约会。每小时 ${RATE_ALPHARD}（最少 3 小时），凌晨 12 点后每小时 ${RATE_ALPHARD_NIGHT}。长途另外报价。` },
    arrange: { en: ['Experienced VVIP team chauffeur', 'Toyota Alphard with pilot seats, or an equivalent premium vehicle on request', 'Transport for business meetings, shopping, dining and city errands', 'Dedicated chauffeur at your disposal between stops', 'Flexible hourly booking'], zh: ['VVIP 团队资深专业司机', 'Toyota Alphard 航空座椅版，或按要求安排同级豪华车', '商务会议、购物、用餐、市内办事接送', '每一站之间专属司机随时待命', '按小时弹性预约'] },
    setup: { en: [['Service', 'Private chauffeur with Alphard'], ['Rate guide', `${RATE_ALPHARD} per hour<small>Minimum 3 hours, fuel and tolls included. After 12am ${RATE_ALPHARD_NIGHT}/hour. City area only, airport not included</small>`], ['Areas', AREAS.en], ['Tell us', 'Date, start time, hours needed']], zh: [['服务', '私人司机（Alphard）'], ['价格参考', `${RATE_ALPHARD} / 小时<small>最少 3 小时，含油费过路费。凌晨 12 点后 ${RATE_ALPHARD_NIGHT} / 小时。只限市区，不包括机场</small>`], ['地区', AREAS.zh], ['请告诉我们', '日期、开始时间、需要几个小时']] },
    second: { img: '/images/driver-hands.webp', alt: { en: 'VVIP chauffeur at the wheel', zh: 'VVIP 司机握着方向盘' } },
  },
  {
    slug: 'charter', cat: 'transport', icon: 'users',
    img: '/images/alphard-bangkok.webp', focus: '50% 72%',
    alt: { en: 'Two white Alphards travelling together on a street in Bangkok', zh: '两辆白色 Alphard 在曼谷街头一起出行' },
    title: { en: 'Private Group Charter & Long‑Distance Transportation', zh: '私人团体包车与长途交通' },
    lines: { en: ['Group Charter &', 'Long Distance'], zh: ['团体包车', '与长途'] },
    summary: { en: 'Reliable, premium transport for families, corporate groups and private clients. We coordinate multiple vehicles and professional chauffeurs for long‑distance journeys, interstate travel and group transfers.', zh: '为家庭、企业团体和私人客户提供可靠的高端交通。多辆车、专业司机一起协调，长途、跨州和团体接送都可以。' },
    arrange: { en: ['Multiple premium vehicles under one booking', 'Long‑distance and interstate transportation', 'Experienced chauffeurs familiar with long‑distance routes', 'Professional bodyguard and close protection on request', 'Coordinated transportation for groups and families'], zh: ['一次预约多辆高端车', '长途和跨州交通', '熟悉长途路线的资深司机', '可加配专业保镖贴身保护', '团体和家庭统一协调接送'] },
    setup: { en: [['Service', 'Long‑distance / team charter'], ['Rate guide', 'Quote on request'], ['Areas', AREAS.en], ['Tell us', 'Route, dates, passengers, luggage']], zh: [['服务', '长途包车 / 团队包车'], ['价格参考', '按需求报价'], ['地区', AREAS.zh], ['请告诉我们', '路线、日期、人数、行李']] },
    second: { img: '/images/alphard-thai-black.webp', alt: { en: 'Three black Alphards in Thailand', zh: '三辆黑色 Alphard 在泰国' } },
  },
  {
    slug: 'private-jet', cat: 'air', icon: 'plane',
    img: '/images/jet-door.webp', focus: '55% 40%',
    alt: { en: 'Open door of a private jet on the apron, wing and engine in view', zh: '停机坪上的私人飞机，舱门打开，看得到机翼和引擎' },
    title: { en: 'Private jet charter', zh: '私人飞机包机' },
    lines: { en: ['Private', 'jet'], zh: ['私人', '飞机'] },
    summary: { en: 'Exclusive, time‑efficient private air travel, connected to ground transport on both ends.', zh: '既高效又高端的私人空中旅程，落地前后的陆上交通一起衔接。' },
    arrange: { en: ['Private jet charter', 'Choose your preferred jet model', 'Chauffeur waiting at both airports', 'Protection team on request'], zh: ['私人飞机包机', '可以指定想要的机型', '两边机场都有司机接送', '可加配保镖团队'] },
    setup: { en: [['Service', 'Private jet charter'], ['Rate guide', 'Quote on request'], ['Jet model', 'Tell us your preference'], ['Tell us', 'Route, date, passengers, jet model']], zh: [['服务', '豪华私人包机'], ['价格参考', '按需求报价'], ['机型', '告诉我们你想要的'], ['请告诉我们', '航线、日期、人数、机型']] },
    second: { img: '/images/jet-cabin.webp', alt: { en: 'Private jet cabin with cream leather seats', zh: '私人飞机机舱，米色真皮座椅' } },
  },
];

const CATEGORIES = [
  ['all', { en: 'All', zh: '全部' }],
  ['protection', { en: 'Protection', zh: '保镖护卫' }],
  ['transport', { en: 'Ground transport', zh: '陆上交通' }],
  ['air', { en: 'Private jet', zh: '私人飞机' }],
];

const SERVICES = [
  {
    id: 'jet', name: { en: 'Luxury private jet charter', zh: '豪华私人包机' },
    price: { en: 'Quote on request', zh: '按需求报价' }, time: { en: 'Per flight', zh: '按航程' },
    line: { en: 'Exclusive, seamless and time‑efficient private air travel.', zh: '尊享既高效又高端的私人空中旅程。' },
    includes: { en: ['Choose your preferred jet model', 'Ground transport at both ends', 'Protection team on request', 'One team handles air and ground'], zh: ['可指定机型', '起飞和落地两边都有车接送', '可加配保镖团队', '陆空由同一个团队安排'] },
  },
  {
    id: 'thailand', name: { en: 'Thailand one‑stop service', zh: '泰国一站式服务' },
    price: { en: 'From RM1,000', zh: 'RM1,000 起' }, time: { en: 'Per item', zh: '按项目' },
    line: { en: 'Protection, escorts and VIP experiences in Thailand, arranged by one team.', zh: '在泰国的保护、护送和尊享体验，由同一个团队安排。' },
    includes: { en: ['Police escort, airport to hotel from RM1,500', 'Military bodyguard from RM1,800 per person (10 hours)', 'Local guide & translator from RM1,000 (10 hours)', 'Helicopter flights over Bangkok from RM15,000', 'Chao Phraya river cruise from RM2,300', 'Luxury hotel booking, skydiving in Pattaya, Thai costume photo shoot'], zh: ['警察护送，机场到酒店 RM1,500 起', '军人保镖每人 RM1,800 起（10 小时）', '向导兼翻译 RM1,000 起（10 小时）', '曼谷直升机观光 RM15,000 起', '湄南河豪华游船 RM2,300 起', '豪华酒店、芭提雅跳伞、泰服写真'] },
  },
  {
    id: 'charter', name: { en: 'Long‑distance charter', zh: '长途包车' },
    price: { en: 'Quote on request', zh: '按需求报价' }, time: { en: 'Per trip', zh: '按行程' },
    line: { en: 'One or several vehicles for long trips, groups and cross‑border travel.', zh: '一辆或多辆车，长途、团体、跨境出行都可以。' },
    includes: { en: ['Single vehicle or full fleet', 'Interstate and cross‑border routes', 'Drivers who know the roads', 'Bodyguards can ride along'], zh: ['单车或整个车队', '跨州、跨境路线', '熟悉路况的司机', '可加派保镖随车'] },
  },
  {
    id: 'airport', name: { en: 'Airport transfers', zh: '机场接送' },
    price: { en: 'Quote on request', zh: '按需求报价' }, time: { en: 'Per trip', zh: '按趟' },
    line: { en: 'Alphard and chauffeur to or from the airport, quoted per trip.', zh: 'Alphard 配司机来回机场，按趟报价。' },
    includes: { en: ['Experienced professional chauffeur', 'Toyota Alphard', 'Flight tracked, met at arrivals', 'Bodyguard on request'], zh: ['资深专业司机', 'Toyota Alphard', '跟进航班，入境大厅接机', '可加配保镖'] },
  },
  {
    id: 'city', name: { en: 'Private chauffeur by the hour', zh: '私人司机 · 市区包车' },
    price: { en: `${RATE_ALPHARD} / hour`, zh: `${RATE_ALPHARD} / 小时` }, time: { en: 'Minimum 3 hours', zh: '最少 3 小时' },
    line: { en: 'An Alphard with a dedicated chauffeur around the city, booked by the hour. Airport runs not included.', zh: '市区内 Alphard 配专属司机，按小时计。不包括机场接送。' },
    includes: { en: ['Experienced VVIP team chauffeur', 'Toyota Alphard with pilot seats', 'Meetings, shopping, dining', `After 12am: ${RATE_ALPHARD_NIGHT}/hour`], zh: ['VVIP 团队资深司机', 'Toyota Alphard 航空座椅版', '会议、购物、用餐', `凌晨 12 点后：${RATE_ALPHARD_NIGHT} / 小时`] },
  },
  {
    id: 'bodyguard', name: { en: 'Bodyguard cum driver (car not included)', zh: '保镖兼司机（不包车）' }, short: { en: 'Bodyguard cum driver', zh: '保镖兼司机' },
    price: { en: `${RATE_BODYGUARD} / 8 hours`, zh: `${RATE_BODYGUARD} / 8 小时` }, time: { en: '8‑hour block', zh: '8 小时一节' },
    line: { en: 'One professional who drives your car and protects you for the day.', zh: '一个人开你的车、负责护卫，跟你一整天。' },
    includes: { en: ['Trained security personnel', 'Drives your vehicle', `Overtime ${RATE_OT}/hour`, `Outstation trips +${RATE_OUT}/day`, 'Watch, jewellery and cash transaction escort'], zh: ['顶尖专业护卫', '开你的车', `超时 ${RATE_OT} / 小时`, `外地出差 +${RATE_OUT} / 天`, '名表、珠宝、现金交易护送'] },
  },
];

const PROCESS = [
  [{ en: 'Tell us what you need', zh: '说明需求' }, { en: 'WhatsApp', zh: 'WhatsApp' }, { en: 'Services needed, bodyguard and chauffeur setup, date, destination, and the jet model if you need one.', zh: '需要什么服务、保镖和司机怎么配、日期、地点，需要包机的话说想要的机型。' }],
  [{ en: 'Get a custom plan', zh: '收到专属方案' }, { en: 'Before the day', zh: '服务之前' }, { en: 'We put together the team, vehicles and timing, with the price.', zh: '我们配好人手、车辆和时间，连同价格一起给你。' }],
  [{ en: 'Confirm', zh: '确认' }, { en: 'Your call', zh: '由你决定' }, { en: 'Once you confirm, the booking is locked in.', zh: '你确认之后，就锁定这个安排。' }],
  [{ en: 'On the day', zh: '服务当天' }, { en: 'Door to door', zh: '全程跟随' }, { en: 'Your team arrives on time and stays with you until the job is done.', zh: '团队准时到，一直跟到行程结束。' }],
];

const FAQ = [
  [{ en: 'Which areas do you cover?', zh: '服务哪些地区？' }, { en: 'Kuala Lumpur, Johor Bahru, Batu Pahat and Penang in Malaysia, and Thailand. For other places, ask us first.', zh: '马来西亚的吉隆坡、新山、峇株巴辖、槟城，还有泰国。其他地方请先问我们。' }],
  [{ en: 'How much is a bodyguard cum driver?', zh: '保镖兼司机怎么收费？' }, { en: `${RATE_BODYGUARD} for 8 hours, car not included (the bodyguard drives your car). Overtime is ${RATE_OT} per hour. Outstation trips add ${RATE_OUT} per day.`, zh: `${RATE_BODYGUARD} / 8 小时，不包车（保镖开你的车）。超时 ${RATE_OT} / 小时。去外地出差每天加 ${RATE_OUT}。` }],
  [{ en: 'How much are city Alphard and airport transfers?', zh: '市区包车和机场接送怎么收费？' }, { en: `City Alphard with chauffeur is ${RATE_ALPHARD} per hour, minimum 3 hours, and ${RATE_ALPHARD_NIGHT} per hour after midnight, fuel and tolls included. City area only. Airport transfers are a separate service, quoted per trip by airport and destination.`, zh: `市区包车（Alphard 配司机）${RATE_ALPHARD} / 小时，最少 3 小时；凌晨 12 点后 ${RATE_ALPHARD_NIGHT} / 小时，含油费过路费。只限市区。机场接送是另一项服务，按趟报价，看机场和目的地。` }],
  [{ en: 'How are long-distance charters and private jets priced?', zh: '长途包车和私人飞机怎么收费？' }, { en: 'Both are quoted on request. Send us the route, dates and number of passengers on WhatsApp.', zh: '都按需求报价。在 WhatsApp 把路线、日期和人数发给我们就好。' }],
  [{ en: 'What is the Thailand one‑stop service?', zh: '泰国一站式服务包括什么？' }, { en: 'Police escorts, military bodyguards, local guides and translators, helicopter flights, Chao Phraya river cruises, luxury hotel booking and more, all arranged by our team. Ask on WhatsApp for the full price list.', zh: '警察护送、军人保镖、当地向导兼翻译、直升机观光、湄南河游船、豪华酒店预订等等，都由我们团队安排。完整价目表请在 WhatsApp 问我们。' }],
  [{ en: 'What should I tell you when I enquire?', zh: '咨询的时候要提供什么？' }, { en: 'The services you need and the security or chauffeur setup, the service date and destination, and your preferred private jet model if applicable.', zh: '需要的服务和保镖 / 司机配置、服务日期和地点，需要包机的话加上想要的机型。' }],
  [{ en: 'Can I combine protection, cars and a private jet?', zh: '安保、车和私人飞机可以一起订吗？' }, { en: 'Yes. One team arranges protection, luxury ground transport and private aviation together.', zh: '可以。安保、豪华陆上交通和私人飞机由同一个团队一起安排。' }],
  [{ en: 'Who are your clients?', zh: '你们的客户是谁？' }, { en: 'VVIP clients, celebrities, high‑net‑worth individuals and companies holding events.', zh: 'VVIP 客户、名人、高净值人士，还有办活动的企业。' }],
];

const TOOLS = [
  ['shield', { en: 'Protection', zh: '保镖护卫' }], ['car', { en: 'Chauffeur', zh: '专属司机' }],
  ['plane', { en: 'Private jet', zh: '私人飞机' }], ['gem', { en: 'High-value escort', zh: '贵重交易' }],
  ['briefcase', { en: 'Business', zh: '商务行程' }], ['star', { en: 'Celebrity', zh: '明星护卫' }],
  ['globe', { en: 'Cross‑border', zh: '跨境出行' }], ['users', { en: 'Team charter', zh: '团队包车' }],
];

const COVERAGE = [
  [{ en: 'Malaysia', zh: '马来西亚' }, [[{ en: 'Kuala Lumpur', zh: '吉隆坡' }, 'KL'], [{ en: 'Johor Bahru', zh: '新山' }, 'JB'], [{ en: 'Batu Pahat', zh: '峇株巴辖' }, 'BP'], [{ en: 'Penang', zh: '槟城' }, 'PG']]],
  [{ en: 'Thailand', zh: '泰国' }, [[{ en: 'Thailand', zh: '泰国' }, 'TH']]],
];


/* City landing pages: one per city we cover. Rates in RM apply to the Malaysian cities. */
const MY_RATES = { en: `Bodyguard cum driver ${RATE_BODYGUARD} for 8 hours · City Alphard ${RATE_ALPHARD}/hour (airport not included)`, zh: `保镖兼司机 ${RATE_BODYGUARD} / 8 小时 · 市区包车 ${RATE_ALPHARD} / 小时（不含机场）` };
const TH_RATES = { en: 'Police escort from RM1,500 · military bodyguard from RM1,800 per person', zh: '警察护送 RM1,500 起 · 军人保镖每人 RM1,800 起' };
const CITIES = [
  { key: 'kl', slug: 'bodyguard-kuala-lumpur', country: 'my', img: '/images/fleet-kl.webp',
    name: { en: 'Kuala Lumpur', zh: '吉隆坡' }, linkLabel: { en: 'Bodyguard in Kuala Lumpur', zh: '吉隆坡保镖' },
    airports: { en: 'KLIA and KLIA2 (Sepang), Sultan Abdul Aziz Shah Airport (Subang)', zh: 'KLIA 与 KLIA2（雪邦）、苏丹阿都阿兹沙机场（梳邦）' },
    note: { en: 'Kuala Lumpur is where most of our business engagements, celebrity appearances and corporate events happen. A bodyguard cum driver covers meetings across the city in one 8-hour block, and an Alphard with chauffeur handles airport runs to KLIA and evening events.', zh: '吉隆坡是我们商务活动、明星出场和企业活动最多的城市。保镖兼司机一节 8 小时就能跟完市内的会议行程，Alphard 配司机负责 KLIA 机场接送和晚上的活动。' } },
  { key: 'jb', slug: 'bodyguard-johor-bahru', country: 'my', img: '/images/alphard-black-close.webp',
    name: { en: 'Johor Bahru', zh: '新山' }, linkLabel: { en: 'Bodyguard in Johor Bahru', zh: '新山保镖' },
    airports: { en: 'Senai International Airport', zh: '士乃国际机场' },
    note: { en: 'In Johor Bahru we arrange bodyguards, chauffeurs and team charters for business trips and private itineraries, and long-distance runs up to Batu Pahat or Kuala Lumpur when a trip continues north.', zh: '在新山，我们安排保镖、司机和团队包车，跑商务行程和私人行程；行程要往北走的话，也可以长途包车去峇株巴辖或吉隆坡。' } },
  { key: 'bp', slug: 'bodyguard-batu-pahat', country: 'my', img: '/images/team-four.webp',
    name: { en: 'Batu Pahat', zh: '峇株巴辖' }, linkLabel: { en: 'Bodyguard in Batu Pahat', zh: '峇株巴辖保镖' },
    airports: { en: 'Nearest: Senai International Airport (Johor Bahru) or KLIA', zh: '最近的机场：士乃国际机场（新山）或 KLIA' },
    note: { en: 'Batu Pahat is one of our home cities. We cover local escorts, events and celebrations, and pick-ups to and from the airports in Johor Bahru and Kuala Lumpur.', zh: '峇株巴辖是我们的据点之一。本地护送、活动和庆典都可以安排，也负责来回新山和吉隆坡机场的接送。' } },
  { key: 'pg', slug: 'bodyguard-penang', country: 'my', img: '/images/sclass-rear.webp',
    name: { en: 'Penang', zh: '槟城' }, linkLabel: { en: 'Bodyguard in Penang', zh: '槟城保镖' },
    airports: { en: 'Penang International Airport (Bayan Lepas)', zh: '槟城国际机场（峇六拜）' },
    note: { en: 'In Penang we look after visiting executives, celebrities and families: bodyguard cum driver for the day, Alphard transfers from Penang International Airport, and runs across the bridge to the mainland.', zh: '在槟城，我们负责来访的高管、名人和家庭：保镖兼司机跟一整天、槟城国际机场的 Alphard 接送，也可以过桥去大陆那边。' } },
  { key: 'th', slug: 'bodyguard-thailand', country: 'th', img: '/images/alphard-bangkok.webp',
    name: { en: 'Thailand', zh: '泰国' }, linkLabel: { en: 'Bodyguard in Thailand', zh: '泰国保镖' },
    airports: { en: 'Suvarnabhumi and Don Mueang (Bangkok), Phuket, Chiang Mai', zh: '素万那普、廊曼（曼谷）、普吉、清迈' },
    note: { en: 'Our Thailand one-stop service covers Bangkok, Pattaya, Phuket and Chiang Mai: police escorts from the airport, military bodyguards, chauffeured Alphards, local guides and translators, plus VIP experiences such as helicopter flights and river cruises. One team plans it all before you land.', zh: '泰国一站式服务覆盖曼谷、芭提雅、普吉和清迈：机场警察护送、军人保镖、Alphard 配司机、当地向导兼翻译，还有直升机观光、湄南河游船这些尊享体验。你落地之前，同一个团队全部安排好。' } },
];

/* UI strings used from script */
const UI = {
  showing: { en: (n, N) => `Showing ${n} of ${N} scenarios`, zh: (n, N) => `显示 ${n} / ${N} 个场景` },
  scenarioN: { en: (n, N) => `Scenario ${n} of ${N}`, zh: (n, N) => `场景 ${n} / ${N}` },
  overview: { en: 'Overview', zh: '简介' }, arrange: { en: 'Our exclusive arrangements', zh: '我们的专属安排' }, setup: { en: 'Setup & rate', zh: '配置与价格' },
  enquire: { en: 'Enquire about this', zh: '咨询这个服务' }, all: { en: 'All scenarios', zh: '全部场景' },
  onTheGround: { en: 'On the ground', zh: '实拍' }, prev: { en: 'Previous', zh: '上一个' }, next: { en: 'Next', zh: '下一个' },
  request: { en: 'Enquire', zh: '咨询' }, typical: { en: 'Booking', zh: '计费' },
  ctaH: { en: 'Need a team <em class=k>on the ground?</em>', zh: '需要团队<em class=k>到场？</em>' },
  ctaP: { en: 'Tell us the service, date and destination. Our team will put together a custom arrangement.', zh: '告诉我们服务、日期和地点，客服会为你订制专属方案。' },
  ctaBtn: { en: 'WhatsApp us', zh: 'WhatsApp 咨询' }, ctaCopy: { en: 'Copy number', zh: '复制号码' },
  copied: { en: 'Copied', zh: '已复制' },
  other: { en: 'Something else', zh: '其他' },
  sending: { en: 'Preparing', zh: '准备中' },
  sum: { en: ['Name', 'Phone', 'Service', 'Date', 'Location', 'Jet model', 'Details'], zh: ['名字', '电话', '服务', '日期', '地点', '机型', '细节'] },
  waIntro: { en: 'Hi VVIP MSIA, I would like to enquire:', zh: '你好 VVIP MSIA，我想咨询：' },
  likeText: { en: (t) => `About: ${t}. `, zh: (t) => `关于：${t}。` },
  customText: { en: 'My situation: ', zh: '我的情况：' },
  areas: { en: 'Areas we serve', zh: '服务地区' },
  cityH1: { en: (c) => `Bodyguard & chauffeur in <em class=k>${c}</em>`, zh: (c) => `<em class=k>${c}</em>保镖与专属司机` },
  cityLead: { en: (c) => `Bodyguard cum driver, Alphard chauffeur, team charter and private jet arrangements in ${c}. Tell us the date and plan on WhatsApp and we put the team together.`, zh: (c) => `${c}的保镖兼司机、Alphard 司机、团队包车和私人飞机安排。在 WhatsApp 告诉我们日期和行程，我们帮你配好团队。` },
  cityFacts: { en: ['Services', 'Rates', 'Airports', 'How to book'], zh: ['服务', '价格', '机场', '怎么预约'] },
  cityServices: { en: 'Bodyguard cum driver · Alphard chauffeur · Long-distance and team charter · Private jet', zh: '保镖兼司机 · Alphard 司机 · 长途与团队包车 · 私人飞机' },
  cityBook: { en: `WhatsApp <span class=nw>${SITE.waDisplay}</span> with the service, date and place`, zh: `WhatsApp <span class=nw>${SITE.waDisplay}</span>，说明服务、日期和地点` },
  cityArrange: { en: (c) => `What we arrange in ${c}`, zh: (c) => `我们在${c}安排什么` },
  cityScen: { en: 'Common requests', zh: '常见需求' },
  cityQ: { en: 'Questions', zh: '常见问题' },
  cityOther: { en: 'Other cities', zh: '其他城市' },
  home: { en: 'Home', zh: '首页' },
  langBtn: { en: '中文', zh: 'EN' }, langLabel: { en: '切换到中文', zh: 'Switch to English' },
};

/* =========================================================================
   HELPERS + LANGUAGE
   ========================================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ic = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const pad = (n) => String(n).padStart(2, '0');
const bySlug = (slug) => PROJECTS.find((p) => p.slug === slug);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = (() => { const mem = {}; return {
  get(k) { try { return window.localStorage.getItem(k); } catch (e) { return mem[k] ?? null; } },
  set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { mem[k] = v; } },
}; })();

/* Language comes from the address: /zh/... is Chinese, everything else English */
let lang = /^\/zh(\/|$)/.test(location.pathname) ? 'zh' : 'en';
const BASE = 'https://www.vvipmsia.com';
const U = (p) => (lang === 'zh' ? '/zh' : '') + p;
const put = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; return el; };
const L = (o) => (o && typeof o === 'object' && !Array.isArray(o) && ('en' in o)) ? o[lang] : o;
const catLabel = (c) => L((CATEGORIES.find((x) => x[0] === c) || [, c])[1]);

function applyStatic() {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  $$('[data-zh]').forEach((el) => {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    el.innerHTML = lang === 'zh' ? el.dataset.zh : el.dataset.en;
  });
  $$('[data-zh-ph]').forEach((el) => {
    if (el.dataset.enPh === undefined) el.dataset.enPh = el.placeholder;
    el.placeholder = lang === 'zh' ? el.dataset.zhPh : el.dataset.enPh;
  });
  $$('[data-lang-toggle]').forEach((b) => { b.textContent = L(UI.langBtn); b.setAttribute('aria-label', L(UI.langLabel)); });
  $$('[data-zw]').forEach((el) => { delete el.dataset.zw; });
  zhWrap();
}


/* Chinese line breaking: keep words together (Intl.Segmenter), so lines never split inside a word */
const ZH_TARGETS = '.hero-name, .hero-role, .hero-kicker span, .h1, .h2, .h3:not(.step .h3), .step .st, .acc-trigger .q, .lead, .body, .work-head p, .svc-head p, .pt-title span, .poster-cap .t, .cta-band h2, .cta-band p, .svc-card h2, .svc-card p, .svc-row .d, .case-nav b, .step p, .acc-panel p, .checks span, .deliv span, .specs dd, .contact-card p, .next-steps span, .footer-brand p, .archive-note p, .empty p, .value p, .form-foot p, .help span, .gal-caption span, .ix-row .cl, .ix-preview p, .footer-col li a, .cov li';
const seg = (typeof Intl !== 'undefined' && Intl.Segmenter) ? new Intl.Segmenter('zh', { granularity: 'word' }) : null;
function zhWrap(root = document) {
  if (lang !== 'zh' || !seg) return;
  $$(ZH_TARGETS, root).forEach((el) => {
    if (el.dataset.zw === '1') return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) { const n = walker.currentNode; if (/[㐀-鿿]/.test(n.nodeValue) && !n.parentElement.closest('.zw')) nodes.push(n); }
    nodes.forEach((n) => {
      const frag = document.createDocumentFragment();
      for (const { segment } of seg.segment(n.nodeValue)) {
        if (/[㐀-鿿]/.test(segment) && segment.length > 1) { const sp = document.createElement('span'); sp.className = 'zw'; sp.textContent = segment; frag.appendChild(sp); }
        else frag.appendChild(document.createTextNode(segment));
      }
      n.replaceWith(frag);
    });
    el.dataset.zw = '1';
  });
}

/* =========================================================================
   COMPONENTS
   ========================================================================= */
function posterHTML(p, o = {}) {
  const link = o.link !== false;
  const tag = link ? 'a' : 'div';
  const n = PROJECTS.indexOf(p) + 1;
  return `<${tag} class="poster${o.rv ? ' rv' : ''}"${link ? ` href="${U(`/${WORK}/${p.slug}/`)}"` : ''} data-cat="${p.cat}" data-slug="${p.slug}" style="--i:${o.i || 0}">
    <div class="poster-frame has-photo" style="--pbg:#15181d">
      <img src="${p.img}" width="900" height="1350" alt="${o.alt === false ? '' : esc(L(p.alt))}"${o.eager ? '' : ' loading="lazy"'} decoding="async" style="object-position:${p.focus}">
      <span class="pnum" aria-hidden="true">${pad(n)}</span>
      <span class="pico" aria-hidden="true">${ic(p.icon)}</span>
      <div class="pt pt--bottom" style="--pt-ink:#eef2f6" aria-hidden="true">
        <p class="pt-title">${L(p.lines).map((l) => `<span>${l}</span>`).join('')}</p>
        <div class="pt-meta"><span>VVIP MSIA</span><span>${catLabel(p.cat)}</span></div>
      </div>
    </div>
    ${o.cap ? `<div class="poster-cap"><span class="idx">${pad(n)}</span><span class="t">${L(p.title)}</span>${ic('arrow-up-right', 'go')}<span class="c">${catLabel(p.cat)}</span></div>` : ''}
  </${tag}>`;
}

const QF_UI = {
  name: { en: 'Your name', zh: '你的名字' }, phone: { en: 'Phone / WhatsApp', zh: '电话 / WhatsApp' },
  svc: { en: 'Service needed', zh: '需要什么服务' }, date: { en: 'Date', zh: '日期' }, place: { en: 'Location / destination', zh: '地点 / 目的地' },
  msg: { en: 'Anything else? (optional)', zh: '其他细节（可不填）' }, send: { en: 'Send on WhatsApp', zh: '用 WhatsApp 发送' },
  note: { en: 'Opens WhatsApp with your message written. Nothing is stored.', zh: '会打开 WhatsApp，信息已经帮你写好，网站不储存资料。' },
  direct: { en: 'Or message us directly', zh: '或直接联系我们' }, bad: { en: 'Please fill in your name, phone and service.', zh: '请填写名字、电话和服务。' },
};
function ctaHTML() {
  const opts = SERVICES.map((x) => `<option value="${x.id}">${L(x.short || x.name)}</option>`).join('') + `<option value="other">${L(UI.other)}</option>`;
  return `<section class="qf" aria-label="Enquire">
    <svg class="qf-globe" viewBox="0 0 600 660" aria-hidden="true"><g><ellipse cx="300" cy="330" rx="52" ry="300" transform="rotate(4 300 330)"/><ellipse cx="300" cy="330" rx="112" ry="300" transform="rotate(8 300 330)"/><ellipse cx="300" cy="330" rx="168" ry="300" transform="rotate(12 300 330)"/><ellipse cx="300" cy="330" rx="216" ry="300" transform="rotate(16 300 330)"/><ellipse cx="300" cy="330" rx="254" ry="300" transform="rotate(20 300 330)"/><ellipse cx="300" cy="330" rx="282" ry="300" transform="rotate(24 300 330)"/><ellipse cx="300" cy="330" rx="297" ry="300" transform="rotate(29 300 330)"/><ellipse cx="300" cy="330" rx="299" ry="300" transform="rotate(33 300 330)"/><ellipse cx="300" cy="330" rx="288" ry="300" transform="rotate(37 300 330)"/><ellipse cx="300" cy="330" rx="265" ry="300" transform="rotate(41 300 330)"/><ellipse cx="300" cy="330" rx="230" ry="300" transform="rotate(46 300 330)"/><ellipse cx="300" cy="330" rx="185" ry="300" transform="rotate(50 300 330)"/><ellipse cx="300" cy="330" rx="132" ry="300" transform="rotate(54 300 330)"/><ellipse cx="300" cy="330" rx="73" ry="300" transform="rotate(58 300 330)"/><ellipse cx="300" cy="330" rx="10" ry="300" transform="rotate(62 300 330)"/><ellipse cx="300" cy="330" rx="300" ry="290"/><ellipse cx="300" cy="330" rx="300" ry="260"/><ellipse cx="300" cy="330" rx="300" ry="212"/><ellipse cx="300" cy="330" rx="300" ry="150"/><ellipse cx="300" cy="330" rx="300" ry="78"/></g><circle cx="300" cy="60" r="5"/><text x="314" y="65">{3.14, 101.69}</text></svg>
    <div class="wrap qf-grid">
      <div class="qf-copy rv">
        <h2>${L(UI.ctaH)}</h2>
        <p>${L(UI.ctaP)}</p>
        <div class="qf-direct"><small>${L(QF_UI.direct)}</small>
          <a href="${SITE.waLink}" target="_blank" rel="noopener">${ic('message')} WhatsApp ${SITE.waDisplay}</a>
          <button type="button" data-copy="${SITE.waDisplay}">${ic('copy')} ${L(UI.ctaCopy)}</button></div>
      </div>
      <form class="qf-form rv" style="--i:1" novalidate data-qf>
        <label class="qf-f"><span>${L(QF_UI.name)}</span><input name="name" type="text" autocomplete="name" required></label>
        <label class="qf-f"><span>${L(QF_UI.phone)}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="012-345 6789" required></label>
        <label class="qf-f qf-sel"><span>${L(QF_UI.svc)}</span><select name="svc" required><option value="" selected disabled>—</option>${opts}</select></label>
        <div class="qf-two">
          <label class="qf-f"><span>${L(QF_UI.date)}</span><input name="date" type="date"></label>
          <label class="qf-f"><span>${L(QF_UI.place)}</span><input name="place" type="text"></label>
        </div>
        <label class="qf-f"><span>${L(QF_UI.msg)}</span><textarea name="msg" rows="3" maxlength="800"></textarea></label>
        <p class="qf-err" role="alert" hidden>${L(QF_UI.bad)}</p>
        <div class="qf-foot"><button class="qf-btn" type="submit">${ic('message')} ${L(QF_UI.send)}</button><small>${L(QF_UI.note)}</small></div>
      </form>
    </div>
  </section>`;
}
document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-qf]'); if (!f) return;
  e.preventDefault();
  const g = (n) => (f.elements[n].value || '').trim();
  const bad = [['name', g('name').length < 2], ['phone', g('phone').replace(/\D/g, '').length < 8], ['svc', !g('svc')]];
  bad.forEach(([n, b]) => f.elements[n].closest('.qf-f').classList.toggle('is-bad', b));
  const err = f.querySelector('.qf-err'); const first = bad.find(([, b]) => b);
  err.hidden = !first; if (first) { f.elements[first[0]].focus(); return; }
  const labels = L(UI.sum);
  const rows = [[labels[0], g('name')], [labels[1], g('phone')], [labels[2], serviceLabel(g('svc'))], [labels[3], g('date')], [labels[4], g('place')], [labels[6], g('msg')]].filter(([, v]) => v);
  const text = `${L(UI.waIntro)}\n` + rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  window.open(`https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

function renderCollections() {
  $$('[data-tools]').forEach((ul) => {
    ul.innerHTML = TOOLS.map(([icon, label]) => `<li class="tool"><span class="tool-ic">${ic(icon)}</span><span class="tool-label">${L(label)}</span></li>`).join('');
  });
  put('[data-home-grid]', PROJECTS.slice(0, 8).map((p, i) => posterHTML(p, { cap: true, rv: true, i: i % 4 })).join(''));
  put('[data-work-grid]', PROJECTS.map((p, i) => posterHTML(p, { cap: true, rv: true, i: i % 4 })).join(''));
  put('[data-index-list]', PROJECTS.map((p, i) => `<a class="ix-row" href="${U(`/${WORK}/${p.slug}/`)}" data-slug="${p.slug}" data-cat="${p.cat}">
      <span class="n">${pad(i + 1)}</span><span class="t">${L(p.title)}</span><span class="cl">${L(p.summary)}</span><span class="ct">${catLabel(p.cat)}</span><span class="y"></span>${ic('arrow-up-right')}
    </a>`).join(''));
  put('[data-footer-work]', PROJECTS.slice(0, 5).map((p) => `<li><a href="${U(`/${WORK}/${p.slug}/`)}">${L(p.title)}</a></li>`).join('') + `<li><a href="${U(`/${WORK}/`)}">${L(UI.all)}</a></li>`);
  put('[data-footer-kl]', GUIDES.map((g) => `<li><a href="${U(`/${g.slug}/`)}">${guideLabel(g)}</a></li>`).join(''));
  put('[data-footer-cities]', CITIES.map((c) => `<li><a href="${U(`/${c.slug}/`)}">${L(c.linkLabel)}</a></li>`).join(''));
  renderSX();
  put('[data-home-services]', SERVICES.map((s, i) => `<a class="svc-row" href="${U(`/services/#svc-${s.id}`)}">
      <span class="n">${pad(i + 1)}</span><span class="h3">${L(s.name)}</span><span class="d">${L(s.line)}</span><span class="p">${L(s.price)}</span>${ic('arrow-right')}
    </a>`).join(''));
  put('[data-svc-cards]', SERVICES.map((s, i) => `<article class="svc-card rv" id="svc-${s.id}" style="--i:${i % 2}">
      <div class="top"><span class="n">${pad(i + 1)}</span><span class="meta">${L(s.time)}</span></div>
      <h2>${L(s.name)}</h2>
      <p>${L(s.line)}</p>
      <ul class="checks">${L(s.includes).map((x) => `<li>${ic('check')}<span>${x}</span></li>`).join('')}</ul>
      <div class="price"><div><b>${L(s.price)}</b><span>${L(UI.typical)}: ${L(s.time)}</span></div><a class="btn btn-sm" href="${U(`/contact/?p=svc:${s.id}`)}">${L(UI.request)} ${ic('arrow-right', 'ic-go')}</a></div>
    </article>`).join(''));
  put('[data-steps]', PROCESS.map(([h, t, d], i) => `<li class="step rv" style="--i:${i}"><span class="k">${pad(i + 1)}</span><div><h3 class="h3"><span class="st">${L(h)}</span> <small>${L(t)}</small></h3><p>${L(d)}</p></div></li>`).join(''));
  put('[data-faq]', faqHTML(FAQ));
  const __unused = FAQ.map(([q, a], i) => `<div class="acc-item${i === 0 ? ' is-open' : ''}">
      <h3><button class="acc-trigger" type="button" aria-expanded="${i === 0}" aria-controls="faq-${i}" id="faq-t-${i}"><span class="q">${L(q)}</span><span class="pm">${ic('plus')}</span></button></h3>
      <div class="acc-panel" id="faq-${i}" role="region" aria-labelledby="faq-t-${i}"><div><p>${L(a)}</p></div></div>
    </div>`).join('');
  put('[data-coverage]', COVERAGE.map(([country, cities]) => `<div class="cov"><h3>${L(country)}</h3><ul>${cities.map(([c, code]) => { const ct = CITIES.find((x) => x.key === CITY_KEYS[c.en]); return `<li><a href="${U(`/${ct.slug}/`)}">${L(c)}</a><small>${code}</small></li>`; }).join('')}</ul></div>`).join(''));
  $$('[data-cta]').forEach((el) => { el.innerHTML = ctaHTML(); });
  renderMarquee();
  renderMap();
  zhWrap();
  if (typeof initGlobes === 'function' && typeof globeIO !== 'undefined') initGlobes();
  /* Service choices in the form follow SERVICES */
  const seg = $('[data-seg="type"]');
  if (!seg) return;
  const picked = typeValue();
  seg.innerHTML = SERVICES.map((s) => `<button type="button" role="radio" aria-checked="${picked === s.id}" data-value="${s.id}">${L(s.short || s.name)}</button>`).join('') + `<button type="button" role="radio" aria-checked="${picked === 'other'}" data-value="other">${L(UI.other)}</button>`;
  initSeg(seg);
}

function faqHTML(list, prefix = 'faq') {
  return list.map(([q, a], i) => `<div class="acc-item${i === 0 ? ' is-open' : ''}">
      <h3><button class="acc-trigger" type="button" aria-expanded="${i === 0}" aria-controls="${prefix}-${i}" id="${prefix}-t-${i}"><span class="q">${L(q)}</span><span class="pm">${ic('plus')}</span></button></h3>
      <div class="acc-panel" id="${prefix}-${i}" role="region" aria-labelledby="${prefix}-t-${i}"><div><p>${L(a)}</p></div></div>
    </div>`).join('');
}

function splitLetters() {
  $$('[data-letters]').forEach((el) => { el.innerHTML = el.textContent.split('').map((c, i) => `<span class="ch" style="--i:${i}">${c}</span>`).join(''); });
}

/* =========================================================================
   SCENARIO DETAIL
   ========================================================================= */
function renderProject(p) {
  const n = PROJECTS.indexOf(p);
  const prev = PROJECTS[(n - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(n + 1) % PROJECTS.length];
  if (!$('[data-project]')) return;
  $('[data-project]').innerHTML = `
  <article class="wrap case">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${U(`/${WORK}/`)}">${ic('arrow-left')} ${L(UI.all)}</a><span class="sep" aria-hidden="true"></span><span aria-current="page">${L(p.title)}</span></nav>
    <div class="case-grid">
      <div class="case-poster rv">
        ${posterHTML(p, { link: false, eager: true })}
        <p class="zoom-hint"><span>${catLabel(p.cat)}</span><span>${L(UI.scenarioN)(n + 1, PROJECTS.length)}</span></p>
      </div>
      <div class="case-info">
        <ul class="chips rv" aria-label="Category"><li class="chip">${catLabel(p.cat)}</li><li class="chip">VVIP MSIA</li></ul>
        <h1 class="h1 rv" style="--i:1">${L(p.title)}</h1>
        <p class="lead rv" style="--i:2">${L(p.summary)}</p>
        <section class="case-block rv"><h2>${L(UI.arrange)}</h2><ul class="deliv">${L(p.arrange).map((d) => `<li>${ic('check')}<span>${d}</span></li>`).join('')}</ul></section>
        <section class="case-block rv"><h2>${L(UI.setup)}</h2><dl class="specs">${L(p.setup).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>${p.slug === 'airport-transfers' ? `
        <div class="airport-path rv">
          <p class="body">${L({ en: 'Travelling between the airport and Kuala Lumpur? See routes from KLIA, KLIA2 and Subang and request a trip quote.', zh: '要往返机场和吉隆坡？查看 KLIA、KLIA2 和梳邦机场的常见路线，按趟询价。' })}</p>
          <a class="link" href="${U(KLIA_TRANSFER)}"><span>${L({ en: 'KLIA airport transfer routes & prices', zh: '查看吉隆坡机场接送路线与报价' })}</span> ${ic('arrow-up-right')}</a>
        </div>` : ''}
        <div class="btn-row rv" style="margin-top:44px">
          <a class="btn" href="${U(`/contact/?p=like:${p.slug}`)}">${L(UI.enquire)} ${ic('arrow-right', 'ic-go')}</a>
          <a class="btn btn-ghost" href="${SITE.waLink}" target="_blank" rel="noopener">${ic('message')} WhatsApp</a>
        </div>
      </div>
    </div>

    <section class="case-gallery" aria-label="Photo">
      <h2 class="chip-label rv">${L(UI.onTheGround)}</h2>
      <figure>
        <div class="photo rv"><img src="${p.second.img}" width="1400" height="933" loading="lazy" decoding="async" alt="${esc(L(p.second.alt))}"></div>
        <figcaption class="gal-caption rv"><span>${L(p.second.alt)}</span><span class="mono">VVIP MSIA</span></figcaption>
      </figure>
    </section>

    <nav class="case-nav" aria-label="More scenarios">
      <a href="${U(`/${WORK}/${prev.slug}/`)}" class="prev">${posterHTML(prev, { link: false, alt: false })}<span><small>${ic('arrow-left')} ${L(UI.prev)}</small><b>${L(prev.title)}</b></span></a>
      <a href="${U(`/${WORK}/${next.slug}/`)}" class="next"><span><small>${L(UI.next)} ${ic('arrow-right')}</small><b>${L(next.title)}</b></span>${posterHTML(next, { link: false, alt: false })}</a>
    </nav>
  </article>`;
  zhWrap($('[data-project]'));
}


/* =========================================================================
   KUALA LUMPUR SERVICE PAGES: one page per kind of search
   ========================================================================= */
const KL_AREAS = { en: 'KLCC, Bukit Bintang, Bangsar, Mont Kiara, Chow Kit, Brickfields and the rest of the city. Petaling Jaya and other Klang Valley areas: ask us.', zh: 'KLCC、武吉免登、孟沙、满家乐、秋杰、十五碑和市内其他地区。八打灵再也和巴生谷其他地区请先问我们。' };
const hrs = (h, r) => `RM${(h * parseInt(r.replace(/\D/g, ''), 10)).toLocaleString('en-US')}`;
const GUIDES = [
  {
    slug: 'chauffeur-service-kl', img: '/images/driver-hands.webp', picks: ['city-alphard', 'airport-transfers', 'business', 'charter'],
    chip: { en: 'Kuala Lumpur · Private chauffeur', zh: '吉隆坡 · 私人司机' },
    h1: { en: 'Chauffeur service in <em class=k>Kuala Lumpur</em>, by the hour', zh: '<em class=k>吉隆坡</em>私人司机，按小时包车' },
    lead: { en: `A Toyota Alphard with a professional chauffeur around KL, booked by the hour: ${RATE_ALPHARD} per hour, minimum 3 hours. For meetings, shopping, dinners and errands, with the car waiting between stops. Fuel and tolls included, Chinese and Malay drivers available.`, zh: `吉隆坡市内 Toyota Alphard 配专业司机，按小时计：每小时 ${RATE_ALPHARD}，最少 3 小时。开会、购物、吃饭、办事都可以，每一站之间车子在等你。含油费和过路费，有华人和马来司机。` },
    facts: [[{ en: 'Vehicle', zh: '车型' }, { en: 'Toyota Alphard with pilot seats<small>Chinese and Malay drivers</small>', zh: 'Toyota Alphard 航空座椅版<small>华人和马来司机</small>' }], [{ en: 'Rate', zh: '价格' }, { en: `${RATE_ALPHARD}/hour, minimum 3 hours<small>Fuel and tolls included. After 12am ${RATE_ALPHARD_NIGHT}/hour</small>`, zh: `${RATE_ALPHARD} / 小时，最少 3 小时<small>含油费、过路费。凌晨 12 点后 ${RATE_ALPHARD_NIGHT} / 小时</small>` }], [{ en: 'Area', zh: '范围' }, { en: 'Kuala Lumpur city area<small>Airport runs priced separately</small>', zh: '吉隆坡市区<small>机场接送另外报价</small>' }], [{ en: 'How to book', zh: '怎么预约' }, UI.cityBook]],
    table: { head: { en: ['Hours', 'Price'], zh: ['时数', '价格'] }, rows: [3, 4, 5, 8, 10, 12].map((h) => [{ en: `${h} hours`, zh: `${h} 小时` }, { en: hrs(h, RATE_ALPHARD), zh: hrs(h, RATE_ALPHARD) }]), note: { en: `All prices include the driver, fuel and tolls. Day rate ${RATE_ALPHARD}/hour, after 12am ${RATE_ALPHARD_NIGHT}/hour. Long-distance trips are quoted separately.`, zh: `所有价格已包含司机、油费和过路费。白天每小时 ${RATE_ALPHARD}，凌晨 12 点后每小时 ${RATE_ALPHARD_NIGHT}。长途另外报价。` } },
    body: [[{ en: 'What you get', zh: '你会得到什么' }, { en: 'An experienced VVIP team chauffeur and a Toyota Alphard for as many hours as you book. The chauffeur stays with you between stops, so there is no waiting for rides and no parking to find. A bodyguard can be added for business meetings or late nights.', zh: '一位 VVIP 团队的资深司机和一辆 Toyota Alphard，订多少小时就跟你多少小时。每一站之间司机都在等，不用叫车、不用找停车位。商务会面或夜晚行程也可以加配保镖。' }], [{ en: 'Where we drive', zh: '服务范围' }, KL_AREAS]],
    faq: [
      [{ en: 'How much is a private driver in KL per hour?', zh: '吉隆坡私人司机一小时多少钱？' }, { en: `An Alphard with chauffeur is ${RATE_ALPHARD} per hour, minimum 3 hours (${hrs(3, RATE_ALPHARD)}). After 12am it is ${RATE_ALPHARD_NIGHT} per hour.`, zh: `Alphard 配司机每小时 ${RATE_ALPHARD}，最少 3 小时（${hrs(3, RATE_ALPHARD)}）。凌晨 12 点后每小时 ${RATE_ALPHARD_NIGHT}。` }],
      [{ en: 'Can I hire a driver for a full day in Kuala Lumpur?', zh: '可以在吉隆坡包司机一整天吗？' }, { en: `Yes. Book the hours you need: 8 hours is ${hrs(8, RATE_ALPHARD)} and 10 hours is ${hrs(10, RATE_ALPHARD)}.`, zh: `可以，按需要的时数订：8 小时 ${hrs(8, RATE_ALPHARD)}，10 小时 ${hrs(10, RATE_ALPHARD)}。` }],
      [{ en: 'Does the hourly rate include airport transfers?', zh: '按小时包车包括机场接送吗？' }, { en: 'No. The hourly rate is for the city area. Airport transfers are a separate service, quoted per trip.', zh: '不包括。按小时的价格只限市区，机场接送是另一项服务，按趟报价。' }],
      [{ en: 'Does the price include fuel and tolls?', zh: '价格包括油费和过路费吗？' }, { en: 'Yes. The price includes the driver, fuel and tolls.', zh: '包括。价格已含司机、油费和过路费。' }],
      [{ en: 'Do you have Chinese-speaking drivers?', zh: '有中文司机吗？' }, { en: 'Yes. We have both Chinese and Malay drivers. Tell us your preference when you book, and you can message us on WhatsApp in Chinese, English or Malay.', zh: '有。我们有华人司机，也有马来司机，预约时说你想要哪一位。也可以直接用中文、英文或马来文在 WhatsApp 联系我们。' }],
    ],
    meta: [{ en: `Chauffeur Service KL ${RATE_ALPHARD}/hour | VVIP MSIA`, zh: `吉隆坡私人司机 ${RATE_ALPHARD}/小时 | VVIP MSIA` }, { en: `Alphard with chauffeur in Kuala Lumpur, ${RATE_ALPHARD}/hour, minimum 3 hours, fuel and tolls included. Chinese and Malay drivers. Book on WhatsApp.`, zh: `吉隆坡 Alphard 配司机，每小时 ${RATE_ALPHARD}，最少 3 小时，含油费过路费，有华人和马来司机。WhatsApp 预约。` }],
    service: { en: 'Chauffeur service Kuala Lumpur', zh: '吉隆坡私人司机' }, price: RATE_ALPHARD, unit: 'per hour',
  },
  {
    slug: 'klia-airport-transfer', img: '/images/driver-rain.webp', picks: ['airport-transfers', 'city-alphard', 'celebrity', 'private-jet'],
    chip: { en: 'Kuala Lumpur · Airport transfer', zh: '吉隆坡 · 机场接送' },
    h1: { en: '<em class=k>KLIA</em> airport transfer by Alphard', zh: '<em class=k>KLIA</em> 机场 Alphard 接送' },
    lead: { en: 'Private Alphard with chauffeur between KLIA, KLIA2 or Subang Airport and your hotel, home or office in Kuala Lumpur. We track your flight and meet you at arrivals. Chinese and Malay drivers available.', zh: 'KLIA、KLIA2 或梳邦机场，到吉隆坡的酒店、住家或办公室，Alphard 配司机私人接送。我们跟进航班，在入境大厅接你。有华人和马来司机。' },
    facts: [[{ en: 'Airports', zh: '机场' }, { en: 'KLIA, KLIA2, Subang (Sultan Abdul Aziz Shah)', zh: 'KLIA、KLIA2、梳邦（苏丹阿都阿兹沙）' }], [{ en: 'Vehicle', zh: '车型' }, { en: 'Toyota Alphard or equivalent', zh: 'Toyota Alphard 或同级车' }], [{ en: 'Rate', zh: '价格' }, { en: 'Quoted per trip<small>Fuel and tolls included</small>', zh: '按趟报价<small>含油费和过路费</small>' }], [{ en: 'How to book', zh: '怎么预约' }, UI.cityBook]],
    routes: { en: ['KLIA / KLIA2 to KLCC', 'KLIA / KLIA2 to Bukit Bintang', 'KLIA / KLIA2 to Mont Kiara and Bangsar', 'KLIA / KLIA2 to Petaling Jaya', 'Subang Airport to KL city', 'KLIA to Genting Highlands'], zh: ['KLIA / KLIA2 到 KLCC', 'KLIA / KLIA2 到武吉免登', 'KLIA / KLIA2 到满家乐、孟沙', 'KLIA / KLIA2 到八打灵再也', '梳邦机场到吉隆坡市区', 'KLIA 到云顶高原'] },
    body: [[{ en: 'What you get', zh: '你会得到什么' }, { en: 'An experienced chauffeur, a Toyota Alphard, real-time flight tracking and a meet-and-greet at arrivals. Add a bodyguard for VIP arrivals, or connect the transfer with a private jet at Subang.', zh: '资深司机、Toyota Alphard、实时跟进航班，在入境大厅专人接机。VIP 抵达可以加配保镖，也可以和梳邦机场的私人飞机行程衔接。' }]],
    faq: [
      [{ en: 'How much is an Alphard from KLIA to KLCC?', zh: 'KLIA 到 KLCC 坐 Alphard 多少钱？' }, { en: 'Airport transfers are quoted per trip. Send us your flight, date and destination on WhatsApp and we reply with the price.', zh: '机场接送按趟报价。在 WhatsApp 发航班、日期和目的地给我们，我们回复价格。' }],
      [{ en: 'Do you pick up at KLIA2?', zh: 'KLIA2 也接吗？' }, { en: 'Yes. KLIA, KLIA2 and Subang Airport.', zh: '接。KLIA、KLIA2 和梳邦机场都可以。' }],
      [{ en: 'What if my flight is delayed?', zh: '航班延误怎么办？' }, { en: 'We track your flight in real time and adjust the pick-up to your actual arrival.', zh: '我们实时跟进航班，按实际抵达时间调整接机。' }],
      [{ en: 'Can I add a bodyguard?', zh: '可以加保镖吗？' }, { en: 'Yes. Tell us when you book and we arrange it together.', zh: '可以，预约时告诉我们，一起安排。' }],
    ],
    meta: [{ en: 'KLIA & KLIA2 Airport Transfer by Alphard | VVIP MSIA', zh: '吉隆坡机场接送｜KLIA／KLIA2 Alphard 专车｜VVIP MSIA' }, { en: 'Book private Alphard transfers between KLIA, KLIA2 or Subang and Kuala Lumpur. Flight tracking and arrivals pickup. Get a per-trip quote on WhatsApp.', zh: '吉隆坡 Alphard 专车接送，往返 KLIA、KLIA2、梳邦机场与 KLCC、武吉免登等地。跟进航班，入境大厅接机。WhatsApp 按趟询价。' }],
    service: { en: 'KLIA airport transfer', zh: 'KLIA 机场接送' },
  },
  {
    slug: 'bodyguard-driver-kl', img: '/images/sclass-rear.webp', picks: ['business', 'high-value', 'celebrity', 'city-alphard'],
    chip: { en: 'Kuala Lumpur · Bodyguard cum driver', zh: '吉隆坡 · 保镖兼司机' },
    h1: { en: 'Bodyguard cum driver in <em class=k>Kuala Lumpur</em>', zh: '<em class=k>吉隆坡</em>保镖兼司机' },
    lead: { en: `One trained professional who drives your car and protects you for the day: ${RATE_BODYGUARD} for 8 hours. For business days, meetings, events and transactions across KL.`, zh: `一位受过训练的专业人员，帮你开车，也负责护卫，跟你一整天：${RATE_BODYGUARD} / 8 小时。适合吉隆坡的商务行程、会面、活动和交易。` },
    facts: [[{ en: 'Rate', zh: '价格' }, { en: `${RATE_BODYGUARD} for 8 hours<small>Overtime ${RATE_OT}/hour</small>`, zh: `${RATE_BODYGUARD} / 8 小时<small>超时 ${RATE_OT} / 小时</small>` }], [{ en: 'Vehicle', zh: '车辆' }, { en: 'Your own car<small>Need a car too? Add an Alphard</small>', zh: '开你的车<small>没有车？可以加配 Alphard</small>' }], [{ en: 'Outstation', zh: '外地出差' }, { en: `+${RATE_OUT} per day`, zh: `每天加 ${RATE_OUT}` }], [{ en: 'How to book', zh: '怎么预约' }, UI.cityBook]],
    body: [[{ en: 'Why one person for both', zh: '为什么一个人兼两职' }, { en: 'A bodyguard cum driver means no extra seat for a guard and no stranger behind the wheel. The same person plans the route, drives, waits at the door and walks you in. It suits business owners, executives and anyone carrying valuables.', zh: '保镖兼司机，车上不用多坐一个保安，开车的也不是陌生人。同一个人规划路线、开车、在门口等、陪你进场。适合老板、企业高层和随身带贵重物品的人。' }], [{ en: 'Where we work', zh: '服务范围' }, KL_AREAS]],
    faq: [
      [{ en: 'How much is a bodyguard driver in KL?', zh: '吉隆坡保镖兼司机多少钱？' }, { en: `${RATE_BODYGUARD} for 8 hours, car not included. Overtime is ${RATE_OT} per hour, and outstation trips add ${RATE_OUT} per day.`, zh: `${RATE_BODYGUARD} / 8 小时，不包车。超时 ${RATE_OT} / 小时，外地出差每天加 ${RATE_OUT}。` }],
      [{ en: 'Do you provide the car?', zh: '你们有车吗？' }, { en: 'The bodyguard drives your car. If you need a car as well, add an Alphard with chauffeur.', zh: '保镖开你的车。如果你也需要车，可以加配 Alphard 和司机。' }],
      [{ en: 'How early should I book?', zh: '要提前多久预约？' }, { en: 'Earlier is better, so we can plan the route. Send us the date and plan on WhatsApp and we confirm availability.', zh: '越早越好，我们可以先规划路线。在 WhatsApp 发日期和行程，我们确认人手。' }],
    ],
    meta: [{ en: `Bodyguard Driver KL ${RATE_BODYGUARD}/8h | VVIP MSIA`, zh: `吉隆坡保镖兼司机 ${RATE_BODYGUARD}/8小时 | VVIP MSIA` }, { en: `Bodyguard cum driver in Kuala Lumpur: ${RATE_BODYGUARD} for 8 hours, overtime ${RATE_OT}/hour. Drives your car and protects you all day.`, zh: `吉隆坡保镖兼司机：${RATE_BODYGUARD}/8小时，超时 ${RATE_OT}/小时。帮你开车，也全天护卫。` }],
    service: { en: 'Bodyguard cum driver Kuala Lumpur', zh: '吉隆坡保镖兼司机' }, price: RATE_BODYGUARD, unit: '8 hours',
  },
  {
    slug: 'kl-private-car-charter', img: '/images/alphard-thai-black.webp', picks: ['charter', 'cross-border', 'city-alphard', 'airport-transfers'],
    chip: { en: 'Kuala Lumpur · Car charter & day tours', zh: '吉隆坡 · 包车与一日游' },
    h1: { en: 'Private car charter and day tours from <em class=k>Kuala Lumpur</em>', zh: '<em class=k>吉隆坡</em>包车、一日游，去哪里都行' },
    lead: { en: 'An Alphard with chauffeur for a KL city day tour, a Genting day trip, or a long trip to Malacca, Ipoh, Penang, Johor Bahru or Thailand. Chinese and Malay drivers, fuel and tolls included. One vehicle or a whole fleet.', zh: 'Alphard 配司机，吉隆坡市区一日游、云顶一日游，或长途去马六甲、怡保、槟城、新山、泰国。有华人和马来司机，含油费和过路费。一辆车或整个车队都可以。' },
    facts: [[{ en: 'Vehicle', zh: '车型' }, { en: 'Toyota Alphard, one or several', zh: 'Toyota Alphard，一辆或多辆' }], [{ en: 'Rate', zh: '价格' }, { en: 'Quoted per trip<small>Fuel and tolls included</small>', zh: '按行程报价<small>含油费和过路费</small>' }], [{ en: 'Driver', zh: '司机' }, { en: 'Chinese and Malay drivers<small>Bodyguard on request</small>', zh: '华人和马来司机<small>可加配保镖</small>' }], [{ en: 'How to book', zh: '怎么预约' }, UI.cityBook]],
    routes: { en: ['KL city day tour', 'Genting Highlands day trip', 'KL to Malacca', 'KL to Ipoh', 'KL to Penang', 'KL to Johor Bahru', 'KL to Thailand (cross-border)'], zh: ['吉隆坡市区一日游', '云顶高原一日游', '吉隆坡到马六甲', '吉隆坡到怡保', '吉隆坡到槟城', '吉隆坡到新山', '吉隆坡到泰国（跨境）'] },
    body: [[{ en: 'What you get', zh: '你会得到什么' }, { en: 'Chauffeurs who know the long-distance routes, premium vehicles, and one booking for the whole group. Add a bodyguard, or link the trip with an airport transfer or a private jet.', zh: '熟悉长途路线的司机、高端车辆，整团一次预约。可以加配保镖，也可以和机场接送或私人飞机衔接。' }]],
    faq: [
      [{ en: 'How much is a private car from KL to Genting?', zh: '吉隆坡包车去云顶多少钱？' }, { en: 'Day trips and long-distance trips are quoted by route and hours, with fuel and tolls included. Send us the pick-up point, date and number of passengers on WhatsApp.', zh: '一日游和长途按路线和时间报价，已含油费和过路费。在 WhatsApp 发上车地点、日期和人数给我们。' }],
      [{ en: 'Do you do KL day tours with a Chinese-speaking driver?', zh: '有吉隆坡一日游中文司机吗？' }, { en: 'Yes. City day tours and Genting day trips with a Chinese-speaking driver. Tell us the places you want to visit.', zh: '有。市区一日游、云顶一日游都可以安排中文司机，告诉我们想去的地方就好。' }],
      [{ en: 'Can you take a group in several cars?', zh: '人多可以分几辆车吗？' }, { en: 'Yes. We coordinate several vehicles under one booking.', zh: '可以，几辆车一次预约，我们统一协调。' }],
      [{ en: 'Can you drive to Thailand?', zh: '可以开去泰国吗？' }, { en: 'Yes. Cross-border trips to Thailand are available, with our Thailand one-stop service on the other side.', zh: '可以。跨境去泰国，到了那边还可以配合我们的泰国一站式服务。' }],
    ],
    meta: [{ en: 'KL Car Charter & Day Tours | VVIP MSIA', zh: '吉隆坡包车一日游、云顶 | VVIP MSIA' }, { en: 'Alphard with chauffeur for KL day tours, Genting day trips and trips to Malacca, Penang, JB and Thailand. Chinese and Malay drivers, fuel and tolls included.', zh: 'Alphard 配司机，吉隆坡一日游、云顶一日游，也去马六甲、槟城、新山、泰国。有华人和马来司机，含油费过路费。' }],
    service: { en: 'KL car charter and day tours', zh: '吉隆坡包车与一日游' },
  },
  {
    slug: 'event-security-kl', img: '/images/team-four.webp', picks: ['events', 'celebrity', 'charter', 'business'],
    chip: { en: 'Kuala Lumpur · Event security', zh: '吉隆坡 · 活动安保' },
    h1: { en: 'Event and wedding security in <em class=k>Kuala Lumpur</em>', zh: '<em class=k>吉隆坡</em>活动与婚礼安保' },
    lead: { en: 'Security team, VIP arrivals and guest transport for corporate events, launches, weddings and private parties in KL. One contact person for the whole day.', zh: '吉隆坡的企业活动、发布会、婚礼和私人派对，安保团队、贵宾进场和宾客接送一起安排。全天只要对一个联络人。' },
    facts: [[{ en: 'Team', zh: '团队' }, { en: 'Security team sized to your event', zh: '按活动规模安排安保人数' }], [{ en: 'Rate', zh: '价格' }, { en: 'Quote on request', zh: '按需求报价' }], [{ en: 'Add-on', zh: '加配' }, { en: 'Fleet for guest transfers', zh: '车队负责宾客接送' }], [{ en: 'How to book', zh: '怎么预约' }, UI.cityBook]],
    body: [[{ en: 'What we cover', zh: '我们负责什么' }, { en: 'Escorting VIPs on arrival, during the event and on departure, a discreet security presence, watching the surroundings, managing crowd movement and keeping out uninvited guests. Guest details and movements stay confidential.', zh: '贵宾进场、活动期间和离场全程护送，低调的安保在场，观察周边环境，疏导人流，挡住不请自来的人。宾客资料和行踪严格保密。' }]],
    faq: [
      [{ en: 'How many bodyguards does an event need?', zh: '一场活动要几个保镖？' }, { en: 'It depends on the guest count, the venue and the VIPs attending. Tell us the event and we propose a team size.', zh: '看宾客人数、场地和出席的贵宾。告诉我们活动详情，我们建议人数。' }],
      [{ en: 'Do you do wedding security?', zh: '婚礼也有安保吗？' }, { en: 'Yes. Weddings and private celebrations, including guest transport.', zh: '有。婚礼和私人庆典都可以，宾客接送也能一起安排。' }],
      [{ en: 'How much is event security in KL?', zh: '吉隆坡活动安保多少钱？' }, { en: 'Event security is quoted on request, by team size and hours.', zh: '活动安保按人数和时数报价。' }],
    ],
    meta: [{ en: 'Event & Wedding Security KL | VVIP MSIA', zh: '吉隆坡活动与婚礼安保 | VVIP MSIA' }, { en: 'Security team, VIP arrivals and guest transport for corporate events, launches and weddings in Kuala Lumpur. One contact for the day.', zh: '吉隆坡企业活动、发布会、婚礼的安保团队、贵宾进场和宾客接送。全天一个联络人。' }],
    service: { en: 'Event security Kuala Lumpur', zh: '吉隆坡活动安保' },
  },
  {
    slug: 'transaction-escort-kl', img: '/images/alphard-black-close.webp', picks: ['high-value', 'business', 'city-alphard', 'celebrity'],
    chip: { en: 'Kuala Lumpur · Transaction escort', zh: '吉隆坡 · 交易护送' },
    h1: { en: 'Watch, jewellery and cash escort in <em class=k>Kuala Lumpur</em>', zh: '<em class=k>吉隆坡</em>名表、珠宝、现金交易护送' },
    lead: { en: `A bodyguard escort for luxury watch deals, jewellery and cash transactions in KL, from collection to final destination. From ${RATE_BODYGUARD} for 8 hours.`, zh: `吉隆坡名表交易、珠宝和现金交易，从取件到送达全程保镖护送。${RATE_BODYGUARD} / 8 小时起。` },
    facts: [[{ en: 'Rate', zh: '价格' }, { en: `${RATE_BODYGUARD} for 8 hours<small>Overtime ${RATE_OT}/hour</small>`, zh: `${RATE_BODYGUARD} / 8 小时<small>超时 ${RATE_OT} / 小时</small>` }], [{ en: 'Vehicle', zh: '车辆' }, { en: 'Low-profile car on request', zh: '可要求低调车型' }], [{ en: 'Planning', zh: '规划' }, { en: 'Route planned before the day', zh: '当天之前先规划路线' }], [{ en: 'How to book', zh: '怎么预约' }, UI.cityBook]],
    body: [[{ en: 'How it works', zh: '怎么安排' }, { en: 'We plan the route before the day, the bodyguard escorts you to and from the meeting, and the chauffeur and vehicle stay on site the whole time. Everything about the deal stays confidential.', zh: '当天之前先规划路线，保镖陪你来回交易地点，司机和车子全程在现场待命。交易的一切都严格保密。' }], [{ en: 'Where we work', zh: '服务范围' }, KL_AREAS]],
    faq: [
      [{ en: 'Can I hire a bodyguard for a watch deal in KL?', zh: '吉隆坡名表交易可以请保镖吗？' }, { en: `Yes. A bodyguard escort is ${RATE_BODYGUARD} for 8 hours, with the route planned in advance.`, zh: `可以。保镖护送 ${RATE_BODYGUARD} / 8 小时，路线提前规划好。` }],
      [{ en: 'Do you escort cash?', zh: '现金交易也护送吗？' }, { en: 'Yes, cash-related transactions from collection to final destination.', zh: '护送。现金相关的交易，从取件到送达都可以。' }],
      [{ en: 'Will anyone know about the deal?', zh: '交易内容会外传吗？' }, { en: 'No. Client details, movements and transactions are kept strictly confidential.', zh: '不会。客户资料、行踪和交易内容都严格保密。' }],
    ],
    meta: [{ en: 'Watch & Cash Escort KL | VVIP MSIA', zh: '吉隆坡名表、现金交易护送 | VVIP MSIA' }, { en: `Bodyguard escort for watch, jewellery and cash transactions in Kuala Lumpur. ${RATE_BODYGUARD}/8h, route planned in advance.`, zh: `吉隆坡名表、珠宝、现金交易保镖护送。${RATE_BODYGUARD}/8小时，路线提前规划。` }],
    service: { en: 'Transaction escort Kuala Lumpur', zh: '吉隆坡交易护送' }, price: RATE_BODYGUARD, unit: '8 hours',
  },
];
const guideLabel = (g) => L(g.service);

function airportBookingHTML() {
  const message = L({
    en: 'Hi VVIP, I would like a quote for an airport transfer.\nDate: \nAirport / terminal: \nFlight number: \nPickup and drop-off addresses: \nPassengers and luggage: ',
    zh: '你好 VVIP，我想询问机场接送报价。\n日期：\n机场／航站楼：\n航班号：\n上车和下车地址：\n乘客人数和行李件数：',
  });
  return `<section class="case-block airport-booking rv">
    <h2>${L({ en: 'Get a quote for your airport transfer', zh: '询问机场接送报价' })}</h2>
    <p class="body">${L({ en: 'Tell us your travel date, flight, pickup and drop-off addresses, passenger count and luggage. Fuel and tolls are included in the trip quote.', zh: '请告诉我们日期、航班、上车和下车地址、人数及行李件数。每趟报价含油费和过路费。' })}</p>
    <div class="btn-row">
      <a class="btn" href="https://wa.me/${SITE.wa}?text=${encodeURIComponent(message)}" target="_blank" rel="noopener">${ic('message')} <span>${L({ en: 'Get an airport transfer quote on WhatsApp', zh: 'WhatsApp 询问机场接送报价' })}</span></a>
    </div>
  </section>`;
}

function renderGuide(g) {
  const box = $('[data-guide]');
  if (!box || !g) return;
  const posters = g.picks.map(bySlug).filter(Boolean);
  const kl = CITIES.find((x) => x.key === 'kl');
  box.innerHTML = `
  <article class="wrap case city guide">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${U('/')}">${ic('arrow-left')} ${L(UI.home)}</a><span class="sep" aria-hidden="true"></span><a href="${U(`/${kl.slug}/`)}">${L(kl.name)}</a><span class="sep" aria-hidden="true"></span><span aria-current="page">${guideLabel(g)}</span></nav>
    <div class="city-head">
      <div>
        <h2 class="chip-label rv">${L(g.chip)}</h2>
        <h1 class="h1 rv" style="--i:1">${L(g.h1)}</h1>
        <p class="lead rv" style="--i:2">${L(g.lead)}</p>
        <div class="btn-row rv" style="--i:3;margin-top:28px">
          <a class="btn" href="${SITE.waLink}" target="_blank" rel="noopener">${ic('message')} ${L(UI.ctaBtn)}</a>
          <a class="btn btn-ghost" href="${U('/contact/?p=custom')}">${L(UI.enquire)}</a>
        </div>
      </div>
      <figure class="photo rv city-photo" style="--i:2"><img src="${g.img}" width="1200" height="900" alt="${esc(guideLabel(g))}" decoding="async"></figure>
    </div>
    <dl class="specs city-facts rv">${g.facts.map(([k, v]) => `<div><dt>${L(k)}</dt><dd>${L(v)}</dd></div>`).join('')}</dl>
    ${g.table ? `<section class="case-block rv"><h2>${L({ en: 'Price by hours', zh: '按时数价格' })}</h2>
      <table class="price-table"><thead><tr>${L(g.table.head).map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${g.table.rows.map(([a, b]) => `<tr><td>${L(a)}</td><td>${L(b)}</td></tr>`).join('')}</tbody></table>
      <p class="body" style="margin-top:14px">${L(g.table.note)}</p></section>` : ''}
    ${g.routes ? `<section class="case-block rv"><h2>${L(g.slug === 'klia-airport-transfer' ? { en: 'Popular KLIA & KLIA2 airport transfer routes', zh: 'KLIA／KLIA2 接送常见路线' } : { en: 'Popular routes', zh: '常见路线' })}</h2><ul class="checks">${L(g.routes).map((r) => `<li>${ic('check')}<span>${r}</span></li>`).join('')}</ul></section>` : ''}${g.slug === 'klia-airport-transfer' ? `\n    ${airportBookingHTML()}` : ''}
    ${g.body.map(([h, t]) => `<section class="case-block rv"><h2>${L(h)}</h2><p class="body">${L(t)}</p></section>`).join('')}
    <section class="section" style="padding-bottom:0">
      <h2 class="chip-label rv" style="margin-bottom:28px">${L(UI.cityScen)}</h2>
      <div class="poster-grid">${posters.map((p, i) => posterHTML(p, { cap: true, rv: true, i })).join('')}</div>
    </section>
    <section class="section faq-grid" style="padding-bottom:0">
      <div class="rv"><h2 class="chip-label">${L(UI.cityQ)}</h2></div>
      <div class="acc rv" style="--i:1">${faqHTML(g.faq, 'gfaq')}</div>
    </section>
    ${ARTICLES.some((a) => a.to === g.slug) ? `<nav class="section city-links" aria-label="${esc(L(ART_UI.index))}">
      <h2 class="chip-label rv" style="margin-bottom:20px">${L(ART_UI.index)}</h2>
      <ul class="city-list rv">${ARTICLES.filter((a) => a.to === g.slug).map((a) => `<li><a href="${U(`/guides/${a.slug}/`)}">${L(a.title)} ${ic('arrow-up-right')}</a></li>`).join('')}</ul>
    </nav>` : ''}
    <nav class="section city-links" aria-label="${esc(L(KL_MORE))}">
      <h2 class="chip-label rv" style="margin-bottom:20px">${L(KL_MORE)}</h2>
      <ul class="city-list rv">${[...GUIDES.filter((x) => x !== g).map((x) => [U(`/${x.slug}/`), guideLabel(x)]), [U(`/${kl.slug}/`), L(kl.linkLabel)]].map(([h, t]) => `<li><a href="${h}">${t} ${ic('arrow-up-right')}</a></li>`).join('')}</ul>
    </nav>
  </article>`;
  zhWrap(box);
}
const KL_MORE = { en: 'More in Kuala Lumpur', zh: '吉隆坡其他服务' };
/* =========================================================================
   GUIDES: question-and-answer articles that lead to the service pages
   ========================================================================= */
const ARTICLES = [
  {
    slug: 'bodyguard-cost-kuala-lumpur', date: '2026-12-09', img: '/images/team-four.webp', to: 'bodyguard-driver-kl',
    title: { en: 'How much does a bodyguard cost in Kuala Lumpur?', zh: '吉隆坡请保镖一天要多少钱？' },
    lead: { en: 'Most people asking this want a straight number. Here is how bodyguard pricing in KL usually works, what changes the price, and what our own rates are.', zh: '会问这个问题的人，多数只想要一个直接的数字。这篇讲清楚吉隆坡请保镖一般怎么算钱、什么会影响价格，以及我们自己的收费。' },
    body: [
      [{ en: 'The short answer', zh: '先说答案' }, [{ en: `With us, a bodyguard cum driver is ${RATE_BODYGUARD} for an 8-hour block. Overtime is ${RATE_OT} per hour, and outstation trips add ${RATE_OUT} per day. The bodyguard drives your car; if you need a car as well, an Alphard with chauffeur can be added.`, zh: `在我们这里，保镖兼司机一节 8 小时 ${RATE_BODYGUARD}。超时每小时 ${RATE_OT}，外地出差每天加 ${RATE_OUT}。保镖开你的车；如果你也需要车，可以加配 Alphard 和司机。` }]],
      [{ en: 'Why it is priced by the block', zh: '为什么按"节"算' }, [{ en: 'A bodyguard does not just show up at the door. Before the day, the route is planned, pick-up and drop-off points are checked and timing is worked out. That preparation is the same whether you need the bodyguard for three hours or eight, so most protection work is booked in blocks of hours rather than by the minute.', zh: '保镖不是到门口才开始工作。当天之前要先规划路线、确认上下车地点、算好时间。不管你要用三个小时还是八个小时，这些准备都一样，所以保镖服务大多按一节一节的时数来订，而不是按分钟算。' }]],
      [{ en: 'What makes the price go up', zh: '什么会让价格变高' }, [{ en: 'More people on the team, longer hours, late nights, travel outside the city and events with crowds all add to the cost. A single bodyguard cum driver for a business day is the most economical setup; a celebrity appearance or a large event needs a bigger team and is quoted on request.', zh: '人手多、时间长、深夜、出城，或者人多的活动，都会增加费用。一位保镖兼司机跟一整天的商务行程，是最划算的安排；明星出场或大型活动需要更大的团队，会按需求报价。' }]],
      [{ en: 'What to tell us for an exact quote', zh: '要准确报价，告诉我们这些' }, [{ en: 'The date, start time and expected hours, the places you will go, how many people need protection, and whether you need a car. Send it on WhatsApp and we reply with a plan and price.', zh: '日期、开始时间和大概要几个小时，会去哪些地方，有几个人需要保护，需不需要车。用 WhatsApp 发给我们，我们回复方案和价格。' }]],
    ],
    meta: [{ en: `Bodyguard Cost in KL: From ${RATE_BODYGUARD}/8h | VVIP MSIA`, zh: `吉隆坡请保镖多少钱？${RATE_BODYGUARD}/8小时起 | VVIP MSIA` }, { en: `How bodyguard pricing in Kuala Lumpur works: ${RATE_BODYGUARD} for 8 hours, overtime ${RATE_OT}/hour, and what changes the price.`, zh: `吉隆坡请保镖怎么收费：${RATE_BODYGUARD}/8小时，超时 ${RATE_OT}/小时，以及什么会影响价格。` }],
  },
  {
    slug: 'bodyguard-cum-driver-vs-bodyguard', date: '2026-12-09', img: '/images/sclass-rear.webp', to: 'bodyguard-driver-kl',
    title: { en: 'Bodyguard cum driver, or a bodyguard plus a driver?', zh: '保镖兼司机，还是保镖加司机？' },
    lead: { en: 'Both setups keep you safe on the road. The difference is how many people are in the car, how much it costs and how visible the protection is.', zh: '两种安排都能让你在路上安全。差别在于车上坐几个人、花多少钱，以及保护有多显眼。' },
    body: [
      [{ en: 'Bodyguard cum driver', zh: '保镖兼司机' }, [{ en: `One trained person drives your car and protects you. They plan the route, wait at the door and walk you in and out. It is discreet, there is no extra seat taken, and it costs less: ${RATE_BODYGUARD} for 8 hours with us. It suits business days, meetings, shopping and most transactions.`, zh: `一位受过训练的人帮你开车，同时负责护卫。他规划路线、在门口等、陪你进出。低调，车上不用多坐一个人，费用也比较低：在我们这里 8 小时 ${RATE_BODYGUARD}。适合商务行程、开会、购物和大部分交易。` }]],
      [{ en: 'A bodyguard plus a separate driver', zh: '保镖加另一位司机' }, [{ en: 'The driver stays with the car while the bodyguard stays with you. When you step out, the car is ready at the kerb the moment you come back. This works better for public appearances, crowds, events and tight schedules where every minute counts.', zh: '司机守着车，保镖跟着你。你下车办事，回来时车子已经在门口等。适合公开亮相、人多的场合、活动，以及分秒必争的行程。' }]],
      [{ en: 'How to choose', zh: '怎么选' }, [{ en: 'If you mostly go from one meeting to the next and want to stay low-key, a bodyguard cum driver is enough. If people will recognise you, or you cannot afford to wait for the car, add a separate chauffeur. Not sure? Tell us the plan for the day and we suggest the setup.', zh: '如果你大多是一个会接一个会，想保持低调，保镖兼司机就够了。如果会被人认出来，或者你等不起车子，就再加一位司机。不确定的话，把当天的行程告诉我们，我们帮你建议。' }]],
    ],
    meta: [{ en: 'Bodyguard Cum Driver vs Bodyguard + Driver | VVIP MSIA', zh: '保镖兼司机，还是保镖加司机？| VVIP MSIA' }, { en: 'When one person who drives and protects is enough, and when you need a separate chauffeur. Costs and use cases in Kuala Lumpur.', zh: '什么时候一位保镖兼司机就够，什么时候要另外加司机。吉隆坡的费用和适合场合。' }],
  },
  {
    slug: 'klia-to-kl-city-alphard', date: '2026-12-09', img: '/images/driver-rain.webp', to: 'klia-airport-transfer',
    title: { en: 'KLIA to KL city by Alphard: how it works', zh: 'KLIA 到吉隆坡市区坐 Alphard：怎么订、怎么接' },
    lead: { en: 'Landing at KLIA or KLIA2 and heading to KLCC, Bukit Bintang or your home? Here is what a private Alphard transfer involves, from booking to drop-off.', zh: '在 KLIA 或 KLIA2 落地，要去 KLCC、武吉免登或回家？这篇从预约到送达，讲清楚私人 Alphard 接送是怎样的。' },
    body: [
      [{ en: 'Before you fly', zh: '起飞之前' }, [{ en: 'Send us your flight number, arrival date, number of passengers and luggage, and your destination. We confirm the price per trip, with fuel and tolls included, and assign a chauffeur. Chinese and Malay drivers are both available.', zh: '把航班号、抵达日期、人数和行李数量、目的地发给我们。我们确认这一趟的价格（已含油费和过路费），并安排司机。华人司机和马来司机都有。' }]],
      [{ en: 'When you land', zh: '落地之后' }, [{ en: 'We track your flight in real time, so a delay does not mean a missed pick-up. Your chauffeur meets you at arrivals, helps with luggage and walks you to the Alphard.', zh: '我们实时跟进航班，飞机延误也不会错过接机。司机在入境大厅等你，帮你拿行李，带你上 Alphard。' }]],
      [{ en: 'On the road', zh: '路上' }, [{ en: 'The drive from KLIA to the city centre usually takes about an hour, depending on traffic. Need to stop on the way, or want a bodyguard for a VIP arrival? Tell us when you book.', zh: 'KLIA 到市中心一般大约一个小时，看路况而定。路上要停站，或者 VIP 抵达需要保镖？预约时告诉我们。' }]],
      [{ en: 'Going the other way', zh: '去机场' }, [{ en: 'Drop-offs to KLIA, KLIA2 and Subang work the same way. We plan the pick-up time from your flight so you are not rushing.', zh: '送机去 KLIA、KLIA2 和梳邦机场也一样。我们按你的航班时间安排出发，不用赶。' }]],
    ],
    meta: [{ en: 'KLIA to KL City by Alphard: How It Works | VVIP MSIA', zh: 'KLIA 到吉隆坡市区坐 Alphard | VVIP MSIA' }, { en: 'Private Alphard transfer from KLIA or KLIA2 to KLCC, Bukit Bintang and all of KL: booking, flight tracking, meet at arrivals.', zh: 'KLIA、KLIA2 到 KLCC、武吉免登和吉隆坡各区的 Alphard 私人接送：怎么订、跟进航班、入境大厅接机。' }],
  },
  {
    slug: 'kl-to-genting-private-car', date: '2026-12-09', img: '/images/fleet-kl.webp', to: 'kl-private-car-charter',
    title: { en: 'KL to Genting Highlands: private car or bus?', zh: '吉隆坡去云顶：包车还是坐巴士？' },
    lead: { en: 'Genting is one of the most popular day trips from Kuala Lumpur. Here is how a private car compares with taking the bus, so you can pick what fits your group.', zh: '云顶是吉隆坡最热门的一日游之一。这篇比较包车和坐巴士，让你按自己的情况选。' },
    body: [
      [{ en: 'When the bus makes sense', zh: '什么时候坐巴士就好' }, [{ en: 'If you are travelling alone or as a couple, on a tight budget, and happy to follow a fixed schedule from a bus terminal, the bus is the cheapest way up.', zh: '一个人或两个人去、预算有限、也不介意跟着固定班次从巴士站出发，坐巴士最省钱。' }]],
      [{ en: 'When a private car is worth it', zh: '什么时候包车比较值' }, [{ en: 'A private Alphard picks you up at your hotel or home and leaves when you are ready. It makes sense for families with children or elderly parents, groups who would otherwise buy several tickets, travellers with luggage, and anyone who wants to stop along the way, such as at Batu Caves or Chin Swee Temple.', zh: '包一辆 Alphard，从你的酒店或住家出发，你准备好了就走。适合带小孩或长辈的家庭、人多要买好几张票的团体、带行李的旅客，以及想沿途停一停的人，比如黑风洞或清水岩庙。' }]],
      [{ en: 'What our Genting day trip includes', zh: '我们的云顶一日游包括什么' }, [{ en: 'An Alphard with chauffeur for the day, fuel and tolls included, and the option of a Chinese or Malay driver. The price depends on your pick-up point and how many hours you stay; send us the details and we quote.', zh: '一整天 Alphard 配司机，含油费和过路费，可以选华人或马来司机。价格看上车地点和停留多久；把详情发给我们，我们报价。' }]],
    ],
    meta: [{ en: 'KL to Genting: Private Car or Bus? | VVIP MSIA', zh: '吉隆坡去云顶：包车还是巴士？| VVIP MSIA' }, { en: 'Comparing a private Alphard and the bus from Kuala Lumpur to Genting Highlands, for families, groups and day trips.', zh: '吉隆坡去云顶高原，包 Alphard 和坐巴士的比较，适合家庭、团体和一日游。' }],
  },
];
const ART_UI = { index: { en: 'Guides', zh: '攻略与问答' }, indexLead: { en: 'Straight answers to what people ask before booking a bodyguard or a private chauffeur in Kuala Lumpur.', zh: '预约吉隆坡保镖或私人司机之前，大家最常问的问题，这里直接回答。' }, read: { en: 'Read', zh: '阅读' }, next: { en: 'The service for this', zh: '相关服务' }, more: { en: 'More guides', zh: '更多攻略' } };

function renderArticle(a) {
  const box = $('[data-article]');
  if (!box || !a) return;
  const svc = GUIDES.find((g) => g.slug === a.to);
  box.innerHTML = `
  <article class="wrap case city guide article">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${U('/')}">${ic('arrow-left')} ${L(UI.home)}</a><span class="sep" aria-hidden="true"></span><a href="${U('/guides/')}">${L(ART_UI.index)}</a><span class="sep" aria-hidden="true"></span><span aria-current="page">${L(a.title)}</span></nav>
    <header class="art-head">
      <h1 class="h1 rv" style="--i:1">${L(a.title)}</h1>
      <p class="lead rv" style="--i:2">${L(a.lead)}</p>
    </header>
    <figure class="photo rv art-photo"><img src="${a.img}" width="1200" height="800" alt="" decoding="async"></figure>
    ${a.body.map(([h, ps]) => `<section class="case-block rv"><h2>${L(h)}</h2>${ps.map((p) => `<p class="body">${L(p)}</p>`).join('')}</section>`).join('')}
    ${svc ? `<section class="case-block rv art-next"><h2>${L(ART_UI.next)}</h2><p class="body">${L(svc.lead)}</p>
      <div class="btn-row" style="margin-top:22px"><a class="btn" href="${U(`/${svc.slug}/`)}">${guideLabel(svc)} ${ic('arrow-right')}</a><a class="btn btn-ghost" href="${SITE.waLink}" target="_blank" rel="noopener">${ic('message')} ${L(UI.ctaBtn)}</a></div></section>` : ''}
    <nav class="section city-links" aria-label="${esc(L(ART_UI.more))}">
      <h2 class="chip-label rv" style="margin-bottom:20px">${L(ART_UI.more)}</h2>
      <ul class="city-list rv">${ARTICLES.filter((x) => x !== a).map((x) => `<li><a href="${U(`/guides/${x.slug}/`)}">${L(x.title)} ${ic('arrow-up-right')}</a></li>`).join('')}</ul>
    </nav>
  </article>`;
  zhWrap(box);
}
function renderArticleIndex() {
  const box = $('[data-article]');
  if (!box) return;
  box.innerHTML = `
  <article class="wrap case city guide article">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${U('/')}">${ic('arrow-left')} ${L(UI.home)}</a><span class="sep" aria-hidden="true"></span><span aria-current="page">${L(ART_UI.index)}</span></nav>
    <header class="art-head">
      <h1 class="h1 rv" style="--i:1">${L(ART_UI.index)}</h1>
      <p class="lead rv" style="--i:2">${L(ART_UI.indexLead)}</p>
    </header>
    <ul class="art-list rv">${ARTICLES.map((x) => `<li><a href="${U(`/guides/${x.slug}/`)}"><span class="h3">${L(x.title)}</span><span class="body">${L(x.lead)}</span><span class="art-go">${L(ART_UI.read)} ${ic('arrow-right')}</span></a></li>`).join('')}</ul>
    <nav class="section city-links" aria-label="${esc(L(KL_MORE))}">
      <h2 class="chip-label rv" style="margin-bottom:20px">${L(KL_MORE)}</h2>
      <ul class="city-list rv">${GUIDES.map((x) => `<li><a href="${U(`/${x.slug}/`)}">${guideLabel(x)} ${ic('arrow-up-right')}</a></li>`).join('')}</ul>
    </nav>
  </article>`;
  zhWrap(box);
}


/* =========================================================================
   CITY PAGE
   ========================================================================= */
function cityFaq(c) {
  const n = c.name, my = c.country === 'my';
  return [
    [{ en: `Do you provide bodyguards in ${n.en}?`, zh: `${n.zh}有保镖服务吗？` }, { en: `Yes. ${n.en} is one of the cities we cover, for bodyguard cum driver, executive protection, chauffeur and charter arrangements.`, zh: `有。${n.zh}是我们的服务城市之一，保镖兼司机、精英保镖、司机和包车都可以安排。` }],
    [{ en: `How much is a bodyguard in ${n.en}?`, zh: `${n.zh}请保镖怎么收费？` }, my ? { en: `A bodyguard cum driver is ${RATE_BODYGUARD} for 8 hours (car not included), overtime ${RATE_OT} per hour. City Alphard and airport transfers are priced separately; see our services page.`, zh: `保镖兼司机 ${RATE_BODYGUARD} / 8 小时（不包车），超时 ${RATE_OT} / 小时。市区包车和机场接送另外计价，详情看服务页。` } : { en: 'A military bodyguard starts from RM1,800 per person for 10 hours, and a police escort from the airport to your hotel starts from RM1,500. Send us your plan on WhatsApp for the full price list.', zh: '军人保镖每人 RM1,800 起（10 小时），机场到酒店的警察护送 RM1,500 起。把行程发到 WhatsApp，我们给你完整价目表。' }],
    [{ en: `Can you pick me up from the airport in ${n.en}?`, zh: `可以在${n.zh}机场接机吗？` }, { en: `Yes. Tell us your flight and we arrange the chauffeur and, if needed, a bodyguard. Airports: ${c.airports.en}.`, zh: `可以。告诉我们航班，我们安排司机，需要的话再加保镖。机场：${c.airports.zh}。` }],
  ];
}
function renderCity(c) {
  const box = $('[data-city]');
  if (!box || !c) return;
  const n = L(c.name), my = c.country === 'my';
  const picks = c.country === 'my' ? ['business', 'celebrity', 'airport-transfers', 'city-alphard'] : ['cross-border', 'airport-transfers', 'celebrity', 'private-jet'];
  const posters = picks.map((k) => bySlug(k) || bySlug(k.replace('‑', '-'))).filter(Boolean);
  box.innerHTML = `
  <article class="wrap case city">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${U('/')}">${ic('arrow-left')} ${L(UI.home)}</a><span class="sep" aria-hidden="true"></span><a href="${U('/#coverage')}">${L(UI.areas)}</a><span class="sep" aria-hidden="true"></span><span aria-current="page">${n}</span></nav>
    <div class="city-head">
      <div>
        <h2 class="chip-label rv">${L(my ? { en: 'Malaysia', zh: '马来西亚' } : { en: 'Thailand', zh: '泰国' })} · ${n}</h2>
        <h1 class="h1 rv" style="--i:1">${L(UI.cityH1)(n)}</h1>
        <p class="lead rv" style="--i:2">${L(UI.cityLead)(n)}</p>
        <div class="btn-row rv" style="--i:3;margin-top:28px">
          <a class="btn" href="${SITE.waLink}" target="_blank" rel="noopener">${ic('message')} ${L(UI.ctaBtn)}</a>
          <a class="btn btn-ghost" href="${U(`/contact/?p=custom`)}">${L(UI.enquire)}</a>
        </div>
      </div>
      <figure class="photo rv city-photo" style="--i:2"><img src="${c.img}" width="1200" height="900" alt="${esc(L({ en: `VVIP team and vehicles for ${c.name.en}`, zh: `VVIP 在${c.name.zh}的团队与车辆` }))}" decoding="async"></figure>
    </div>
    <dl class="specs city-facts rv">
      ${L(UI.cityFacts).map((k, i) => `<div><dt>${k}</dt><dd>${[L(UI.cityServices), L(my ? MY_RATES : TH_RATES), L(c.airports), L(UI.cityBook)][i]}</dd></div>`).join('')}
    </dl>
    <section class="case-block rv"><h2>${L(UI.cityArrange)(n)}</h2><p class="body">${L(c.note)}</p></section>
    <section class="section" style="padding-bottom:0">
      <h2 class="chip-label rv" style="margin-bottom:28px">${L(UI.cityScen)}</h2>
      <div class="poster-grid">${posters.map((p, i) => posterHTML(p, { cap: true, rv: true, i })).join('')}</div>
    </section>
    <section class="section faq-grid" style="padding-bottom:0">
      <div class="rv"><h2 class="chip-label">${L(UI.cityQ)}</h2></div>
      <div class="acc rv" style="--i:1">${faqHTML(cityFaq(c), 'cfaq')}</div>
    </section>
    ${c.key === 'kl' ? `<nav class="section city-links" aria-label="${esc(L(KL_MORE))}">
      <h2 class="chip-label rv" style="margin-bottom:20px">${L(KL_MORE)}</h2>
      <ul class="city-list rv">${GUIDES.map((x) => `<li><a href="${U(`/${x.slug}/`)}">${guideLabel(x)} ${ic('arrow-up-right')}</a></li>`).join('')}</ul>
    </nav>` : ''}
    <nav class="section city-links" aria-label="${esc(L(UI.cityOther))}">
      <h2 class="chip-label rv" style="margin-bottom:20px">${L(UI.cityOther)}</h2>
      <ul class="city-list rv">${CITIES.filter((x) => x !== c).map((x) => `<li><a href="${U(`/${x.slug}/`)}">${L(x.linkLabel)} ${ic('arrow-up-right')}</a></li>`).join('')}</ul>
    </nav>
  </article>`;
  zhWrap(box);
}

/* =========================================================================
   SEO: title, description, canonical, language alternates, structured data
   ========================================================================= */
const NAME = { en: 'VVIP Malaysia', zh: 'VVIP 马来西亚' };
function metaFor(r) {
  const nm = 'VVIP MSIA';
  const WA = '014-524 3477';
  const c = r.page === 'city' ? CITIES.find((x) => x.slug === r.slug) : null;
  const p = r.page === 'project' ? bySlug(r.slug) : null;
  const M = {
    home: [{ en: `Bodyguard Malaysia from ${RATE_BODYGUARD} | ${nm}`, zh: `马来西亚保镖 ${RATE_BODYGUARD} 起 | ${nm}` },
      { en: `Bodyguard cum driver ${RATE_BODYGUARD}/8h, city Alphard ${RATE_ALPHARD}/h, airport transfers and private jet. KL, JB, Batu Pahat, Penang, Thailand. WhatsApp ${WA}.`, zh: `保镖兼司机 ${RATE_BODYGUARD}/8小时，市区 Alphard ${RATE_ALPHARD}/小时，机场接送、私人飞机。吉隆坡、新山、峇株巴辖、槟城、泰国。WhatsApp ${WA}。` }],
    services: [{ en: `Services & Prices: Bodyguard, Alphard, Jet | ${nm}`, zh: `服务与价格：保镖、Alphard、私人飞机 | ${nm}` },
      { en: `Bodyguard cum driver ${RATE_BODYGUARD}/8h, city Alphard ${RATE_ALPHARD}/h. Airport transfers, long-distance charter, Thailand service and private jet quoted on request.`, zh: `保镖兼司机 ${RATE_BODYGUARD}/8小时，市区 Alphard ${RATE_ALPHARD}/小时。机场接送、长途包车、泰国服务、私人飞机另外报价。` }],
    scenarios: [{ en: `Bodyguard Services by Situation | ${nm}`, zh: `保镖服务场景 | ${nm}` },
      { en: 'Business trips, celebrities, cash and jewellery escort, events, airport transfers, charters and private jets. See how we arrange each one.', zh: '商务出行、明星护卫、现金珠宝护送、活动、机场接送、包车、私人飞机，看看每一种怎么安排。' }],
    contact: [{ en: `Book on WhatsApp ${WA} | ${nm}`, zh: `WhatsApp 预约 ${WA} | ${nm}` },
      { en: 'Tell us the service, date and place. We reply on WhatsApp with a plan and price.', zh: '告诉我们服务、日期和地点，我们在 WhatsApp 回复方案和价格。' }],
    'not-found': [{ en: `Page not found | ${nm}`, zh: `找不到页面 | ${nm}` }, { en: 'This page does not exist.', zh: '这一页不存在。' }],
  };
  const gd = r.page === 'guide' ? GUIDES.find((x) => x.slug === r.slug) : null;
  if (gd) return gd.meta.map(L);
  if (r.page === 'article') { const ar = ARTICLES.find((x) => x.slug === r.slug); return ar ? ar.meta.map(L) : [L({ en: 'Guides: Bodyguard & Chauffeur in KL | VVIP MSIA', zh: '攻略与问答：吉隆坡保镖与包车 | VVIP MSIA' }), L(ART_UI.indexLead)]; }
  if (p) {
    const rate = L(p.setup)[1];
    const rv = rate ? rate[1].replace(/<small>|<br>/g, lang === 'zh' ? '，' : ', ').replace(/<[^>]+>/g, '') : '';
    return [`${L(p.title)} | ${nm}`, `${L(p.summary)}${rv ? (lang === 'zh' ? `价格：${rv}。` : ` Price: ${rv}.`) : ''}`];
  }
  if (c) {
    const my = c.country === 'my';
    return [L(my ? { en: `Bodyguard in ${c.name.en} from ${RATE_BODYGUARD} | ${nm}`, zh: `${c.name.zh}保镖 ${RATE_BODYGUARD} 起 | ${nm}` } : { en: `Bodyguard in Thailand | ${nm}`, zh: `泰国保镖与警察护送 | ${nm}` }),
      L(my ? { en: `Bodyguard cum driver in ${c.name.en}: ${RATE_BODYGUARD} for 8 hours. Alphard, airport transfers and VIP protection. Book on WhatsApp.`, zh: `${c.name.zh}保镖兼司机 ${RATE_BODYGUARD}/8小时，Alphard、机场接送、VIP 护卫。WhatsApp 预约。` }
        : { en: 'Bodyguards, police escorts and Alphard in Thailand. Military bodyguard from RM1,800 per person. Book on WhatsApp.', zh: '泰国保镖、警察护送、Alphard 包车，军人保镖每人 RM1,800 起。WhatsApp 预约。' })];
  }
  return M[r.page].map(L);
}
function setMeta(sel, attr, val, create) {
  let el = document.head.querySelector(sel);
  if (!el && create) { el = document.createElement(create.tag); Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v)); document.head.appendChild(el); }
  if (el) el.setAttribute(attr, val);
}
function applyMeta() {
  const [title, desc] = metaFor(route);
  document.title = title;
  setMeta('meta[name="description"]', 'content', desc);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', desc);
  setMeta('meta[property="og:locale"]', 'content', lang === 'zh' ? 'zh_CN' : 'en_MY', { tag: 'meta', attrs: { property: 'og:locale' } });
  if (!route.path) { setMeta('meta[name="robots"]', 'content', 'noindex', { tag: 'meta', attrs: { name: 'robots' } }); return; }
  const en = BASE + route.path, zh = BASE + '/zh' + route.path;
  const self = lang === 'zh' ? zh : en;
  setMeta('link[rel="canonical"]', 'href', self, { tag: 'link', attrs: { rel: 'canonical' } });
  setMeta('meta[property="og:url"]', 'content', self);
  setMeta('link[hreflang="en"]', 'href', en, { tag: 'link', attrs: { rel: 'alternate', hreflang: 'en' } });
  setMeta('link[hreflang="zh-Hans"]', 'href', zh, { tag: 'link', attrs: { rel: 'alternate', hreflang: 'zh-Hans' } });
  setMeta('link[hreflang="x-default"]', 'href', en, { tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default' } });
  const crumbs = [[L(UI.home), BASE + U('/')]];
  if (route.page === 'project') crumbs.push([L({ en: 'Scenarios', zh: '服务场景' }), BASE + U(`/${WORK}/`)], [L(bySlug(route.slug).title), self]);
  else if (route.page === 'article') { crumbs.push([L(ART_UI.index), BASE + U('/guides/')]); if (route.slug) crumbs.push([L(ARTICLES.find((x) => x.slug === route.slug).title), self]); }
  else if (route.page === 'guide') { const kl = CITIES.find((x) => x.key === 'kl'); crumbs.push([L(kl.name), BASE + U(`/${kl.slug}/`)], [guideLabel(GUIDES.find((x) => x.slug === route.slug)), self]); }
  else if (route.page === 'city') crumbs.push([L(UI.areas), BASE + U('/#coverage')], [L(CITIES.find((x) => x.slug === route.slug).name), self]);
  else if (route.page !== 'home') crumbs.push([title.split(' | ')[0], self]);
  const graph = [];
  if (crumbs.length > 1) graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
  const faqList = route.page === 'services' ? FAQ : route.page === 'city' ? cityFaq(CITIES.find((x) => x.slug === route.slug)) : route.page === 'guide' ? GUIDES.find((x) => x.slug === route.slug).faq : null;
  if (faqList) graph.push({ '@type': 'FAQPage', mainEntity: faqList.map(([q, a]) => ({ '@type': 'Question', name: L(q), acceptedAnswer: { '@type': 'Answer', text: L(a) } })) });
  if (route.page === 'services' || route.page === 'home') graph.push(...SERVICES.map((sv) => ({ '@type': 'Service', name: L(sv.name), description: L(sv.line), provider: { '@id': BASE + '/#org' }, areaServed: CITIES.map((x) => x.name.en),
    ...(sv.id === 'bodyguard' ? { offers: { '@type': 'Offer', price: RATE_BODYGUARD.replace(/\D/g, ''), priceCurrency: 'MYR', description: '8 hours' } } : {}) })));
  if (route.page === 'city') { const c = CITIES.find((x) => x.slug === route.slug); graph.push({ '@type': 'Service', name: L(c.linkLabel), serviceType: 'Bodyguard and chauffeur service', provider: { '@id': BASE + '/#org' }, areaServed: { '@type': 'City', name: c.name.en } }); }
  if (route.page === 'guide') { const gd = GUIDES.find((x) => x.slug === route.slug); graph.push({ '@type': 'Service', name: L(gd.service), description: L(gd.meta[1]), provider: { '@id': BASE + '/#org' }, areaServed: { '@type': 'City', name: 'Kuala Lumpur' },
    ...(gd.price ? { offers: { '@type': 'Offer', price: gd.price.replace(/\D/g, ''), priceCurrency: 'MYR', description: gd.unit } } : {}) }); }
  if (route.page === 'article' && route.slug) { const ar = ARTICLES.find((x) => x.slug === route.slug); graph.push({ '@type': 'Article', headline: L(ar.title), description: L(ar.meta[1]), datePublished: ar.date, dateModified: ar.date, image: BASE + ar.img, inLanguage: lang === 'zh' ? 'zh-Hans' : 'en', author: { '@id': BASE + '/#org' }, publisher: { '@id': BASE + '/#org' }, mainEntityOfPage: self }); }
  let ld = document.getElementById('ld-page');
  if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld-page'; document.head.appendChild(ld); }
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

/* =========================================================================
   ROUTER: every page has its own address; this only decides which section shows
   ========================================================================= */
const pages = {};
$$('[data-page]').forEach((el) => { pages[el.dataset.page] = el; });
function parsePath(pathname) {
  const p = pathname.replace(/^\/zh(?=\/|$)/, '').replace(/index\.html$/, '').replace(/\/+$/, '') || '/';
  if (p === '/') return { page: 'home', path: '/' };
  if (p === '/services' || p === '/contact' || p === '/' + WORK) return { page: p.slice(1), path: p + '/' };
  const m = p.match(/^\/([a-z0-9-]+)\/([a-z0-9-]+)$/);
  if (m && m[1] === WORK && bySlug(m[2])) return { page: 'project', slug: m[2], path: `/${WORK}/${m[2]}/` };
  const c = CITIES.find((x) => '/' + x.slug === p);
  if (c) return { page: 'city', slug: c.slug, path: `/${c.slug}/` };
  if (p === '/guides') return { page: 'article', slug: null, path: '/guides/' };
  const am = p.match(/^\/guides\/([a-z0-9-]+)$/);
  if (am && ARTICLES.find((x) => x.slug === am[1])) return { page: 'article', slug: am[1], path: `/guides/${am[1]}/` };
  const gd = GUIDES.find((x) => '/' + x.slug === p);
  if (gd) return { page: 'guide', slug: gd.slug, path: `/${gd.slug}/` };
  return { page: 'not-found', path: null };
}
const route = parsePath(location.pathname);
function setNav(page) {
  const navKey = page === 'project' ? WORK : page;
  $$('[data-nav]').forEach((a) => { if (a.dataset.nav === navKey) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
}
function showRoute() {
  Object.entries(pages).forEach(([k, el]) => { el.hidden = k !== route.page; });
  const pg = pages[route.page];
  if (pg) { pg.classList.add('is-entering'); void pg.offsetWidth; requestAnimationFrame(() => { pg.classList.remove('is-entering'); pg.classList.add('is-entered'); }); }
  if (route.page === 'project') renderProject(bySlug(route.slug));
  if (route.page === 'city') renderCity(CITIES.find((c) => c.slug === route.slug));
  if (route.page === 'guide') renderGuide(GUIDES.find((x) => x.slug === route.slug));
  if (route.page === 'article') { if (route.slug) renderArticle(ARTICLES.find((x) => x.slug === route.slug)); else renderArticleIndex(); }
  applyMeta();
  setNav(route.page);
  observeReveals(pages[route.page] || document);
  if (route.page === 'contact') { try { const p = new URLSearchParams(location.search).get('p'); if (p) applyPrefill(p); } catch (e) {} }
  if (location.hash && location.hash.length > 1) {
    const t = document.getElementById(location.hash.slice(1));
    if (t) setTimeout(() => { t.scrollIntoView({ block: 'start' }); if (t.classList.contains('svc-card')) { t.classList.add('is-flash'); setTimeout(() => t.classList.remove('is-flash'), 1400); } }, 150);
  }
}
/* Internal links in the static markup are written for English; add /zh for Chinese pages */
function localiseLinks() {
  if (lang !== 'zh') return;
  $$('a[href^="/"]').forEach((a) => { const h = a.getAttribute('href'); if (!/^\/(zh(\/|$)|images\/|js\/|fonts\/)/.test(h)) a.setAttribute('href', '/zh' + h); });
}
/* In-page anchors and the skip link scroll smoothly */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href').slice(1);
  if (!id) return;
  const t = a.hasAttribute('data-skip') ? $('#main') : document.getElementById(id);
  if (!t) return;
  e.preventDefault();
  if (a.hasAttribute('data-skip')) { t.focus({ preventScroll: true }); }
  t.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
});

/* REVEALS */
const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }) : null;
function observeReveals(root) {
  const items = $$('.rv:not(.in)', root);
  if (!io || reduced()) { items.forEach((el) => el.classList.add('in')); return; }
  requestAnimationFrame(() => items.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight * 0.96) el.classList.add('in'); else io.observe(el); }));
}

function initRoadGallery() {
  const rail = $('#road-gallery');
  const controls = $('[data-road-nav]');
  if (!rail || !controls) return;
  const [previous, next] = $$('[data-road-step]', controls);
  controls.setAttribute('aria-label', L({ en: 'Photo gallery controls', zh: '实景相册控制' }));
  previous.setAttribute('aria-label', L({ en: 'Previous photo', zh: '上一张照片' }));
  next.setAttribute('aria-label', L({ en: 'Next photo', zh: '下一张照片' }));

  function syncControls() {
    previous.setAttribute('aria-disabled', String(rail.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(rail.scrollWidth - rail.clientWidth - rail.scrollLeft <= 1));
  }
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('[data-road-step]');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const [first, second] = rail.children;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    rail.scrollBy({ left: step * Number(button.dataset.roadStep), behavior: reduced() ? 'instant' : 'smooth' });
  });
  rail.addEventListener('scroll', syncControls, { passive: true });
  window.addEventListener('resize', syncControls);
  syncControls();
}
let revealTimer;
window.addEventListener('scroll', () => {
  clearTimeout(revealTimer);
  revealTimer = setTimeout(() => { $$('.page:not([hidden]) .rv:not(.in), .site-footer .rv:not(.in)').forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in'); }); }, 400);
}, { passive: true });
const header = $('.site-header');
const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });

/* MOBILE MENU */
const sheet = $('#sheet');
const openBtn = $('[data-menu-open]');
function openMenu() {
  sheet.hidden = false;
  requestAnimationFrame(() => sheet.classList.add('is-open'));
  openBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  setTimeout(() => { const a = $('.sheet-nav a', sheet); if (a) a.focus(); }, 60);
}
function closeMenu(returnFocus = true) {
  if (sheet.hidden) return;
  sheet.classList.remove('is-open');
  openBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  setTimeout(() => { if (!sheet.classList.contains('is-open')) sheet.hidden = true; }, 300);
  if (returnFocus) openBtn.focus();
}
openBtn.addEventListener('click', openMenu);
$('[data-menu-close]').addEventListener('click', () => closeMenu());
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !sheet.hidden) closeMenu();
  if (e.key === 'Tab' && !sheet.hidden) {
    const f = $$('a, button', sheet).filter((x) => x.offsetParent);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
window.addEventListener('resize', () => { if (window.innerWidth > 1023) closeMenu(false); });

/* TOAST + COPY */
const toast = $('[data-toast]');
let toastTimer;
function showToast(msg) { $('[data-toast-text]').textContent = msg; toast.classList.add('is-on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2200); }
function fallbackCopy(text) { try { const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } catch (e) {} }
function copyText(text) { if (window.origin === 'null' || !navigator.clipboard || !window.isSecureContext) { fallbackCopy(text); return; } try { navigator.clipboard.writeText(text).catch(() => fallbackCopy(text)); } catch (e) { fallbackCopy(text); } }
document.addEventListener('click', (e) => { const b = e.target.closest('[data-copy]'); if (!b) return; copyText(b.dataset.copy); showToast(`${L(UI.copied)}: ${b.dataset.copy}`); });
$('[data-top]')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }));

/* LANGUAGE TOGGLE: the other language is its own page */
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-lang-toggle]')) return;
  const bare = location.pathname.replace(/^\/zh(?=\/|$)/, '') || '/';
  location.href = (lang === 'zh' ? bare : '/zh' + (bare === '/' ? '/' : bare)) + location.search + location.hash;
});

/* SCENARIO INDEX */
const work = { cat: 'all', q: '', view: store.get('work-view') === 'index' ? 'index' : 'grid' };
function renderFilters() {
  if (!$('[data-filters]')) return;
  $('[data-filters]').innerHTML = CATEGORIES.map(([c, label]) => {
    const n = c === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c).length;
    return `<button type="button" aria-pressed="${work.cat === c}" data-cat="${c}">${L(label)}<sup>${n}</sup></button>`;
  }).join('');
}
function matches(p) {
  if (work.cat !== 'all' && p.cat !== work.cat) return false;
  if (!work.q) return true;
  const hay = [p.title.en, p.title.zh, p.summary.en, p.summary.zh, ...p.arrange.en, ...p.arrange.zh, catLabel(p.cat)].join(' ').toLowerCase().replace(/\u2011/g, '-');
  return work.q.split(/\s+/).every((w) => hay.includes(w));
}
function applyWork() {
  if (!$('[data-work-grid]')) return;
  const shown = PROJECTS.filter(matches);
  const set = new Set(shown.map((p) => p.slug));
  $$('[data-work-grid] .poster').forEach((el) => { el.hidden = !set.has(el.dataset.slug); if (!el.hidden) el.classList.add('in'); });
  $$('[data-index-list] .ix-row').forEach((el) => { el.hidden = !set.has(el.dataset.slug); });
  const none = shown.length === 0;
  $('[data-empty]').hidden = !none;
  $('[data-work-grid]').hidden = none || work.view !== 'grid';
  $('[data-work-index]').hidden = none || work.view !== 'index';
  $('[data-count]').textContent = L(UI.showing)(shown.length, PROJECTS.length);
  $$('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === work.view)));
  if (shown.length) setPreview(shown[0], true);
}
function setPreview(p, force) {
  const box = $('[data-ix-preview]');
  if (!force && box.dataset.slug === p.slug) return;
  box.dataset.slug = p.slug;
  box.innerHTML = posterHTML(p, { link: false, alt: false, eager: true }) + `<p>${L(p.summary)}</p>`;
  $$('.ix-row').forEach((r) => r.classList.toggle('is-hot', r.dataset.slug === p.slug));
}
$('[data-filters]')?.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-cat]');
  if (!b) return;
  work.cat = b.dataset.cat;
  $$('[data-filters] button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  applyWork();
});
const search = $('[data-search]');
search?.addEventListener('input', () => { work.q = search.value.trim().toLowerCase(); applyWork(); });
search?.addEventListener('keydown', (e) => { if (e.key === 'Escape') { search.value = ''; work.q = ''; applyWork(); } });
$$('[data-view]').forEach((b) => b.addEventListener('click', () => { work.view = b.dataset.view; store.set('work-view', work.view); applyWork(); }));
$('[data-clear]')?.addEventListener('click', () => { work.cat = 'all'; work.q = ''; search.value = ''; renderFilters(); applyWork(); search.focus(); });
$('[data-index-list]')?.addEventListener('mouseover', (e) => { const r = e.target.closest('.ix-row'); if (r) setPreview(bySlug(r.dataset.slug)); });
$('[data-index-list]')?.addEventListener('focusin', (e) => { const r = e.target.closest('.ix-row'); if (r) setPreview(bySlug(r.dataset.slug)); });

/* ACCORDION */
document.addEventListener('click', (e) => {
  const t = e.target.closest('.acc-trigger');
  if (!t) return;
  const item = t.closest('.acc-item');
  const open = !item.classList.contains('is-open');
  item.classList.toggle('is-open', open);
  t.setAttribute('aria-expanded', String(open));
});

/* =========================================================================
   ENQUIRY FORM -> WhatsApp
   ========================================================================= */
const form = $('[data-brief-form]');
const success = $('[data-success]');
const submitBtn = $('[data-submit]');
let tried = false;
const msg = $('#f-msg');
msg?.addEventListener('input', () => { if (msg.value.length > 800) msg.value = msg.value.slice(0, 800); $('[data-chars]').textContent = `${msg.value.length} / 800`; });

function typeValue() { const b = $('[data-seg="type"] [aria-checked="true"]'); return b ? b.dataset.value : ''; }
function initSeg(group) {
  const radios = $$('[role="radio"]', group);
  const checked = radios.find((r) => r.getAttribute('aria-checked') === 'true');
  radios.forEach((r, i) => { r.tabIndex = (checked ? r === checked : i === 0) ? 0 : -1; });
  group.selectValue = (v) => { const b = radios.find((r) => r.dataset.value === v); if (b) selectRadio(group, b); };
}
function selectRadio(group, b, focus) {
  $$('[role="radio"]', group).forEach((r) => { r.setAttribute('aria-checked', String(r === b)); r.tabIndex = r === b ? 0 : -1; });
  if (focus) b.focus();
  $('[data-jet-field]').hidden = b.dataset.value !== 'jet';
  if (tried) validate();
}
const segType = $('[data-seg="type"]');
segType?.addEventListener('click', (e) => { const b = e.target.closest('[role="radio"]'); if (b) selectRadio(segType, b); });
segType?.addEventListener('keydown', (e) => {
  const radios = $$('[role="radio"]', segType);
  const i = radios.indexOf(document.activeElement);
  if (i < 0) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); selectRadio(segType, radios[(i + 1) % radios.length], true); }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); selectRadio(segType, radios[(i - 1 + radios.length) % radios.length], true); }
});

function setError(name, bad) {
  const field = $(`[data-field="${name}"]`);
  field.classList.toggle('has-error', bad);
  const input = $('input, textarea, select', field);
  const err = $('.err', field);
  if (err && !err.id) err.id = `err-${name}`;
  if (input) { input.setAttribute('aria-invalid', String(bad)); if (bad) input.setAttribute('aria-describedby', err.id); else input.removeAttribute('aria-describedby'); }
  return bad;
}
function validate() {
  const v = (id) => $(id).value.trim();
  const bad = [];
  if (setError('name', v('#f-name').length < 2)) bad.push('#f-name');
  if (setError('phone', v('#f-phone').replace(/\D/g, '').length < 8)) bad.push('#f-phone');
  if (setError('type', !typeValue())) bad.push('[data-seg="type"] [role="radio"]');
  const d = v('#f-date');
  let dateBad = !d;
  if (d) { const min = new Date(); min.setHours(0, 0, 0, 0); dateBad = new Date(d + 'T00:00:00') < min; }
  if (setError('date', dateBad)) bad.push('#f-date');
  if (setError('place', v('#f-place').length < 2)) bad.push('#f-place');
  $('[data-form-summary]').classList.toggle('is-on', bad.length > 0);
  return bad;
}
function serviceLabel(id) { const s = SERVICES.find((x) => x.id === id); return s ? L(s.name) : L(UI.other); }
function submitBrief() {
  tried = true;
  const bad = validate();
  if (bad.length) { $(bad[0]).focus(); return; }
  const t = typeValue();
  const vals = [$('#f-name').value, $('#f-phone').value, serviceLabel(t), $('#f-date').value, $('#f-place').value, t === 'jet' ? $('#f-jet').value : '', $('#f-msg').value].map((x) => x.trim());
  const labels = L(UI.sum);
  const rows = labels.map((k, i) => [k, vals[i]]).filter(([, v]) => v);
  const text = `${L(UI.waIntro)}\n` + rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const href = `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
  $('[data-summary]').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  $('[data-wa-link]').href = href;
  form.hidden = true;
  success.hidden = false;
  requestAnimationFrame(() => success.classList.add('is-on'));
  success.focus({ preventScroll: true });
  success.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
  try { window.open(href, '_blank', 'noopener'); } catch (e) {}
}
submitBtn?.addEventListener('click', submitBrief);
form?.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); submitBrief(); } });
form?.addEventListener('input', () => { if (tried) validate(); });
form?.addEventListener('change', () => { if (tried) validate(); });
$('[data-reset]')?.addEventListener('click', () => {
  ['#f-name', '#f-phone', '#f-date', '#f-place', '#f-jet', '#f-msg'].forEach((s) => { $(s).value = ''; });
  $$('[data-seg="type"] [role="radio"]').forEach((r) => r.setAttribute('aria-checked', 'false'));
  $('[data-jet-field]').hidden = true;
  $('[data-chars]').textContent = '0 / 800';
  tried = false;
  ['name', 'phone', 'type', 'date', 'place'].forEach((n) => setError(n, false));
  $('[data-form-summary]').classList.remove('is-on');
  success.classList.remove('is-on');
  success.hidden = true;
  form.hidden = false;
  $('#f-name').focus();
});
function applyPrefill(key) {
  if (!form) return;
  if (form.hidden) $('[data-reset]').click();
  let text = '';
  if (key === 'custom') segType.selectValue('other'), text = L(UI.customText);
  else if (key.startsWith('svc:')) segType.selectValue(key.slice(4));
  else if (key.startsWith('like:')) {
    const p = bySlug(key.slice(5));
    if (p) {
      segType.selectValue(p.cat === 'air' ? 'jet' : p.slug === 'airport-transfers' ? 'airport' : p.slug === 'city-alphard' ? 'city' : (p.slug === 'charter' || p.slug === 'cross-border') ? 'charter' : 'bodyguard');
      text = L(UI.likeText)(L(p.title));
    }
  }
  if (text && !msg.value.trim()) { msg.value = text; msg.dispatchEvent(new Event('input')); }
}
if ($('#f-date')) $('#f-date').min = new Date().toISOString().slice(0, 10);


/* =========================================================================
   CITY MARQUEE + COVERAGE MAP
   ========================================================================= */
const CITY_KEYS = { 'Kuala Lumpur': 'kl', 'Johor Bahru': 'jb', 'Batu Pahat': 'bp', 'Penang': 'pg', 'Thailand': 'th' };
function renderMarquee() {
  const el = $('[data-marquee]');
  if (!el) return;
  const cities = COVERAGE.flatMap(([, list]) => list.map(([c]) => L(c)));
  const one = cities.map((c, i) => `<span class="${i % 2 ? 'f' : ''}">${c}</span><i></i>`).join('');
  el.innerHTML = one + one;
}
function renderMap() {
  const box = $('[data-map]');
  if (!box || typeof MAP === 'undefined') return;
  const P = Object.assign({}, MAP.pts, { th: MAP.pts.bkk });
  const order = ['th', 'pg', 'kl', 'bp', 'jb'];
  /* Catmull-Rom through the cities, as cubic Beziers */
  const pts = order.map((k) => P[k]);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  const names = {};
  COVERAGE.forEach(([, list]) => list.forEach(([c, code]) => { names[CITY_KEYS[c.en]] = [L(c), code]; }));
  const side = { th: 1, pg: -1, kl: -1, bp: -1, jb: 1 };
  const dy = { bp: -14, jb: 16 };
  const city = (k, i) => {
    const [x, y] = P[k];
    const s = side[k];
    const tx = x + s * 16, ty = y + 6 + (dy[k] || 0);
    const anchor = s > 0 ? 'start' : 'end';
    return `<g class="city"><circle class="ring" cx="${x}" cy="${y}" r="9" style="animation-delay:${(i * 0.35).toFixed(2)}s"/><circle class="dot" cx="${x}" cy="${y}" r="5"/>
      <text x="${tx}" y="${ty}" text-anchor="${anchor}">${names[k][0]}</text><text class="code" x="${tx}" y="${ty + 17}" text-anchor="${anchor}">${names[k][1]}</text></g>`;
  };
  box.innerHTML = `<svg viewBox="0 0 ${MAP.W} ${MAP.H}" role="img" aria-label="${esc(L({ en: 'Route map: Thailand, Penang, Kuala Lumpur, Batu Pahat, Johor Bahru', zh: '路线图：泰国、槟城、吉隆坡、峇株巴辖、新山' }))}">
    <defs><linearGradient id="landFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2126"/><stop offset="1" stop-color="#16181c"/></linearGradient></defs>
    <path class="near" d="${MAP.near}"/><path class="land" d="${MAP.main}"/>
    <text class="country" x="300" y="215">${L({ en: 'Thailand', zh: '泰 国' })}</text>
    <text class="country" x="345" y="745">${L({ en: 'Malaysia', zh: '马来西亚' })}</text>
    <path class="route" d="${d}"/><path class="flow" d="${d}"/>
    ${order.map(city).join('')}
  </svg>`;
  const r = $('.route', box);
  try { box.style.setProperty('--len', Math.ceil(r.getTotalLength())); } catch (e) { box.style.setProperty('--len', 2000); }
  checkMap();
}
function checkMap() {
  const box = $('[data-map]');
  if (!box || box.classList.contains('in')) return;
  const r = box.getBoundingClientRect();
  if (r.height && r.top < window.innerHeight * 0.8 && r.bottom > 0) box.classList.add('in');
}
window.addEventListener('scroll', checkMap, { passive: true });
window.addEventListener('resize', checkMap);

/* =========================================================================
   SEARCHLIGHT (pointer devices only)
   ========================================================================= */
(() => {
  if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || reduced()) return;
  const spot = document.createElement('div'); spot.className = 'spot';
  const glow = document.createElement('div'); glow.className = 'spot-glow';
  document.body.prepend(glow); document.body.prepend(spot);
  let x = -999, y = -999, cy = 0, raf = 0;
  const paint = () => { raf = 0; [spot, glow].forEach((el) => { el.style.setProperty('--mx', x + 'px'); el.style.setProperty('--my', y + 'px'); }); };
  window.addEventListener('pointermove', (e) => {
    x = e.clientX; cy = e.clientY; y = cy + window.scrollY;
    spot.classList.add('on'); glow.classList.add('on');
    if (!raf) raf = requestAnimationFrame(paint);
  }, { passive: true });
  window.addEventListener('scroll', () => { if (x > -999) { y = cy + window.scrollY; if (!raf) raf = requestAnimationFrame(paint); } }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { spot.classList.remove('on'); glow.classList.remove('on'); });
})();


/* =========================================================================
   CTA GLOBE: loaded only when a banner scrolls near the screen
   ========================================================================= */
let globeLib = null;
const globeKill = new Map();
function loadGlobe() {
  if (!globeLib) globeLib = new Promise((res, rej) => { const s = document.createElement('script'); s.src = '/js/globe.js'; s.async = true; s.onload = () => res(window.VVIPGlobe); s.onerror = rej; document.head.appendChild(s); });
  return globeLib;
}
const globeIO = 'IntersectionObserver' in window ? new IntersectionObserver((en) => en.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target; globeIO.unobserve(el);
  loadGlobe().then((G) => {
    if (!el.isConnected || globeKill.has(el)) return;
    try { globeKill.set(el, G.mount(el, { reduced: reduced(), narrow: window.innerWidth < 760, steel: "#d8b97c", highlight: "#f7f0e2" })); el.classList.add('on'); } catch (err) { /* no WebGL: the banner stays as it is */ }
  }).catch(() => {});
}), { rootMargin: '300px 0px' }) : null;
function initGlobes() {
  globeKill.forEach((kill, el) => { if (!el.isConnected) { try { kill(); } catch (e) {} globeKill.delete(el); } });
  if (!globeIO) return;
  $$('[data-globe]').forEach((el) => { if (!globeKill.has(el)) globeIO.observe(el); });
}


/* HOME SERVICES SHOWCASE: numbered list + photo stage with a WhatsApp-style booking stack */
const SX = [
  { id: 'bodyguard', img: 'team-four.webp', chat: [
    ['c', { en: 'Need a bodyguard to drive my car tomorrow, 9am to 5pm', zh: '明天 9 点到 5 点，要一位保镖帮我开车' }],
    ['v', { en: 'Noted. RM450 for 8 hours, overtime RM40/hour', zh: '收到，8 小时 RM450，超时每小时 RM40' }],
    ['v', { en: 'Confirmed. He will be at your lobby at 8:45am', zh: '已确认，他 8:45 在你楼下大堂等' }, 1] ] },
  { id: 'airport', img: 'driver-rain.webp', chat: [
    ['c', { en: 'Landing at KLIA 10pm tomorrow, 3 people, Chinese-speaking driver please', zh: '明晚 10 点到 KLIA，3 个人，要华语司机' }],
    ['v', { en: 'Alphard arranged. We will track your flight', zh: 'Alphard 已安排，我们会跟进航班' }],
    ['v', { en: 'Your driver is waiting at the arrival hall', zh: '司机已在入境大厅等你' }, 1] ] },
  { id: 'city', img: 'alphard-black-close.webp', chat: [
    ['c', { en: 'Meetings around KL today, about 4 hours', zh: '今天在 KL 开会要用车，大概 4 小时' }],
    ['v', { en: 'Alphard with chauffeur, RM110/hour, fuel and tolls included', zh: 'Alphard 配司机，每小时 RM110，含油费和过路费' }],
    ['v', { en: 'Booked. Pick-up 2pm at your hotel', zh: '已预订，下午 2 点酒店门口接你' }, 1] ] },
  { id: 'charter', img: 'fleet-kl.webp', chat: [
    ['c', { en: 'KL to Genting this Saturday, 8 people', zh: '这个星期六 KL 去云顶，8 个人' }],
    ['v', { en: 'Two Alphards, drivers who know the route', zh: '安排两辆 Alphard，司机熟路' }],
    ['v', { en: 'Confirmed. Quote sent to you', zh: '已确认，报价已发给你' }, 1] ] },
  { id: 'thailand', img: 'alphard-bangkok.webp', chat: [
    ['c', { en: 'Bangkok next month, need an escort from the airport to the hotel', zh: '下个月去曼谷，要机场到酒店的护送' }],
    ['v', { en: 'Police escort from RM1,500. Local guide available too', zh: '警车护送 RM1,500 起，也可以安排当地导游' }],
    ['v', { en: 'Arranged. One team handles the whole trip', zh: '已安排，全程同一个团队负责' }, 1] ] },
  { id: 'jet', img: 'jet-cabin.webp', chat: [
    ['c', { en: 'Private jet to Phuket for 4 people', zh: '4 个人要包机去普吉' }],
    ['v', { en: 'Choose your jet. Cars waiting at both ends', zh: '可以选机型，起飞落地两边都有车' }],
    ['v', { en: 'Quote is ready', zh: '报价已准备好' }, 1] ] },
];
const SX_UI = { you: { en: 'You', zh: '你' }, sent: { en: 'Sent', zh: '已发送' }, book: { en: 'WhatsApp us', zh: 'WhatsApp 咨询' }, more: { en: 'Details', zh: '详情' } };
let sxTimer = 0, sxAuto = true;
function sxShow(i) {
  const list = $('[data-sx-list]'), stage = $('[data-sx-stage]'); if (!list || !stage) return;
  $$('.sx-item', list).forEach((li, k) => { li.classList.toggle('is-on', k === i); li.querySelector('.sx-q').setAttribute('aria-expanded', k === i ? 'true' : 'false'); });
  $$('.sx-panel', stage).forEach((p, k) => { p.classList.toggle('is-on', k === i); });
  stage.dataset.on = i;
}
function sxTick() {
  clearTimeout(sxTimer);
  if (!sxAuto || reduced()) return;
  sxTimer = setTimeout(() => { const st = $('[data-sx-stage]'); if (!st || !st.isConnected) return; sxShow(((+st.dataset.on || 0) + 1) % SX.length); sxTick(); }, 7000);
}
function renderSX() {
  const list = $('[data-sx-list]'), stage = $('[data-sx-stage]'); if (!list || !stage) return;
  const byId = Object.fromEntries(SERVICES.map((s) => [s.id, s]));
  list.innerHTML = SX.map((x, i) => { const s = byId[x.id]; return `<li class="sx-item">
      <button class="sx-q" type="button" data-sx="${i}" aria-expanded="false"><span class="n">${pad(i + 1)}</span><span class="t">${L(s.short || s.name)}</span></button>
      <div class="sx-a"><div><p>${L(s.line)}</p><p class="sx-price">${L(s.price)}</p>
        <div class="sx-btns"><a class="btn btn-sm" href="${SITE.waLink}" target="_blank" rel="noopener">${ic('message')} ${L(SX_UI.book)}</a><a class="sx-more" href="${U(`/services/#svc-${s.id}`)}">${L(SX_UI.more)} ${ic('arrow-right')}</a></div></div></div>
    </li>`; }).join('');
  stage.innerHTML = SX.map((x, i) => `<div class="sx-panel" style="--n:${x.chat.length}">
      <figure class="sx-photo"><img src="/images/${x.img}" alt="" loading="lazy" decoding="async"></figure>
      <div class="sx-chat">${x.chat.map(([who, t, last], k) => `<div class="sx-msg sx-${who}" style="--k:${k}">
        <div class="sx-meta"><span class="sx-av">${who === 'v' ? '<img src="/images/logo-mark-sm.webp" alt="">' : ''}</span><b>${who === 'v' ? 'VVIP' : L(SX_UI.you)}</b>${last ? `<span class="sx-ok">✓ ${L(SX_UI.sent)}</span>` : ''}</div>
        <p>${L(t)}</p></div>`).join('')}</div>
    </div>`).join('');
  sxShow(0); sxAuto = true; sxTick();
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((en) => en.forEach((e) => { stage.classList.toggle('in-view', e.isIntersecting); }), { threshold: .25 }); io.observe(stage); } else stage.classList.add('in-view');
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-sx]'); if (!b) return; sxAuto = false; clearTimeout(sxTimer); sxShow(+b.dataset.sx); });

/* HERO THREADS: steel-blue light lines converging near the logo */
(() => {
  const el = $('[data-threads]');
  if (!el) return;
  const narrow = window.innerWidth < 760;
  try {
    WebThreads.mount(el, {
      colors: ['#6b5330', '#c4a265', '#ecd9b0'], coreColor: '#f7f0e2',
      threadCount: narrow ? 5 : 7, frequency: 4, speed: 0.1, spread: narrow ? 0.16 : 0.22, taper: 0.9,
      position: narrow ? 0.62 : 0.5, pinch: narrow ? 0.22 : 0.16, glow: 0.016, falloff: 0.62, thickness: 1,
      brightness: 0.5, opacity: 0.8, depth: 0.6, fade: 0.35, grain: 0.03,
      mouseInteraction: !narrow, mouseStrength: 0.35, pulseOnClick: false, dpr: 1.5,
    });
  } catch (e) { /* no WebGL: the hero stays still */ }
})();

/* BOOT */
setTimeout(initGlobes, 0);
localiseLinks();
applyStatic();
renderCollections();
splitLetters();
renderFilters();
applyWork();
onScroll();
showRoute();
localiseLinks();
initRoadGallery();
</script>
</body>
</html>
