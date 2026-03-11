// ============================================================
// CRM.JS – Kanban Board for Education CRM
// ============================================================

function renderCRM(container) {
  const totalLeads = DB.leads.length;
  const hotLeads = DB.leads.filter(l => l.scoreLabel === 'Nóng').length;
  const enrolled = DB.leads.filter(l => l.stage === 'Nhập học').length;
  const convRate = Math.round((enrolled / totalLeads) * 100);

  container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">${IC.funnel} CRM Tuyển sinh – Phễu học sinh</div>
        <div class="page-subtitle">Quản lý toàn bộ hành trình xét tuyển của học sinh</div>
      </div>
    </div>
    <div class="page-header-actions">
      <div class="view-toggle">
        <button class="view-toggle-btn active" title="Kanban">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="4" height="12" rx="1" fill="currentColor"/><rect x="6" y="1" width="4" height="8" rx="1" fill="currentColor" fill-opacity="0.5"/><rect x="11" y="1" width="2" height="5" rx="1" fill="currentColor" fill-opacity="0.3"/></svg>
        </button>
        <button class="view-toggle-btn" title="Danh sách" onclick="renderLeadListView()">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 3h10M2 7h10M2 11h7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </button>
      </div>
      <button class="btn btn-secondary btn-sm" onclick="showCRMFilter()">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1 2.5h11M3 6.5h7M5 10.5h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        Lọc
      </button>
      <button class="btn btn-secondary btn-sm" onclick="showToast('Đang làm mới...','info')">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M11 6.5A4.5 4.5 0 112 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M11 3v3.5H7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <button class="btn btn-primary btn-sm" onclick="showAddLeadModal()">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 2v9M2 6.5h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        Thêm Lead
      </button>
    </div>
  </div>

  <!-- Mini stats bar -->
  <div style="display:flex;gap:10px;padding:10px 20px;background:white;border-bottom:1px solid var(--border)">
    ${[
      { label: 'Tổng lead', value: totalLeads, color: 'var(--primary)', icon: IC.users },
      { label: 'Lead nóng', value: hotLeads, color: 'var(--danger)', icon: IC.lightning },
      { label: 'Đã nhập học', value: enrolled, color: 'var(--success)', icon: IC.trophy },
      { label: 'Tỷ lệ chuyển đổi', value: convRate + '%', color: 'var(--purple)', icon: IC.trending },
    ].map(s => `
    <div style="display:flex;align-items:center;gap:8px;padding:6px 14px;background:var(--bg);border-radius:var(--radius);border:1px solid var(--border)">
      <span>${s.icon}</span>
      <div>
        <div style="font-size:14px;font-weight:700;color:${s.color}">${s.value}</div>
        <div style="font-size:10.5px;color:var(--text-muted)">${s.label}</div>
      </div>
    </div>`).join('')}
    <div style="flex:1"></div>
    <div class="kanban-search" style="max-width:200px">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="5.5" cy="5.5" r="4" stroke="#94a3b8" stroke-width="1.5"/><path d="M9 9L11 11" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/></svg>
      <input type="text" placeholder="Tìm lead..." id="leadSearchInput" oninput="filterLeads(this.value)" />
    </div>
  </div>

  <div class="kanban-wrapper" style="height:calc(100vh - ${52 + 56 + 56}px)">
    <div class="kanban-board" id="kanbanBoard">
      ${STAGES.map(stage => renderKanbanCol(stage)).join('')}
    </div>
  </div>

  <!-- Add Lead Modal -->
  <div id="addLeadModal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:1500;display:none;align-items:center;justify-content:center">
    <div style="background:white;border-radius:12px;padding:28px;width:520px;max-width:95vw;animation:modalIn 0.2s ease">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
        <h3 style="font-size:15px;font-weight:600">➕ Thêm Lead mới</h3>
        <button onclick="closeAddLeadModal()" style="border:none;background:none;cursor:pointer;font-size:18px;color:var(--text-muted)">×</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div class="form-group"><label class="form-label">Tên học sinh *</label><input class="form-input" id="newLeadName" placeholder="Nguyễn Văn A" /></div>
        <div class="form-group"><label class="form-label">Phụ huynh</label><input class="form-input" id="newLeadParent" placeholder="Nguyễn Văn B" /></div>
        <div class="form-group"><label class="form-label">SĐT *</label><input class="form-input" id="newLeadPhone" placeholder="0901234567" /></div>
        <div class="form-group"><label class="form-label">Email</label><input class="form-input" id="newLeadEmail" type="email" placeholder="abc@gmail.com" /></div>
        <div class="form-group"><label class="form-label">Lớp</label>
          <select class="form-input form-select" id="newLeadClass">
            ${CLASSES.map(c => `<option>Lớp ${c}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label class="form-label">Khu vực</label>
          <select class="form-input form-select" id="newLeadArea">
            ${AREAS.map(a => `<option>${a}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label class="form-label">Nguồn</label>
          <select class="form-input form-select" id="newLeadSource">
            ${SOURCES.map(s => `<option>${s}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label class="form-label">Khóa học quan tâm</label>
          <select class="form-input form-select" id="newLeadCourse">
            ${COURSES.map(c => `<option>${c}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label class="form-label">Mức quan tâm</label>
          <select class="form-input form-select" id="newLeadInterest">
            <option value="A">A – Rất quan tâm</option>
            <option value="B">B – Quan tâm</option>
            <option value="C">C – Ít quan tâm</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label">Nhân viên phụ trách</label>
          <select class="form-input form-select" id="newLeadAssignee">
            ${['Sale 1', 'Sale 2', 'Sale 3', 'Sale 4', 'Sale 5'].map(s => `<option>${s}</option>`).join('')}
          </select>
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:20px;justify-content:flex-end">
        <button class="btn btn-secondary" onclick="closeAddLeadModal()">Hủy</button>
        <button class="btn btn-primary" onclick="saveNewLead()">Tạo Lead</button>
      </div>
    </div>
  </div>`;

  // Init sortable
  setTimeout(initKanbanDragDrop, 100);
}

function renderKanbanCol(stage) {
  const leads = DB.leads.filter(l => l.stage === stage);
  const color = STAGE_COLORS[stage] || '#64748b';
  const count = leads.length;

  return `
  <div class="kanban-col" data-stage="${stage}">
    <div class="kanban-col-header">
      <div class="col-title">
        <div class="col-dot" style="background:${color}"></div>
        <span>${stage}</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <span class="col-count">${count}</span>
        <button class="col-add-btn" onclick="showAddLeadModalForStage('${stage}')" title="Thêm lead vào cột này">
          <svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 2v8M2 6h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>
    <div class="kanban-cards" id="col-${sanitizeId(stage)}">
      ${leads.map(lead => renderLeadCard(lead)).join('')}
    </div>
  </div>`;
}

function sanitizeId(str) {
  return str.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
}

function renderLeadCard(lead) {
  const badgeClass = `badge-${lead.interest.toLowerCase()}`;
  const scoreClass = lead.scoreLabel === 'Nóng' ? 'score-hot' : lead.scoreLabel === 'Ấm' ? 'score-warm' : 'score-cold';
  const initials = lead.name.charAt(lead.name.lastIndexOf(' ') + 1);
  const sourceIcon = {
    Facebook: IC.website, Zalo: IC.chat, MiniApp: IC.gamepad,
    Website: IC.website, Quiz: IC.quiz, Minigame: IC.gamepad
  }[lead.source] || IC.target;

  return `
  <div class="lead-card" data-id="${lead.id}" onclick="openLeadModal('${lead.id}')">
    <div class="lead-card-top">
      <div class="lead-avatar">
        ${initials}
        <div class="lead-avatar-badge ${badgeClass}">${lead.interest}</div>
      </div>
      <div class="lead-info">
        <div class="lead-name">${lead.name}</div>
        <div class="lead-sub">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 9L4 6L7 8L9 4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          ${lead.assignee}
        </div>
      </div>
      <span class="lead-score-badge ${scoreClass}">${lead.scoreLabel}</span>
    </div>
    <div class="lead-tags">
      <span class="tag tag-source">${sourceIcon} ${lead.source}</span>
      <span class="tag tag-course" style="font-size:9.5px;max-width:100px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${lead.course}</span>
    </div>
    <div class="lead-card-meta mt-2">
      <div class="lead-meta-item">
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><rect x="1" y="1.5" width="9" height="8" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M3.5 1v1M7.5 1v1M1 4.5h9" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
        ${lead.createdAt}
      </div>
      <div class="lead-meta-item" style="color:var(--primary);font-size:11px;font-weight:600">
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="5.5" r="4" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 3.5v2.5l1.5 1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
        ${lead.leadScore}đ
      </div>
      <div class="lead-meta-item">
        <span style="font-size:10px;color:var(--text-light);font-weight:500">${lead.id}</span>
      </div>
    </div>
    <div class="lead-card-actions">
      <button class="card-action-btn ${lead.chatted ? 'active' : ''}" onclick="event.stopPropagation()" title="Chat">
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 1.5h7a1 1 0 011 1v5a1 1 0 01-1 1H5L2.5 10 3 7.5H2a1 1 0 01-1-1v-5a1 1 0 011-1z" stroke="currentColor" stroke-width="1.2"/></svg>
        Chat
      </button>
      <button class="card-action-btn ${lead.doneQuiz ? 'active' : ''}" onclick="event.stopPropagation()" title="Quiz">
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="5.5" r="4" stroke="currentColor" stroke-width="1.2"/><path d="M4 5.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5c0 1-1.5 1.5-1.5 1.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
        Quiz
      </button>
      <button class="card-action-btn ${lead.playedMinigame ? 'active' : ''}" onclick="event.stopPropagation()" title="Minigame">
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><rect x="1.5" y="3" width="8" height="5.5" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M3.5 5.5h1.5M4.25 4.75v1.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="7" cy="5" r="0.5" fill="currentColor"/><circle cx="7" cy="6.5" r="0.5" fill="currentColor"/></svg>
        Game
      </button>
      <button class="card-action-btn" onclick="event.stopPropagation();quickMoveForward('${lead.id}')" title="Chuyển giai đoạn">
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5h8M7 2.5l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Tiến
      </button>
    </div>
  </div>`;
}

function quickMoveForward(leadId) {
  const lead = DB.leads.find(l => l.id === leadId);
  if (!lead) return;
  const idx = STAGES.indexOf(lead.stage);
  if (idx < STAGES.length - 1) {
    lead.stage = STAGES[idx + 1];
    showToast(`✅ ${lead.name} → ${lead.stage}`, 'success');
    renderPage('crm');
  }
}

function filterLeads(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('.lead-card').forEach(card => {
    const name = card.querySelector('.lead-name')?.textContent?.toLowerCase() || '';
    const id = card.querySelector('[style*="text-light"]')?.textContent?.toLowerCase() || '';
    card.style.display = (!q || name.includes(q) || id.includes(q)) ? '' : 'none';
  });
}

function initKanbanDragDrop() {
  STAGES.forEach(stage => {
    const col = document.getElementById('col-' + sanitizeId(stage));
    if (!col || typeof Sortable === 'undefined') return;
    Sortable.create(col, {
      group: 'kanban',
      animation: 200,
      ghostClass: 'dragging',
      onEnd: function (evt) {
        const leadId = evt.item.dataset.id;
        const newStage = evt.to.closest('.kanban-col')?.dataset?.stage;
        if (leadId && newStage) {
          const lead = DB.leads.find(l => l.id === leadId);
          if (lead && lead.stage !== newStage) {
            lead.stage = newStage;
            showToast(`✅ ${lead.name} → ${newStage}`, 'success');
            // Update col counts
            STAGES.forEach(s => {
              const count = DB.leads.filter(l => l.stage === s).length;
              const el = document.querySelector(`[data-stage="${s}"] .col-count`);
              if (el) el.textContent = count;
            });
          }
        }
      }
    });
  });
}

// Add Lead Modal
function showAddLeadModal() {
  const modal = document.getElementById('addLeadModal');
  if (modal) { modal.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
}

function showAddLeadModalForStage(stage) {
  showAddLeadModal();
}

function closeAddLeadModal() {
  const modal = document.getElementById('addLeadModal');
  if (modal) { modal.style.display = 'none'; document.body.style.overflow = ''; }
}

function saveNewLead() {
  const name = document.getElementById('newLeadName')?.value?.trim();
  const phone = document.getElementById('newLeadPhone')?.value?.trim();
  if (!name || !phone) { showToast('Vui lòng điền đầy đủ thông tin bắt buộc!', 'warning'); return; }

  const newLead = generateLead('Lead mới', DB.leads.length);
  newLead.name = name;
  newLead.phone = phone;
  newLead.email = document.getElementById('newLeadEmail')?.value || newLead.email;
  newLead.class = document.getElementById('newLeadClass')?.value || newLead.class;
  newLead.area = document.getElementById('newLeadArea')?.value || newLead.area;
  newLead.source = document.getElementById('newLeadSource')?.value || newLead.source;
  newLead.course = document.getElementById('newLeadCourse')?.value || newLead.course;
  newLead.interest = document.getElementById('newLeadInterest')?.value || 'B';
  newLead.assignee = document.getElementById('newLeadAssignee')?.value || 'Sale 1';
  newLead.createdAt = new Date().toLocaleDateString('vi-VN');
  DB.leads.unshift(newLead);

  closeAddLeadModal();
  showToast(`🎉 Đã tạo lead "${name}" thành công!`, 'success');
  renderPage('crm');
}

function showCRMFilter() {
  showToast('Bộ lọc nâng cao đang phát triển', 'info');
}

function renderLeadListView() {
  const board = document.getElementById('kanbanBoard');
  if (!board) return;
  board.innerHTML = `
  <div style="width:100%;overflow-x:auto">
    <table class="data-table" style="width:100%">
      <thead>
        <tr>
          <th>Học sinh</th><th>SĐT</th><th>Nguồn</th><th>Khóa học</th>
          <th>Giai đoạn</th><th>Điểm</th><th>Nhân viên</th><th>Ngày tạo</th><th></th>
        </tr>
      </thead>
      <tbody>
        ${DB.leads.slice(0, 20).map(lead => {
    const sc = lead.scoreLabel === 'Nóng' ? 'chip-danger' : lead.scoreLabel === 'Ấm' ? 'chip-warning' : 'chip-primary';
    const color = STAGE_COLORS[lead.stage] || '#64748b';
    return `<tr onclick="openLeadModal('${lead.id}')" style="cursor:pointer">
            <td><strong>${lead.name}</strong><br><span class="td-muted">${lead.id}</span></td>
            <td>${lead.phone}</td>
            <td>${lead.source}</td>
            <td style="max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${lead.course}">${lead.course}</td>
            <td><span style="display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:500"><span style="width:8px;height:8px;border-radius:50%;background:${color};flex-shrink:0"></span>${lead.stage}</span></td>
            <td><span class="chip ${sc}">${lead.leadScore}</span></td>
            <td class="td-muted">${lead.assignee}</td>
            <td class="td-muted">${lead.createdAt}</td>
            <td><button class="btn btn-ghost btn-sm btn-icon" onclick="event.stopPropagation();quickMoveForward('${lead.id}')">→</button></td>
          </tr>`;
  }).join('')}
      </tbody>
    </table>
  </div>`;
  document.querySelectorAll('.view-toggle-btn').forEach((b, i) => b.classList.toggle('active', i === 1));
}
