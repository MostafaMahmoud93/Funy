/* =========================================================
   هل تخرجين معي؟

   كل ما قد ترغب في تغييره موجود في CONFIG أدناه.
   وما تحت ذلك هو الآلية.

   أي نص مكتوب كمصفوفة من عنصرين يعني: [للمؤنث، للمذكر].
   بدّل CONFIG.audience لتنقلب الصفحة كلها.
   ========================================================= */

const CONFIG = {
  name: 'سوسو',        // كل {name} في النصوص أدناه يُستبدل بهذا الاسم (سلمى)
  audience: 'f',        // 'f' مؤنث | 'm' مذكر
  locale: 'ar-AE',      // يضبط أسماء الأيام والشهور
  numerals: 'arab',     // 'arab' ٠١٢٣ | 'latn' 0123
  weekStart: 6,         // أول أيام الأسبوع في التقويم. ٦ = السبت، ٠ = الأحد
  daysAhead: 5,         // كم يومًا متاحًا يُعرض للاختيار
  eventHours: 2,        // مدة الحدث في ملف التقويم، بحدّ أقصى نهاية النافذة

  /* الأوقات المتاحة فعلًا: من الاثنين إلى الجمعة، من السابعة إلى العاشرة مساءً.
     أرقام الأيام كما في getDay: ٠ الأحد، ١ الاثنين … ٦ السبت. */
  availability: {
    days: [1, 2, 3, 4, 5],
    from: { h: 19, m: 0 },
    to:   { h: 22, m: 0 }
  },

  /* ما يُقال عند اختيار وقت خارج النافذة */
  busyAtWork: 'آسف حقًّا يا {name}… أنا في العمل. '
            + 'لكن من السابعة إلى العاشرة مساءً أنا كلّي لك.',
  busyPassed: 'هذا الوقت مضى اليوم يا {name}… نختار يومًا آخر؟',

  question: ['{name}، هل تخرجين معي؟', '{name}، هل تخرج معي؟'],
  subtitle: 'هناك إجابة واحدة صحيحة فقط.',
  yesLabel: 'نعم!',

  /* «لا» لا يقبل الرفض. يهرب، ويصغر، ويجادل.
     العنصر الأول هو ما يقوله قبل أن يلمسه أحد. */
  noLines: [
    'لا',
    'حقًّا؟',
    ['فكّري مرة أخرى…', 'فكّر مرة أخرى…'],
    ['هل أنت متأكدة؟', 'هل أنت متأكد؟'],
    ['متأكدة تمامًا؟', 'متأكد تمامًا؟'],
    'آخر فرصة',
    'هذا هو الزر الخطأ',
    'ليس خيارًا متاحًا',
    'محاولة جيدة',
    'كانت الإجابة «نعم» من البداية'
  ],

  whenTitle: ['رائع! متى تكونين متفرّغة؟', 'رائع! متى تكون متفرّغًا؟'],
  today: 'اليوم',
  tomorrow: 'غدًا',
  /* أسماء مختصرة تناسب أزرارًا صغيرة، مرتّبة حسب getDay: الأحد أولًا */
  weekdays: ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
  surprise: { label: ['فاجئيني', 'فاجئني'], sub: ['أنت تختارين', 'أنت تختار'] },
  timesHint: 'وفي حدود…',

  times: [
    { icon: 'sunrise', label: 'الصباح',  sub: '10:30', h: 10, m: 30 },
    { icon: 'sun',     label: 'الظهيرة', sub: '3:00',  h: 15, m: 0  },
    { icon: 'sunset',  label: 'المساء',  sub: '7:00',  h: 19, m: 0  },
    { icon: 'moon',    label: 'الليل',   sub: '9:30',  h: 21, m: 30 }
  ],

  questions: {
    where: {
      title: 'وإلى أين سنذهب؟',
      items: [
        { icon: 'coffee', label: 'قهوة',       sub: 'ذلك المكان الصغير الجميل' },
        { icon: 'dinner', label: 'عشاء',       sub: 'مكان فيه شموع' },
        { icon: 'movie',  label: 'ليلة فيلم',  sub: 'الاختيار لك هذه المرة' },
        { icon: 'moon',   label: 'مشية طويلة', sub: 'حتى يبرد الجو' }
      ]
    },
    bring: {
      title: 'وماذا أُحضر معي؟',
      items: [
        { icon: 'flower',   label: 'زهور',       sub: 'بالطبع' },
        { icon: 'icecream', label: 'شيء حلو',    sub: 'لما بعد المشية' },
        { icon: 'music',    label: 'قائمة أغانٍ', sub: 'أعددتها هذا الصباح' },
        { icon: 'heart',    label: 'أنا فقط',     sub: 'جسارة، لكنها مقبولة' }
      ]
    },
    then: {
      title: 'وبعد ذلك؟',
      items: [
        { icon: 'cake', label: 'تحلية',           sub: 'بالطبع' },
        { icon: 'star', label: 'مراقبة النجوم',   sub: 'إن بقيت السماء صافية' },
        { icon: 'car',  label: 'جولة بالسيارة',   sub: 'والنوافذ مفتوحة' },
        { icon: 'home', label: 'لا نعود إلى البيت', sub: 'ليس بعد، على الأقل' }
      ]
    }
  },

  passTitle: 'إنه موعد يا {name}!',
  rowLabels: { when: 'متى', time: 'الوقت', where: 'المكان', bring: 'أُحضر', then: 'وبعدها' },
  admit: '{name} + أنا',
  ticketNoLabel: 'رقم',
  countdownLabel: 'يبدأ بعد',
  startingNow: 'الآن. هيّا.',
  /* صيغ جمع «يوم» في العدّ التنازلي */
  dayForms: { one: 'يوم', two: 'يومان', few: 'أيام', many: 'يومًا' },

  calEyebrow: 'تُضاف إلى تقويمك',
  calDow: ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'],   // حسب getDay: الأحد أولًا
  calLead: 'تمّ تثبيته. ',
  calClosing: 'سأعدّ الأيام معك يا {name}.',

  eventTitle: 'موعد مع {name}',
  toastCopied: 'تم نسخ التفاصيل.',
  toastSaved: 'تم الحفظ يا {name}. أراك',   // يُلحق به اسم اليوم
  toastShareFail: 'تعذّرت المشاركة. التفاصيل:',
  toastSurprise: 'إذًا'                // يُلحق به اسم اليوم
};

