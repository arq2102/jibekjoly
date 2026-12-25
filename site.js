/* Общая часть сайта: шапка, подвал, тексты на четырёх языках, бронирование.
   Все тексты лежат в словаре T: [русский, казахский, английский, китайский]. */
"use strict";

const PHONE = "77753849490";
const PHONE_SHOWN = "+7 775 384 9490";
const INSTAGRAM = "jibekjoly_08";
const POINT = "43.0400784,71.5337453";
const LANGS = ["ru", "kz", "en", "zh"];

const T = {
  nav_home: ["Главная", "Басты бет", "Home", "首页"],
  nav_kitchen: ["Кухня", "Ас мәзірі", "Food", "美食"],
  nav_banquets: ["Банкеты", "Банкеттер", "Banquets", "宴会"],
  nav_hotel: ["Гостиница", "Қонақүй", "Hotel", "旅馆"],
  nav_booking: ["Бронирование", "Брондау", "Booking", "预订"],
  nav_contacts: ["Контакты", "Байланыс", "Contacts", "联系方式"],
  sections: ["Разделы", "Бөлімдер", "Sections", "栏目"],

  open247: ["Открыто круглосуточно", "Тәулік бойы ашық", "Open 24/7", "24小时营业"],
  write: ["Написать в WhatsApp", "WhatsApp-қа жазу", "Message on WhatsApp", "WhatsApp 联系"],
  route: ["Проложить маршрут", "Маршрут құру", "Get directions", "导航到店"],
  // короткие подписи для нижней панели: три кнопки должны поместиться на узком телефоне
  q_call: ["Позвонить", "Қоңырау шалу", "Call", "打电话"],
  q_wa: ["WhatsApp", "WhatsApp", "WhatsApp", "WhatsApp"],
  q_route: ["Маршрут", "Маршрут", "Directions", "导航"],
  book: ["Забронировать", "Брондау", "Book now", "立即预订"],
  where: ["Кафе и гостиница в Сарыкемере", "Сарыкемердегі дәмхана және қонақүй", "Cafe and hotel in Sarykemer", "萨雷克梅尔的餐厅与旅馆"],

  home_lead: ["Остановка на трассе: горячая еда, отменная жареная рыба и номера для отдыха.",
    "Жол бойындағы аялдама: ыстық тамақ, дәмді қуырылған балық және демалуға арналған нөмірлер.",
    "Your stop on the highway: hot food, excellent fried fish and rooms to rest.",
    "公路边的歇脚处：热饭热菜、美味炸鱼和休息客房。"],
  ny_title: ["Новогодние корпоративы и банкеты", "Жаңажылдық корпоративтер мен банкеттер", "New Year parties and banquets", "新年聚餐与宴会"],
  ny_text: ["Бронируйте даты заранее. Гости могут остаться на ночь в нашей гостинице.",
    "Күндерді алдын ала брондаңыз. Қонақтар біздің қонақүйде түнеп қала алады.",
    "Book your date early. Guests can stay overnight in our hotel.",
    "请提前预订日期。宾客可在本店旅馆过夜。"],
  ny_btn: ["Заказать банкет", "Банкетке тапсырыс беру", "Book a banquet", "预订宴会"],

  fact_hours: ["работаем без выходных", "демалыссыз жұмыс істейміз", "open every day", "全年无休"],
  fact_rooms: ["номеров в гостинице", "қонақүй нөмірі", "hotel rooms", "间客房"],
  fact_cuisines: ["кухни: казахская, узбекская, уйгурская", "асхана: қазақ, өзбек, ұйғыр", "cuisines: Kazakh, Uzbek, Uyghur", "种风味：哈萨克、乌兹别克、维吾尔"],
  fact_parking: ["парковка для фур и легковых машин", "жүк және жеңіл көліктерге тұрақ", "parking for trucks and cars", "大货车和小车停车场"],
  trucks: ["Фуры", "Фуралар", "Trucks", "货车"],

  fish_title: ["Жареная рыба", "Қуырылған балық", "Fried fish", "炸鱼"],
  fish_text: ["Наша гордость. Ради неё стоит свернуть с дороги.", "Біздің мақтанышымыз. Ол үшін жолдан бұрылуға тұрарлық.", "Our pride. Worth pulling over for.", "本店招牌，值得专程停车品尝。"],
  kz_title: ["Казахская кухня", "Қазақ асханасы", "Kazakh cuisine", "哈萨克菜"],
  kz_text: ["Сытные домашние блюда по-казахски.", "Қазақша тойымды үй тағамдары.", "Hearty home-style Kazakh dishes.", "丰盛的哈萨克家常菜。"],
  uz_title: ["Узбекская кухня", "Өзбек асханасы", "Uzbek cuisine", "乌兹别克菜"],
  uz_text: ["Яркие вкусы узбекского стола.", "Өзбек дастарханының қанық дәмі.", "The rich flavours of an Uzbek table.", "浓郁的乌兹别克风味。"],
  ug_title: ["Уйгурская кухня", "Ұйғыр асханасы", "Uyghur cuisine", "维吾尔菜"],
  ug_text: ["Ароматные блюда уйгурской традиции.", "Ұйғыр дәстүрінің хош иісті тағамдары.", "Fragrant dishes from the Uyghur tradition.", "香气扑鼻的维吾尔传统菜肴。"],
  menu_title: ["Меню и цены", "Мәзір мен бағалар", "Menu and prices", "菜单与价格"],
  menu_text: ["Скоро опубликуем меню здесь. А пока пришлём его в WhatsApp.", "Мәзірді жақында осында жариялаймыз. Әзірге WhatsApp арқылы жібереміз.", "The menu will appear here soon. Meanwhile we can send it on WhatsApp.", "菜单即将上线。目前可通过 WhatsApp 发送给您。"],
  menu_btn: ["Спросить меню", "Мәзірді сұрау", "Ask for the menu", "索取菜单"],

  hotel_lead: ["12 уютных номеров, чтобы выспаться и ехать дальше.", "Ұйықтап алып, жолды жалғастыруға арналған 12 жайлы нөмір.", "12 comfortable rooms to sleep well and drive on.", "12间舒适客房，睡个好觉再上路。"],
  hotel_price: ["Цену и свободные номера уточняйте по телефону или в WhatsApp.", "Бағасы мен бос нөмірлерді телефон немесе WhatsApp арқылы нақтылаңыз.", "Ask about rates and free rooms by phone or WhatsApp.", "房价及空房请电话或 WhatsApp 咨询。"],
  hotel_btn: ["Забронировать номер", "Нөмір брондау", "Book a room", "预订客房"],
  shop_title: ["Продуктовый магазин", "Азық-түлік дүкені", "Grocery store", "食品超市"],
  shop_text: ["Открыт круглосуточно: можно купить продукты в дорогу.", "Тәулік бойы ашық: жолға азық-түлік алуға болады.", "Open 24/7: pick up groceries for the road.", "24小时营业，可购买路上所需食品。"],
  road_title: ["Для тех, кто в дороге", "Жолаушыларға", "For drivers", "为过路司机准备"],
  s_parking: ["Парковка для фур и легковых машин", "Жүк және жеңіл көліктерге арналған тұрақ", "Parking for trucks and cars", "大货车和小车停车场"],
  s_bath: ["Баня", "Монша", "Bathhouse (banya)", "桑拿浴"],
  s_wash: ["Автомойка", "Көлік жуу", "Car wash", "洗车"],
  s_samsa: ["Самса из тандыра", "Тандыр самса", "Tandoor samsa", "馕坑烤包子"],
  samsa_text: ["Печём в тандыре рядом с магазином.", "Дүкеннің жанындағы тандырда пісіреміз.", "Baked in a tandoor next to the shop.", "在商店旁的馕坑里现烤。"],
  s_shower: ["Душ (платно)", "Душ (ақылы)", "Shower (paid)", "淋浴（收费）"],
  s_toilet: ["Туалет (платно)", "Дәретхана (ақылы)", "Toilet (paid)", "卫生间（收费）"],
  s_cafe: ["Кафе на месте, круглосуточно", "Дәмхана осында, тәулік бойы", "On-site cafe, 24/7", "店内餐厅，24小时"],

  banq_lead: ["Корпоративы, семейные торжества и банкеты. Меню подбираем под ваш бюджет.", "Корпоративтер, отбасылық тойлар мен банкеттер. Мәзірді бюджетіңізге қарай таңдаймыз.", "Corporate parties, family celebrations and banquets. We fit the menu to your budget.", "公司聚餐、家庭庆典与宴会，按您的预算定制菜单。"],
  step_title: ["Как заказать", "Қалай тапсырыс беруге болады", "How to order", "预订方式"],
  step1: ["Напишите дату и число гостей.", "Күні мен қонақ санын жазыңыз.", "Send us the date and number of guests.", "告诉我们日期和人数。"],
  step2: ["Мы предложим меню и назовём цену.", "Біз мәзір ұсынып, бағасын айтамыз.", "We suggest a menu and quote the price.", "我们推荐菜单并报价。"],
  step3: ["Подтверждаем бронь в WhatsApp или по телефону.", "Брондауды WhatsApp немесе телефон арқылы растаймыз.", "We confirm the booking on WhatsApp or by phone.", "通过 WhatsApp 或电话确认预订。"],

  book_lead: ["Заполните форму, и заявка откроется в WhatsApp. Бронь действует после нашего ответа. Оплаты на сайте нет.",
    "Нысанды толтырыңыз, өтінім WhatsApp-та ашылады. Брондау біздің жауабымыздан кейін күшіне енеді. Сайтта төлем жоқ.",
    "Fill in the form and your request opens in WhatsApp. It is booked once we reply. No payment on this site.",
    "填写表单后，预订信息将在 WhatsApp 中打开。收到我们回复后预订生效。本网站不收款。"],
  f_what: ["Что бронируем", "Не брондайсыз", "What to book", "预订类型"],
  t_table: ["Стол", "Үстел", "Table", "餐桌"],
  t_banquet: ["Банкет", "Банкет", "Banquet", "宴会"],
  t_room: ["Номер", "Нөмір", "Room", "客房"],
  f_name: ["Ваше имя", "Атыңыз", "Your name", "姓名"],
  f_phone: ["Телефон", "Телефон", "Phone", "电话"],
  f_date: ["Дата", "Күні", "Date", "日期"],
  f_checkin: ["Дата заезда", "Келу күні", "Check-in date", "入住日期"],
  f_time: ["Время", "Уақыты", "Time", "时间"],
  f_nights: ["Сколько ночей", "Неше түн", "Nights", "入住晚数"],
  f_guests: ["Сколько гостей", "Қонақ саны", "Guests", "人数"],
  f_note: ["Пожелания", "Тілектер", "Notes", "备注"],
  f_send: ["Отправить заявку", "Өтінім жіберу", "Send request", "发送预订"],
  msg_title: ["Заявка с сайта «Жібек Жолы»", "«Жібек Жолы» сайтынан өтінім", "Booking request from the Jibek Joly website", "来自 Жібек Жолы 网站的预订"],
  ready: ["Заявка готова. Отправьте её в открывшемся WhatsApp.", "Өтінім дайын. Ашылған WhatsApp-та жіберіңіз.", "Your request is ready. Send it in WhatsApp.", "预订信息已生成，请在 WhatsApp 中发送。"],
  open_wa: ["Открыть WhatsApp", "WhatsApp-ты ашу", "Open WhatsApp", "打开 WhatsApp"],

  contacts_lead: ["Звоните и пишите в любое время суток.", "Тәуліктің кез келген уақытында қоңырау шалыңыз не жазыңыз.", "Call or write at any hour.", "全天任何时间均可来电或留言。"],
  addr_title: ["Где мы", "Мекенжайымыз", "Where we are", "地址"],
  addr: ["Сарыкемер, Жамбылская область. Плюс-код 2GRM+2F.", "Сарыкемер, Жамбыл облысы. Плюс-код 2GRM+2F.", "Sarykemer, Zhambyl Region. Plus code 2GRM+2F.", "江布尔州萨雷克梅尔。Plus Code：2GRM+2F。"],

  alt_hall: ["Зал кафе", "Дәмхана залы", "Cafe dining hall", "餐厅大厅"],
  alt_entrance: ["Вход в кафе с Дедом Морозом", "Аяз ата тұрған дәмхана кіреберісі", "Cafe entrance with Santa Claus", "摆着圣诞老人的餐厅入口"],
  alt_tree: ["Зал кафе с новогодней ёлкой", "Жаңа жылдық шырша тұрған дәмхана залы", "Cafe hall with a New Year tree", "摆着新年树的餐厅大厅"],
  alt_shop: ["Магазин и самса ночью", "Түнгі дүкен мен самсахана", "The shop and samsa bakery at night", "夜晚的商店和烤包子店"],
  alt_shower: ["Здание с душем и туалетом", "Душ пен әжетхана ғимараты", "The shower and toilet building", "淋浴和卫生间楼"],
  alt_night: ["Кафе и гостиница ночью", "Түнгі дәмхана мен қонақүй", "The cafe and hotel at night", "夜晚的餐厅与旅馆"],
  alt_bar: ["Бар с напитками", "Сусындар бары", "Drinks bar", "饮品吧台"],
  alt_facade: ["Кафе и гостиница «Жібек Жолы», вид снаружи", "«Жібек Жолы» дәмханасы мен қонақүйі, сырт көрінісі", "Jibek Joly cafe and hotel, outside view", "Жібек Жолы 餐厅与旅馆外观"],
  alt_fish: ["Жареная рыба", "Қуырылған балық", "Fried fish", "炸鱼"],
  alt_terrace: ["Терраса кафе", "Дәмхана террасасы", "Cafe terrace", "餐厅露台"],
  alt_dishes: ["Блюда нашей кухни", "Біздің асханың тағамдары", "Dishes from our kitchen", "本店菜品"],
  alt_fruit: ["Фруктовые тарелки", "Жеміс табақтары", "Fruit platters", "水果拼盘"],
  alt_yard: ["Двор перед кафе", "Дәмхана алдындағы аула", "The yard in front of the cafe", "餐厅前的院子"],
  alt_table: ["Закуски и нарезки для банкета", "Банкетке арналған тағамдар", "Starters and platters for banquets", "宴会冷盘"]
};

