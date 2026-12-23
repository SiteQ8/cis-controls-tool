// The 18 CIS Controls of version 8.1. groups counts the safeguards that IG1, IG2 and IG3 each introduce,
// effort is an estimate of the author.
const controls = [
  {
    id: 1, groups: [2, 2, 1], effort: 'medium',
    en: { title: 'Inventory and Control of Enterprise Assets', text: 'Actively manage (inventory, track, and correct) all enterprise assets (end-user devices, including portable and mobile; network devices; non-computing/IoT devices; and servers) connected to the infrastructure physically, virtually, remotely, and those within cloud environments, to accurately know the totality of assets that need to be monitored and protected within the enterprise.' },
    ar: { title: 'جرد أصول المؤسسة ومراقبتها', text: 'تدير المؤسسة كل أصولها بالجرد والتتبع والتصحيح، من أجهزة المستخدمين وأجهزة الشبكة وإنترنت الأشياء إلى الخوادم، سواء اتصلت ببنيتها التحتية ماديا أو افتراضيا أو عن بعد أو كانت في السحابة، لتعرف بدقة ما عليها أن تراقبه وتحميه.' }
  },
  {
    id: 2, groups: [3, 3, 1], effort: 'medium',
    en: { title: 'Inventory and Control of Software Assets', text: 'Actively manage (inventory, track, and correct) all software (operating systems and applications) on the network so that only authorized software is installed and can execute, and that unauthorized and unmanaged software is found and prevented from installation or execution.' },
    ar: { title: 'جرد الأصول البرمجية ومراقبتها', text: 'تدير المؤسسة كل البرمجيات بالجرد والتتبع والتصحيح، من أنظمة التشغيل إلى التطبيقات، فلا يثبت ولا يعمل منها إلا المصرح به، ويكتشف غيره ويمنع تثبيته وتشغيله.' }
  },
  {
    id: 3, groups: [6, 6, 2], effort: 'high',
    en: { title: 'Data Protection', text: 'Develop processes and technical controls to identify, classify, securely handle, retain, and dispose of data.' },
    ar: { title: 'حماية البيانات', text: 'تضع المؤسسة إجراءات وضوابط تقنية لتحديد البيانات وتصنيفها والتعامل معها بأمان والاحتفاظ بها والتخلص منها.' }
  },
  {
    id: 4, groups: [7, 4, 1], effort: 'high',
    en: { title: 'Secure Configuration of Enterprise Assets and Software', text: 'Establish and maintain the secure configuration of enterprise assets (end-user devices, including portable and mobile; network devices; non-computing/IoT devices; and servers) and software (operating systems and applications).' },
    ar: { title: 'التهيئة الآمنة للأصول والبرمجيات', text: 'تضع المؤسسة تهيئة آمنة لأصولها وبرمجياتها وتحافظ عليها، من أجهزة المستخدمين وأجهزة الشبكة وإنترنت الأشياء والخوادم إلى أنظمة التشغيل والتطبيقات.' }
  },
  {
    id: 5, groups: [4, 2, 0], effort: 'medium',
    en: { title: 'Account Management', text: 'Use processes and tools to assign and manage authorization to credentials for user accounts, including administrator accounts, as well as service accounts, to enterprise assets and software.' },
    ar: { title: 'إدارة الحسابات', text: 'تمنح المؤسسة صلاحيات الحسابات على أصولها وبرمجياتها وتديرها بإجراءات وأدوات محددة، ومنها حسابات مديري الأنظمة وحسابات الخدمات.' }
  },
  {
    id: 6, groups: [5, 2, 1], effort: 'medium',
    en: { title: 'Access Control Management', text: 'Use processes and tools to create, assign, manage, and revoke access credentials and privileges for user, administrator, and service accounts for enterprise assets and software.' },
    ar: { title: 'إدارة التحكم في الوصول', text: 'تنشئ المؤسسة بيانات الدخول والصلاحيات على أصولها وبرمجياتها وتمنحها وتديرها وتلغيها لحسابات المستخدمين ومديري الأنظمة والخدمات.' }
  },
  {
    id: 7, groups: [4, 3, 0], effort: 'high',
    en: { title: 'Continuous Vulnerability Management', text: 'Develop a plan to continuously assess and track vulnerabilities on all enterprise assets within the enterprise\'s infrastructure, in order to remediate, and minimize, the window of opportunity for attackers.' },
    ar: { title: 'الإدارة المستمرة للثغرات', text: 'تضع المؤسسة خطة لتقييم الثغرات ومتابعتها باستمرار في كل أصولها، لتعالجها وتقصر الوقت المتاح للمهاجم.' }
  },
  {
    id: 8, groups: [3, 8, 1], effort: 'high',
    en: { title: 'Audit Log Management', text: 'Collect, alert, review, and retain audit logs of events that could help detect, understand, or recover from an attack.' },
    ar: { title: 'إدارة سجلات التدقيق', text: 'تجمع المؤسسة سجلات الأحداث وتنبه عليها وتراجعها وتحتفظ بها، فتعينها على كشف الهجوم أو فهمه أو التعافي منه.' }
  },
  {
    id: 9, groups: [2, 4, 1], effort: 'medium',
    en: { title: 'Email and Web Browser Protections', text: 'Improve protections and detections of threats from email and web vectors, as these are opportunities for attackers to manipulate human behavior through direct engagement.' },
    ar: { title: 'حماية البريد الإلكتروني ومتصفح الويب', text: 'تحسن المؤسسة الحماية من تهديدات البريد والويب وكشفها، لأن المهاجم يخاطب الناس منهما مباشرة ويؤثر في سلوكهم.' }
  },
  {
    id: 10, groups: [3, 4, 0], effort: 'medium',
    en: { title: 'Malware Defenses', text: 'Prevent or control the installation, spread, and execution of malicious applications, code, or scripts on enterprise assets.' },
    ar: { title: 'الحماية من البرمجيات الخبيثة', text: 'تمنع المؤسسة تثبيت التطبيقات والشيفرات الخبيثة وانتشارها وتشغيلها على أصولها، أو تحد منها.' }
  },
  {
    id: 11, groups: [4, 1, 0], effort: 'medium',
    en: { title: 'Data Recovery', text: 'Establish and maintain data recovery practices sufficient to restore in-scope enterprise assets to a pre-incident and trusted state.' },
    ar: { title: 'استعادة البيانات', text: 'تضع المؤسسة ممارسات لاستعادة البيانات تكفي لإعادة أصولها إلى حالة موثوقة سابقة للحادثة.' }
  },
  {
    id: 12, groups: [1, 6, 1], effort: 'high',
    en: { title: 'Network Infrastructure Management', text: 'Establish, implement, and actively manage (track, report, correct) network devices, in order to prevent attackers from exploiting vulnerable network services and access points.' },
    ar: { title: 'إدارة البنية التحتية للشبكة', text: 'تدير المؤسسة أجهزة الشبكة بالتتبع والإبلاغ والتصحيح، لتمنع المهاجم من استغلال الضعيف من خدمات الشبكة ونقاط الوصول.' }
  },
  {
    id: 13, groups: [0, 6, 5], effort: 'high',
    en: { title: 'Network Monitoring and Defense', text: 'Operate processes and tooling to establish and maintain comprehensive network monitoring and defense against security threats across the enterprise\'s network infrastructure and user base.' },
    ar: { title: 'مراقبة الشبكة والدفاع عنها', text: 'تشغل المؤسسة إجراءات وأدوات لمراقبة الشبكة والدفاع عنها من التهديدات، في بنيتها التحتية ولدى مستخدميها.' }
  },
  {
    id: 14, groups: [8, 1, 0], effort: 'low',
    en: { title: 'Security Awareness and Skills Training', text: 'Establish and maintain a security awareness program to influence behavior among the workforce to be security conscious and properly skilled to reduce cybersecurity risks to the enterprise.' },
    ar: { title: 'التوعية الأمنية والتدريب على المهارات', text: 'تضع المؤسسة برنامجا للتوعية الأمنية يؤثر في سلوك العاملين ويكسبهم المهارات، فتقل المخاطر السيبرانية عليها.' }
  },
  {
    id: 15, groups: [1, 3, 3], effort: 'medium',
    en: { title: 'Service Provider Management', text: 'Develop a process to evaluate service providers who hold sensitive data, or are responsible for an enterprise\'s critical IT platforms or processes, to ensure these providers are protecting those platforms and data appropriately.' },
    ar: { title: 'إدارة مقدمي الخدمات', text: 'تضع المؤسسة إجراء لتقييم مقدمي الخدمات الذين يحتفظون ببيانات حساسة أو يشغلون منصات وعمليات حيوية لها، لتتأكد من أنهم يحمونها كما يجب.' }
  },
  {
    id: 16, groups: [0, 11, 3], effort: 'high',
    en: { title: 'Application Software Security', text: 'Manage the security life cycle of in-house developed, hosted, or acquired software to prevent, detect, and remediate security weaknesses before they can impact the enterprise.' },
    ar: { title: 'أمن برمجيات التطبيقات', text: 'تدير المؤسسة أمن البرمجيات في كل مراحلها، ما طورته وما تستضيفه وما اشترته، فتمنع مواطن الضعف وتكشفها وتعالجها قبل أن تضر بها.' }
  },
  {
    id: 17, groups: [3, 5, 1], effort: 'medium',
    en: { title: 'Incident Response Management', text: 'Establish a program to develop and maintain an incident response capability (e.g., policies, plans, procedures, defined roles, training, and communications) to prepare, detect, and quickly respond to an attack.' },
    ar: { title: 'إدارة الاستجابة للحوادث', text: 'تنشئ المؤسسة برنامجا للاستجابة للحوادث بسياساته وخططه وإجراءاته وأدواره وتدريبه واتصالاته، تستعد به للهجوم وتكشفه وتستجيب له بسرعة.' }
  },
  {
    id: 18, groups: [0, 3, 2], effort: 'high',
    en: { title: 'Penetration Testing', text: 'Test the effectiveness and resiliency of enterprise assets through identifying and exploiting weaknesses in controls (people, processes, and technology), and simulating the objectives and actions of an attacker.' },
    ar: { title: 'اختبار الاختراق', text: 'تختبر المؤسسة صمود أصولها، فتبحث عن مواطن الضعف في ضوابطها من ناس وإجراءات وتقنية وتستغلها، وتحاكي أهداف المهاجم وأفعاله.' }
  }
];

