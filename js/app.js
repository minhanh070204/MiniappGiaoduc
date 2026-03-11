// ============================================================
// APP.JS – Core navigation, utilities, sidebar
// ============================================================

let currentPage = 'crm';

function navigateTo(page) {
  currentPage = page;
  // Update sidebar active
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
  renderPage(page);
}

function renderPage(page) {
  const content = document.getElementById('pageContent');
  content.innerHTML = '';
  switch (page) {
    case 'crm': renderCRM(content); break;
    case 'marketing': renderMarketing(content); break;
    case 'quiz': renderQuiz(content); break;
    case 'minigame': renderMinigame(content); break;
    case 'cdp-profiles': renderCDPProfiles(content); break;
    case 'cdp-rfm': renderCDPRFM(content); break;
    case 'cdp-campaign': renderCDPCampaign(content); break;
    case 'cdp-scoring': renderCDPScoring(content); break;
    case 'campaign-setup': renderCampaignSetup(content); break;
    case 'campaigns-created': renderCampaignsCreated(content); break;
    case 'courses-info': renderCourses(content); break;
    case 'settings': renderSettings(content); break;
    default: content.innerHTML = `<div class="empty-state"><div class="empty-state-icon">${IC.settings}</div><div class="empty-state-text">Trang đang xây dựng</div></div>`;
  }
}

// ============================================================
// SIDEBAR TOGGLE
// ============================================================
document.getElementById('sidebarToggle').addEventListener('click', function () {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('collapsed');
  this.style.transform = sidebar.classList.contains('collapsed') ? 'rotate(180deg)' : '';
});

function toggleGroup(header) {
  header.classList.toggle('collapsed');
  const items = header.nextElementSibling;
  items.classList.toggle('hidden');
}

// ============================================================
// LEAD MODAL
// ============================================================
function openLeadModal(leadId) {
  const lead = DB.leads.find(l => l.id === leadId);
  if (!lead) return;
  const modal = document.getElementById('leadModal');
  document.getElementById('leadModalContent').innerHTML = renderLeadModalContent(lead);
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  // Init modal tabs
  initModalTabs();
}

function closeLeadModal() {
  document.getElementById('leadModal').style.display = 'none';
  document.body.style.overflow = '';
}

// Close modal on backdrop click
document.getElementById('leadModal').addEventListener('click', function (e) {
  if (e.target === this) closeLeadModal();
});

function renderLeadModalContent(lead) {
  const scoreClass = lead.scoreLabel === 'Nóng' ? 'score-hot' : lead.scoreLabel === 'Ấm' ? 'score-warm' : 'score-cold';
  const interestChip = lead.interest === 'A' ? 'chip-danger' : lead.interest === 'B' ? 'chip-warning' : 'chip-success';

  return `
  <div class="modal-header">
    <div style="display:flex;align-items:center;gap:8px">
      <div style="width:30px;height:30px;background:var(--primary-light);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:var(--primary)">${lead.name.charAt(lead.name.lastIndexOf(' ') + 1)}</div>
      <span class="modal-title">${lead.name}</span>
      <span class="chip ${interestChip}">Nhóm ${lead.interest}</span>
      <span class="lead-score-badge ${scoreClass}">${lead.scoreLabel} · ${lead.leadScore}đ</span>
    </div>
    <div class="modal-header-actions">
      <button class="btn btn-primary btn-sm" onclick="moveLeadForward('${lead.id}')">
        <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        ${getNextStage(lead.stage)}
      </button>
      <button class="btn btn-secondary btn-sm">Chốt hợp</button>
      <button class="btn btn-secondary btn-sm">
        <svg width="12" height="12" viewBox="0 0 12 12"><path d="M9.5 2.5a3.536 3.536 0 010 5L5 12 .5 7.5a3.536 3.536 0 015-5L6 3l.5-.5a3.536 3.536 0 013-.5z" stroke="currentColor" stroke-width="1.2"/></svg>
        Đang gọi
      </button>
      <button class="btn btn-primary btn-sm" onclick="showToast('Đã tạo lead mới!','success')">Lead mới</button>
      <button class="modal-close" onclick="closeLeadModal()">
        <svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
    </div>
  </div>
  <div class="modal-body">
    <div class="modal-left">
      <div class="funnel-info">
        <div class="funnel-item">
          <span>Phễu:</span>
          <strong>Phễu học sinh</strong>
          <span style="background:var(--bg);padding:2px 8px;border-radius:10px;font-size:11px;color:var(--text-muted)">Đội 2</span>
        </div>
        <div class="funnel-item">
          <span>Nguồn lead:</span>
          <strong>
            <select style="border:none;background:none;font-size:12px;font-weight:500;color:var(--text);cursor:pointer;outline:none">
              <option>${lead.source}</option>
              ${SOURCES.filter(s => s !== lead.source).map(s => `<option>${s}</option>`).join('')}
            </select>
          </strong>
        </div>
      </div>
      <div class="modal-tabs">
        <div class="modal-tab active" data-tab="customer">Khách hàng</div>
        <div class="modal-tab" data-tab="discussion">Thảo luận</div>
        <div class="modal-tab" data-tab="tasks">Tác vụ</div>
      </div>
      <div id="modalTabContent">
        ${renderCustomerTab(lead)}
      </div>
    </div>
    <div class="modal-right">
      ${renderCustomerSidebar(lead)}
    </div>
  </div>`;
}