/* ---------- أدوات صغيرة ---------- */

const SVG_NS = 'http://www.w3.org/2000/svg';
const $ = (id) => document.getElementById(id);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (min, max) => min + Math.random() * (max - min);

/* يختار الصيغة المناسبة من [مؤنث، مذكر] */
const g = (v) => Array.isArray(v) ? (CONFIG.audience === 'm' ? v[1] : v[0]) : v;

/* الصيغة الصحيحة، ثم الاسم في موضع {name}. كل نص معروض يمرّ من هنا. */
const t = (v) => String(g(v)).replace(/\{name\}/g, CONFIG.name);

/* الأرقام العربية الهندية، حين تكون مطلوبة */
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const digits = (v) => CONFIG.numerals === 'arab'
  ? String(v).replace(/[0-9]/g, (d) => AR_DIGITS[+d])
  : String(v);

/* نمرّر نظام الأرقام إلى Intl حتى تتطابق التواريخ مع بقية الصفحة */
const LOC = () => CONFIG.locale + '-u-nu-' + CONFIG.numerals;

function icon(name) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', '#i-' + name);
  svg.appendChild(use);
  return svg;
}

function heartSvg(size) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '-16 -16 32 32');
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', '#s-heart');
  svg.appendChild(use);
  return svg;
}

