// ============================================================
// CDP.JS – Customer Data Platform: Profiles, RFM, Campaign, Scoring
// ============================================================

// ============================================================
// 1. CDP PROFILES – Hồ sơ 360°
// ============================================================
function renderCDPProfiles(container) {
  container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">${IC.user} Hồ sơ Khách hàng 360°</div>
        <div class="page-subtitle">Phân tích toàn diện từng học sinh theo hành vi và kênh tương tác</div>
      </div>
    </div>
    <div class="page-header-actions">
      <div class="kanban-search">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="5.5" cy="5.5" r="4" stroke="#94a3b8" stroke-width="1.5"/><path d="M9 9L11 11" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/></svg>
        <input type="text" placeholder="Tìm học sinh..." id="profileSearch" oninput="filterProfiles(this.value)" />
      </div>
      <select class="form-input form-select" style="font-size:12px;padding:6px 28px 6px 10px;height:34px" onchange="filterProfilesByStage(this.value)">
        <option value="">Tất cả giai đoạn</option>
        ${STAGES.map(s => `<option>${s}</option>`).join('')}
      </select>
    </div>
  </div>
  <div class="profiles-grid" id="profilesGrid">
    ${DB.leads.map(lead => renderProfileCard(lead)).join('')}
  </div>`;

  setTimeout(initProfileCharts, 150);
}

function renderProfileCard(lead) {
  const ringClass = lead.scoreLabel === 'Nóng' ? 'ring-hot' : lead.scoreLabel === 'Ấm' ? 'ring-warm' : 'ring-cold';
  const initial = lead.name.charAt(lead.name.lastIndexOf(' ') + 1);
  const total = lead.facebook + lead.zalo + lead.miniapp;
  const fbPct = Math.round(lead.facebook / total * 100);
  const zaloPct = Math.round(lead.zalo / total * 100);
  const miniPct = 100 - fbPct - zaloPct;
  const rfmColors = { Champions: '#ef4444', Loyal: '#f59e0b', Promising: '#22c55e', AtRisk: '#8b5cf6' };
  const rfmColor = rfmColors[lead.rfm] || '#64748b';
  const rfmLabel = {
    Champions: 'Champions',
    Loyal: 'Loyal',
    Promising: 'Promising',
    AtRisk: 'At Risk'
  }[lead.rfm] || lead.rfm;

  return `
  <div class="profile-card" onclick="openProfileDetail('${lead.id}')">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
      <div class="profile-avatar-wrapper">
        <div class="profile-avatar">${initial}</div>
        <div class="profile-score-ring ${ringClass}"></div>
      </div>
      <div style="flex:1;min-width:0">
        <div class="profile-name" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${lead.name}</div>
        <div class="profile-id">${lead.id} · ${lead.school || 'N/A'}</div>
        <div class="profile-contact">${lead.phone}</div>
      </div>
      <div>
        <span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:10px;background:${rfmColor}20;color:${rfmColor}">${rfmLabel}</span>
      </div>
    </div>

    <!-- Mini donut placeholder -->
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
      <canvas class="profile-donut" data-fb="${fbPct}" data-zalo="${zaloPct}" data-mini="${miniPct}" width="80" height="80" id="donut-${lead.id}"></canvas>
      <div>
        <div class="channel-legend" style="flex-direction:column;gap:4px;margin:0">
          <div class="legend-item"><div class="legend-dot" style="background:#2563eb"></div> Facebook ${fbPct}%</div>
          <div class="legend-item"><div class="legend-dot" style="background:#22c55e"></div> Zalo ${zaloPct}%</div>
          <div class="legend-item"><div class="legend-dot" style="background:#1e3a8a"></div> MiniApp ${miniPct}%</div>
        </div>
      </div>
    </div>

    <!-- RFM -->
    <div style="margin-bottom:10px">
      <div class="section-title">Phân Nhóm RFM</div>
      <div class="rfm-grid">
        <div class="rfm-item">
          <div style="color:var(--primary);display:flex;justify-content:center;margin-bottom:4px">${IC.calendar}</div>
          <div class="rfm-value">${lead.recency}</div>
          <div class="rfm-label">Ngày (R)</div>
        </div>
        <div class="rfm-item">
          <div style="color:var(--success);display:flex;justify-content:center;margin-bottom:4px">${IC.refresh}</div>
          <div class="rfm-value">${lead.frequency}</div>
          <div class="rfm-label">Lần (F)</div>
        </div>
        <div class="rfm-item">
          <div style="color:var(--warning);display:flex;justify-content:center;margin-bottom:4px">${IC.star}</div>
          <div class="rfm-value">${lead.engagementValue}</div>
          <div class="rfm-label">Điểm (E)</div>
        </div>
      </div>
    </div>

    <!-- Interaction -->
    <div>
      <div class="section-title">Lịch Sử Tương Tác</div>
      <div class="interaction-metrics">
        <div class="interaction-item">
          <div class="interaction-icon" style="background:#fef3c7;color:#d97706">${IC.crown}</div>
          <div class="interaction-count">${lead.voucherCount}</div>
          <div class="interaction-label">Voucher nhận</div>
        </div>
        <div class="interaction-item">
          <div class="interaction-icon" style="background:#eff6ff;color:var(--primary)">${IC.chat}</div>
          <div class="interaction-count">${lead.fbMessages}</div>
          <div class="interaction-label">Chat FB</div>
        </div>
        <div class="interaction-item">
          <div class="interaction-icon" style="background:#f0fdf4;color:var(--success)">${IC.website}</div>
          <div class="interaction-count">${lead.totalChannels}</div>
          <div class="interaction-label">Kênh tương tác</div>
        </div>
      </div>
    </div>
    <div class="divider"></div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span class="chip ${lead.scoreLabel === 'Nóng' ? 'chip-danger' : lead.scoreLabel === 'Ấm' ? 'chip-warning' : 'chip-primary'}">${lead.scoreLabel} · ${lead.leadScore}đ</span>
      <span style="font-size:11px;color:var(--text-muted)">${lead.stage}</span>
    </div>
  </div>`;
}

function initProfileCharts() {
  document.querySelectorAll('.profile-donut').forEach(canvas => {
    const fb = parseInt(canvas.dataset.fb);
    const zalo = parseInt(canvas.dataset.zalo);
    const mini = parseInt(canvas.dataset.mini);
    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [fb, zalo, Math.max(0, mini)],
          backgroundColor: ['#2563eb', '#22c55e', '#1e3a8a'],
          borderWidth: 2,
          borderColor: '#fff',
        }]
      },
      options: {
        responsive: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        cutout: '60%',
        animation: { duration: 500 },
      }
    });
  });
}

function filterProfiles(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('.profile-card').forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = (!q || text.includes(q)) ? '' : 'none';
  });
}

function filterProfilesByStage(stage) {
  document.querySelectorAll('.profile-card').forEach((card, i) => {
    if (!stage) { card.style.display = ''; return; }
    const lead = DB.leads[i];
    if (!lead) return;
    card.style.display = lead.stage === stage ? '' : 'none';
  });
}

function openProfileDetail(leadId) {
  openLeadModal(leadId);
}

// ============================================================
// 2. CDP RFM – Báo cáo RFM & Loyalty
// ============================================================
function renderCDPRFM(container) {
  const champions = DB.leads.filter(l => l.rfm === 'Champions').length;
  const loyal = DB.leads.filter(l => l.rfm === 'Loyal').length;
  const promising = DB.leads.filter(l => l.rfm === 'Promising').length;
  const atRisk = DB.leads.filter(l => l.rfm === 'AtRisk').length;

  container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">${IC.rfm} Báo cáo RFM &amp; Loyalty</div>
        <div class="page-subtitle">Phân nhóm và phân tích mức độ gắn kết của học sinh</div>
      </div>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-secondary btn-sm" onclick="showToast('Đang xuất Excel...','info')">${IC.fileSpreadsheet} Xuất Excel</button>
      <button class="btn btn-secondary btn-sm" onclick="showToast('Đang xuất PDF...','info')">${IC.fileText} Xuất PDF</button>
    </div>
  </div>

  <!-- RFM Group Stats -->
  <div class="stats-grid" style="padding:20px 20px 0">
    ${[
      { label: 'Champions', desc: 'Tương tác cao, gần đây', value: champions, color: '#ef4444', bg: '#fee2e2', pct: Math.round(champions / DB.leads.length * 100), icon: IC.trophy },
      { label: 'Loyal', desc: 'Tương tác ổn định', value: loyal, color: '#d97706', bg: '#fef3c7', pct: Math.round(loyal / DB.leads.length * 100), icon: IC.star },
      { label: 'Promising', desc: 'Tiềm năng cao', value: promising, color: '#16a34a', bg: '#dcfce7', pct: Math.round(promising / DB.leads.length * 100), icon: IC.trending },
      { label: 'At Risk', desc: 'Cần chăm sóc ngay', value: atRisk, color: '#7c3aed', bg: '#f5f3ff', pct: Math.round(atRisk / DB.leads.length * 100), icon: IC.alertTriangle },
    ].map(s => `
    <div class="stat-card">
      <div class="stat-icon" style="background:${s.bg};color:${s.color}">${s.icon}</div>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:600;margin-bottom:2px">${s.label}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:8px">${s.desc}</div>
        <div style="font-size:24px;font-weight:700;color:${s.color}">${s.value} <span style="font-size:13px;font-weight:400">học sinh</span></div>
        <div class="score-bar mt-2"><div class="score-fill" style="width:${s.pct}%;background:${s.color}"></div></div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:3px">${s.pct}% tổng số lead</div>
      </div>
    </div>`).join('')}
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:20px 20px 0">
    <!-- RFM Heatmap -->
    <div class="chart-card">
      <div class="chart-title">
        Heatmap RFM 
        <span style="font-size:11px;font-weight:400;color:var(--text-muted)">Recency × Frequency</span>
      </div>
      ${renderRFMHeatmap()}
    </div>
    <!-- Distribution Chart -->
    <div class="chart-card">
      <div class="chart-title">Phân bố nhóm RFM</div>
      <div class="chart-canvas-wrapper"><canvas id="rfmPieChart"></canvas></div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:2fr 1fr;gap:14px;padding:14px 20px 0">
    <!-- At Risk Table -->
    <div class="chart-card">
      <div class="chart-title">
        <span style="display:flex;align-items:center;gap:6px">${IC.alertTriangle} Học sinh cần chăm sóc ngay</span>
        <span class="chip chip-danger">${atRisk} học sinh</span>
      </div>
      <table class="data-table" style="margin-top:-8px">
        <thead>
          <tr><th>Học sinh</th><th>Ngày cuối tương tác</th><th>Tần suất</th><th>Điểm E</th><th>Hành động</th></tr>
        </thead>
        <tbody>
          ${DB.leads.filter(l => l.rfm === 'AtRisk').slice(0, 6).map(l => `
          <tr>
            <td><strong>${l.name}</strong><br><span class="td-muted">${l.phone}</span></td>
            <td><span style="color:var(--danger)">${l.recency} ngày trước</span></td>
            <td>${l.frequency} lần</td>
            <td><span class="chip ${l.engagementValue > 50 ? 'chip-warning' : 'chip-danger'}">${l.engagementValue}</span></td>
            <td>
              <button class="btn btn-primary btn-sm" onclick="showToast('Đã gửi nhắc nhở cho ${l.name}!','success')">Liên hệ ngay</button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <!-- Loyalty metrics -->
    <div class="chart-card">
      <div class="chart-title">Chỉ số Loyalty</div>
      ${[
      { label: 'TB. Recency', value: Math.round(DB.leads.reduce((a, b) => a + b.recency, 0) / DB.leads.length) + ' ngày', color: '#2563eb', icon: IC.calendar },
      { label: 'TB. Frequency', value: Math.round(DB.leads.reduce((a, b) => a + b.frequency, 0) / DB.leads.length) + ' lần', color: '#22c55e', icon: IC.refresh },
      { label: 'TB. Engagement', value: Math.round(DB.leads.reduce((a, b) => a + b.engagementValue, 0) / DB.leads.length), color: '#f59e0b', icon: IC.star },
      { label: 'Tỷ lệ giữ chân', value: '73%', color: '#8b5cf6', icon: IC.trending },
      { label: 'NPS Score', value: '+42', color: '#06b6d4', icon: IC.crown },
    ].map(m => `
      <div style="display:flex;align-items:center;gap:8px;padding:10px;background:var(--bg);border-radius:var(--radius);margin-bottom:6px">
        <div style="width:32px;height:32px;border-radius:8px;background:white;border:1.5px solid var(--border);display:flex;align-items:center;justify-content:center;color:${m.color}">${m.icon}</div>
        <div>
          <div style="font-size:11px;color:var(--text-muted)">${m.label}</div>
          <div style="font-size:16px;font-weight:700;color:${m.color}">${m.value}</div>
        </div>
      </div>`).join('')}
    </div>
  </div>

  <!-- ─────────────────────────────────────────────────── -->
  <!--  PHÂN TÍCH CHÂN DUNG HỌC SINH CHI TIẾT             -->
  <!-- ─────────────────────────────────────────────────── -->
  <div style="padding:24px 20px 10px">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px">
      <div style="width:4px;height:24px;background:linear-gradient(180deg,#2563eb,#8b5cf6);border-radius:4px;flex-shrink:0"></div>
      <div style="font-size:15px;font-weight:700">${IC.barChart} Phân tích Chân dung Học sinh Chi tiết</div>
    </div>
    <div style="font-size:12px;color:var(--text-muted);margin-left:14px">Insight chiến lược giúp nhà trường tiếp cận & tuyển sinh đúng mục tiêu</div>
  </div>

  <!-- Hàng 1: Ngành học & Kênh thông tin -->
  <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:14px;padding:0 20px 14px">
    <div class="chart-card">
      <div class="chart-title">
        ${IC.barChart} % Học sinh quan tâm theo ngành học
        <span style="font-size:10.5px;font-weight:400;color:var(--text-muted)">Dựa trên ${DB.leads.length} leads</span>
      </div>
      <div class="chart-canvas-wrapper" style="height:220px"><canvas id="courseInterestChart"></canvas></div>
    </div>
    <div class="chart-card">
      <div class="chart-title">
        ${IC.campaign} Kênh thông tin học sinh tìm hiểu nhiều nhất
        <span style="font-size:10.5px;font-weight:400;color:var(--text-muted)">Lượt tương tác tổng hợp</span>
      </div>
      <div class="chart-canvas-wrapper" style="height:220px"><canvas id="channelInfoChart"></canvas></div>
    </div>
  </div>

  <!-- Hàng 2: Visit Quiz hàng ngày & Trình độ × Ngành -->
  <div style="display:grid;grid-template-columns:1fr 1.1fr;gap:14px;padding:0 20px 14px">
    <div class="chart-card">
      <div class="chart-title">
        ${IC.lineChart} Tỉ lệ visit Quiz hàng ngày – 14 ngày gần nhất
        <span class="chip chip-success" style="font-size:10px">+18% so tuần trước</span>
      </div>
      <div class="chart-canvas-wrapper" style="height:200px"><canvas id="dailyQuizChart"></canvas></div>
    </div>
    <div class="chart-card">
      <div class="chart-title">
        ${IC.crown} Trình độ Khá/Giỏi chọn ngành theo lĩnh vực
        <span style="font-size:10.5px;font-weight:400;color:var(--text-muted)">% trong từng lĩnh vực (stacked)</span>
      </div>
      <div class="chart-canvas-wrapper" style="height:200px"><canvas id="academicMajorChart"></canvas></div>
    </div>
  </div>

  <!-- Hàng 3: Khu vực địa lý & Chuyển đổi theo lớp -->
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:0 20px 14px">
    <div class="chart-card">
      <div class="chart-title">
        ${IC.map} Phân bố học sinh theo khu vực địa lý
        <span style="font-size:10.5px;font-weight:400;color:var(--text-muted)">Tiềm năng tuyển sinh từng vùng</span>
      </div>
      <div class="chart-canvas-wrapper" style="height:210px"><canvas id="geoChart"></canvas></div>
    </div>
    <div class="chart-card">
      <div class="chart-title">
        ${IC.funnel} Lead → Nhập học theo Lớp 10 / 11 / 12
        <span style="font-size:10.5px;font-weight:400;color:var(--text-muted)">Tỉ lệ chuyển đổi kép</span>
      </div>
      <div class="chart-canvas-wrapper" style="height:210px"><canvas id="classConvChart"></canvas></div>
    </div>
  </div>

  <!-- Hàng 4: Giờ hoạt động & Chất lượng lead -->
  <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:14px;padding:0 20px 14px">
    <div class="chart-card">
      <div class="chart-title">
        ${IC.clock} Heatmap hoạt động theo giờ trong ngày
        <span style="font-size:10.5px;font-weight:400;color:var(--text-muted)">Khung giờ vàng tiếp cận học sinh</span>
      </div>
      ${renderHourlyHeatmap()}
    </div>
    <div class="chart-card">
      <div class="chart-title">
        ${IC.score} Điểm chất lượng Lead trung bình theo nguồn
        <span style="font-size:10.5px;font-weight:400;color:var(--text-muted)">Avg. Lead Score / 100</span>
      </div>
      <div class="chart-canvas-wrapper" style="height:210px"><canvas id="leadQualityChart"></canvas></div>
    </div>
  </div>

  <!-- Insight block -->
  <div style="padding:0 20px 24px">
    <div class="chart-card" style="background:linear-gradient(135deg,#1e3a8a 0%,#2563eb 55%,#7c3aed 100%);border:none">
      <div style="font-size:14px;font-weight:700;margin-bottom:14px;color:white;display:flex;align-items:center;gap:8px">${IC.infoCircle} Insight &amp; Khuyến nghị Tuyển sinh</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
        ${[
      { icon: IC.campaign, title: 'Kênh ưu tiên', desc: 'Facebook &amp; Zalo chiếm 68% lead. Tăng ngân sách Zalo Ads để mở rộng reach thêm 25%.', color: '#bfdbfe' },
      { icon: IC.clock, title: 'Giờ vàng', desc: '15h–21h là khung giờ học sinh tương tác cao nhất. Nên đăng bài &amp; chạy ads trong khung này.', color: '#bbf7d0' },
      { icon: IC.barChart, title: 'Ngành hot', desc: 'CNTT &amp; Kỹ thuật phần mềm chiếm 45% sở thích. Đây là ngành cần đẩy mạnh truyền thông nhất.', color: '#fde68a' },
      { icon: IC.trophy, title: 'Nhóm tiềm năng', desc: 'Học sinh lớp 12 có tỉ lệ chuyển đổi cao nhất 31%. Tập trung chiến dịch retargeting nhóm này.', color: '#f9a8d4' },
    ].map(i => `
        <div style="background:rgba(255,255,255,0.13);border-radius:10px;padding:14px;border:1px solid rgba(255,255,255,0.15)">
          <div style="width:36px;height:36px;border-radius:9px;background:rgba(255,255,255,0.18);display:flex;align-items:center;justify-content:center;margin-bottom:8px;color:white">${i.icon}</div>
          <div style="font-size:12.5px;font-weight:700;color:${i.color};margin-bottom:5px">${i.title}</div>
          <div style="font-size:11.5px;color:rgba(255,255,255,0.88);line-height:1.55">${i.desc}</div>
        </div>`).join('')}
      </div>
    </div>
  </div>`;

  // ── Chart init ──────────────────────────────────────────
  setTimeout(() => {
    // 1. RFM Donut
    const rfmCtx = document.getElementById('rfmPieChart')?.getContext('2d');
    if (rfmCtx) {
      new Chart(rfmCtx, {
        type: 'doughnut',
        data: { labels: ['Champions', 'Loyal', 'Promising', 'At Risk'], datasets: [{ data: [champions, loyal, promising, atRisk], backgroundColor: ['#ef4444', '#f59e0b', '#22c55e', '#8b5cf6'], borderWidth: 3, borderColor: '#fff' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } } }, cutout: '60%' }
      });
    }

    // 2. Course interest – horizontal bar
    const courseCtx = document.getElementById('courseInterestChart')?.getContext('2d');
    if (courseCtx) {
      const counts = COURSES.map(c => DB.leads.filter(l => l.course === c).length);
      const total = counts.reduce((a, b) => a + b, 0);
      const pcts = counts.map(v => Math.round(v / total * 100));
      new Chart(courseCtx, {
        type: 'bar',
        data: {
          labels: COURSES.map(c => c.length > 22 ? c.substring(0, 20) + '…' : c),
          datasets: [{ label: '% Quan tâm', data: pcts, backgroundColor: ['#1e40af', '#2563eb', '#f59e0b', '#8b5cf6', '#06b6d4'], borderRadius: 6, borderSkipped: false }]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ` ${ctx.raw}%  (${counts[ctx.dataIndex]} học sinh)` } } },
          scales: { x: { beginAtZero: true, max: 45, grid: { color: '#f1f5f9' }, ticks: { callback: v => v + '%' } }, y: { grid: { display: false }, ticks: { font: { size: 11 } } } }
        }
      });
    }

    // 3. Channel info – polar area
    const chCtx = document.getElementById('channelInfoChart')?.getContext('2d');
    if (chCtx) {
      const srcData = SOURCES.map(s => DB.leads.filter(l => l.source === s).length * rndInt(8, 20));
      new Chart(chCtx, {
        type: 'polarArea',
        data: { labels: SOURCES, datasets: [{ data: srcData, backgroundColor: ['rgba(37,99,235,0.75)', 'rgba(34,197,94,0.75)', 'rgba(124,58,237,0.75)', 'rgba(245,158,11,0.75)', 'rgba(236,72,153,0.75)', 'rgba(6,182,212,0.75)'], borderWidth: 2, borderColor: '#fff' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { font: { size: 11 }, padding: 8 } } }, scales: { r: { grid: { color: '#f1f5f9' }, ticks: { display: false } } } }
      });
    }

    // 4. Daily Quiz visits – line chart
    const quizCtx = document.getElementById('dailyQuizChart')?.getContext('2d');
    if (quizCtx) {
      const days14 = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }); });
      const vis = [18, 22, 19, 31, 28, 45, 38, 52, 41, 60, 55, 68, 72, 85];
      const done = vis.map(v => Math.round(v * (0.58 + Math.random() * 0.22)));
      new Chart(quizCtx, {
        type: 'line',
        data: {
          labels: days14, datasets: [
            { label: 'Truy cập Quiz', data: vis, borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,0.08)', tension: 0.4, fill: true, pointRadius: 3, pointBackgroundColor: '#2563eb' },
            { label: 'Hoàn thành Quiz', data: done, borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.06)', tension: 0.4, fill: true, pointRadius: 3, pointBackgroundColor: '#22c55e', borderDash: [5, 3] },
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 8 } } }, scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false }, ticks: { font: { size: 10 }, maxRotation: 45 } } } }
      });
    }

    // 5. Academic level × Major – stacked bar
    const acadCtx = document.getElementById('academicMajorChart')?.getContext('2d');
    if (acadCtx) {
      new Chart(acadCtx, {
        type: 'bar',
        data: {
          labels: ['Kỹ thuật', 'Công nghệ', 'Kinh doanh', 'Ngôn ngữ', 'Sáng tạo'],
          datasets: [
            { label: 'Giỏi (≥8.0)', data: [42, 38, 25, 30, 20], backgroundColor: '#1e40af', borderRadius: 4 },
            { label: 'Khá (6.5–7.9)', data: [35, 32, 40, 38, 30], backgroundColor: '#60a5fa', borderRadius: 4 },
            { label: 'Trung bình trở xuống', data: [23, 30, 35, 32, 50], backgroundColor: '#bfdbfe', borderRadius: 4 },
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { font: { size: 10 }, padding: 8 } }, tooltip: { callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.raw}%` } } },
          scales: { x: { stacked: true, grid: { display: false }, ticks: { font: { size: 10 } } }, y: { stacked: true, grid: { color: '#f1f5f9' }, max: 100, ticks: { callback: v => v + '%' } } }
        }
      });
    }

    // 6. Geographic – horizontal bar
    const geoCtx = document.getElementById('geoChart')?.getContext('2d');
    if (geoCtx) {
      const areaData = AREAS.map(a => ({ area: a, n: DB.leads.filter(l => l.area === a).length + rndInt(1, 8) })).sort((a, b) => b.n - a.n);
      new Chart(geoCtx, {
        type: 'bar',
        data: { labels: areaData.map(a => a.area), datasets: [{ label: 'Số học sinh', data: areaData.map(a => a.n), backgroundColor: ['#1e40af', '#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'], borderRadius: 5, borderSkipped: false }] },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, grid: { color: '#f1f5f9' } }, y: { grid: { display: false }, ticks: { font: { size: 11 } } } } }
      });
    }

    // 7. Class conversion combo (bar + line)
    const clCtx = document.getElementById('classConvChart')?.getContext('2d');
    if (clCtx) {
      const l10 = DB.leads.filter(l => l.class === 'Lớp 10').length || 8;
      const l11 = DB.leads.filter(l => l.class === 'Lớp 11').length || 11;
      const l12 = DB.leads.filter(l => l.class === 'Lớp 12').length || 9;
      new Chart(clCtx, {
        type: 'bar',
        data: {
          labels: ['Lớp 10', 'Lớp 11', 'Lớp 12'], datasets: [
            { label: 'Tổng lead', data: [l10, l11, l12], backgroundColor: ['rgba(37,99,235,0.25)', 'rgba(37,99,235,0.5)', 'rgba(37,99,235,0.75)'], borderRadius: 6, yAxisID: 'y' },
            { label: 'Nhập học', data: [Math.round(l10 * 0.12), Math.round(l11 * 0.22), Math.round(l12 * 0.31)], backgroundColor: ['rgba(34,197,94,0.35)', 'rgba(34,197,94,0.6)', 'rgba(34,197,94,0.9)'], borderRadius: 6, yAxisID: 'y' },
            { label: 'Tỉ lệ chuyển đổi', data: [12, 22, 31], type: 'line', borderColor: '#f59e0b', backgroundColor: 'transparent', pointBackgroundColor: '#f59e0b', pointRadius: 5, tension: 0.4, yAxisID: 'y2' },
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { font: { size: 10 }, padding: 8 } } },
          scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, y2: { position: 'right', beginAtZero: true, max: 50, grid: { display: false }, ticks: { callback: v => v + '%', font: { size: 10 } } }, x: { grid: { display: false } } }
        }
      });
    }

    // 8. Lead quality by source – radar
    const qualCtx = document.getElementById('leadQualityChart')?.getContext('2d');
    if (qualCtx) {
      const avgScores = SOURCES.map(src => {
        const sl = DB.leads.filter(l => l.source === src);
        return sl.length ? Math.round(sl.reduce((a, b) => a + b.leadScore, 0) / sl.length) : 0;
      });
      new Chart(qualCtx, {
        type: 'radar',
        data: { labels: SOURCES, datasets: [{ label: 'Avg Score', data: avgScores, backgroundColor: 'rgba(37,99,235,0.14)', borderColor: '#2563eb', pointBackgroundColor: ['#2563eb', '#22c55e', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4'], pointRadius: 5, borderWidth: 2 }] },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ` Điểm TB: ${ctx.raw}/100` } } },
          scales: { r: { beginAtZero: true, max: 100, grid: { color: '#e2e8f0' }, pointLabels: { font: { size: 11 }, color: '#334155' }, ticks: { display: false } } }
        }
      });
    }
  }, 160);
}