function renderCustomerTab(lead) {
  return `
  <div class="event-banner">
    <div class="event-banner-icon">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L10 6H15L11 9.5L12.5 15L8 12L3.5 15L5 9.5L1 6H6L8 1Z" fill="currentColor"/></svg>
    </div>
    <div>
      <div class="event-banner-label">Sự kiện tạo lead</div>
      <div class="event-banner-text">${lead.doneQuiz ? 'Hoàn thành Quiz định hướng' : lead.playedMinigame ? 'Chơi Minigame – Vòng quay may mắn' : 'Điền form khảo sát / Tham quan trường'}</div>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
    <div>
      <div class="section-title">Hành trình xét tuyển</div>
      <div class="timeline">
        ${lead.timeline.map(step => `
        <div class="timeline-item ${step.done ? 'done' : 'pending'}">
          <div class="timeline-dot">${step.done ? '✓' : '○'}</div>
          <div class="timeline-content">
            <div class="timeline-title">${step.label}</div>
            <div class="timeline-time">${step.time}${step.sub ? ' ' + step.sub : ''}</div>
          </div>
        </div>`).join('')}
      </div>
    </div>
    <div>
      <div class="section-title">Nguyện vọng đăng ký</div>
      <div style="margin-bottom:8px">
        <div style="font-weight:600;font-size:13px;color:var(--primary);margin-bottom:4px">${lead.course}</div>
        <div style="font-size:12px;color:var(--text-muted)">Hình thức: Xét tuyển học bạ THPT</div>
        <div style="font-size:12px;margin-top:4px">Trạng thái: <span style="color:var(--warning);font-weight:500">${getStageLabel(lead.stage)}</span></div>
      </div>
      <div class="section-title mt-3">Hồ sơ đã nộp</div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <div style="display:flex;align-items:center;gap:8px;font-size:12.5px">
          <span style="color:var(--success)">✓</span> Căn cước công dân (Bản sao)
        </div>
        <div style="display:flex;align-items:center;gap:8px;font-size:12.5px">
          <span style="color:var(--success)">✓</span> Học bạ THPT (Bản sao)
        </div>
        <div style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--text-muted)">
          <span style="color:var(--text-light)">○</span> Giấy chứng nhận tốt nghiệp tạm thời
        </div>
      </div>
    </div>
  </div>
  <div class="divider"></div>
  <div class="section-title">Cập nhật thông tin nhanh</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
    <div class="form-group">
      <label class="form-label">Tên khách hàng</label>
      <input class="form-input" value="${lead.name}" style="font-size:12.5px;padding:7px 10px" />
    </div>
    <div class="form-group">
      <label class="form-label">Số điện thoại</label>
      <input class="form-input" value="${lead.phone}" style="font-size:12.5px;padding:7px 10px" />
    </div>
    <div class="form-group">
      <label class="form-label">Email</label>
      <input class="form-input" value="${lead.email}" style="font-size:12.5px;padding:7px 10px" />
    </div>
    <div class="form-group">
      <label class="form-label">Khu vực</label>
      <input class="form-input" value="${lead.area}" style="font-size:12.5px;padding:7px 10px" />
    </div>
  </div>
  <div style="margin-top:12px;display:flex;gap:8px">
    <button class="btn btn-primary btn-sm" onclick="showToast('Đã lưu thông tin!','success')">Lưu thay đổi</button>
    <button class="btn btn-secondary btn-sm" onclick="closeLeadModal()">Hủy</button>
  </div>`;
}