const fmt = {
  dayLong:   (d) => d.toLocaleDateString(LOC(), { weekday: 'long' }),
  monthDay:  (d) => d.toLocaleDateString(LOC(), { month: 'long', day: 'numeric' }),
  monthYear: (d) => d.toLocaleDateString(LOC(), { month: 'long', year: 'numeric' }),
  /* صباحًا حتى الظهر، عصرًا حتى السادسة، ثم مساءً */
  clock: (h, m) => {
    const part = h < 12 ? 'صباحًا' : h < 18 ? 'عصرًا' : 'مساءً';
    return `${digits(h % 12 || 12)}:${digits(String(m).padStart(2, '0'))} ${part}`;
  }
};

/* «يوم» / «يومان» / «٤ أيام» / «١٢ يومًا» */
function daysWord(n) {
  const f = CONFIG.dayForms;
  if (n === 1) return f.one;
  if (n === 2) return f.two;
  if (n <= 10) return digits(n) + ' ' + f.few;
  return digits(n) + ' ' + f.many;
}

/* ---------- أين نحن، وماذا اختير ---------- */

const ORDER = ['ask', 'when', 'where', 'bring', 'then', 'pass', 'cal'];
const BACK_ON = ['when', 'where', 'bring', 'then'];

const state = {
  step: 'ask',
  dodges: 0,
  day: null,
  time: null,
  where: null,
  bring: null,
  then: null
};

let pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let countdownTimer = null;

const els = {
  card: $('card'),
  progress: $('progress'),
  back: $('back'),
  yes: $('yes'),
  no: $('no'),
  days: $('days'),
  times: $('times'),
  timesWrap: $('times-wrap'),
  ticketRows: $('ticket-rows'),
  ticketNo: $('ticket-no'),
  countdown: $('countdown'),
  cal: $('cal'),
  calTitle: $('cal-title'),
  calLine: $('cal-line'),
  busy: $('busy'),
  toast: $('toast')
};

function progressFor(step) {
  switch (step) {
    case 'ask':   return 1;
    case 'when':  return state.day ? 3 : 2;
    case 'where': return 4;
    case 'bring': return 5;
    case 'then':  return 6;
    default:      return 7;
  }
}

function paintProgress() {
  const lit = progressFor(state.step);
  [...els.progress.children].forEach((bar, i) => bar.classList.toggle('is-on', i < lit));
  els.progress.setAttribute('aria-valuenow', String(lit));
}

/* حركة واحدة في كل مرة. بدون هذا القفل، نقرة ثانية سريعة تبدأ حركة
   ثانية قبل أن تنتهي الأولى، فتظهر خطوتان على الشاشة معًا. */
let moving = false;

function go(step) {
  const from = $('step-' + state.step);
  const to = $('step-' + step);
  if (!to || step === state.step || moving) return;
  moving = true;

  const swap = () => {
    moving = false;
    /* ننظّف ما هو ظاهر فعلًا، لا ما توقّعنا أن يكون ظاهرًا */
    document.querySelectorAll('.step.is-active, .step.is-leaving')
      .forEach((s) => s.classList.remove('is-active', 'is-leaving'));
    to.classList.add('is-active');
    state.step = step;
    paintProgress();
    els.back.hidden = !BACK_ON.includes(step);
    const focusable = to.querySelector('button:not([disabled])');
    if (focusable) focusable.focus({ preventScroll: true });
    if (step === 'pass') enterPass();
    if (step === 'cal') enterCal();
    if (step !== 'pass') stopCountdown();
  };

  if (calm) { swap(); return; }
  from.classList.add('is-leaving');
  setTimeout(swap, 240);
}

function goBack() {
  const i = ORDER.indexOf(state.step);
  if (i > 0) go(ORDER[i - 1]);
}

function toast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('toast--on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => els.toast.classList.remove('toast--on'), 2600);
}

/* =========================================================
   الخطوة ١ — السؤال
   ========================================================= */

$('ask-title').textContent = t(CONFIG.question);
$('ask-sub').textContent = t(CONFIG.subtitle);
els.yes.textContent = CONFIG.yesLabel;
els.no.textContent = t(CONFIG.noLines[0]);

