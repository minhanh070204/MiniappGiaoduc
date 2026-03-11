// ============================================================
// CAMPAIGNS.JS – Thiết lập & Phân tích chiến dịch
// ============================================================

const CAMPAIGN_DATA = [
    {
        id: 'CP001', name: 'Facebook Ads – Tuyển sinh 2026',
        purpose: 'Thu hút học sinh lớp 12 quan tâm đến ngành CNTT và Quản trị kinh doanh trên địa bàn Hà Nội thông qua quảng cáo Facebook Ads và bài đăng viral',
        type: 'Online', channel: 'Facebook', status: 'Hoàn tất',
        startDate: '01/01/2026', endDate: '28/02/2026',
        location: 'Hà Nội (Online)', staff: ['Sale 1', 'Sale 3', 'Marketing 1'],
        budget: 80000000, targetLeads: 120, targetEnrolled: 15,
        courses: ['Công nghệ thông tin', 'Quản trị kinh doanh'],
        message: 'Khám phá ngành học phù hợp – Học bổng lên đến 50%',
        audience: 'Học sinh lớp 12, Hà Nội, 16–18 tuổi',
        leads: 134, enrolled: 14, quizRate: 62,
        hot: 38, warm: 56, cold: 40,
        cpl: 597000, roi: 385, convRate: 10.4, avgScore: 68,
        result: 'Đạt 111% KPI lead. ROI 385%. Top performer kênh Facebook.',
        notes: 'Hiệu quả cao nhất ở khung giờ 19h–21h và 7h–9h cuối tuần.',
        color: '#2563eb', bg: '#eff6ff',
    },
    {
        id: 'CP002', name: 'Tư vấn trực tiếp – THPT Hà Nội',
        purpose: 'Tiếp cận trực tiếp học sinh tại 8 trường THPT để tư vấn định hướng ngành và thu thập lead chất lượng cao qua hội thảo, gặp gỡ 1:1',
        type: 'Offline', channel: 'Tư vấn trực tiếp', status: 'Hoàn tất',
        startDate: '05/01/2026', endDate: '20/02/2026',
        location: 'Hà Nội – 8 trường THPT', staff: ['Sale 2', 'Sale 4', 'Sale 5'],
        budget: 45000000, targetLeads: 80, targetEnrolled: 12,
        courses: ['Tất cả ngành'],
        message: 'Gặp gỡ cố vấn tuyển sinh – Tư vấn 1:1 miễn phí',
        audience: 'Học sinh lớp 12 tại các trường THPT top Hà Nội',
        leads: 89, enrolled: 13, quizRate: 78,
        hot: 42, warm: 35, cold: 12,
        cpl: 506000, roi: 498, convRate: 14.6, avgScore: 76,
        result: 'Tỷ lệ chuyển đổi cao nhất 14.6%. Lead quality score TB 76/100.',
        notes: 'THPT Chu Văn An và Việt Đức cho kết quả tốt nhất.',
        color: '#16a34a', bg: '#dcfce7',
    },
    {
        id: 'CP003', name: 'MiniApp Quiz – Thu lead định hướng',
        purpose: 'Thu thập dữ liệu học sinh và đo lường mức độ quan tâm ngành qua Quiz định hướng tích hợp MiniApp Zalo, đưa học sinh vào phễu nurturing',
        type: 'Online', channel: 'MiniApp', status: 'Đang chạy',
        startDate: '15/01/2026', endDate: '15/03/2026',
        location: 'Toàn quốc (Online)', staff: ['Marketing 2', 'Sale 1'],
        budget: 25000000, targetLeads: 200, targetEnrolled: 8,
        courses: ['Công nghệ thông tin', 'Kỹ thuật phần mềm'],
        message: 'Làm Quiz 3 phút – Khám phá ngành học phù hợp nhất!',
        audience: 'Học sinh lớp 10–12 cả nước, quan tâm công nghệ',
        leads: 156, enrolled: 6, quizRate: 94,
        hot: 28, warm: 72, cold: 56,
        cpl: 160000, roi: 620, convRate: 3.8, avgScore: 54,
        result: 'CPL thấp nhất hệ thống 160K. Branding hiệu quả cao.',
        notes: 'Quiz rate 94% → sản phẩm engagement tốt. Cần nurturing để tăng conversion.',
        color: '#7c3aed', bg: '#f5f3ff',
    },
    {
        id: 'CP004', name: 'Zalo ZNS – Retarget lớp 12',
        purpose: 'Retargeting học sinh lớp 12 đã truy cập website/quiz nhưng chưa đăng ký. Gửi ZNS nhắc deadline và ưu đãi học bổng sớm',
        type: 'Online', channel: 'Zalo', status: 'Đang chạy',
        startDate: '10/02/2026', endDate: '10/03/2026',
        location: 'Hà Nội & TP.HCM', staff: ['Marketing 1', 'Marketing 2'],
        budget: 15000000, targetLeads: 60, targetEnrolled: 10,
        courses: ['Quản trị kinh doanh', 'Marketing số'],
        message: 'Chỉ còn 7 ngày! Đăng ký sớm – Nhận học bổng 30%',
        audience: 'Học sinh lớp 12 đã tương tác trước đây, chưa chốt',
        leads: 47, enrolled: 8, quizRate: 45,
        hot: 22, warm: 18, cold: 7,
        cpl: 319000, roi: 920, convRate: 17.0, avgScore: 72,
        result: 'ROI cao nhất 920%. Tỷ lệ chuyển đổi 17% từ retarget audience.',
        notes: 'ZNS template "Nhắc lịch" hiệu quả hơn "Khuyến mãi" 2.3 lần.',
        color: '#0891b2', bg: '#ecfeff',
    },
    {
        id: 'CP005', name: 'Minigame Viral – Vòng quay may mắn',
        purpose: 'Tạo viral content qua Minigame Vòng quay, thu hút học sinh engage và điền thông tin để đổi lấy phần thưởng hấp dẫn',
        type: 'Online', channel: 'Facebook & Zalo', status: 'Hoàn tất',
        startDate: '01/02/2026', endDate: '28/02/2026',
        location: 'Toàn quốc', staff: ['Marketing 1', 'Sale 2', 'Sale 3'],
        budget: 20000000, targetLeads: 150, targetEnrolled: 5,
        courses: ['Tất cả ngành'],
        message: 'Chơi Vòng quay – Rinh ngay học bổng 100%!',
        audience: 'Học sinh 15–18 tuổi, active social media',
        leads: 203, enrolled: 4, quizRate: 35,
        hot: 18, warm: 65, cold: 120,
        cpl: 99000, roi: 280, convRate: 2.0, avgScore: 42,
        result: 'Volume lead cao nhất 203. Lead quality thấp, cần cải thiện form capture.',
        notes: 'Nên kết hợp Quiz sau khi spin để tăng data quality.',
        color: '#d97706', bg: '#fef3c7',
    },
];