function renderCustomerSidebar(lead) {
  const interestChip = lead.interest === 'A' ? 'chip-danger' : lead.interest === 'B' ? 'chip-warning' : 'chip-success';
  return `
  <div class="customer-card-profile">
    <div class="customer-avatar-lg">${lead.name.charAt(lead.name.lastIndexOf(' ') + 1)}</div>
    <div class="customer-main-info">
      <div class="customer-name">${lead.name}</div>
      <div class="customer-phone">SĐT: ${lead.phone}</div>
      <div class="customer-phone" style="font-size:11px">Email: ${lead.email}</div>
    </div>
    <div class="customer-actions">
      <div class="customer-action-icon icon-phone" title="Gọi điện">${IC.phone}</div>
      <div class="customer-action-icon icon-delete" title="Xóa">${IC.trash}</div>
    </div>
  </div>
  <div class="info-section">
    <div class="info-section-title">Chân dung học sinh <span class="chevron">⌄</span></div>
    <div class="info-row"><span class="info-label">Trường đang học</span><span class="info-value">${lead.school}</span></div>
    <div class="info-row"><span class="info-label">Sở thích</span><span class="info-value">${lead.hobby}</span></div>
    <div class="info-row"><span class="info-label">Sở trường</span><span class="info-value">${lead.strength}</span></div>
    <div class="info-row"><span class="info-label">Định hướng</span><span class="info-value">${lead.career}</span></div>
  </div>
  <div class="divider"></div>
  <div class="info-section">
    <div class="info-section-title">Thông tin Marketing</div>
    <div class="info-row"><span class="info-label">Nguồn</span><span class="info-value">${lead.source}</span></div>
    <div class="info-row"><span class="info-label">Mức quan tâm</span><span class="chip ${interestChip}">Nhóm ${lead.interest}</span></div>
    <div class="info-row"><span class="info-label">Điểm tương tác</span><span class="info-value" style="color:var(--primary);font-weight:700">${lead.interestScore}</span></div>
    <div class="info-row"><span class="info-label">Chiến dịch</span><span class="info-value">${lead.campaign}</span></div>
  </div>
  <div class="divider"></div>
  <div class="info-section">
    <div class="info-section-title">Hành vi</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">
      ${lead.doneQuiz ? '<span class="chip chip-success">✓ Quiz</span>' : '<span class="chip chip-gray">✗ Quiz</span>'}
      ${lead.playedMinigame ? '<span class="chip chip-success">✓ Minigame</span>' : '<span class="chip chip-gray">✗ Minigame</span>'}
      ${lead.chatted ? '<span class="chip chip-primary">✓ Đã chat</span>' : '<span class="chip chip-gray">✗ Chưa chat</span>'}
      ${lead.registered ? '<span class="chip chip-info">✓ Đã đăng ký</span>' : ''}
    </div>
    <div class="info-row mt-2"><span class="info-label">Số lần truy cập</span><span class="info-value">${lead.visits} lần</span></div>
  </div>`;
}

function initModalTabs() {
  const tabs = document.querySelectorAll('.modal-tab');
  const lead = DB.leads.find(l => document.querySelector('.modal-title')?.textContent?.includes(l.name));
  tabs.forEach(tab => {
    tab.onclick = function () {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      const tabName = this.dataset.tab;
      const content = document.getElementById('modalTabContent');
      if (!content) return;
      const leadId = document.querySelector('[data-lead-id]')?.dataset?.leadId;
      const l = leadId ? DB.leads.find(x => x.id === leadId) : DB.leads[0];
      if (tabName === 'customer') content.innerHTML = renderCustomerTab(l || DB.leads[0]);
      else if (tabName === 'discussion') content.innerHTML = renderDiscussionTab(l || DB.leads[0]);
      else if (tabName === 'tasks') content.innerHTML = renderTasksTab();
    };
  });
}

function renderDiscussionTab(lead) {
  return `
  <div style="display:flex;flex-direction:column;gap:12px">
    ${DB.interactions.slice(0, 5).map(i => `
    <div style="display:flex;gap:10px;padding:10px;background:var(--bg);border-radius:var(--radius)">
      <div style="width:30px;height:30px;background:var(--primary);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-size:12px;font-weight:700;flex-shrink:0">TV</div>
      <div>
        <div style="font-size:12px;font-weight:500">Tư vấn viên – <span style="color:var(--text-muted);font-weight:400">${i.date}</span></div>
        <div style="font-size:12.5px;margin-top:4px">${i.note}</div>
      </div>
    </div>`).join('')}
    <div style="display:flex;gap:8px;margin-top:8px">
      <input class="form-input" placeholder="Nhập ghi chú..." style="flex:1;font-size:12.5px" />
      <button class="btn btn-primary btn-sm" onclick="showToast('Đã thêm ghi chú!','success')">Gửi</button>
    </div>
  </div>`;
}