document.addEventListener('pointermove', (e) => { pointer = { x: e.clientX, y: e.clientY }; });

function dodge() {
  state.dodges++;

  const lines = CONFIG.noLines;
  els.no.textContent = t(lines[Math.min(state.dodges, lines.length - 1)]);

  /* «نعم» يزداد ثقة في كل مرة */
  els.yes.style.setProperty('--grow', Math.min(1.85, 1 + state.dodges * 0.09).toFixed(2));

  /* نقيس موضعه بدون أي إزاحة، ثم نختار له مكانًا آخر */
  els.no.classList.add('is-loose');
  els.no.style.setProperty('--nx', '0px');
  els.no.style.setProperty('--ny', '0px');
  els.no.style.setProperty('--ns', '1');
  const base = els.no.getBoundingClientRect();

  els.no.style.setProperty('--ns', String(Math.max(0.55, 1 - state.dodges * 0.055)));

  /* مسموح له بتجاوز حدود البطاقة قليلًا، لا بالخروج من الصفحة
     ولا بالصعود إلى الرسم */
  const pad = 10;
  const card = els.card.getBoundingClientRect();
  const room = {
    left:   Math.max(pad, card.left - 54),
    right:  Math.min(window.innerWidth - pad, card.right + 54),
    top:    Math.max(pad, card.top + 56),
    bottom: Math.min(window.innerHeight - pad, card.bottom - 16)
  };
  const minX = room.left - base.left;
  const maxX = room.right - base.right;
  const minY = room.top - base.top;
  const maxY = room.bottom - base.bottom;

  const yesBox = els.yes.getBoundingClientRect();
  const yesMid = { x: yesBox.left + yesBox.width / 2, y: yesBox.top + yesBox.height / 2 };

  /* عشرون محاولة: بعيدًا عن المؤشّر، وبعيدًا عن «نعم»، لكن ليس إلى
     الطرف الآخر من الشاشة — يجب أن يبقى شعوره أنه يجادلك */
  let best = { nx: 0, ny: 0 };
  let bestScore = -Infinity;
  for (let i = 0; i < 20; i++) {
    const nx = maxX > minX ? rand(minX, maxX) : 0;
    const ny = maxY > minY ? rand(minY, maxY) : 0;
    const mid = { x: base.left + base.width / 2 + nx, y: base.top + base.height / 2 + ny };
    const fromPointer = Math.hypot(mid.x - pointer.x, mid.y - pointer.y);
    const fromYes = Math.hypot(mid.x - yesMid.x, mid.y - yesMid.y);
    const travel = Math.hypot(nx, ny);
    const score = Math.min(fromPointer, 240)
                + Math.min(fromYes, 170) * 1.3
                - travel * 0.3;
    if (score > bestScore) { bestScore = score; best = { nx, ny }; }
  }

  els.no.style.setProperty('--nx', best.nx.toFixed(1) + 'px');
  els.no.style.setProperty('--ny', best.ny.toFixed(1) + 'px');

  /* نفدت حججه — يستسلم ويتلاشى */
  if (state.dodges >= lines.length - 1) {
    setTimeout(() => els.no.classList.add('is-gone'), 700);
  }
}

els.no.addEventListener('click', dodge);
els.no.addEventListener('pointerenter', (e) => {
  if (state.dodges > 0 && e.pointerType === 'mouse') dodge();
});

els.yes.addEventListener('click', () => {
  burst(els.yes);
  buildDays();
  go('when');
});

function burst(from) {
  if (calm) return;
  const box = from.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  for (let i = 0; i < 16; i++) {
    const svg = heartSvg(Math.round(rand(10, 24)));
    svg.classList.add('burst');
    svg.style.left = x + 'px';
    svg.style.top = y + 'px';
    const angle = rand(0, Math.PI * 2);
    const dist = rand(70, 210);
    svg.style.setProperty('--bx', Math.cos(angle) * dist + 'px');
    svg.style.setProperty('--by', (Math.sin(angle) * dist - 40) + 'px');
    svg.style.setProperty('--br', rand(-90, 90) + 'deg');
    svg.style.animationDelay = rand(0, 0.12) + 's';
    document.body.appendChild(svg);
    setTimeout(() => svg.remove(), 1300);
  }
}

