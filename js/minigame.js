// ============================================================
// MINIGAME.JS – Vòng quay + Lật thẻ
// ============================================================

let minigameState = {
  mode: 'select', // 'select' | 'info' | 'wheel' | 'flip' | 'done'
  gameType: null,
  userInfo: null,
  spinning: false,
  wheelAngle: 0,
  flipCards: [],
  flippedCards: [],
  matchedPairs: 0,
  attempts: 0,
};

function renderMinigame(container) {
  minigameState = { mode: 'select', gameType: null, userInfo: null, spinning: false, wheelAngle: 0, flipCards: [], flippedCards: [], matchedPairs: 0, attempts: 0 };

  const entries = DB.minigameEntries;
  const spinCount = DB.leads.filter(l => l.playedMinigame && l.source !== 'Quiz').length;

  container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">🎮 Minigame Tương tác</div>
        <div class="page-subtitle">Vòng quay may mắn & Thẻ ghi nhớ – Tăng tương tác học sinh</div>
      </div>
    </div>
  </div>

  <!-- Stats -->
  <div class="stats-grid" style="padding:20px 20px 0">
    ${[
      { label: 'Học sinh đã chơi', value: DB.leads.filter(l => l.playedMinigame).length, icon: '🎮', color: '#7c3aed', bg: '#f5f3ff' },
      { label: 'Phần thưởng đã trao', value: rndInt(30, 60), icon: '🎁', color: '#16a34a', bg: '#dcfce7' },
      { label: 'Lead từ Minigame', value: DB.leads.filter(l => l.source === 'Minigame').length, icon: '🎯', color: '#2563eb', bg: '#eff6ff' },
      { label: 'Tỷ lệ hoàn thành', value: '82%', icon: '✅', color: '#d97706', bg: '#fef3c7' },
    ].map(s => `
    <div class="stat-card" style="padding:12px 14px">
      <div class="stat-icon" style="background:${s.bg};color:${s.color};font-size:18px">${s.icon}</div>
      <div class="stat-body">
        <div class="stat-label">${s.label}</div>
        <div class="stat-value" style="font-size:20px;color:${s.color}">${s.value}</div>
      </div>
    </div>`).join('')}
  </div>

  <div style="display:grid;grid-template-columns:1fr 320px;gap:20px;padding:20px">
    <!-- Game Area -->
    <div>
      <div class="minigame-card" id="minigameArea">
        ${renderGameSelect()}
      </div>
    </div>
    <!-- Leaderboard -->
    <div>
      <div class="chart-card" style="margin-bottom:14px">
        <div class="chart-title">🏆 Bảng phần thưởng</div>
        <div style="display:flex;flex-direction:column;gap:6px;max-height:220px;overflow-y:auto">
          ${DB.leads.filter(l => l.playedMinigame).slice(0, 10).map((l, i) => {
      const prizes = ['Học bổng 50%', 'Voucher 500K', 'Học thử miễn phí', 'Voucher 200K', 'Áo thun EduCRM', 'Tài liệu miễn phí'];
      const prize = prizes[i % prizes.length];
      return `
            <div style="display:flex;align-items:center;gap:8px;padding:7px;border:1px solid var(--border);border-radius:var(--radius)">
              <div style="width:22px;height:22px;border-radius:50%;background:${i < 3 ? '#fef3c7' : 'var(--bg)'};display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:${i === 0 ? '#d97706' : i === 1 ? '#64748b' : i === 2 ? '#92400e' : 'var(--text-muted)'}">${i + 1}</div>
              <div style="flex:1">
                <div style="font-size:12px;font-weight:500">${l.name}</div>
                <div style="font-size:10.5px;color:var(--text-muted)">${prize}</div>
              </div>
              <span style="font-size:10px;background:var(--primary-light);color:var(--primary);padding:2px 6px;border-radius:10px;font-weight:600">${l.createdAt}</span>
            </div>`;
    }).join('')}
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-title">Thống kê lượt chơi</div>
        <div class="chart-canvas-wrapper"><canvas id="minigameChart"></canvas></div>
      </div>
    </div>
  </div>`;

  setTimeout(() => {
    const ctx = document.getElementById('minigameChart')?.getContext('2d');
    if (!ctx) return;
    const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: days,
        datasets: [
          { label: 'Vòng quay', data: [12, 18, 15, 22, 28, 35, 20], backgroundColor: '#818cf8', borderRadius: 4 },
          { label: 'Lật thẻ', data: [8, 12, 10, 15, 18, 20, 14], backgroundColor: '#34d399', borderRadius: 4 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 8 } } },
        scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } },
        barPercentage: 0.7,
      }
    });
  }, 150);
}

function renderGameSelect() {
  return `
  <div style="text-align:center;margin-bottom:28px">
    <div style="font-size:40px;margin-bottom:8px">🎮</div>
    <h2 style="font-size:20px;font-weight:700;margin-bottom:6px">Chọn Minigame</h2>
    <p style="color:var(--text-muted)">Chọn trò chơi bạn muốn thể hiện với học sinh</p>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
    <div onclick="selectGame('wheel')" style="border:2px solid var(--border);border-radius:12px;padding:24px;text-align:center;cursor:pointer;transition:all 0.2s;hover"
         onmouseover="this.style.borderColor='var(--primary)';this.style.background='var(--primary-light)'"
         onmouseout="this.style.borderColor='var(--border)';this.style.background='white'">
      <div style="font-size:48px;margin-bottom:10px">🎡</div>
      <div style="font-size:15px;font-weight:700;margin-bottom:4px">Vòng quay may mắn</div>
      <div style="font-size:12px;color:var(--text-muted)">Quay vòng nhận phần thưởng ngẫu nhiên. Đơn giản, dễ chơi và gây hứng thú cao.</div>
    </div>
    <div onclick="selectGame('flip')" style="border:2px solid var(--border);border-radius:12px;padding:24px;text-align:center;cursor:pointer;transition:all 0.2s"
         onmouseover="this.style.borderColor='var(--primary)';this.style.background='var(--primary-light)'"
         onmouseout="this.style.borderColor='var(--border)';this.style.background='white'">
      <div style="font-size:48px;margin-bottom:10px">🃏</div>
      <div style="font-size:15px;font-weight:700;margin-bottom:4px">Thẻ ghi nhớ</div>
      <div style="font-size:12px;color:var(--text-muted)">Ghép đôi các cặp thẻ trong thời gian ngắn. Phù hợp để kiểm tra trí nhớ và sự khéo léo.</div>
    </div>
  </div>
  <div style="background:var(--bg);border-radius:var(--radius);padding:14px;display:flex;gap:10px;align-items:flex-start">
    <span style="font-size:18px">💡</span>
    <div>
      <div style="font-size:12.5px;font-weight:600;margin-bottom:3px">Mẹo:</div>
      <div style="font-size:12px;color:var(--text-muted)">Học sinh phải nhập thông tin trước khi chơi. Kết quả sẽ tự động tạo Lead trong hệ thống CRM.</div>
    </div>
  </div>`;
}

function selectGame(type) {
  minigameState.gameType = type;
  minigameState.mode = 'info';
  const area = document.getElementById('minigameArea');
  if (!area) return;
  area.innerHTML = renderGameInfoForm(type);
}

function renderGameInfoForm(type) {
  const gameNames = { wheel: '🎡 Vòng quay may mắn', flip: '🃏 Thẻ ghi nhớ' };
  return `
  <div style="margin-bottom:20px">
    <button onclick="minigameState.mode='select';renderGameArea()" style="border:none;background:none;cursor:pointer;color:var(--primary);font-size:13px;display:flex;align-items:center;gap:6px;margin-bottom:12px">
      ← Quay lại
    </button>
    <div style="font-size:20px;font-weight:700;margin-bottom:4px">${gameNames[type]}</div>
    <p style="color:var(--text-muted);font-size:13px">Nhập thông tin để nhận phần thưởng và tham gia chơi</p>
  </div>
  <div class="quiz-info-form">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div class="form-group">
        <label class="form-label">Họ và tên *</label>
        <input class="form-input" id="mgName" placeholder="Nguyễn Văn A" />
      </div>
      <div class="form-group">
        <label class="form-label">Số điện thoại *</label>
        <input class="form-input" id="mgPhone" placeholder="0901234567" type="tel" />
      </div>
      <div class="form-group">
        <label class="form-label">Email</label>
        <input class="form-input" id="mgEmail" placeholder="abc@gmail.com" />
      </div>
      <div class="form-group">
        <label class="form-label">Trường đang học</label>
        <input class="form-input" id="mgSchool" placeholder="THPT..." />
      </div>
    </div>
    <div style="display:flex;gap:10px">
      <button class="btn btn-secondary" onclick="minigameState.mode='select';renderGameArea()">Hủy</button>
      <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="startGame('${type}')">🎮 Bắt đầu chơi!</button>
    </div>
  </div>`;
}

function renderGameArea() {
  const area = document.getElementById('minigameArea');
  if (!area) return;
  if (minigameState.mode === 'select') area.innerHTML = renderGameSelect();
}

function startGame(type) {
  const name = document.getElementById('mgName')?.value?.trim();
  const phone = document.getElementById('mgPhone')?.value?.trim();
  if (!name || !phone) { showToast('Vui lòng điền đầy đủ thông tin!', 'warning'); return; }
  minigameState.userInfo = { name, phone, email: document.getElementById('mgEmail')?.value || '', school: document.getElementById('mgSchool')?.value || '' };

  // Auto-create lead
  const lead = generateLead(rnd(STAGES.slice(0, 3)), DB.leads.length);
  lead.name = name;
  lead.phone = phone;
  lead.email = minigameState.userInfo.email;
  lead.school = minigameState.userInfo.school || rnd(SCHOOLS);
  lead.source = 'Minigame';
  lead.playedMinigame = true;
  lead.leadScore = Math.min(100, lead.leadScore + 15);
  lead.scoreLabel = lead.leadScore >= 70 ? 'Nóng' : lead.leadScore >= 40 ? 'Ấm' : 'Lạnh';
  lead.createdAt = new Date().toLocaleDateString('vi-VN');
  DB.leads.unshift(lead);
  showToast(`✅ Đã tạo lead cho "${name}"!`, 'success');

  const area = document.getElementById('minigameArea');
  if (!area) return;
  if (type === 'wheel') area.innerHTML = renderWheelGame();
  else area.innerHTML = renderFlipGame();
}

// ---- WHEEL GAME ----
function renderWheelGame() {
  return `
  <div style="text-align:center;margin-bottom:16px">
    <div style="font-size:18px;font-weight:700;margin-bottom:4px">🎡 Vòng quay may mắn</div>
    <p style="color:var(--text-muted);font-size:13px">Chào <strong>${minigameState.userInfo.name}</strong>! Nhấn QUAY để thử vận may của bạn!</p>
  </div>
  <div class="wheel-wrapper">
    <div class="wheel-outer">
      <div class="wheel-pointer"></div>
      <canvas id="spinWheel" width="280" height="280"></canvas>
    </div>
    <button class="wheel-spin-btn" id="spinBtn" onclick="spinWheel()">🎯 QUAY!</button>
    <div id="spinResult" style="font-size:13px;color:var(--text-muted);min-height:24px"></div>
  </div>`;
}

function drawWheel(rotation) {
  const canvas = document.getElementById('spinWheel');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = 140, cy = 140, r = 130;
  const slices = WHEEL_PRIZES.length;
  const angle = (Math.PI * 2) / slices;

  ctx.clearRect(0, 0, 280, 280);
  WHEEL_PRIZES.forEach((prize, i) => {
    const start = rotation + i * angle;
    const end = start + angle;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = prize.color;
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Text
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + angle / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'white';
    ctx.font = 'bold 11px "Nunito Sans", sans-serif';
    ctx.fillText(prize.label, r - 10, 4);
    ctx.restore();
  });

  // Center circle
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function spinWheel() {
  if (minigameState.spinning) return;
  minigameState.spinning = true;
  const btn = document.getElementById('spinBtn');
  if (btn) btn.disabled = true;

  const extraSpins = 5 + Math.random() * 5;
  const prize = Math.floor(Math.random() * WHEEL_PRIZES.length);
  const sliceAngle = (Math.PI * 2) / WHEEL_PRIZES.length;
  const targetAngle = extraSpins * Math.PI * 2 - prize * sliceAngle - sliceAngle / 2 + Math.random() * (sliceAngle * 0.6);
  const duration = 4000;
  const startTime = Date.now();
  const startAngle = minigameState.wheelAngle;

  function easeOut(t) { return 1 - Math.pow(1 - t, 4); }

  function animate() {
    const elapsed = Date.now() - startTime;
    const t = Math.min(elapsed / duration, 1);
    const current = startAngle + targetAngle * easeOut(t);
    minigameState.wheelAngle = current;
    drawWheel(current);
    if (t < 1) { requestAnimationFrame(animate); return; }
    minigameState.spinning = false;
    showPrize(WHEEL_PRIZES[prize]);
  }

  requestAnimationFrame(animate);
}

function showPrize(prize) {
  if (prize.value) {
    // Show prize popup
    const popup = document.createElement('div');
    popup.className = 'prize-popup';
    popup.innerHTML = `
    <div class="prize-popup-card">
      <div class="prize-emoji">🎉</div>
      <div style="font-size:48px;margin:-10px 0 8px">${prize.label.split(' ')[0]}</div>
      <div class="prize-title">Chúc mừng!</div>
      <div style="font-size:20px;font-weight:700;color:var(--primary);margin-bottom:8px">${prize.value}</div>
      <div class="prize-subtitle">Xin chúc mừng <strong>${minigameState.userInfo.name}</strong>!<br>Phần thưởng đã được ghi nhận vào hệ thống.</div>
      <div style="display:flex;gap:10px;justify-content:center">
        <button class="btn btn-primary" onclick="this.closest('.prize-popup').remove();showToast('Phần thưởng đã lưu!','success')">🎁 Nhận thưởng</button>
        <button class="btn btn-secondary" onclick="this.closest('.prize-popup').remove()">Đóng</button>
      </div>
    </div>`;
    document.body.appendChild(popup);
  } else {
    const result = document.getElementById('spinResult');
    if (result) { result.textContent = '😅 Tiếc quá! Lần sau bạn sẽ may mắn hơn!'; result.style.color = 'var(--danger)'; }
  }
}

// Trigger draw on page load
setTimeout(() => { drawWheel(0); }, 200);

// ---- FLIP GAME ----
let flipTimeout = null;

function renderFlipGame() {
  const allCards = [...CARD_PAIRS, ...CARD_PAIRS].map((emoji, idx) => ({ emoji, idx, flipped: false, matched: false }));
  // Shuffle
  for (let i = allCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allCards[i], allCards[j]] = [allCards[j], allCards[i]];
  }
  minigameState.flipCards = allCards;
  minigameState.flippedCards = [];
  minigameState.matchedPairs = 0;
  minigameState.attempts = 0;

  return `
  <div style="margin-bottom:16px">
    <div style="font-size:18px;font-weight:700;margin-bottom:4px">🃏 Thẻ ghi nhớ</div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <p style="color:var(--text-muted);font-size:13px">Ghép đôi các cặp thẻ giống nhau!</p>
      <div style="display:flex;gap:12px;font-size:12px">
        <span>⚡ <strong id="flipAttempts">0</strong> lượt</span>
        <span>✅ <strong id="flipMatched">0</strong>/${CARD_PAIRS.length} cặp</span>
      </div>
    </div>
  </div>
  <div class="flip-grid" id="flipGrid">
    ${allCards.map((card, i) => `
    <div class="flip-card" data-idx="${i}" onclick="flipCard(${i})">
      <div class="flip-card-inner">
        <div class="flip-card-front">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2L15 9H22L16.5 13.5L18.5 21L12 17L5.5 21L7.5 13.5L2 9H9L12 2Z" fill="rgba(255,255,255,0.4)" stroke="white" stroke-width="1.5"/></svg>
        </div>
        <div class="flip-card-back">${card.emoji}</div>
      </div>
    </div>`).join('')}
  </div>
  <div id="flipResult" style="margin-top:14px;text-align:center;font-size:13px;color:var(--text-muted);min-height:24px"></div>`;
}

function flipCard(idx) {
  const cards = minigameState.flipCards;
  const card = cards[idx];
  if (!card || card.flipped || card.matched) return;
  if (minigameState.flippedCards.length === 2) return;
  if (flipTimeout) return;

  card.flipped = true;
  const el = document.querySelector(`[data-idx="${idx}"]`);
  if (el) el.classList.add('flipped');

  minigameState.flippedCards.push(idx);

  if (minigameState.flippedCards.length === 2) {
    minigameState.attempts++;
    const [a, b] = minigameState.flippedCards;
    const attEl = document.getElementById('flipAttempts');
    if (attEl) attEl.textContent = minigameState.attempts;

    if (cards[a].emoji === cards[b].emoji) {
      cards[a].matched = true;
      cards[b].matched = true;
      minigameState.matchedPairs++;
      minigameState.flippedCards = [];
      const matchEl = document.getElementById('flipMatched');
      if (matchEl) matchEl.textContent = minigameState.matchedPairs;
      [a, b].forEach(i => {
        const el = document.querySelector(`[data-idx="${i}"] .flip-card-back`);
        if (el) el.classList.add('matched');
        const cardEl = document.querySelector(`[data-idx="${i}"]`);
        if (cardEl) cardEl.classList.add('matched');
      });

      if (minigameState.matchedPairs === CARD_PAIRS.length) {
        setTimeout(() => {
          const popup = document.createElement('div');
          popup.className = 'prize-popup';
          popup.innerHTML = `
          <div class="prize-popup-card">
            <div class="prize-emoji">🏆</div>
            <div class="prize-title">Xuất sắc!</div>
            <div style="font-size:16px;color:var(--primary);font-weight:600;margin-bottom:8px">Bạn đã ghép đúng tất cả ${CARD_PAIRS.length} cặp thẻ!</div>
            <div class="prize-subtitle">Chỉ mất <strong>${minigameState.attempts}</strong> lượt · ${minigameState.userInfo.name} nhận được <strong>Voucher học phí 300K</strong></div>
            <div style="display:flex;gap:10px;justify-content:center;margin-top:16px">
              <button class="btn btn-primary" onclick="this.closest('.prize-popup').remove();showToast('Đã lưu phần thưởng!','success')">🎁 Nhận thưởng</button>
              <button class="btn btn-secondary" onclick="this.closest('.prize-popup').remove()">Đóng</button>
            </div>
          </div>`;
          document.body.appendChild(popup);
        }, 500);
      }
    } else {
      flipTimeout = setTimeout(() => {
        cards[a].flipped = false;
        cards[b].flipped = false;
        const elA = document.querySelector(`[data-idx="${a}"]`);
        const elB = document.querySelector(`[data-idx="${b}"]`);
        if (elA) elA.classList.remove('flipped');
        if (elB) elB.classList.remove('flipped');
        minigameState.flippedCards = [];
        flipTimeout = null;
      }, 1000);
    }
  }
}
