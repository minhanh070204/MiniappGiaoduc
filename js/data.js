// ============================================================
// MOCK DATA – EduCRM System
// ============================================================

const SOURCES = ['Facebook', 'Zalo', 'MiniApp', 'Website', 'Quiz', 'Minigame'];
const COURSES = ['Công nghệ thông tin', 'Quản trị kinh doanh', 'Ngôn ngữ Anh', 'Kỹ thuật phần mềm', 'Marketing số'];
const AREAS = ['Hà Nội', 'TP.HCM', 'Đà Nẵng', 'Thanh Hóa', 'Nghệ An', 'Hải Phòng'];
const CLASSES = ['10', '11', '12'];
const SCHOOLS = ['THPT Chuyên Lam Sơn', 'THPT Lê Hồng Phong', 'THPT Chu Văn An', 'THPT Trần Phú', 'THPT Quốc Học'];
const HOBBIES = ['Chơi game', 'Đọc tự truyện', 'Đá bóng', 'Vẽ tranh', 'Âm nhạc', 'Lập trình'];
const STRENGTHS = ['Giải thuật', 'Tư duy logic', 'Ngoại ngữ (IELTS 7.5)', 'Sáng tạo', 'Kỹ năng mềm'];
const CAREERS = ['Kỹ sư phần mềm', 'Kỹ sư CNTT / Dữ liệu', 'Marketer số', 'Nhà quản lý', 'Nghiên cứu viên'];