// Hourly activity heatmap helper
function renderHourlyHeatmap() {
  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  // Peak hours data: morning 7-9, lunch 11-13, evening 15-21, night 22-23
  const hourActivity = [
    [2, 1, 1, 2, 3, 5, 8, 12, 10, 7, 5, 9, 10, 8, 6, 10, 15, 20, 25, 28, 22, 14, 8, 3],  // T2
    [2, 1, 1, 2, 3, 5, 8, 12, 10, 8, 5, 8, 12, 9, 7, 12, 18, 22, 28, 30, 24, 15, 9, 4],  // T3
    [1, 1, 1, 2, 3, 4, 7, 11, 9, 7, 4, 7, 9, 7, 5, 9, 14, 19, 22, 26, 20, 12, 7, 3],    // T4
    [2, 1, 1, 2, 3, 5, 9, 13, 11, 8, 6, 10, 12, 10, 8, 13, 19, 24, 29, 33, 26, 16, 9, 4],// T5
    [2, 1, 1, 2, 4, 6, 10, 14, 12, 9, 7, 11, 14, 11, 9, 15, 22, 28, 35, 40, 30, 18, 10, 5],//T6
    [3, 2, 2, 3, 5, 8, 12, 18, 16, 12, 10, 14, 18, 16, 14, 18, 28, 35, 42, 48, 38, 22, 13, 6],//T7
    [2, 1, 1, 2, 4, 6, 9, 14, 12, 9, 7, 10, 13, 11, 9, 13, 20, 26, 32, 38, 28, 17, 9, 4], // CN
  ];
  const maxVal = 48;

  function heatColor(v) {
    const t = v / maxVal;
    if (t > 0.8) return '#1e40af';
    if (t > 0.6) return '#2563eb';
    if (t > 0.4) return '#60a5fa';
    if (t > 0.2) return '#93c5fd';
    if (t > 0.05) return '#dbeafe';
    return '#f1f5f9';
  }

  const shownHours = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];

  return `
  <div style="overflow-x:auto">
    <div style="min-width:420px">
      <div style="display:flex;gap:2px;margin-left:30px;margin-bottom:2px">
        ${shownHours.map(h => `<div style="width:22px;text-align:center;font-size:9px;color:var(--text-muted)">${h}h</div>`).join('')}
      </div>
      ${days.map((day, di) => `
      <div style="display:flex;align-items:center;gap:2px;margin-bottom:2px">
        <div style="width:26px;font-size:10px;color:var(--text-muted);font-weight:600;text-align:right;padding-right:4px">${day}</div>
        ${shownHours.map(h => {
    const v = hourActivity[di][h];
    return `<div style="width:22px;height:22px;border-radius:4px;background:${heatColor(v)};cursor:pointer;transition:transform 0.15s;flex-shrink:0"
                       title="${day} ${h}h: ${v} tương tác"
                       onmouseover="this.style.transform='scale(1.3)'"
                       onmouseout="this.style.transform='scale(1)'"></div>`;
  }).join('')}
      </div>`).join('')}
      <div style="margin-top:10px;display:flex;align-items:center;gap:6px;font-size:10px;color:var(--text-muted)">
        <span>Thấp</span>
        ${['#f1f5f9', '#dbeafe', '#93c5fd', '#60a5fa', '#2563eb', '#1e40af'].map(c => `<div style="width:18px;height:10px;border-radius:3px;background:${c}"></div>`).join('')}
        <span>Cao</span>
        <span style="margin-left:8px;color:var(--primary);font-weight:600">⭐ Giờ vàng: 15h–21h (Thứ 7)</span>
      </div>
    </div>
  </div>`;
}