/* =========================================================
   الخطوة ٢ — أيّ يوم، ثم أيّ وقت
   ========================================================= */

$('when-title').textContent = t(CONFIG.whenTitle);
$('times-wrap').querySelector('.hint').textContent = CONFIG.timesHint;

function chip(item, center) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'opt' + (center ? ' opt--center' : '');
  b.setAttribute('role', 'radio');
  b.setAttribute('aria-checked', 'false');
  if (item.icon) b.appendChild(icon(item.icon));
  const lbl = document.createElement('span');
  lbl.className = 'lbl';
  lbl.textContent = t(item.label);
  b.appendChild(lbl);
  if (item.sub) {
    const sub = document.createElement('span');
    sub.className = 'sub-lbl';
    sub.textContent = t(item.sub);
    b.appendChild(sub);
  }
  return b;
}

function check(group, chosen) {
  [...group.children].forEach((c) => c.setAttribute('aria-checked', String(c === chosen)));
}

/* أسهم لوحة المفاتيح تتنقّل داخل المجموعة، كما ينبغي لمجموعة اختيار */
function arrowKeys(group) {
  group.addEventListener('keydown', (e) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'];
    if (!keys.includes(e.key)) return;
    const kids = [...group.children];
    const at = kids.indexOf(document.activeElement);
    if (at < 0) return;
    e.preventDefault();
    /* الاتجاه معكوس: في صفحة من اليمين إلى اليسار، السهم الأيسر يتقدّم */
    const dir = (e.key === 'ArrowLeft' || e.key === 'ArrowDown') ? 1 : -1;
    kids[(at + dir + kids.length) % kids.length].focus();
  });
}

/* ---------- ما هو متاح فعلًا ---------- */

const isOpenDay = (d) => CONFIG.availability.days.includes(d.getDay());

/* نهاية النافذة في يوم معيّن — تُستخدم للتخطّي وللحدّ الأقصى في ملف التقويم */
function windowEnd(d) {
  const e = new Date(d);
  e.setHours(CONFIG.availability.to.h, CONFIG.availability.to.m, 0, 0);
  return e;
}

function inWindow(h, m) {
  const a = CONFIG.availability;
  const mins = h * 60 + m;
  return mins >= a.from.h * 60 + a.from.m && mins <= a.to.h * 60 + a.to.m;
}

/* هل هذا الوقت متاح؟ يُعاد نصّ الاعتذار إن لم يكن، و null إن كان. */
function refusalFor(time) {
  if (!inWindow(time.h, time.m)) return t(CONFIG.busyAtWork);
  if (state.day) {
    const at = new Date(state.day.date);
    at.setHours(time.h, time.m, 0, 0);
    if (at <= new Date()) return t(CONFIG.busyPassed);
  }
  return null;
}

/* خطوة «متى» هي الوحيدة التي قد يطول محتواها — رسالة الاعتذار تضيف سطرين.
   إن لم تعد تكفي، نبدأ من الأعلى ونسمح بالتمرير بدل أن يخرج المحتوى. */
function fitWhenStep() {
  const step = $('step-when');
  step.classList.remove('is-tall');
  /* هامش صغير مقصود: المحاذاة إلى الأعلى تضيف حشوة، فلو بدّلنا الوضع عند
     أول بكسل زائد لأحدث التبديلُ نفسُه الفائضَ الذي يبرّره */
  if (step.scrollHeight > step.clientHeight + 12) step.classList.add('is-tall');
}

function showBusy(msg) {
  els.busy.textContent = msg;
  els.busy.hidden = false;
  fitWhenStep();

  /* على شاشة صغيرة تكون الرسالة تحت الحدّ، وهي آخر عنصر في الخطوة،
     فالتمرير إلى الأسفل يُظهرها دائمًا */
  const step = $('step-when');
  if (step.scrollHeight > step.clientHeight) step.scrollTop = step.scrollHeight;
}