const PAGES = [
  ["index.html", "nav_home"], ["kitchen.html", "nav_kitchen"], ["banquets.html", "nav_banquets"],
  ["hotel.html", "nav_hotel"], ["booking.html", "nav_booking"], ["contacts.html", "nav_contacts"]
];

const WA = "https://wa.me/" + PHONE;
const ROUTE = "https://www.google.com/maps/dir/?api=1&destination=" + POINT;

const params = new URLSearchParams(location.search);
let lang = params.get("lang");
if (!LANGS.includes(lang)) {
  try { lang = localStorage.getItem("jj.lang"); } catch (e) {}
}
if (!LANGS.includes(lang)) lang = "ru";

const t = (key, code = lang) => T[key][LANGS.indexOf(code)];
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function currentPage() {
  const file = location.pathname.split("/").pop();
  return PAGES.some(p => p[0] === file) ? file : "index.html";
}

function buildFrame() {
  const header = document.createElement("header");
  header.innerHTML = `<div class="wrap bar">
    <a class="logo" data-page="index.html">Жібек Жолы</a>
    <div class="langs">${LANGS.map((c, i) => `<button type="button" data-lang="${c}">${["RU", "ҚАЗ", "EN", "中文"][i]}</button>`).join("")}</div>
    <button type="button" class="rail-toggle" aria-expanded="false" aria-controls="rail" data-label="sections"><span class="burger" aria-hidden="true"></span></button>
  </div>`;

  const rail = document.createElement("nav");
  rail.id = "rail";
  rail.className = "rail";
  rail.innerHTML = `<i class="pour" aria-hidden="true"></i>` + PAGES.map(([file, key], n) => `<a style="--n:${n}" data-page="${file}" data-i="${key}"${file === currentPage() ? ' aria-current="page"' : ""}></a>`).join("");
  document.body.prepend(header, rail);

  const footer = document.createElement("footer");
  footer.innerHTML = `<div class="wrap">
    <p><b>Жібек Жолы</b> · <span data-i="where"></span> · <span data-i="open247"></span></p>
    <p><a href="tel:+${PHONE}">${PHONE_SHOWN}</a> · <a href="https://www.instagram.com/${INSTAGRAM}/" target="_blank" rel="noopener">Instagram @${INSTAGRAM}</a></p>
  </div>`;
  const quick = document.createElement("div");
  quick.className = "quick";
  quick.innerHTML = `<a class="btn" href="tel:+${PHONE}" data-i="q_call"></a><a class="btn" data-wa data-i="q_wa"></a><a class="btn ghost" data-route data-i="q_route"></a>`;
  document.body.append(footer, quick);
}