function renderRFMHeatmap() {
  const cells = [];
  const intensities = [
    [95, 80, 60, 40, 20],
    [75, 65, 50, 35, 15],
    [55, 48, 35, 25, 10],
    [35, 30, 22, 15, 8],
    [15, 12, 10, 6, 3],
  ];
  const labels = ['5', '4', '3', '2', '1'];
  const fLabels = ['1', '2', '3', '4', '5'];

  function getColor(val) {
    if (val > 80) return '#1e40af';
    if (val > 60) return '#2563eb';
    if (val > 40) return '#60a5fa';
    if (val > 20) return '#93c5fd';
    return '#dbeafe';
  }

  return `
  <div style="display:flex;flex-direction:column;gap:2px">
    <div style="display:flex;gap:2px;margin-left:40px">
      ${fLabels.map(f => `<div style="width:36px;text-align:center;font-size:10px;color:var(--text-muted)">F${f}</div>`).join('')}
    </div>
    ${intensities.map((row, ri) => `
    <div style="display:flex;align-items:center;gap:2px">
      <div style="width:34px;font-size:10px;color:var(--text-muted);text-align:right;padding-right:4px">R${labels[ri]}</div>
      ${row.map((val, ci) => `
      <div style="width:36px;height:36px;border-radius:6px;background:${getColor(val)};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:white;cursor:pointer;transition:transform 0.2s"
           onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'"
           title="R${labels[ri]} × F${fLabels[ci]}: ${val} leads">${val}</div>`).join('')}
    </div>`).join('')}
    <div style="margin-top:8px;display:flex;align-items:center;gap:6px;font-size:10px;color:var(--text-muted)">
      <span>Thấp</span>
      ${['#dbeafe', '#93c5fd', '#60a5fa', '#2563eb', '#1e40af'].map(c => `<div style="width:20px;height:10px;border-radius:3px;background:${c}"></div>`).join('')}
      <span>Cao</span>
    </div>
  </div>`;
}