// The controls each sector does well to begin with, in the view of the author
const sectors = {
  financial: { ar: 'القطاع المالي', en: 'Financial services', first: [1, 3, 5, 6, 8, 17] },
  healthcare: { ar: 'القطاع الصحي', en: 'Healthcare', first: [3, 6, 8, 11, 14, 17] },
  government: { ar: 'الجهات الحكومية', en: 'Government', first: [1, 2, 3, 6, 8, 13] },
  energy: { ar: 'الطاقة والمرافق', en: 'Energy and utilities', first: [1, 4, 7, 12, 13, 17] },
  telecom: { ar: 'الاتصالات', en: 'Telecommunications', first: [1, 7, 12, 13, 17, 18] },
  manufacturing: { ar: 'الصناعة', en: 'Manufacturing', first: [1, 4, 7, 10, 12, 17] },
  retail: { ar: 'التجزئة والمتاجر الإلكترونية', en: 'Retail and online shops', first: [3, 5, 6, 9, 10, 14] },
  other: { ar: 'قطاع آخر', en: 'Another sector', first: [1, 2, 3, 5, 6, 7] }
};

const states = [
  [0, 'لم يبدأ', 'Not started'],
  [25, 'في التخطيط', 'Planned'],
  [50, 'قيد التنفيذ', 'In progress'],
  [75, 'مطبق جزئيا', 'Partly in place'],
  [100, 'مطبق بالكامل', 'Fully in place']
];
const efforts = { low: ['قليل', 'Low'], medium: ['متوسط', 'Medium'], high: ['كبير', 'High'] };