function rnd(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function rndInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function rndBool(p = 0.5) { return Math.random() < p; }

function generateId() { return 'ID' + String(rndInt(10000, 99999)); }

function generateLead(stage, idx) {
  const firstName = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan'][idx % 7];
  const midName = ['Văn', 'Thị', 'Đức', 'Minh', 'Ngọc', 'Thanh', 'Hải'][rndInt(0,6)];
  const lastName = ['An', 'Bình', 'Cường', 'Dung', 'Giang', 'Hùng', 'Lan', 'Mai', 'Nam', 'Oanh', 'Phong', 'Quân', 'Sơn', 'Thư', 'Uyên', 'Vân', 'Xuân', 'Yến'][rndInt(0,17)];
  const name = `${firstName} ${midName} ${lastName}`;
  const parentName = `${rnd(['Phụ huynh Nguyễn', 'PH Trần', 'PH Lê', 'PH Phạm'])} ${lastName}`;
  const phone = '09' + rndInt(10000000, 99999999);
  const email = `${lastName.toLowerCase()}${rndInt(100,999)}@gmail.com`;
  const interest = rnd(['A', 'B', 'C']);
  const scoreMap = { A: rndInt(70, 100), B: rndInt(40, 69), C: rndInt(10, 39) };
  const source = rnd(SOURCES);
  const course = rnd(COURSES);
  const playedMinigame = rndBool(0.6);
  const doneQuiz = rndBool(0.5);
  const chatted = rndBool(0.65);
  const registered = ['Đăng ký', 'Hoàn tất', 'Nhập học'].includes(stage);
  const visits = rndInt(1, 25);
  const facebook = rndInt(20, 60);
  const zalo = rndInt(15, 40);
  const miniapp = 100 - facebook - zalo + rndInt(-10, 10);
  const recency = rndInt(1, 90);
  const frequency = rndInt(1, 30);
  const engagementValue = rndInt(10, 100);
  const rfm = recency < 15 && frequency > 10 && engagementValue > 70 ? 'Champions' :
               recency < 30 && frequency > 5 ? 'Loyal' :
               recency > 60 ? 'AtRisk' : 'Promising';

  let leadScore = 0;
  if (doneQuiz) leadScore += 20;
  if (playedMinigame) leadScore += 15;
  if (chatted) leadScore += 20;
  leadScore += Math.min(visits * 3, 20);
  if (registered) leadScore += 25;
  if (interest === 'A') leadScore += 20;
  else if (interest === 'B') leadScore += 10;
  leadScore = Math.min(leadScore, 100);
  const scoreLabel = leadScore >= 70 ? 'Nóng' : leadScore >= 40 ? 'Ấm' : 'Lạnh';

  const createdDate = new Date(Date.now() - rndInt(0, 30) * 86400000);

  return {
    id: generateId(),
    idx,
    stage,
    name,
    parentName,
    phone,
    email,
    school: rnd(SCHOOLS),
    class: `Lớp ${rnd(CLASSES)}`,
    area: rnd(AREAS),
    source,
    interest,
    course,
    interestScore: scoreMap[interest],
    playedMinigame,
    doneQuiz,
    chatted,
    registered,
    visits,
    timeline: generateTimeline(stage),
    facebook,
    zalo,
    miniapp: Math.max(5, miniapp),
    recency,
    frequency,
    engagementValue,
    rfm,
    leadScore,
    scoreLabel,
    hobby: rnd(HOBBIES) + ', ' + rnd(HOBBIES),
    strength: rnd(STRENGTHS),
    career: rnd(CAREERS),
    voucherCount: rndInt(0, 15),
    fbMessages: rndInt(0, 25),
    totalChannels: rndInt(1, 4),
    totalActions: rndInt(3, 40),
    createdAt: createdDate.toLocaleDateString('vi-VN'),
    assignee: rnd(['Sale 1', 'Sale 2', 'Sale 3', 'Sale 4', 'Sale 5']),
    campaign: rnd(['Tháng 3/2026', 'Tháng 2/2026', 'Q1/2026', 'Retargeting']),
    notes: '',
    prize: null,
    quizResult: null,
  };
}

function generateTimeline(stage) {
  const steps = [
    { label: 'Điền form nhận tư vấn', icon: '📝', time: '14:00 Hôm nay', done: true },
    { label: 'Chuyên viên đã tư vấn', icon: '📞', sub: '(Zalo Call)', time: '15:30 Hôm nay', done: ['Quan tâm','Đang tư vấn','Đăng ký','Hoàn tất','Nhập học'].includes(stage) },
    { label: 'Phụ huynh nộp hồ sơ', icon: '📂', sub: '(Online)', time: 'Vừa xong', done: ['Đăng ký','Hoàn tất','Nhập học'].includes(stage) },
    { label: 'Xác nhận nhập học', icon: '✅', time: 'Đang chờ duyệt', done: ['Hoàn tất','Nhập học'].includes(stage) },
  ];
  return steps;
}

// Generate leads for each stage
const STAGES = ['Lead mới', 'Quan tâm', 'Đang tư vấn', 'Đăng ký', 'Hoàn tất', 'Nhập học'];
const STAGE_COLORS = {
  'Lead mới': '#64748b',
  'Quan tâm': '#22c55e',
  'Đang tư vấn': '#f59e0b',
  'Đăng ký': '#3b82f6',
  'Hoàn tất': '#8b5cf6',
  'Nhập học': '#06b6d4',
};
const STAGE_COUNTS = {
  'Lead mới': 6, 'Quan tâm': 8, 'Đang tư vấn': 5,
  'Đăng ký': 4, 'Hoàn tất': 3, 'Nhập học': 2
};

let DB = { leads: [], interactions: [], quizResults: [], minigameEntries: [], campaigns: [] };

// Initialize DB
function initDB() {
  let idx = 0;
  STAGES.forEach(stage => {
    const count = STAGE_COUNTS[stage];
    for (let i = 0; i < count; i++) {
      DB.leads.push(generateLead(stage, idx++));
    }
  });

  // Interactions
  for (let i = 0; i < 50; i++) {
    DB.interactions.push({
      id: i,
      leadId: DB.leads[rndInt(0, DB.leads.length - 1)].id,
      type: rnd(['chat', 'call', 'email', 'visit', 'quiz', 'minigame']),
      date: new Date(Date.now() - rndInt(0, 60) * 86400000).toLocaleDateString('vi-VN'),
      note: rnd(['Học sinh rất quan tâm', 'Cần follow-up', 'Phụ huynh cần thêm thông tin', 'Đã gửi brochure']),
    });
  }

  // Campaigns
  DB.campaigns = [
    { id: 1, name: 'Tháng 3/2026', budget: 50000000, leads: 42, enrolled: 14, revenue: 280000000, roi: 460, cpl: 1190476, status: 'active' },
    { id: 2, name: 'Tháng 2/2026', budget: 40000000, leads: 35, enrolled: 10, revenue: 200000000, roi: 400, cpl: 1142857, status: 'completed' },
    { id: 3, name: 'Q1/2026', budget: 120000000, leads: 120, enrolled: 38, revenue: 760000000, roi: 433, cpl: 1000000, status: 'active' },
    { id: 4, name: 'Retargeting', budget: 20000000, leads: 18, enrolled: 7, revenue: 140000000, roi: 600, cpl: 1111111, status: 'active' },
  ];
}

initDB();

// Quiz questions
const QUIZ_QUESTIONS = [
  {
    q: 'Bạn thích làm việc trong môi trường nào nhất?',
    options: ['Làm việc với máy tính và công nghệ', 'Giao tiếp và thuyết phục người khác', 'Phân tích số liệu và báo cáo', 'Sáng tạo và thiết kế'],
    personality: ['Tech', 'Business', 'Data', 'Creative']
  },
  {
    q: 'Môn học yêu thích của bạn là gì?',
    options: ['Toán học và Tin học', 'Văn học và Ngoại ngữ', 'Kinh tế và GDCD', 'Mỹ thuật và Âm nhạc'],
    personality: ['Tech', 'Language', 'Business', 'Creative']
  },
  {
    q: 'Bạn mơ về công việc nào trong tương lai?',
    options: ['Lập trình viên / Kỹ sư phần mềm', 'Marketer / PR / Truyền thông', 'Kế toán / Tài chính / Kinh doanh', 'Nhà thiết kế / Nghệ sĩ'],
    personality: ['Tech', 'Media', 'Business', 'Creative']
  },
  {
    q: 'Điểm mạnh lớn nhất của bạn là gì?',
    options: ['Tư duy logic và phân tích', 'Giao tiếp và xây dựng quan hệ', 'Tổ chức và quản lý', 'Sáng tạo và đổi mới'],
    personality: ['Tech', 'Business', 'Business', 'Creative']
  },
  {
    q: 'Bạn thích dự án như thế nào?',
    options: ['Xây dựng phần mềm hay hệ thống', 'Lên chiến lược marketing', 'Phân tích kinh doanh', 'Thiết kế giao diện và sản phẩm'],
    personality: ['Tech', 'Media', 'Business', 'Creative']
  },
];

const QUIZ_RESULTS = {
  Tech: {
    icon: '💻',
    title: 'Nhóm Công nghệ',
    desc: 'Bạn có thiên hướng kỹ thuật cao, tư duy logic mạnh. Các ngành liên quan đến công nghệ thông tin, lập trình và kỹ thuật số sẽ rất phù hợp với bạn.',
    courses: [
      { name: 'Kỹ thuật phần mềm', desc: '4 năm · Lập trình, AI, Cloud' },
      { name: 'CNTT', desc: '4 năm · Mạng, An ninh mạng, IT' },
    ]
  },
  Business: {
    icon: '📈',
    title: 'Nhóm Kinh doanh',
    desc: 'Bạn có tố chất lãnh đạo và kinh doanh. Các ngành quản trị, tài chính và kinh tế sẽ giúp bạn phát triển tối đa tiềm năng.',
    courses: [
      { name: 'Quản trị kinh doanh', desc: '4 năm · Marketing, Tài chính' },
      { name: 'Kế toán - Kiểm toán', desc: '4 năm · Tài chính, Thuế' },
    ]
  },
  Language: {
    icon: '🌐',
    title: 'Nhóm Ngôn ngữ',
    desc: 'Bạn có năng khiếu ngôn ngữ xuất sắc và khả năng giao tiếp tốt. Ngành ngôn ngữ và truyền thông sẽ là lựa chọn hoàn hảo.',
    courses: [
      { name: 'Ngôn ngữ Anh', desc: '4 năm · Dịch thuật, IELTS' },
      { name: 'Hàn Quốc học', desc: '4 năm · Văn hóa, Dịch thuật' },
    ]
  },
  Media: {
    icon: '📢',
    title: 'Nhóm Truyền thông',
    desc: 'Bạn có khả năng truyền thông và marketing tự nhiên. Ngành báo chí, truyền thông và marketing số sẽ phù hợp với con đường của bạn.',
    courses: [
      { name: 'Marketing số', desc: '4 năm · Digital, Social Media' },
      { name: 'Báo chí – Truyền thông', desc: '4 năm · Báo, TV, PR' },
    ]
  },
  Creative: {
    icon: '🎨',
    title: 'Nhóm Sáng tạo',
    desc: 'Bạn có tinh thần sáng tạo và nghệ thuật cao. Các ngành thiết kế, mỹ thuật và kiến trúc sẽ là nơi tỏa sáng của bạn.',
    courses: [
      { name: 'Thiết kế đồ họa', desc: '4 năm · UI/UX, Branding' },
      { name: 'Kiến trúc', desc: '5 năm · Không gian, Nội thất' },
    ]
  },
};

// Minigame prizes
const WHEEL_PRIZES = [
  { label: '🎓 Học bổng 50%', color: '#2563eb', value: 'Học bổng 50%' },
  { label: '📚 Tài liệu miễn phí', color: '#22c55e', value: 'Tài liệu học tập miễn phí' },
  { label: '🎁 Voucher 500K', color: '#f59e0b', value: 'Voucher 500.000đ' },
  { label: '☕ Thử lại!', color: '#94a3b8', value: null },
  { label: '🏆 Học thử miễn phí', color: '#8b5cf6', value: 'Khóa học thử miễn phí' },
  { label: '📱 Áo thun EduCRM', color: '#06b6d4', value: 'Áo thun EduCRM' },
  { label: '🎉 Voucher 200K', color: '#ec4899', value: 'Voucher 200.000đ' },
  { label: '☕ Thử lại!', color: '#94a3b8', value: null },
];

const CARD_PAIRS = ['🎓', '📚', '🏆', '🎁', '📱', '🌟', '💡', '🎨'];