// ============================================================
// 3. CDP CAMPAIGN – Báo cáo Chiến dịch Real-time  
// ============================================================
function renderCDPCampaign(container) {
  const totalLeads = DB.leads.length;
  container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">${IC.campaign} Báo cáo Chiến dịch Real-time</div>
        <div class="page-subtitle">ROI, Lead theo nguồn và Funnel chuyển đổi toàn diện</div>
      </div>
    </div>
    <div class="page-header-actions">
      <select class="form-input form-select" style="font-size:12px;padding:6px 28px 6px 10px;height:34px">
        <option>Tháng 3/2026</option><option>Tháng 2/2026</option><option>Q1/2026</option>
      </select>
      <button class="btn btn-secondary btn-sm" onclick="showToast('Đang xuất báo cáo...','info')">${IC.fileSpreadsheet} Xuất Excel</button>
      <button class="btn btn-secondary btn-sm" onclick="showToast('Đang tạo PDF...','info')">${IC.fileText} Xuất PDF</button>
    </div>
  </div>

  <!-- KPI Stats -->
  <div class="stats-grid" style="padding:20px 20px 0">
    ${[
      { label: 'Tổng lead', value: totalLeads, change: '+12%', up: true, icon: IC.users, color: '#2563eb', bg: '#eff6ff' },
      { label: 'Chi phí / Lead', value: '1.1M đ', change: '-5%', up: true, icon: IC.trending, color: '#16a34a', bg: '#dcfce7' },
      { label: 'Doanh thu dự kiến', value: '760M đ', change: '+28%', up: true, icon: IC.lineChart, color: '#d97706', bg: '#fef3c7' },
      { label: 'ROI trung bình', value: '443%', change: '+15%', up: true, icon: IC.barChart, color: '#7c3aed', bg: '#f5f3ff' },
      { label: 'Tỷ lệ nhập học', value: '11.5%', change: '+2.3%', up: true, icon: IC.crown, color: '#0891b2', bg: '#ecfeff' },
    ].map(s => `
    <div class="stat-card">
      <div class="stat-icon" style="background:${s.bg};color:${s.color};font-size:18px">${s.icon}</div>
      <div class="stat-body">
        <div class="stat-label">${s.label}</div>
        <div class="stat-value" style="font-size:18px;color:${s.color}">${s.value}</div>
        <div class="stat-change ${s.up ? 'up' : 'down'}">${s.up ? '↑' : '↓'} ${s.change} so với tháng trước</div>
      </div>
    </div>`).join('')}
  </div>

  <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:14px;padding:20px 20px 0">
    <!-- Conversion Funnel -->
    <div class="chart-card">
      <div class="chart-title">
        Funnel Chuyển đổi
        <span style="font-size:11px;color:var(--text-muted);font-weight:400">Website → Nhập học</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        ${renderFunnelSteps()}
      </div>
    </div>
    <!-- Source Distribution -->
    <div class="chart-card">
      <div class="chart-title">Lead theo Nguồn</div>
      <div class="chart-canvas-wrapper" style="height:220px"><canvas id="sourceChart"></canvas></div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:14px 20px 0">
    <div class="chart-card">
      <div class="chart-title">Lead theo Tháng</div>
      <div class="chart-canvas-wrapper" style="height:200px"><canvas id="monthlyChart"></canvas></div>
    </div>
    <div class="chart-card">
      <div class="chart-title">So sánh Chiến dịch</div>
      <div class="chart-canvas-wrapper" style="height:200px"><canvas id="campaignChart"></canvas></div>
    </div>
  </div>

  <!-- Campaign Table -->
  <div class="table-wrapper" style="margin-top:14px;margin-left:20px;margin-right:20px;margin-bottom:20px">
    <div class="table-header">
      <div class="table-title">Chi tiết Chiến dịch</div>
      <button class="btn btn-secondary btn-sm" onclick="showToast('Tính năng thêm chiến dịch đang phát triển')">+ Thêm chiến dịch</button>
    </div>
    <table class="data-table">
      <thead><tr><th>Chiến dịch</th><th>Ngân sách</th><th>Lead</th><th>Nhập học</th><th>Doanh thu</th><th>ROI</th><th>CPL</th><th>Trạng thái</th></tr></thead>
      <tbody>
        ${DB.campaigns.map(c => `
        <tr>
          <td><strong>${c.name}</strong></td>
          <td>${(c.budget / 1e6).toFixed(0)}M đ</td>
          <td><strong>${c.leads}</strong></td>
          <td><strong style="color:var(--success)">${c.enrolled}</strong></td>
          <td style="color:var(--primary);font-weight:600">${(c.revenue / 1e6).toFixed(0)}M đ</td>
          <td><span class="chip chip-success">+${c.roi}%</span></td>
          <td class="td-muted">${(c.cpl / 1000).toFixed(0)}K đ</td>
          <td><span class="chip ${c.status === 'active' ? 'chip-success' : 'chip-gray'}">${c.status === 'active' ? 'Đang chạy' : 'Hoàn tất'}</span></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;

  setTimeout(initCampaignCharts, 150);
}

function renderFunnelSteps() {
  const steps = [
    { label: 'Website Visit', count: 2840, color: '#2563eb', icon: IC.website },
    { label: 'Minigame', count: 1250, color: '#7c3aed', icon: IC.gamepad },
    { label: 'Quiz', count: 680, color: '#f59e0b', icon: IC.quiz },
    { label: 'Chat tư vấn', count: 420, color: '#22c55e', icon: IC.chat },
    { label: 'Đăng ký', count: 185, color: '#06b6d4', icon: IC.fileText },
    { label: 'Nhập học', count: DB.leads.filter(l => l.stage === 'Nhập học').length * 8, color: '#ef4444', icon: IC.crown },
  ];
  const max = steps[0].count;
  return steps.map((s, i) => {
    const pct = Math.round(s.count / max * 100);
    const convPct = i > 0 ? Math.round(s.count / steps[i - 1].count * 100) : 100;
    return `
    <div class="funnel-step">
      <div class="funnel-label" style="font-size:12px;font-weight:500;width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:5px;color:var(--text-muted)">${s.icon}<span>${s.label}</span></div>
      <div class="funnel-bar-wrapper">
        <div class="funnel-bar" style="width:${pct}%;background:${s.color};">
          <span>${s.count.toLocaleString('vi-VN')}</span>
        </div>
      </div>
      <div class="funnel-pct" style="color:${i > 0 ? 'var(--success)' : 'var(--text-muted)'}">${i > 0 ? convPct + '%' : ''}</div>
    </div>`;
  }).join('');
}

function initCampaignCharts() {
  const sourceCtx = document.getElementById('sourceChart')?.getContext('2d');
  if (sourceCtx) {
    const sourceCounts = SOURCES.map(s => DB.leads.filter(l => l.source === s).length);
    new Chart(sourceCtx, {
      type: 'bar',
      data: {
        labels: SOURCES,
        datasets: [{
          data: sourceCounts,
          backgroundColor: ['#2563eb', '#22c55e', '#7c3aed', '#f59e0b', '#ec4899', '#06b6d4'],
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } },
      }
    });
  }

  const monthCtx = document.getElementById('monthlyChart')?.getContext('2d');
  if (monthCtx) {
    const months = ['T10', 'T11', 'T12', 'T1', 'T2', 'T3'];
    new Chart(monthCtx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'Lead mới', data: [28, 35, 42, 38, 45, DB.leads.length], borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,0.08)', tension: 0.4, fill: true, pointRadius: 4 },
          { label: 'Nhập học', data: [8, 12, 15, 10, 14, DB.leads.filter(l => l.stage === 'Nhập học').length * 2], borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.08)', tension: 0.4, fill: true, pointRadius: 4 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 8 } } },
        scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } },
      }
    });
  }

  const campaignCtx = document.getElementById('campaignChart')?.getContext('2d');
  if (campaignCtx) {
    new Chart(campaignCtx, {
      type: 'bar',
      data: {
        labels: DB.campaigns.map(c => c.name),
        datasets: [
          { label: 'Lead', data: DB.campaigns.map(c => c.leads), backgroundColor: '#93c5fd', borderRadius: 4 },
          { label: 'Nhập học', data: DB.campaigns.map(c => c.enrolled), backgroundColor: '#2563eb', borderRadius: 4 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 8 } } },
        scales: {
          y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
          x: { grid: { display: false } },
        },
        barPercentage: 0.7,
      }
    });
  }
}

// ============================================================
// 4. CDP SCORING – Lead Scoring & Sales Priority
// ============================================================
function renderCDPScoring(container) {
  const sorted = [...DB.leads].sort((a, b) => b.leadScore - a.leadScore);

  container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">🎯 Lead Scoring & Chân dung Khách hàng</div>
        <div class="page-subtitle">Xếp hạng và gợi ý ưu tiên chăm sóc học sinh theo điểm tương tác</div>
      </div>
    </div>
    <div class="page-header-actions">
      <select class="form-input form-select" style="font-size:12px;padding:6px 28px 6px 10px;height:34px" onchange="filterScoring(this.value)">
        <option value="">Tất cả nhóm</option>
        <option value="Nóng">🔥 Nóng (≥70đ)</option>
        <option value="Ấm">🌡️ Ấm (40-69đ)</option>
        <option value="Lạnh">❄️ Lạnh (<40đ)</option>
      </select>
    </div>
  </div>

  <!-- Score distribution -->
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1.5fr;gap:14px;padding:20px 20px 0">
    ${[
      { label: '🔥 Lead Nóng', desc: '≥ 70 điểm', count: DB.leads.filter(l => l.scoreLabel === 'Nóng').length, color: '#ef4444', bg: '#fee2e2', advice: 'Ưu tiên liên hệ ngay' },
      { label: '🌡️ Lead Ấm', desc: '40-69 điểm', count: DB.leads.filter(l => l.scoreLabel === 'Ấm').length, color: '#d97706', bg: '#fef3c7', advice: 'Theo dõi và nurture' },
      { label: '❄️ Lead Lạnh', desc: '< 40 điểm', count: DB.leads.filter(l => l.scoreLabel === 'Lạnh').length, color: '#2563eb', bg: '#eff6ff', advice: 'Tái kích hoạt dần' },
    ].map(g => `
    <div class="chart-card" style="text-align:center">
      <div style="font-size:16px;font-weight:700;margin-bottom:4px">${g.label}</div>
      <div style="font-size:11px;color:var(--text-muted);margin-bottom:10px">${g.desc}</div>
      <div style="font-size:32px;font-weight:800;color:${g.color}">${g.count}</div>
      <div style="font-size:11px;color:var(--text-muted);margin-top:4px">học sinh</div>
      <div class="score-bar mt-2"><div class="score-fill" style="width:${Math.round(g.count / DB.leads.length * 100)}%;background:${g.color}"></div></div>
      <div style="font-size:10.5px;background:${g.bg};color:${g.color};padding:4px 8px;border-radius:6px;margin-top:8px">${g.advice}</div>
    </div>`).join('')}
    <!-- Score Criteria -->
    <div class="chart-card">
      <div style="font-size:13px;font-weight:600;margin-bottom:12px">📋 Tiêu chí chấm điểm</div>
      ${[
      { criteria: 'Đăng ký online', pts: '+25', active: true },
      { criteria: 'Hoàn thành Quiz', pts: '+20', active: true },
      { criteria: 'Chat tư vấn', pts: '+20', active: true },
      { criteria: 'Nhóm A (Quan tâm cao)', pts: '+20', active: true },
      { criteria: 'Chơi Minigame', pts: '+15', active: true },
      { criteria: 'Mỗi lần truy cập', pts: '+3', active: true },
      { criteria: 'Nhóm B (Quan tâm TB)', pts: '+10', active: false },
    ].map(c => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border)">
        <span style="font-size:12px;color:${c.active ? 'var(--text)' : 'var(--text-muted)'}">${c.criteria}</span>
        <span style="font-size:12px;font-weight:600;color:var(--success)">${c.pts}</span>
      </div>`).join('')}
    </div>
  </div>

  <!-- Scoring Table -->  
  <div class="table-wrapper" style="margin:14px 20px 20px" id="scoringTable">
    <div class="table-header">
      <div class="table-title">Bảng xếp hạng Lead Score</div>
      <span style="font-size:12px;color:var(--text-muted)">Hiển thị ${Math.min(sorted.length, 20)} / ${sorted.length} học sinh</span>
    </div>
    <table class="data-table" id="scoringTableContent">
      <thead>
        <tr><th>#</th><th>Học sinh</th><th>Điểm tổng</th><th>Xếp loại</th><th>Hành vi</th><th>Nhóm</th><th>Last Active</th><th>Gợi ý</th></tr>
      </thead>
      <tbody>
        ${sorted.slice(0, 20).map((lead, i) => {
      const scoreClass = lead.scoreLabel === 'Nóng' ? 'chip-danger' : lead.scoreLabel === 'Ấm' ? 'chip-warning' : 'chip-primary';
      const advice = lead.scoreLabel === 'Nóng' ? '📞 Gọi ngay' : lead.scoreLabel === 'Ấm' ? '📧 Gửi email' : '🔄 Retarget';
      const adviceColor = lead.scoreLabel === 'Nóng' ? 'var(--danger)' : lead.scoreLabel === 'Ấm' ? 'var(--warning)' : 'var(--primary)';
      return `
          <tr onclick="openLeadModal('${lead.id}')" style="cursor:pointer">
            <td style="font-weight:700;color:${i < 3 ? '#d97706' : 'var(--text-muted)'}">${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</td>
            <td>
              <div style="display:flex;align-items:center;gap:8px">
                <div style="width:28px;height:28px;border-radius:50%;background:var(--primary-light);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--primary)">${lead.name.charAt(lead.name.lastIndexOf(' ') + 1)}</div>
                <div>
                  <div style="font-size:12.5px;font-weight:500">${lead.name}</div>
                  <div style="font-size:10.5px;color:var(--text-muted)">${lead.phone}</div>
                </div>
              </div>
            </td>
            <td>
              <div style="font-size:18px;font-weight:700;color:var(--primary)">${lead.leadScore}</div>
              <div class="score-bar" style="width:80px"><div class="score-fill" style="width:${lead.leadScore}%;background:${lead.scoreLabel === 'Nóng' ? '#ef4444' : lead.scoreLabel === 'Ấm' ? '#f59e0b' : '#2563eb'}"></div></div>
            </td>
            <td><span class="chip ${scoreClass}">${lead.scoreLabel}</span></td>
            <td>
              <div style="display:flex;gap:4px;flex-wrap:wrap">
                ${lead.doneQuiz ? '<span class="chip chip-info" style="font-size:9.5px">Quiz</span>' : ''}
                ${lead.playedMinigame ? '<span class="chip chip-purple" style="font-size:9.5px">Game</span>' : ''}
                ${lead.chatted ? '<span class="chip chip-success" style="font-size:9.5px">Chat</span>' : ''}
                ${lead.registered ? '<span class="chip chip-primary" style="font-size:9.5px">Đăng ký</span>' : ''}
              </div>
            </td>
            <td><span class="chip chip-gray" style="font-size:10.5px">Nhóm ${lead.interest}</span></td>
            <td class="td-muted">${lead.createdAt}</td>
            <td>
              <button class="btn btn-sm" style="border:1px solid ${adviceColor};color:${adviceColor};background:${adviceColor}15;font-size:10.5px" onclick="event.stopPropagation();showToast('Đã lên kế hoạch chăm sóc cho ${lead.name}!','success')">${advice}</button>
            </td>
          </tr>`;
    }).join('')}
      </tbody>
    </table>
  </div>

  <!-- 360 Portrait Dashboard -->
  <div style="padding:0 20px 20px">
    <div class="chart-card">
      <div class="chart-title">📊 Chân dung Khách hàng 360° – Tổng hợp</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px">
        <div>
          <div style="font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:8px">FUNNEL TÌNH TRẠNG</div>
          ${STAGES.map(stage => {
      const count = DB.leads.filter(l => l.stage === stage).length;
      const color = STAGE_COLORS[stage];
      return `
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              <div style="width:10px;height:10px;border-radius:50%;background:${color};flex-shrink:0"></div>
              <div style="flex:1;font-size:12px">${stage}</div>
              <div style="font-size:12px;font-weight:600">${count}</div>
              <div class="score-bar" style="width:60px"><div class="score-fill" style="width:${Math.round(count / DB.leads.length * 100)}%;background:${color}"></div></div>
            </div>`;
    }).join('')}
        </div>
        <div>
          <div style="font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:8px">KÊNH TƯƠNG TÁC</div>
          <div class="chart-canvas-wrapper" style="height:160px"><canvas id="channelRadar"></canvas></div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:8px">SO SÁNH NHÓM A/B/C</div>
          <div class="chart-canvas-wrapper" style="height:160px"><canvas id="abcChart"></canvas></div>
        </div>
      </div>
    </div>
  </div>`;

  setTimeout(() => {
    // Radar chart
    const radarCtx = document.getElementById('channelRadar')?.getContext('2d');
    if (radarCtx) {
      new Chart(radarCtx, {
        type: 'radar',
        data: {
          labels: ['Facebook', 'Zalo', 'MiniApp', 'Website', 'Quiz', 'Minigame'],
          datasets: [{
            label: 'Tương tác',
            data: SOURCES.map(s => DB.leads.filter(l => l.source === s).length * 3 + rndInt(5, 20)),
            backgroundColor: 'rgba(37,99,235,0.15)',
            borderColor: '#2563eb',
            pointBackgroundColor: '#2563eb',
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { r: { beginAtZero: true, grid: { color: '#f1f5f9' }, ticks: { display: false } } }
        }
      });
    }

    // A/B/C comparison
    const abcCtx = document.getElementById('abcChart')?.getContext('2d');
    if (abcCtx) {
      const groups = ['A', 'B', 'C'];
      new Chart(abcCtx, {
        type: 'bar',
        data: {
          labels: COURSES.slice(0, 4),
          datasets: groups.map((g, i) => ({
            label: `Nhóm ${g}`,
            data: COURSES.slice(0, 4).map(() => DB.leads.filter(l => l.interest === g).length / 4 + rndInt(-2, 2)),
            backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6'][i],
            borderRadius: 4,
          }))
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { font: { size: 9 }, padding: 6 } } },
          scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false }, ticks: { font: { size: 9 } } } },
          barPercentage: 0.8,
        }
      });
    }
  }, 150);
}

function filterScoring(group) {
  const table = document.querySelector('#scoringTableContent tbody');
  if (!table) return;
  const rows = table.querySelectorAll('tr');
  rows.forEach(row => {
    if (!group) { row.style.display = ''; return; }
    const chip = row.querySelector('.chip');
    if (chip) row.style.display = chip.textContent.includes(group) ? '' : 'none';
  });
}