function applyLanguage() {
  document.documentElement.lang = lang === "kz" ? "kk" : lang;
  $$("[data-i]").forEach(el => el.textContent = t(el.dataset.i));
  $$("[data-label]").forEach(el => el.setAttribute("aria-label", t(el.dataset.label)));
  $$("[data-alt]").forEach(el => el.alt = t(el.dataset.alt));
  $$("[data-page]").forEach(a => {
    const [file, query] = a.dataset.page.split("?");
    a.href = `${file}?${query ? query + "&" : ""}lang=${lang}`;
  });
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  const current = PAGES.find(p => p[0] === currentPage());
  document.title = current[1] === "nav_home" ? `Жібек Жолы · ${t("where")}` : `${t(current[1])} · Жібек Жолы`;
}

function setUpBooking() {
  const form = $("#booking");
  if (!form) return;

  const today = new Date();
  const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.date.min = iso;

  const wanted = params.get("type");
  if (["table", "banquet", "room"].includes(wanted)) form.elements.type.value = wanted;

  function showFields() {
    const room = form.elements.type.value === "room";
    $("#timeField").hidden = room;
    $("#nightsField").hidden = !room;
    form.nights.required = room;
    // Скрытое поле с неверным числом молча блокировало бы отправку формы.
    form.nights.disabled = !room;
    form.time.disabled = room;
    $("#dateLabel").dataset.i = room ? "f_checkin" : "f_date";
    $("#dateLabel").textContent = t($("#dateLabel").dataset.i);
  }
  form.addEventListener("change", showFields);
  form.addEventListener("input", () => $("#result").hidden = true);
  showFields();

  form.addEventListener("submit", event => {
    event.preventDefault();
    const type = form.elements.type.value;
    // Для английского и китайского добавляем русские подписи, чтобы персонал понял заявку.
    const label = key => lang === "en" || lang === "zh" ? `${t(key, "ru")} / ${t(key)}` : t(key);
    const date = form.date.value.split("-").reverse().join(".");
    const lines = [
      label("msg_title"),
      `${label("f_what")}: ${label("t_" + type)}`,
      `${label("f_name")}: ${form.elements.name.value.trim()}`,
      `${label("f_phone")}: ${form.phone.value.trim()}`,
      `${label(type === "room" ? "f_checkin" : "f_date")}: ${date}`,
      type !== "room" && form.time.value && `${label("f_time")}: ${form.time.value}`,
      type === "room" && `${label("f_nights")}: ${form.nights.value}`,
      `${label("f_guests")}: ${form.guests.value}`,
      form.note.value.trim() && `${label("f_note")}: ${form.note.value.trim()}`
    ].filter(Boolean);
    const message = lines.join("\n");
    const url = `${WA}?text=${encodeURIComponent(message)}`;
    $("#preview").textContent = message;
    $("#send").href = url;
    $("#result").hidden = false;
    $("#result").scrollIntoView({ block: "nearest" });
    window.open(url, "_blank", "noopener");
  });
}