function renderTasksTab() {
  const tasks = [
    { label: 'Gọi follow-up', done: true, due: 'Hôm nay', assignee: 'Sale 1' },
    { label: 'Gửi email brochure', done: false, due: 'Ngày mai', assignee: 'Sale 2' },
    { label: 'Đặt lịch tư vấn', done: false, due: '05/03', assignee: 'Sale 1' },
  ];
  return `
  <div style="display:flex;flex-direction:column;gap:8px">
    ${tasks.map((t, i) => `
    <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius);background:${t.done ? 'var(--bg)' : 'white'}">
      <input type="checkbox" ${t.done ? 'checked' : ''} style="width:15px;height:15px;cursor:pointer" onchange="showToast('Đã cập nhật tác vụ!','success')" />
      <div style="flex:1">
        <div style="font-size:12.5px;${t.done ? 'text-decoration:line-through;color:var(--text-muted)' : 'font-weight:500'}">${t.label}</div>
        <div style="font-size:11px;color:var(--text-light)">Hạn: ${t.due} · ${t.assignee}</div>
      </div>
      <span class="chip ${t.done ? 'chip-success' : 'chip-warning'}">${t.done ? 'Xong' : 'Đang làm'}</span>
    </div>`).join('')}
    <button class="btn btn-secondary btn-sm mt-2" onclick="showToast('Tính năng Thêm tác vụ đang phát triển')">+ Thêm tác vụ</button>
  </div>`;
}

function getNextStage(stage) {
  const idx = STAGES.indexOf(stage);
  if (idx === -1 || idx === STAGES.length - 1) return 'Hoàn tất';
  return STAGES[idx + 1];
}

function getStageLabel(stage) {
  const map = {
    'Lead mới': 'Chờ tiếp cận',
    'Quan tâm': 'Quan tâm',
    'Đang tư vấn': 'Đang chờ duyệt hồ sơ',
    'Đăng ký': 'Đang xử lý đăng ký',
    'Hoàn tất': 'Hoàn tất hồ sơ',
    'Nhập học': 'Đã nhập học',
  };
  return map[stage] || stage;
}