function hideBusy() {
  els.busy.hidden = true;
  fitWhenStep();
}

/* الأيام المسموحة فقط، ويُتخطّى «اليوم» إذا انتهت نافذته بالفعل */
function upcomingDays() {
  const out = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(today);

  for (let guard = 0; out.length < CONFIG.daysAhead && guard < 60; guard++) {
    const diff = Math.round((d - today) / 86400000);
    const stillOpen = diff > 0 || new Date() < windowEnd(d);
    if (isOpenDay(d) && stillOpen) {
      out.push({
        date: new Date(d),
        label: diff === 0 ? CONFIG.today
             : diff === 1 ? CONFIG.tomorrow
             : CONFIG.weekdays[d.getDay()],
        sub: fmt.monthDay(d)
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return out;
}

let dayList = [];

function buildDays() {
  if (els.days.children.length) return;
  dayList = upcomingDays();

  dayList.forEach((day) => {
    const b = chip({ label: day.label, sub: day.sub }, true);
    b.addEventListener('click', () => pickDay(day, b));
    els.days.appendChild(b);
  });

  const surprise = chip(CONFIG.surprise, true);
  surprise.addEventListener('click', () => {
    const pick = dayList[Math.floor(Math.random() * dayList.length)];
    pickDay(pick, els.days.children[dayList.indexOf(pick)]);
    toast(`${CONFIG.toastSurprise} ${pick.label}.`);
  });
  els.days.appendChild(surprise);

  /* الاسم هنا `time` لا `t`، وإلا حجب المتغيّرُ دالةَ النصوص */
  CONFIG.times.forEach((time) => {
    const b = chip({ icon: time.icon, label: time.label, sub: digits(time.sub) }, true);
    b.addEventListener('click', () => {
      const refusal = refusalFor(time);
      if (refusal) {
        /* نعيد تشغيل الاهتزاز من أوله حتى لو كانت النقرة متكرّرة */
        b.classList.remove('is-refused');
        void b.offsetWidth;
        b.classList.add('is-refused');
        showBusy(refusal);
        return;
      }
      hideBusy();
      state.time = time;
      check(els.times, b);
      setTimeout(() => go('where'), 320);
    });
    els.times.appendChild(b);
  });

  arrowKeys(els.days);
  arrowKeys(els.times);
}

function pickDay(day, btn) {
  state.day = day;
  check(els.days, btn);
  paintProgress();
  hideBusy();   /* يوم جديد، فرصة جديدة */
  if (els.timesWrap.hidden) {
    els.timesWrap.hidden = false;
    els.timesWrap.style.animation = 'none';
    void els.timesWrap.offsetWidth;
    els.timesWrap.style.animation = '';
  }
  fitWhenStep();
}

/* =========================================================
   الخطوات ٣ و ٤ و ٥ — الأسئلة الصغيرة
   ========================================================= */

Object.keys(CONFIG.questions).forEach((key) => {
  const q = CONFIG.questions[key];
  $(key + '-title').textContent = t(q.title);
  const group = document.querySelector(`[data-options="${key}"]`);
  const next = ORDER[ORDER.indexOf(key) + 1];

  q.items.forEach((item) => {
    const b = chip(item, false);
    b.addEventListener('click', () => {
      state[key] = item;
      check(group, b);
      setTimeout(() => go(next), 320);
    });
    group.appendChild(b);
  });

  arrowKeys(group);
});

/* =========================================================
   الخطوة ٦ — التذكرة
   ========================================================= */

$('pass-title').textContent = t(CONFIG.passTitle);
$('ticket').querySelector('.ticket__admit').textContent = t(CONFIG.admit);

function dateTime() {
  const d = new Date(state.day.date);
  d.setHours(state.time.h, state.time.m, 0, 0);
  return d;
}

function enterPass() {
  const when = dateTime();
  const L = CONFIG.rowLabels;

  const rows = [
    [L.when,  `${fmt.dayLong(when)}، ${fmt.monthDay(when)}`],
    [L.time,  `${t(state.time.label)} · ${fmt.clock(state.time.h, state.time.m)}`],
    [L.where, t(state.where.label)],
    [L.bring, t(state.bring.label)],
    [L.then,  t(state.then.label)]
  ];

  els.ticketRows.textContent = '';
  rows.forEach(([k, v]) => {
    const dt = document.createElement('dt');
    dt.textContent = k;
    const dd = document.createElement('dd');
    dd.textContent = v;
    els.ticketRows.append(dt, dd);
  });

  els.ticketNo.textContent = CONFIG.ticketNoLabel + ' ' + digits(Math.floor(rand(1000, 9999)));

  startCountdown(when);
}

function startCountdown(when) {
  stopCountdown();

  const tick = () => {
    const left = when - new Date();
    if (left <= 0) {
      els.countdown.textContent = CONFIG.startingNow;
      stopCountdown();
      return;
    }
    const s = Math.floor(left / 1000);
    const d = Math.floor(s / 86400);
    const hh = String(Math.floor((s % 86400) / 3600)).padStart(2, '0');
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');

    /* الساعة في عنصر منفصل معزول الاتجاه، وإلا اختلط ترتيبها
       مع النص العربي حولها */
    els.countdown.textContent = '';
    if (d > 0) {
      const dayPart = document.createElement('span');
      dayPart.textContent = daysWord(d);
      els.countdown.appendChild(dayPart);
    }
    const clock = document.createElement('span');
    clock.className = 'cd-clock';
    clock.textContent = digits(`${hh}:${mm}:${ss}`);
    els.countdown.appendChild(clock);
  };

  tick();
  countdownTimer = setInterval(tick, 1000);
}

function stopCountdown() {
  if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
}

/* نصّ المشاركة مبني على شكل التذكرة، فلا يحتاج إلى تصريف */
function shareText() {
  const when = dateTime();
  const L = CONFIG.rowLabels;
  return `${t(CONFIG.eventTitle)} — ${fmt.dayLong(when)}، ${fmt.monthDay(when)}، `
       + `${fmt.clock(state.time.h, state.time.m)}.\n`
       + `${L.where}: ${t(state.where.label)} · ${L.bring}: ${t(state.bring.label)} · `
       + `${L.then}: ${t(state.then.label)}`;
}

$('share').addEventListener('click', async () => {
  const text = shareText();
  try {
    if (navigator.share) {
      await navigator.share({ title: t(CONFIG.eventTitle), text });
      return;
    }
    await navigator.clipboard.writeText(text);
    toast(CONFIG.toastCopied);
  } catch (err) {
    if (err && err.name === 'AbortError') return;   // أُغلقت نافذة المشاركة
    toast(CONFIG.toastShareFail + ' ' + text);
  }
});

$('to-calendar').addEventListener('click', () => go('cal'));

/* =========================================================
   الخطوة ٧ — إلى التقويم
   ========================================================= */

$('step-cal').querySelector('.eyebrow').textContent = CONFIG.calEyebrow;

function enterCal() {
  const when = dateTime();
  els.calTitle.textContent = fmt.monthYear(when);

  els.cal.textContent = '';

  /* نلفّ أسماء الأيام لتبدأ من اليوم المضبوط في CONFIG.weekStart */
  const dow = [];
  for (let i = 0; i < 7; i++) dow.push(CONFIG.calDow[(CONFIG.weekStart + i) % 7]);

  dow.forEach((d) => {
    const cell = document.createElement('div');
    cell.className = 'cal__dow';
    cell.setAttribute('aria-hidden', 'true');
    cell.textContent = d;
    els.cal.appendChild(cell);
  });

  const first = new Date(when.getFullYear(), when.getMonth(), 1);
  const lead = (first.getDay() - CONFIG.weekStart + 7) % 7;
  const days = new Date(when.getFullYear(), when.getMonth() + 1, 0).getDate();

  for (let i = 0; i < lead; i++) {
    const gap = document.createElement('div');
    gap.className = 'cal__cell cal__cell--empty';
    gap.style.setProperty('--row', '0');
    els.cal.appendChild(gap);
  }

  for (let n = 1; n <= days; n++) {
    const cell = document.createElement('div');
    cell.className = 'cal__cell' + (n === when.getDate() ? ' cal__cell--pick' : '');
    cell.style.setProperty('--row', String(Math.floor((lead + n - 1) / 7)));
    cell.textContent = digits(n);
    els.cal.appendChild(cell);
  }

  els.calLine.textContent = '';
  els.calLine.append(document.createTextNode(CONFIG.calLead));
  const strong = document.createElement('b');
  strong.textContent = `${fmt.dayLong(when)}، ${fmt.monthDay(when)}`;
  els.calLine.appendChild(strong);
  els.calLine.append(
    document.createTextNode(`، ${fmt.clock(state.time.h, state.time.m)}.`),
    document.createElement('br'),
    document.createTextNode(t(CONFIG.calClosing))
  );
}

/* ---------- ملف .ics حقيقي، ليصل إلى تقويم حقيقي ---------- */

/* هذه الدالة تستخدم الأرقام اللاتينية دائمًا — صيغة الملف تفرض ذلك،
   ولا علاقة لها بإعداد CONFIG.numerals */
function icsStamp(d) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`
       + `T${p(d.getHours())}${p(d.getMinutes())}00`;
}

function icsEscape(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/[,;]/g, (m) => '\\' + m).replace(/\n/g, '\\n');
}

function downloadIcs() {
  const start = dateTime();
  /* لا يمتدّ الحدث بعد نهاية النافذة — قلت إنك متاح حتى العاشرة */
  const cap = windowEnd(start);
  let end = new Date(start.getTime() + CONFIG.eventHours * 3600 * 1000);
  if (end > cap) end = cap;
  const utc = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ask-me-out-ar//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:' + Math.random().toString(36).slice(2) + '@ask-me-out',
    'DTSTAMP:' + utc,
    'DTSTART:' + icsStamp(start),
    'DTEND:' + icsStamp(end),
    'SUMMARY:' + icsEscape(t(CONFIG.eventTitle) + ' — ' + t(state.where.label)),
    'DESCRIPTION:' + icsEscape(shareText()),
    'LOCATION:' + icsEscape(t(state.where.label)),
    'END:VEVENT',
    'END:VCALENDAR'
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'date.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

$('finish').addEventListener('click', () => {
  downloadIcs();
  burst($('finish'));
  toast(`${t(CONFIG.toastSaved)} ${fmt.dayLong(dateTime())}.`);
});

$('restart').addEventListener('click', () => {
  state.dodges = 0;
  state.day = state.time = state.where = state.bring = state.then = null;

  els.no.className = 'btn btn--no';
  els.no.textContent = t(CONFIG.noLines[0]);
  els.no.style.cssText = '';
  els.yes.style.removeProperty('--grow');

  els.timesWrap.hidden = true;
  hideBusy();
  [els.days, els.times, ...document.querySelectorAll('[data-options]')]
    .forEach((grp) => check(grp, null));

  go('ask');
});

/* ---------- القلوب المتصاعدة ---------- */

(function fillSky() {
  if (calm) return;
  const sky = $('hearts');
  for (let i = 0; i < 16; i++) {
    const size = Math.round(rand(9, 26));
    const h = heartSvg(size);
    h.style.left = rand(1, 96) + 'vw';
    h.style.animationDuration = rand(15, 30) + 's';
    h.style.animationDelay = -rand(0, 30) + 's';
    h.style.fill = ['#ff4f96', '#ff85b8', '#ffb3d1'][i % 3];
    sky.appendChild(h);
  }
})();

/* ---------- التوصيل ---------- */

els.back.addEventListener('click', goBack);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && BACK_ON.includes(state.step)) goBack();
});

paintProgress();