// Меню стекает вниз вместе с прокруткой: положение зависит от того, где мы на странице,
// а каждое движение колеса добавляет толчок. Кнопки догоняют друг друга, как капли.
function setUpRail() {
  const rail = $("#rail");
  const toggle = $(".rail-toggle");
  const buttons = $$("a", rail);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 599px)");
  // На новой странице колонка начинает с того места, где была, и плавно поднимается.
  let carried = 0;
  try { carried = Number(sessionStorage.getItem("jj.drift")) || 0; } catch (e) {}
  if (narrow.matches || calm.matches) carried = 0;
  const pos = buttons.map(() => carried);
  buttons.forEach(button => { if (carried) button.style.transform = `translateY(${carried}px)`; });
  rail.style.setProperty("--drift", carried + "px");
  addEventListener("pagehide", () => {
    try { sessionStorage.setItem("jj.drift", pos[0].toFixed(2)); } catch (e) {}
  });

  // Нажатие на раздел, где мы уже находимся: не перезагружаем, а плавно поднимаемся наверх.
  buttons.forEach(button => button.addEventListener("click", event => {
    if (button.getAttribute("aria-current") !== "page") return;
    event.preventDefault();
    rail.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" });
  }));

  let last = scrollY, push = 0, running = false;

  function frame() {
    const total = document.documentElement.scrollHeight - innerHeight;
    const progress = total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0;
    // Не даём колонке заехать под нижние кнопки.
    const room = Math.max(0, innerHeight - rail.offsetTop - rail.offsetHeight - 84);
    const target = narrow.matches ? 0 : Math.min(room, Math.max(0, progress * room + push));
    push *= .92;
    let moving = Math.abs(push) > .1;

    buttons.forEach((button, n) => {
      pos[n] += (target - pos[n]) * (calm.matches ? 1 : .07 + n * .018);
      if (n) pos[n] = Math.max(pos[n], pos[n - 1] - 5);   // чтобы кнопки не наезжали друг на друга
      if (Math.abs(target - pos[n]) > .1) moving = true;
      button.style.transform = narrow.matches ? "" : `translateY(${pos[n].toFixed(2)}px)`;
    });
    rail.style.setProperty("--drift", Math.max(...pos).toFixed(2) + "px");
    rail.style.setProperty("--fill", progress);

    if (moving) requestAnimationFrame(frame);
    else running = false;
  }
  function wake() {
    if (!running) { running = true; requestAnimationFrame(frame); }
  }

  addEventListener("scroll", () => {
    const delta = scrollY - last;
    last = scrollY;
    if (narrow.matches) return; // на телефоне меню не стекает, лишняя работа при прокрутке не нужна
    if (!calm.matches) push = Math.max(-45, Math.min(55, push + delta * .3));
    wake();
  }, { passive: true });
  addEventListener("resize", wake);
  wake();

  toggle.addEventListener("click", () => {
    const open = rail.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  // Открытое меню на телефоне закрывается касанием мимо него или клавишей Esc.
  const close = () => { rail.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
  document.addEventListener("click", event => { if (!rail.contains(event.target) && !toggle.contains(event.target)) close(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });

  // На телефоне меню открывается сразу под шапкой, какой бы высоты она ни была.
  const header = $("header");
  const placeRail = () => { rail.style.top = narrow.matches ? header.offsetHeight + "px" : ""; };
  new ResizeObserver(placeRail).observe(header);
  narrow.addEventListener("change", placeRail);
  placeRail();
}

function setLanguage(code) {
  lang = code;
  try { localStorage.setItem("jj.lang", code); } catch (e) {}
  const url = new URL(location.href);
  url.searchParams.set("lang", code);
  try { history.replaceState(null, "", url); } catch (e) {}
  applyLanguage();
  const result = $("#result");
  if (result) result.hidden = true;
}

buildFrame();
$$("[data-wa]").forEach(a => { a.href = WA; a.target = "_blank"; a.rel = "noopener"; });
$$("[data-route]").forEach(a => { a.href = ROUTE; a.target = "_blank"; a.rel = "noopener"; });
$$("[data-lang]").forEach(b => b.addEventListener("click", () => setLanguage(b.dataset.lang)));
applyLanguage();
setUpRail();
setUpBooking();

// the seam between the two background photos sits at the middle of the page
// На телефоне второго фото нет (см. style.css), поэтому шов не двигаем: прокрутка остаётся лёгкой.
const wide = matchMedia("(min-width: 600px)");
function placeSplit() {
  if (!wide.matches) return;
  const half = document.documentElement.scrollHeight / 2;
  document.body.style.setProperty("--split", (half - window.scrollY) + "px");
}
addEventListener("scroll", placeSplit, { passive: true });
addEventListener("resize", placeSplit);
wide.addEventListener("change", placeSplit);
new ResizeObserver(placeSplit).observe(document.body);
placeSplit();

// shooting stars cross the night sky of the background photo, behind the text and buttons
function setUpStars() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const between = (a, b) => a + Math.random() * (b - a);
  // [from x, to x, from y, to y] as ranges: x in window widths, y in window heights below the header.
  // Every path ends above the roofs in both photos.
  const paths = [
    [[.72, .95], [.22, .34], [.01, .03], [.12, .17]],  // long, from the right to the left
    [[.22, .30], [.52, .62], [.01, .03], [.08, .13]],  // from the left to the right
    [[.50, .60], [.38, .44], [.00, .01], [.11, .14]],  // steep, down to the left
    [[.32, .40], [.46, .54], [.00, .01], [.11, .14]],  // steep, down to the right
    [[.90, .97], [.66, .74], [.01, .02], [.04, .06]],  // low and flat from the far right
    [[.62, .70], [.84, .92], [.00, .01], [.04, .05]]   // short, to the far right
  ];
  // tail length, thickness, brightness, colour of the glow
  const looks = [
    { tail: [90, 130], thick: 1.3, light: .6, glow: "200, 220, 255" },    // ordinary
    { tail: [40, 65], thick: 1.2, light: .55, glow: "255, 214, 150" },    // short, warm
    { tail: [60, 100], thick: .9, light: .4, glow: "170, 200, 255" }      // thin and faint
  ];
  // a random item, never the same one twice in a row
  const picker = list => {
    let last = -1;
    return () => {
      let i = Math.floor(Math.random() * (list.length - (last < 0 ? 0 : 1)));
      if (last >= 0 && i >= last) i++;
      return list[last = i];
    };
  };
  const nextPath = picker(paths), nextLook = picker(looks);

  function fly() {
    if (calm.matches || document.hidden || innerWidth < 600) return; // на телефоне звёзд нет
    const path = nextPath(), look = nextLook();
    const w = innerWidth, h = innerHeight, sky = document.querySelector("header").offsetHeight;
    const x1 = w * between(...path[0]), x2 = w * between(...path[1]);
    const y1 = sky + h * between(...path[2]), y2 = sky + h * between(...path[3]);
    const turn = Math.atan2(y2 - y1, x2 - x1), way = Math.hypot(x2 - x1, y2 - y1);
    const tail = Math.min(between(...look.tail) * (w < 600 ? .6 : 1), way * .8);
    const star = document.createElement("div");
    star.className = "star";
    star.setAttribute("aria-hidden", "true");
    star.style.cssText = `--tail:${tail}px;--thick:${look.thick}px;--glow:${look.glow}`;
    document.body.append(star);
    const at = part => `translate(${x1 + (x2 - x1) * part}px, ${y1 + (y2 - y1) * part}px) rotate(${turn}rad)`;
    star.animate([
      { transform: at(0) + " scaleX(.2)", opacity: 0 },
      { transform: at(.2) + " scaleX(1)", opacity: look.light, offset: .2 },
      { transform: at(.7) + " scaleX(1)", opacity: look.light, offset: .7 },
      { transform: at(1) + " scaleX(.5)", opacity: 0 }
    ], { duration: 700 + way * between(1, 1.6) }).onfinish = () => star.remove();
  }
  function next() {
    fly();
    setTimeout(next, between(4000, 8000));
  }
  setTimeout(next, 1500);
}
setUpStars();