// ─── 1. THIẾT LẬP CHIẾN DỊCH ────────────────────────────────
function renderCampaignSetup(container) {
    container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">${IC.campaign} Thiết lập Chiến dịch mới</div>
        <div class="page-subtitle">Tạo và cấu hình chiến dịch tuyển sinh để thu lead chất lượng</div>
      </div>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-secondary btn-sm" onclick="navigateTo('campaigns-created')">${IC.eye} Chiến dịch đã tạo</button>
      <button class="btn btn-primary btn-sm" onclick="saveCampaign()">${IC.save} Lưu chiến dịch</button>
    </div>
  </div>

  <div style="padding:20px;display:grid;grid-template-columns:1.4fr 1fr;gap:18px;align-items:start">
    <!-- LEFT COLUMN -->
    <div style="display:flex;flex-direction:column;gap:14px">

      <!-- Thông tin cơ bản -->
      <div class="chart-card">
        <div class="chart-title" style="margin-bottom:16px">
          ${IC.fileText} Thông tin cơ bản
        </div>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="form-group">
            <label class="form-label">Tên chiến dịch *</label>
            <input class="form-input" id="cpName" placeholder="VD: Facebook Ads – Tuyển sinh Quản trị KD Hà Nội 2026" />
          </div>
          <div class="form-group">
            <label class="form-label">Mục đích chiến dịch *</label>
            <textarea class="form-input" id="cpPurpose" rows="3"
              style="resize:vertical"
              placeholder="VD: Thu thập dữ liệu học sinh và đo lường mức độ quan tâm đến ngành Quản trị kinh doanh ở các trường cấp 3 trên địa bàn Hà Nội, nhằm xây dựng phễu lead chất lượng và tiếp cận đúng đối tượng mục tiêu..."></textarea>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div class="form-group">
              <label class="form-label">Loại chiến dịch</label>
              <select class="form-input form-select" id="cpType">
                <option>Online</option><option>Offline</option><option>Hybrid (Online + Offline)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Trạng thái</label>
              <select class="form-input form-select" id="cpStatus">
                <option>Lên kế hoạch</option><option>Đang chạy</option><option>Tạm dừng</option><option>Hoàn tất</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Kênh triển khai</label>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px" id="cpChannels">
              ${['Facebook', 'Zalo', 'TikTok', 'MiniApp', 'Website', 'Tư vấn trực tiếp', 'Email/SMS', 'YouTube'].map(ch => `
              <label style="display:flex;align-items:center;gap:6px;padding:6px 12px;border:1.5px solid var(--border);border-radius:20px;cursor:pointer;font-size:12px;font-weight:500;transition:all 0.2s">
                <input type="checkbox" name="channel" value="${ch}" style="width:13px;height:13px;accent-color:var(--primary)"> ${ch}
              </label>`).join('')}
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Ngành học mục tiêu</label>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
              ${['Tất cả ngành', ...COURSES].map(c => `
              <label style="display:flex;align-items:center;gap:6px;padding:6px 12px;border:1.5px solid var(--border);border-radius:20px;cursor:pointer;font-size:12px;font-weight:500;transition:all 0.2s">
                <input type="checkbox" name="course" value="${c}" style="width:13px;height:13px;accent-color:var(--success)"> ${c}
              </label>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Thời gian & Địa điểm -->
      <div class="chart-card">
        <div class="chart-title" style="margin-bottom:16px">${IC.calendar} Thời gian &amp; Địa điểm</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="form-group">
            <label class="form-label">Ngày bắt đầu *</label>
            <input class="form-input" id="cpStart" type="date" />
          </div>
          <div class="form-group">
            <label class="form-label">Ngày kết thúc *</label>
            <input class="form-input" id="cpEnd" type="date" />
          </div>
          <div class="form-group" style="grid-column:1/-1">
            <label class="form-label">Địa điểm / Phạm vi</label>
            <input class="form-input" id="cpLocation" placeholder="VD: Hà Nội – Các trường THPT quận Cầu Giấy, Đống Đa, Thanh Xuân" />
          </div>
          <div class="form-group" style="grid-column:1/-1">
            <label class="form-label">Trường THPT mục tiêu (nếu Offline)</label>
            <input class="form-input" id="cpSchools" placeholder="VD: THPT Chu Văn An, THPT Việt Đức, THPT Trần Phú..." />
          </div>
        </div>
      </div>

      <!-- Nội dung & Thông điệp -->
      <div class="chart-card">
        <div class="chart-title" style="margin-bottom:16px">${IC.send} Nội dung &amp; Thông điệp</div>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="form-group">
            <label class="form-label">Thông điệp chính (Key Message)</label>
            <input class="form-input" id="cpMessage" placeholder="VD: Khám phá ngành học phù hợp – Học bổng lên đến 50%" />
          </div>
          <div class="form-group">
            <label class="form-label">Đối tượng mục tiêu chi tiết</label>
            <input class="form-input" id="cpAudience" placeholder="VD: Học sinh lớp 12, Hà Nội, 16–18 tuổi, quan tâm CNTT" />
          </div>
          <div class="form-group">
            <label class="form-label">Ưu đãi / Khuyến mãi</label>
            <input class="form-input" id="cpOffer" placeholder="VD: Học bổng 30%, Tư vấn miễn phí, Voucher 500K..." />
          </div>
        </div>
      </div>
    </div>

    <!-- RIGHT COLUMN -->
    <div style="display:flex;flex-direction:column;gap:14px">

      <!-- Nhân sự & Ngân sách -->
      <div class="chart-card">
        <div class="chart-title" style="margin-bottom:16px">${IC.users} Nhân sự &amp; Ngân sách</div>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="form-group">
            <label class="form-label">Nhân viên phụ trách</label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">
              ${['Sale 1', 'Sale 2', 'Sale 3', 'Sale 4', 'Sale 5', 'Marketing 1', 'Marketing 2'].map(s => `
              <label style="display:flex;align-items:center;gap:5px;padding:5px 10px;border:1.5px solid var(--border);border-radius:20px;cursor:pointer;font-size:11.5px">
                <input type="checkbox" name="staff" value="${s}" style="width:12px;height:12px;accent-color:var(--primary)"> ${s}
              </label>`).join('')}
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Ngân sách tổng (VNĐ)</label>
            <input class="form-input" id="cpBudget" type="number" placeholder="50000000" />
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="form-group">
              <label class="form-label">Online (%)</label>
              <input class="form-input" id="cpBudgetOnline" type="number" placeholder="60" />
            </div>
            <div class="form-group">
              <label class="form-label">Offline (%)</label>
              <input class="form-input" id="cpBudgetOffline" type="number" placeholder="40" />
            </div>
          </div>
        </div>
      </div>

      <!-- KPI Mục tiêu -->
      <div class="chart-card">
        <div class="chart-title" style="margin-bottom:16px">${IC.target} KPI &amp; Mục tiêu</div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${[
            { id: 'cpTargetLeads', label: 'Số lead mục tiêu', ph: '100' },
            { id: 'cpTargetEnrolled', label: 'Số nhập học mục tiêu', ph: '15' },
            { id: 'cpTargetConv', label: 'Tỷ lệ chuyển đổi (%)', ph: '12' },
            { id: 'cpTargetScore', label: 'Lead score TB mục tiêu', ph: '65' },
            { id: 'cpTargetCPL', label: 'Chi phí/Lead mục tiêu (đ)', ph: '500000' },
        ].map(f => `
          <div class="form-group">
            <label class="form-label">${f.label}</label>
            <input class="form-input" id="${f.id}" type="number" placeholder="${f.ph}" style="padding:7px 10px" />
          </div>`).join('')}
        </div>
      </div>

      <!-- Kết quả thực tế -->
      <div class="chart-card">
        <div class="chart-title" style="margin-bottom:16px">${IC.barChart} Kết quả thực tế</div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${[
            { id: 'cpActualLeads', label: 'Số lead thu được', ph: '0' },
            { id: 'cpActualEnrolled', label: 'Số nhập học thực tế', ph: '0' },
            { id: 'cpActualROI', label: 'ROI thực tế (%)', ph: '0' },
        ].map(f => `
          <div class="form-group">
            <label class="form-label">${f.label}</label>
            <input class="form-input" id="${f.id}" type="number" placeholder="${f.ph}" style="padding:7px 10px" />
          </div>`).join('')}
          <div class="form-group">
            <label class="form-label">Ghi chú / Bài học rút ra</label>
            <textarea class="form-input" id="cpNotes" rows="3" style="resize:vertical" placeholder="VD: Khung giờ 19h–21h hiệu quả nhất. ZNS template 'Nhắc lịch' tốt hơn 'Khuyến mãi'..."></textarea>
          </div>
        </div>
        <button class="btn btn-primary w-full" style="margin-top:14px;justify-content:center" onclick="saveCampaign()">
          ${IC.save} Lưu chiến dịch
        </button>
      </div>
    </div>
  </div>`;
}

function saveCampaign() {
    const name = document.getElementById('cpName')?.value?.trim();
    if (!name) { showToast('Vui lòng điền tên chiến dịch!', 'warning'); return; }
    const channels = [...document.querySelectorAll('input[name="channel"]:checked')].map(el => el.value);
    const staff = [...document.querySelectorAll('input[name="staff"]:checked')].map(el => el.value);
    const newCp = {
        id: 'CP00' + (CAMPAIGN_DATA.length + 1),
        name, channels, staff,
        purpose: document.getElementById('cpPurpose')?.value || '',
        type: document.getElementById('cpType')?.value || 'Online',
        status: document.getElementById('cpStatus')?.value || 'Lên kế hoạch',
        startDate: document.getElementById('cpStart')?.value || '',
        endDate: document.getElementById('cpEnd')?.value || '',
        location: document.getElementById('cpLocation')?.value || '',
        budget: parseInt(document.getElementById('cpBudget')?.value) || 0,
        targetLeads: parseInt(document.getElementById('cpTargetLeads')?.value) || 0,
        leads: parseInt(document.getElementById('cpActualLeads')?.value) || 0,
        enrolled: parseInt(document.getElementById('cpActualEnrolled')?.value) || 0,
        color: '#6366f1', bg: '#eef2ff',
    };
    CAMPAIGN_DATA.unshift(newCp);
    showToast(`Đã tạo chiến dịch "${name}" thành công!`, 'success');
    setTimeout(() => navigateTo('campaigns-created'), 800);
}

// ─── 2. CHIẾN DỊCH ĐÃ TẠO ──────────────────────────────────
function renderCampaignsCreated(container) {
    const totalLeads = CAMPAIGN_DATA.reduce((s, c) => s + (c.leads || 0), 0);
    const totalEnrolled = CAMPAIGN_DATA.reduce((s, c) => s + (c.enrolled || 0), 0);
    const totalBudget = CAMPAIGN_DATA.reduce((s, c) => s + (c.budget || 0), 0);
    const avgROI = Math.round(CAMPAIGN_DATA.reduce((s, c) => s + (c.roi || 0), 0) / CAMPAIGN_DATA.length);

    container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">${IC.barChart} Chiến dịch đã tạo</div>
        <div class="page-subtitle">Phân tích kết quả và hiệu quả tất cả chiến dịch tuyển sinh</div>
      </div>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-secondary btn-sm" onclick="navigateTo('campaign-setup')">${IC.plus} Tạo chiến dịch mới</button>
      <button class="btn btn-secondary btn-sm" onclick="showToast('Đang xuất báo cáo...','info')">${IC.fileSpreadsheet} Xuất Excel</button>
    </div>
  </div>

  <!-- KPI tổng quan -->
  <div class="stats-grid" style="padding:20px 20px 0">
    ${[
            { label: 'Tổng lead thu được', value: totalLeads, icon: IC.users, color: '#2563eb', bg: '#eff6ff', change: '+22%' },
            { label: 'Tổng nhập học', value: totalEnrolled, icon: IC.trophy, color: '#16a34a', bg: '#dcfce7', change: '+18%' },
            { label: 'Ngân sách đã dùng', value: (totalBudget / 1e6).toFixed(0) + 'M đ', icon: IC.lineChart, color: '#d97706', bg: '#fef3c7', change: '' },
            { label: 'ROI trung bình', value: avgROI + '%', icon: IC.trending, color: '#7c3aed', bg: '#f5f3ff', change: '+35%' },
            { label: 'Số chiến dịch', value: CAMPAIGN_DATA.length, icon: IC.campaign, color: '#0891b2', bg: '#ecfeff', change: '' },
        ].map(s => `
    <div class="stat-card">
      <div class="stat-icon" style="background:${s.bg};color:${s.color}">${s.icon}</div>
      <div class="stat-body">
        <div class="stat-label">${s.label}</div>
        <div class="stat-value" style="font-size:20px;color:${s.color}">${s.value}</div>
        ${s.change ? `<div class="stat-change up">${IC.trending} ${s.change}</div>` : ''}
      </div>
    </div>`).join('')}
  </div>

  <!-- Charts row 1 -->
  <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:14px;padding:20px 20px 0">
    <div class="chart-card">
      <div class="chart-title">${IC.barChart} Lead &amp; Nhập học theo chiến dịch</div>
      <div class="chart-canvas-wrapper" style="height:220px"><canvas id="cpLeadsChart"></canvas></div>
    </div>
    <div class="chart-card">
      <div class="chart-title">${IC.pieChart} Phân bổ lead theo kênh</div>
      <div class="chart-canvas-wrapper" style="height:220px"><canvas id="cpChannelChart"></canvas></div>
    </div>
  </div>

  <!-- Charts row 2 -->
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;padding:14px 20px 0">
    <div class="chart-card">
      <div class="chart-title">${IC.trending} ROI theo chiến dịch</div>
      <div class="chart-canvas-wrapper" style="height:180px"><canvas id="cpROIChart"></canvas></div>
    </div>
    <div class="chart-card">
      <div class="chart-title">${IC.lineChart} Chi phí / Lead so sánh</div>
      <div class="chart-canvas-wrapper" style="height:180px"><canvas id="cpCPLChart"></canvas></div>
    </div>
    <div class="chart-card">
      <div class="chart-title">${IC.target} Chất lượng lead (Hot/Warm/Cold)</div>
      <div class="chart-canvas-wrapper" style="height:180px"><canvas id="cpQualityChart"></canvas></div>
    </div>
  </div>

  <!-- Campaign Cards -->
  <div style="padding:14px 20px 24px">
    <div style="font-size:13.5px;font-weight:700;margin-bottom:14px;display:flex;align-items:center;gap:8px">
      ${IC.campaign} Chi tiết từng chiến dịch
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      ${CAMPAIGN_DATA.map(cp => renderCampaignCard(cp)).join('')}
    </div>
  </div>`;

    setTimeout(initCampaignCharts, 200);
}

function renderCampaignCard(cp) {
    const pct = cp.targetLeads ? Math.round((cp.leads || 0) / cp.targetLeads * 100) : 0;
    const statusColor = cp.status === 'Hoàn tất' ? 'chip-success' : cp.status === 'Đang chạy' ? 'chip-primary' : cp.status === 'Tạm dừng' ? 'chip-warning' : 'chip-gray';
    const typeIcon = cp.type === 'Online' ? IC.website : cp.type === 'Offline' ? IC.map : IC.campaign;

    return `
  <div class="chart-card" style="border-left:4px solid ${cp.color || '#3b62f5'}">
    <div style="display:flex;align-items:flex-start;gap:14px">
      <div style="width:44px;height:44px;border-radius:12px;background:${cp.bg || '#eef2ff'};color:${cp.color || '#2563eb'};display:flex;align-items:center;justify-content:center;flex-shrink:0">${typeIcon}</div>
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
          <div style="font-size:13.5px;font-weight:700">${cp.name}</div>
          <span class="chip ${statusColor}">${cp.status || 'Lên kế hoạch'}</span>
          <span class="chip chip-gray" style="font-size:10px">${cp.channel || cp.type || ''}</span>
        </div>
        <div style="font-size:12px;color:var(--text-muted);margin-bottom:10px;line-height:1.5">${cp.purpose?.substring(0, 120)}${(cp.purpose?.length || 0) > 120 ? '...' : ''}</div>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">
          ${[
            { label: 'Lead', val: cp.leads || 0, color: cp.color || '#2563eb' },
            { label: 'Nhập học', val: cp.enrolled || 0, color: '#16a34a' },
            { label: 'Ngân sách', val: ((cp.budget || 0) / 1e6).toFixed(0) + 'M', color: '#d97706' },
            { label: 'ROI', val: (cp.roi || 0) + '%', color: '#7c3aed' },
            { label: 'CPL', val: cp.cpl ? (cp.cpl / 1000).toFixed(0) + 'K' : 'N/A', color: '#0891b2' },
        ].map(m => `
          <div style="text-align:center;padding:8px;background:var(--bg);border-radius:8px;border:1px solid var(--border)">
            <div style="font-size:14px;font-weight:800;color:${m.color}">${m.val}</div>
            <div style="font-size:10px;color:var(--text-muted);margin-top:2px">${m.label}</div>
          </div>`).join('')}
        </div>
        <div style="margin-top:10px">
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-bottom:4px">
            <span>Tiến độ lead: ${cp.leads || 0}/${cp.targetLeads || '?'}</span>
            <span style="font-weight:700;color:${pct >= 100 ? '#16a34a' : cp.color || '#2563eb'}">${pct}%</span>
          </div>
          <div class="score-bar"><div class="score-fill" style="width:${Math.min(pct, 100)}%;background:${cp.color || '#2563eb'}"></div></div>
        </div>
        ${cp.result ? `<div style="margin-top:8px;font-size:11.5px;color:var(--success);font-weight:600;display:flex;gap:5px">${IC.checkCircle} ${cp.result}</div>` : ''}
        ${cp.notes ? `<div style="font-size:11px;color:var(--text-muted);margin-top:4px">${IC.infoCircle} ${cp.notes}</div>` : ''}
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0">
        <button class="btn btn-secondary btn-sm" onclick="showToast('Xem chi tiết chiến dịch ${cp.id}','info')">${IC.eye}</button>
        <button class="btn btn-secondary btn-sm" onclick="showToast('Chỉnh sửa chiến dịch','info')">${IC.edit}</button>
      </div>
    </div>
  </div>`;
}

function initCampaignCharts() {
    const names = CAMPAIGN_DATA.map(c => c.name.substring(0, 20) + '...');
    const leads = CAMPAIGN_DATA.map(c => c.leads || 0);
    const enrolled = CAMPAIGN_DATA.map(c => c.enrolled || 0);
    const colors = CAMPAIGN_DATA.map(c => c.color || '#3b62f5');
    const rois = CAMPAIGN_DATA.map(c => c.roi || 0);
    const cpls = CAMPAIGN_DATA.map(c => (c.cpl || 0) / 1000);

    // Lead & Enrolled bar
    const ctx1 = document.getElementById('cpLeadsChart')?.getContext('2d');
    if (ctx1) new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: names,
            datasets: [
                { label: 'Lead thu được', data: leads, backgroundColor: colors.map(c => c + '99'), borderColor: colors, borderWidth: 2, borderRadius: 6 },
                { label: 'Nhập học', data: enrolled, backgroundColor: '#16a34a99', borderColor: '#16a34a', borderWidth: 2, borderRadius: 6 },
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top', labels: { font: { size: 11 } } } } }
    });

    // Channel pie
    const ctx2 = document.getElementById('cpChannelChart')?.getContext('2d');
    if (ctx2) new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Facebook', 'Offline', 'MiniApp', 'Zalo', 'Viral/Game'],
            datasets: [{ data: [134, 89, 156, 47, 203], backgroundColor: ['#2563eb', '#16a34a', '#7c3aed', '#0891b2', '#d97706'], borderWidth: 3, borderColor: '#fff' }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
    });

    // ROI
    const ctx3 = document.getElementById('cpROIChart')?.getContext('2d');
    if (ctx3) new Chart(ctx3, {
        type: 'bar', indexAxis: 'y',
        data: { labels: names, datasets: [{ data: rois, backgroundColor: colors.map(c => c + 'bb'), borderRadius: 6 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { callback: v => v + '%' } } } }
    });

    // CPL
    const ctx4 = document.getElementById('cpCPLChart')?.getContext('2d');
    if (ctx4) new Chart(ctx4, {
        type: 'bar',
        data: { labels: names, datasets: [{ label: 'CPL (K đ)', data: cpls, backgroundColor: '#6366f199', borderColor: '#6366f1', borderWidth: 2, borderRadius: 6 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => v + 'K' } } } }
    });

    // Quality stacked
    const ctx5 = document.getElementById('cpQualityChart')?.getContext('2d');
    if (ctx5) new Chart(ctx5, {
        type: 'bar',
        data: {
            labels: names,
            datasets: [
                { label: 'Nóng', data: CAMPAIGN_DATA.map(c => c.hot || 0), backgroundColor: '#ef444499', borderRadius: 4 },
                { label: 'Ấm', data: CAMPAIGN_DATA.map(c => c.warm || 0), backgroundColor: '#f59e0b99', borderRadius: 4 },
                { label: 'Lạnh', data: CAMPAIGN_DATA.map(c => c.cold || 0), backgroundColor: '#94a3b899', borderRadius: 4 },
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { x: { stacked: true }, y: { stacked: true } }, plugins: { legend: { position: 'top', labels: { font: { size: 10 } } } } }
    });
}