function moveLeadForward(leadId) {
  const lead = DB.leads.find(l => l.id === leadId);
  if (!lead) return;
  const idx = STAGES.indexOf(lead.stage);
  if (idx < STAGES.length - 1) {
    lead.stage = STAGES[idx + 1];
    showToast(`Đã chuyển "${lead.name}" → ${lead.stage}`, 'success');
    closeLeadModal();
    if (currentPage === 'crm') renderPage('crm');
  }
}

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  const iconSVG = {
    info: `<span style="color:var(--primary)">${IC.infoCircle}</span>`,
    success: `<span style="color:var(--success)">${IC.checkCircle}</span>`,
    error: `<span style="color:var(--danger)">${IC.xCircle}</span>`,
    warning: `<span style="color:var(--warning)">${IC.alertTriangle}</span>`
  };
  toast.className = `toast ${type}`;
  toast.innerHTML = `${iconSVG[type] || iconSVG.info}<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100px)'; toast.style.transition = '0.3s ease'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ============================================================
// SETTINGS PAGE
// ============================================================
function renderSettings(container) {
  container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">${IC.settings} Cài đặt hệ thống</div>
        <div class="page-subtitle">Quản lý cấu hình EduCRM</div>
      </div>
    </div>
  </div>
  <div style="padding:20px;max-width:700px">
    <div class="chart-card" style="margin-bottom:14px">
      <div class="chart-title">Thông tin trường</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div class="form-group"><label class="form-label">Tên trường</label><input class="form-input" value="Trường ĐH EduTech" /></div>
        <div class="form-group"><label class="form-label">Mã trường</label><input class="form-input" value="ETC-2024" /></div>
        <div class="form-group"><label class="form-label">Email liên hệ</label><input class="form-input" value="admissions@edutech.edu.vn" /></div>
        <div class="form-group"><label class="form-label">Hotline</label><input class="form-input" value="1900 1234" /></div>
      </div>
      <button class="btn btn-primary btn-sm mt-2" onclick="showToast('Đã lưu cài đặt!','success')">Lưu thay đổi</button>
    </div>
    <div class="chart-card" style="margin-bottom:14px">
      <div class="chart-title">Cài đặt thông báo</div>
      ${['Lead mới được tạo', 'Chuyển đổi giai đoạn', 'Quiz hoàn thành', 'Minigame có người chơi', 'Báo cáo ngày'].map(s => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)">
        <span style="font-size:13px">${s}</span>
        <label style="position:relative;display:inline-block;width:40px;height:22px">
          <input type="checkbox" checked style="opacity:0;width:0;height:0">
          <span style="position:absolute;cursor:pointer;inset:0;background:var(--primary);border-radius:22px"></span>
          <span style="position:absolute;content:'';height:16px;width:16px;left:3px;bottom:3px;background:white;border-radius:50%;transition:.3s"></span>
        </label>
      </div>`).join('')}
    </div>
    <div class="chart-card">
      <div class="chart-title">Xuất dữ liệu</div>
      <div style="display:flex;gap:10px">
        <button class="btn btn-secondary" onclick="showToast('Đang xuất Excel...','info')">${IC.fileSpreadsheet} Xuất Excel</button>
        <button class="btn btn-secondary" onclick="showToast('Đang xuất PDF...','info')">${IC.fileText} Xuất PDF</button>
        <button class="btn btn-secondary" onclick="showToast('Đang sao lưu...','info')">${IC.database} Sao lưu DB</button>
      </div>
    </div>
  </div>`;
}

// ============================================================
// INIT APP
// ============================================================
document.addEventListener('DOMContentLoaded', function () {
  renderPage('crm');

  // Global search
  document.getElementById('globalSearch').addEventListener('input', function (e) {
    const q = e.target.value.toLowerCase();
    if (q.length > 2) showToast(`Tìm kiếm: "${e.target.value}"`, 'info');
  });
});

// ============================================================
// CHAT WIDGET
// ============================================================
let chatOpen = false;

const CHAT_RESPONSES = [
  {
    keys: ['cntt', 'công nghệ thông tin', 'it', 'lập trình'],
    reply: 'Ngành <strong>Công nghệ thông tin</strong> là ngành "hot" nhất hiện nay! Học phí <strong>32 triệu/năm</strong>, học bổng lên đến 50%. Sinh viên ra trường có mức lương <strong>15–45 triệu/tháng</strong>. Đối tác thực tập: FPT, VNG, Viettel. Bạn muốn đăng ký tư vấn không?'
  },
  {
    keys: ['kỹ thuật phần mềm', 'ktpm', 'software'],
    reply: 'Ngành <strong>Kỹ thuật phần mềm</strong> đào tạo chuyên sâu về phát triển phần mềm, kiến trúc hệ thống và agile. Học phí <strong>34 triệu/năm</strong>, lương sau ra trường 18–55 triệu. Chuẩn CDIO quốc tế!'
  },
  {
    keys: ['quản trị', 'kinh doanh', 'qtkd', 'mba'],
    reply: 'Ngành <strong>Quản trị kinh doanh</strong> mở ra cơ hội làm quản lý, kinh doanh quốc tế. Học phí <strong>28 triệu/năm</strong>, đối tác: Vingroup, Masan, Techcombank. Chương trình thực hành thực tế!'
  },
  {
    keys: ['marketing', 'digital', 'mkt'],
    reply: 'Ngành <strong>Marketing số</strong> đào tạo chuyên gia Facebook Ads, Google Ads, SEO và Data Analytics. Học phí <strong>26 triệu/năm</strong>, rất phù hợp xu hướng chuyển đổi số!'
  },
  {
    keys: ['khoa học dữ liệu', 'data science', 'ai', 'trí tuệ nhân tạo', 'machine learning'],
    reply: 'Ngành <strong>Khoa học dữ liệu</strong> – nghề nghiệp của tương lai! Học phí <strong>35 triệu/năm</strong> nhưng học bổng lên đến <strong>60%</strong>. Cần Toán ≥ 8.0. Lương Data Scientist 20–60 triệu/tháng!'
  },
  {
    keys: ['học phí', 'chi phí', 'giá', 'bao nhiêu tiền'],
    reply: 'Học phí các ngành dao động từ <strong>24–35 triệu đồng/năm</strong>. Cụ thể: CNTT 32tr, KTPM 34tr, QTKD 28tr, Marketing 26tr, Ngôn ngữ Anh 24tr, Khoa học dữ liệu 35tr. Bạn quan tâm ngành nào ạ?'
  },
  {
    keys: ['học bổng', 'miễn giảm', 'hỗ trợ'],
    reply: 'Chúng tôi có nhiều loại học bổng:<br>• <strong>Học bổng xuất sắc</strong>: 50–60% (top 30% đầu vào)<br>• <strong>Học bổng hoàn cảnh</strong>: 30–40%<br>• <strong>Học bổng doanh nghiệp</strong>: 100% từ FPT, VNG<br>• <strong>Học bổng sớm</strong>: 30% khi đăng ký trước 31/3!'
  },
  {
    keys: ['điều kiện', 'xét tuyển', 'đầu vào', 'tuyển sinh', 'đăng ký'],
    reply: 'Điều kiện xét tuyển: <strong>Học bạ THPT ≥ 6.0–7.5</strong> tùy ngành, hoặc thi năng lực đầu vào. Hồ sơ gồm: học bạ 3 năm, CCCD, ảnh 3x4. Nộp trực tuyến tại website. Deadline: <strong>30/6/2026</strong>!'
  },
  {
    keys: ['việc làm', 'nghề nghiệp', 'ra trường', 'lương', 'thu nhập'],
    reply: 'Tỷ lệ có việc làm sau 6 tháng tốt nghiệp: <strong>95%+</strong>. Mức lương:<br>• CNTT/KTPM/Data: 15–55 triệu<br>• Kinh doanh/Marketing: 10–40 triệu<br>• Ngôn ngữ: 10–28 triệu<br>Nhiều đối tác doanh nghiệp tuyển thẳng từ trường!'
  },
  {
    keys: ['thời gian', 'mấy năm', 'bao lâu'],
    reply: 'Hầu hết các ngành học <strong>4 năm</strong> (8 học kỳ). Có thể tốt nghiệp sớm hơn nếu học kỳ hè và tích lũy đủ tín chỉ. Có chương trình liên kết quốc tế 2+2 năm tại Úc, Nhật.'
  },
  {
    keys: ['xin chào', 'hello', 'hi', 'chào'],
    reply: 'Xin chào! Tôi là AI tư vấn tuyển sinh EduCRM. Tôi có thể giúp bạn tìm hiểu về ngành học, học phí, học bổng và cơ hội nghề nghiệp. Bạn đang quan tâm đến ngành học nào?'
  },
  {
    keys: ['cảm ơn', 'thanks', 'ok'],
    reply: 'Rất vui được hỗ trợ bạn! Nếu cần thêm thông tin, hãy tiếp tục hỏi nhé. Hoặc bạn có thể <strong>đăng ký tư vấn 1:1</strong> với cố vấn tuyển sinh của chúng tôi – hoàn toàn miễn phí!'
  },
];

function getAIReply(input) {
  const q = input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  for (const item of CHAT_RESPONSES) {
    if (item.keys.some(k => {
      const kn = k.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      return q.includes(kn);
    })) return item.reply;
  }
  return `Cảm ơn bạn đã hỏi! Câu hỏi của bạn sẽ được chuyển đến cố vấn tuyển sinh. Trong khi chờ, bạn có thể tham khảo thêm qua menu <strong>Thông tin Khóa học</strong> hoặc làm <strong>Quiz định hướng</strong> để tìm ngành phù hợp!`;
}

function toggleChat() {
  chatOpen = !chatOpen;
  const panel = document.getElementById('chatPanel');
  const badge = document.querySelector('.chat-fab-badge');
  if (chatOpen) {
    panel.classList.add('open');
    if (badge) badge.style.display = 'none';
  } else {
    panel.classList.remove('open');
  }
}

function appendMsg(text, who) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${who}`;
  const now = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  div.innerHTML = `<div class="chat-bubble">${text}</div><div class="chat-time">${now}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function appendTyping() {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = 'chatTyping';
  div.innerHTML = `<div class="chat-bubble chat-typing"><span></span><span></span><span></span></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const text = input?.value?.trim();
  if (!text) return;
  input.value = '';
  const qr = document.getElementById('chatQuickReplies');
  if (qr) qr.remove();
  appendMsg(text, 'user');
  appendTyping();
  setTimeout(() => {
    document.getElementById('chatTyping')?.remove();
    appendMsg(getAIReply(text), 'bot');
  }, 900 + Math.random() * 500);
}

function sendQuickReply(text) {
  const input = document.getElementById('chatInput');
  if (input) input.value = text;
  sendChat();
}