let lang = 'en';
let work = { profile: null, controlStatuses: {}, assessmentDate: null };

const $ = (id) => document.getElementById(id);
const say = (ar, en) => (lang === 'ar' ? ar : en);
const safe = (text) => String(text ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const day = (date) => date.toLocaleDateString(say('ar-KW-u-nu-latn', 'en-GB'), { day: 'numeric', month: say('long', 'short'), year: 'numeric' });
const stateOf = (id) => work.controlStatuses[id]?.status || 0;
const wordFor = (value) => { const s = states.find((x) => x[0] === value) || states[0]; return say(s[1], s[2]); };

// 2 إجراءان, 5 إجراءات, 12 إجراء, 105 إجراءات
function safeguards(n) {
  if (lang === 'en') return n === 1 ? '1 safeguard' : `${n} safeguards`;
  if (n === 1) return 'إجراء واحد';
  if (n === 2) return 'إجراءان';
  return n % 100 > 2 && n % 100 < 11 ? `${n} إجراءات` : `${n} إجراء`;
}

const target = () => Number(work.profile?.targetIG || 2);
const inScope = (control, group) => control.groups.slice(0, group).reduce((a, n) => a + n, 0);
const firstOnes = () => sectors[work.profile?.sector]?.first || [];

/* ---------- the plan ---------- */
// What is already in place is counted from IG1 upwards, so the safeguards that remain are the later ones.
function remaining(control, group, percent) {
  let done = Math.round(inScope(control, group) * percent / 100);
  return control.groups.map((n, i) => {
    if (i >= group) return 0;
    const here = Math.min(n, done);
    done -= here;
    return n - here;
  });
}

function makePlan({ first, group, start, months, percent }) {
  const order = { low: 0, medium: 1, high: 2 };
  const left = controls.map((control) => ({ control, left: remaining(control, group, percent(control.id)) }));
  const take = (g, test) => left.filter((x) => x.left[g] && test(x.control)).map((x) => ({ control: x.control, n: x.left[g] })).sort((a, b) => order[a.control.effort] - order[b.control.effort] || a.control.id - b.control.id);
  const isFirst = (c) => first.includes(c.id);
  const phases = [
    { ar: 'إجراءات المجموعة الأولى في أولويات القطاع', en: 'IG1 in the controls the sector puts first', items: take(0, isFirst) },
    { ar: first.length ? 'إجراءات المجموعة الأولى في بقية الضوابط' : 'إجراءات المجموعة الأولى', en: first.length ? 'IG1 in the other controls' : 'IG1 in every control', items: take(0, (c) => !isFirst(c)) },
    { ar: 'ما تضيفه المجموعة الثانية', en: 'What IG2 adds', items: take(1, () => true) },
    { ar: 'ما تضيفه المجموعة الثالثة', en: 'What IG3 adds', items: take(2, () => true) }
  ].map((p, i) => ({ ...p, tone: i + 1, n: p.items.reduce((a, x) => a + x.n, 0) })).filter((p) => p.n);

  const end = new Date(start);
  end.setMonth(end.getMonth() + months);
  if (end.getDate() !== start.getDate()) end.setDate(0);   // three months from 30 November is the end of February, not 2 March
  const total = phases.reduce((a, p) => a + p.n, 0);
  let before = 0;
  phases.forEach((p) => {
    p.from = before / total;
    before += p.n;
    p.to = before / total;
    p.start = new Date(start.getTime() + (end - start) * p.from);
    p.end = new Date(start.getTime() + (end - start) * p.to);
  });
  return { phases, total, start, end };
}

function drawPlan(plan, withControls = true) {
  if (!plan.phases.length) return `<p>${say('الضوابط في هذه المجموعة مطبقة بالكامل، فلم يبق ما يخطط له.', 'Every control in this group is fully in place, so nothing is left to plan.')}</p>`;
  return `<ol class="plan">${plan.phases.map((p, i) => `<li>
      <div class="what"><b>${i + 1}. ${say(p.ar, p.en)}</b><span>${safeguards(p.n)}</span></div>
      <div class="lane"><i class="t${p.tone}" style="inset-inline-start:${(p.from * 100).toFixed(2)}%;width:${((p.to - p.from) * 100).toFixed(2)}%"></i></div>
      <p class="when">${say(`من ${day(p.start)} إلى ${day(p.end)}`, `${day(p.start)} to ${day(p.end)}`)}</p>
      ${withControls ? `<ul>${p.items.map((x) => `<li>${x.control.id}. ${x.control[lang].title} <span>${x.n}</span></li>`).join('')}</ul>` : ''}
    </li>`).join('')}</ol>`;
}

function currentPlan() {
  const start = $('startDate').value ? new Date(`${$('startDate').value}T00:00`) : new Date();
  return makePlan({ first: firstOnes(), group: target(), start, months: Number($('duration').value), percent: stateOf });
}

/* ---------- the gaps ---------- */
function score() {
  const scope = controls.filter((c) => inScope(c, target()));
  return Math.round(scope.reduce((a, c) => a + stateOf(c.id), 0) / scope.length);
}

function showScore() {
  const first = firstOnes();
  const open = first.filter((id) => stateOf(id) < 100).length;
  $('igScore').textContent = `${score()}%`;
  $('scoreText').textContent = say(`متوسط الضوابط التي تطلبها المجموعة ${['الأولى', 'الثانية', 'الثالثة'][target() - 1]}`, `the average of the controls that IG${target()} asks for`);
  let line = say(`أولويات القطاع التي لم تكتمل: ${open} من ${first.length}`, `${open} of the ${first.length} controls your sector puts first ${open === 1 ? 'is' : 'are'} not finished`);
  if (!open) line = say('اكتملت أولويات القطاع كلها', 'The controls your sector puts first are all finished');
  if (!first.length) line = say('اختر القطاع في صفحة المؤسسة لتظهر أولوياته', 'Choose a sector on the organization page to see its priorities');
  $('priorityText').textContent = line;
}

function showControls() {
  const filter = $('statusFilter').value;
  const first = firstOnes();
  const shown = controls.filter((c) => inScope(c, target()) && (filter === 'all' || (filter === 'first' ? first.includes(c.id) : stateOf(c.id) < 100)));
  $('controlsList').innerHTML = shown.map((c) => {
    const s = stateOf(c.id);
    return `<div class="row" data-id="${c.id}">
      <span class="no">${c.id}</span>
      <div class="who"><b>${c[lang].title}</b><span>${safeguards(inScope(c, target()))}${first.includes(c.id) ? say('، من أولويات القطاع', ', a priority of the sector') : ''}</span></div>
      <span class="bar"><i style="transform:scaleX(${s / 100})"></i></span>
      <select aria-label="${say('حالة الضابط', 'State of control')} ${c.id}">${states.map(([v, ar, en]) => `<option value="${v}"${v === s ? ' selected' : ''}>${say(ar, en)}</option>`).join('')}</select>
      <details${work.controlStatuses[c.id]?.notes ? ' open' : ''}><summary>${say('النص والملاحظات', 'Text and notes')}</summary>
        <p>${c[lang].text}</p>
        <label>${say('ملاحظاتك', 'Your notes')}<textarea rows="2">${safe(work.controlStatuses[c.id]?.notes)}</textarea></label>
      </details>
    </div>`;
  }).join('') || `<p class="sheet">${say('لا يوجد ضابط بهذه الصفة.', 'No control fits this filter.')}</p>`;
  showScore();
}

function change(id, field, value) {
  work.controlStatuses[id] = { status: 0, notes: '', ...work.controlStatuses[id], [field]: value };
}

/* ---------- the report ---------- */
function showReport() {
  const plan = currentPlan();
  const first = firstOnes();
  const p = work.profile;
  const scope = controls.filter((c) => inScope(c, target()));
  const heads = [say('الضابط', 'Control'), say('الحالة', 'State'), say('الأولوية', 'Priority'), say('الجهد المقدر', 'Estimated effort'), say('ملاحظات', 'Notes')];
  const cell = (i, text) => `<td data-label="${heads[i]}">${text}</td>`;
  $('reportBody').innerHTML = `
    <h3>${safe(p?.name) || say('المؤسسة', 'The organization')}</h3>
    <dl class="facts">
      <div><dt>${say('القطاع', 'Sector')}</dt><dd>${p ? sectors[p.sector]?.[lang] || '' : say('لم يحدد', 'Not set')}</dd></div>
      <div><dt>${say('المجموعة المستهدفة', 'Target group')}</dt><dd>${say(`${['الأولى', 'الثانية', 'الثالثة'][target() - 1]} (IG${target()})`, `IG${target()}`)}</dd></div>
      <div><dt>${say('تاريخ التقييم', 'Assessed on')}</dt><dd>${day(work.assessmentDate ? new Date(work.assessmentDate) : new Date())}</dd></div>
      <div><dt>${say('النتيجة', 'Score')}</dt><dd>${score()}%</dd></div>
      <div><dt>${say('إجراءات لم تطبق بعد', 'Safeguards still missing')}</dt><dd>${plan.total}</dd></div>
    </dl>
    <h3>${say('الخطة', 'The plan')}</h3>
    ${drawPlan(plan, false)}
    <h3>${say('ضوابط CIS، الإصدار 8.1', 'The CIS Controls, version 8.1')}</h3>
    <table>
      <thead><tr>${heads.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
      <tbody>${scope.map((c) => `<tr><th scope="row">${c.id}. ${c[lang].title}</th>${cell(1, wordFor(stateOf(c.id)))}${cell(2, first.includes(c.id) ? say('أولى', 'First') : '')}${cell(3, say(...efforts[c.effort]))}${cell(4, safe(work.controlStatuses[c.id]?.notes))}</tr>`).join('')}</tbody>
    </table>`;
}

function download(text, type, name) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
// The date where the visitor is. In UTC it would still be yesterday in Kuwait until three in the morning
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-'); };

function saveFile() {
  download(JSON.stringify({ ...work, roadmapConfig: { startDate: $('startDate').value, duration: Number($('duration').value) } }, null, 2), 'application/json', `cis-roadmap-${today()}.json`);
}

function saveTable() {
  // A note that starts with one of these signs would run as a formula in a spreadsheet
  const cell = (x) => `"${String(x ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  const lines = [[say('رقم الضابط', 'Control'), say('اسمه', 'Name'), say('الحالة', 'State'), '%', say('الأولوية', 'Priority'), say('الجهد المقدر', 'Estimated effort'), say('ملاحظات', 'Notes')]]
    .concat(controls.filter((c) => inScope(c, target())).map((c) => [c.id, c[lang].title, wordFor(stateOf(c.id)), stateOf(c.id), firstOnes().includes(c.id) ? say('أولى', 'First') : '', say(...efforts[c.effort]), work.controlStatuses[c.id]?.notes]));
  download('\ufeff' + lines.map((l) => l.map(cell).join(',')).join('\r\n'), 'text/csv', `cis-roadmap-${today()}.csv`);
}

function openFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const kept = {};
      Object.entries(data.controlStatuses || {}).forEach(([id, s]) => {
        if (controls[id - 1]) kept[id] = { status: states.some((x) => x[0] === s.status) ? s.status : 0, notes: String(s.notes || '') };
      });
      const p = data.profile;
      work = { controlStatuses: kept, assessmentDate: data.assessmentDate || null, profile: p ? { name: String(p.name || ''), sector: sectors[p.sector] ? p.sector : 'other', targetIG: Number(String(p.targetIG).replace(/\D/g, '')) || 2 } : null };
      if (data.roadmapConfig?.startDate) $('startDate').value = data.roadmapConfig.startDate;
      if (data.roadmapConfig?.duration) $('duration').value = data.roadmapConfig.duration;
      fillProfile();
      openView('gaps');
      toast(say('عاد عملك المحفوظ', 'Your saved work is back'));
    } catch (e) {
      toast(say('تعذرت قراءة الملف، فاختر ملفا حفظته من هذه الأداة', 'The file could not be read. Choose one saved from this tool'));
    }
  };
  reader.readAsText(file);
}

function fillProfile() {
  $('orgName').value = work.profile?.name || '';
  $('sector').value = work.profile?.sector || '';
  $('targetIG').value = String(target());
}

function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $('toast').classList.remove('show'), 3500);
}

/* ---------- views and language ---------- */
const draw = {
  start: () => { $('examplePlan').innerHTML = drawPlan(makePlan({ first: sectors.financial.first, group: 2, start: new Date(), months: 12, percent: () => 0 })); },
  profile: () => {},
  gaps: showControls,
  roadmap: () => { $('roadmapPlan').innerHTML = drawPlan(currentPlan()); },
  report: showReport
};
let view = 'start';

function openView(name) {
  view = name;
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === name));
  document.querySelectorAll('.tab').forEach((t) => { if (t.dataset.view === name) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); });
  draw[name]();
  scrollTo(0, 0);
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = say('rtl', 'ltr');
  document.title = say('أداة خارطة طريق ضوابط CIS: من الفجوات إلى خطة بتواريخ', 'CIS Controls Roadmap Tool: from the gaps to a dated plan');
  $('languageToggle').textContent = say('English', 'العربية');
  $('languageToggle').lang = say('en', 'ar');
  document.querySelectorAll('option[data-ar]').forEach((o) => { o.textContent = o.dataset[lang]; });
  draw[view]();
}

/* ---------- wiring ---------- */
document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-view]');
  if (go) { openView(go.dataset.view); return; }
  if (e.target.closest('[data-import]')) $('importFile').click();
});
$('languageToggle').addEventListener('click', () => setLanguage(say('en', 'ar')));
$('profileForm').addEventListener('submit', (e) => {
  e.preventDefault();
  work.profile = { name: $('orgName').value, sector: $('sector').value, targetIG: Number($('targetIG').value) };
  work.assessmentDate = new Date().toISOString();
  openView('gaps');
});
$('statusFilter').addEventListener('change', showControls);
$('controlsList').addEventListener('change', (e) => {
  const row = e.target.closest('.row');
  if (e.target.matches('textarea')) { change(row.dataset.id, 'notes', e.target.value); return; }
  change(row.dataset.id, 'status', Number(e.target.value));
  row.querySelector('.bar i').style.transform = `scaleX(${stateOf(row.dataset.id) / 100})`;
  showScore();
});
['startDate', 'duration'].forEach((id) => $(id).addEventListener('change', draw.roadmap));
$('printReportBtn').addEventListener('click', () => print());
$('exportExcelBtn').addEventListener('click', saveTable);
$('exportJSONBtn').addEventListener('click', saveFile);
$('importFile').addEventListener('change', (e) => { if (e.target.files[0]) openFile(e.target.files[0]); e.target.value = ''; });
$('clearDataBtn').addEventListener('click', () => {
  if (!confirm(say('هل تمسح المؤسسة وحالات الضوابط وملاحظاتها؟', 'Clear the organization, the states and the notes?'))) return;
  work = { profile: null, controlStatuses: {}, assessmentDate: null };
  fillProfile();
  openView('start');
});

$('startDate').value = today();
setLanguage(new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'en');
