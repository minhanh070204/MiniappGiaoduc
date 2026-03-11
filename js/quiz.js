// ============================================================
// QUIZ.JS – Quiz định hướng ngành
// ============================================================

let quizState = {
  step: 'info', // 'info' | 'quiz' | 'result'
  currentQuestion: 0,
  answers: [],
  userInfo: null,
};

function renderQuiz(container) {
  quizState = { step: 'info', currentQuestion: 0, answers: [], userInfo: null };
  container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div>
        <div class="page-title">${IC.quiz} Quiz Định hướng Ngành học</div>
        <div class="page-subtitle">Trắc nghiệm nhanh giúp học sinh tìm ra ngành phù hợp</div>
      </div>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-secondary btn-sm" onclick="navigateTo('cdp-scoring')">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 10L5 7L8 9L11 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        Xem kết quả Quiz
      </button>
    </div>
  </div>

  <!-- Stats -->
  <div class="stats-grid" style="padding:20px 20px 0">
    ${[
      { label: 'Học sinh đã làm Quiz', value: DB.leads.filter(l => l.doneQuiz).length, icon: IC.fileText, color: '#2563eb', bg: '#eff6ff' },
      { label: 'Tỷ lệ hoàn thành', value: Math.round(DB.leads.filter(l => l.doneQuiz).length / DB.leads.length * 100) + '%', icon: IC.checkCircle, color: '#16a34a', bg: '#dcfce7' },
      { label: 'Lead từ Quiz', value: DB.leads.filter(l => l.source === 'Quiz').length, icon: IC.target, color: '#7c3aed', bg: '#f5f3ff' },
      { label: 'Nhóm phổ biến nhất', value: 'Công nghệ', icon: IC.barChart, color: '#0891b2', bg: '#ecfeff' },
    ].map(s => `
    <div class="stat-card" style="padding:12px 14px">
      <div class="stat-icon" style="background:${s.bg};color:${s.color}">${s.icon}</div>
      <div class="stat-body">
        <div class="stat-label">${s.label}</div>
        <div class="stat-value" style="font-size:20px;color:${s.color}">${s.value}</div>
      </div>
    </div>`).join('')}
  </div>

  <div style="display:grid;grid-template-columns:1fr 340px;gap:20px;padding:20px">
    <!-- Quiz Demo -->
    <div>
      <div class="quiz-card" id="quizCardArea">
        ${renderQuizInfoForm()}
      </div>
    </div>

    <!-- Recent Results -->
    <div>
      <div class="chart-card" style="margin-bottom:14px">
        <div class="chart-title">Phân bố nhóm tính cách</div>
        <div class="chart-canvas-wrapper"><canvas id="quizDonut"></canvas></div>
      </div>
      <div class="chart-card">
        <div class="chart-title">Kết quả Quiz gần đây</div>
        <div style="display:flex;flex-direction:column;gap:8px;max-height:260px;overflow-y:auto">
          ${DB.leads.filter(l => l.doneQuiz).slice(0, 8).map(l => {
      const personalities = ['Tech', 'Business', 'Language', 'Creative', 'Media'];
      const p = personalities[Math.abs(l.leadScore % 5)];
      const pr = QUIZ_RESULTS[p];
      return `
            <div style="display:flex;align-items:center;gap:10px;padding:8px;border:1px solid var(--border);border-radius:var(--radius)">
              <div style="width:32px;height:32px;border-radius:50%;background:var(--primary-light);display:flex;align-items:center;justify-content:center;color:var(--primary)">${IC.star}</div>
              <div style="flex:1">
                <div style="font-size:12.5px;font-weight:500">${l.name}</div>
                <div style="font-size:11px;color:var(--text-muted)">${pr.title} · ${l.createdAt}</div>
              </div>
              <span class="chip chip-primary" style="font-size:10px">${l.leadScore}đ</span>
            </div>`;
    }).join('')}
        </div>
      </div>
    </div>
  </div>`;

  // Render donut chart
  setTimeout(() => {
    const ctx = document.getElementById('quizDonut')?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Công nghệ', 'Kinh doanh', 'Ngôn ngữ', 'Sáng tạo', 'Truyền thông'],
        datasets: [{
          data: [35, 25, 18, 12, 10],
          backgroundColor: ['#2563eb', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899'],
          borderWidth: 3,
          borderColor: '#fff',
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } }
        },
        cutout: '65%',
      }
    });
  }, 150);
}

function renderQuizInfoForm() {
  return `
  <div style="text-align:center;margin-bottom:24px">
    <div style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#eef2ff,#e0e7ff);display:flex;align-items:center;justify-content:center;margin:0 auto 12px;color:var(--primary)">${IC.quiz.replace('width="13"', 'width="28"').replace('height="13"', 'height="28"')}</div>
    <h2 style="font-size:20px;font-weight:700;margin-bottom:6px">Quiz Định hướng Ngành học</h2>
    <p style="color:var(--text-muted);font-size:13px">Trả lời ${QUIZ_QUESTIONS.length} câu hỏi để khám phá ngành học phù hợp nhất với bạn!</p>
  </div>
  <div class="quiz-info-form" id="quizInfoForm">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div class="form-group">
        <label class="form-label">Họ và tên *</label>
        <input class="form-input" id="quizName" placeholder="Nguyễn Văn A" />
      </div>
      <div class="form-group">
        <label class="form-label">Số điện thoại *</label>
        <input class="form-input" id="quizPhone" placeholder="0901234567" type="tel" />
      </div>
      <div class="form-group">
        <label class="form-label">Email</label>
        <input class="form-input" id="quizEmail" placeholder="abc@gmail.com" type="email" />
      </div>
      <div class="form-group">
        <label class="form-label">Lớp hiện tại</label>
        <select class="form-input form-select" id="quizClass">
          ${CLASSES.map(c => `<option>Lớp ${c}</option>`).join('')}
        </select>
      </div>
    </div>
    <button class="btn btn-primary w-full" style="padding:12px;font-size:14px;justify-content:center" onclick="startQuiz()">
      ${IC.send} Bắt đầu làm Quiz
    </button>
    <p style="text-align:center;font-size:11.5px;color:var(--text-light)">Thời gian ước tính: 3-5 phút</p>
  </div>`;
}

function startQuiz() {
  const name = document.getElementById('quizName')?.value?.trim();
  const phone = document.getElementById('quizPhone')?.value?.trim();
  if (!name || !phone) { showToast('Vui lòng điền tên và số điện thoại!', 'warning'); return; }
  quizState.userInfo = { name, phone, email: document.getElementById('quizEmail')?.value || '', class: document.getElementById('quizClass')?.value || 'Lớp 12' };
  quizState.step = 'quiz';
  quizState.currentQuestion = 0;
  quizState.answers = [];
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const card = document.getElementById('quizCardArea');
  if (!card) return;
  const q = QUIZ_QUESTIONS[quizState.currentQuestion];
  const progress = ((quizState.currentQuestion) / QUIZ_QUESTIONS.length) * 100;
  const letters = ['A', 'B', 'C', 'D'];

  card.innerHTML = `
  <div class="quiz-progress">
    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);margin-bottom:6px">
      <span>Câu ${quizState.currentQuestion + 1} / ${QUIZ_QUESTIONS.length}</span>
      <span>${Math.round(progress)}% hoàn thành</span>
    </div>
    <div class="quiz-progress-bar">
      <div class="quiz-progress-fill" style="width:${progress}%"></div>
    </div>
  </div>
  <div class="quiz-question">${q.q}</div>
  <div class="quiz-options">
    ${q.options.map((opt, i) => `
    <div class="quiz-option ${quizState.answers[quizState.currentQuestion] === i ? 'selected' : ''}"
         onclick="selectOption(${i})">
      <div class="quiz-option-letter">${letters[i]}</div>
      <span>${opt}</span>
    </div>`).join('')}
  </div>
  <div class="quiz-nav">
    <button class="btn btn-secondary" onclick="prevQuestion()" ${quizState.currentQuestion === 0 ? 'disabled style="opacity:0.4"' : ''}>
      ${IC.arrowRight.replace('M2 6.5h9M8 3.5l3 3-3 3', 'M11 6.5H2M5 3.5l-3 3 3 3')} Câu trước
    </button>
    <button class="btn btn-primary" onclick="nextQuestion()" id="nextQuizBtn" ${quizState.answers[quizState.currentQuestion] === undefined ? 'disabled style="opacity:0.5"' : ''}>
      ${quizState.currentQuestion === QUIZ_QUESTIONS.length - 1 ? IC.target + ' Xem kết quả' : 'Câu tiếp ' + IC.arrowRight}
    </button>
  </div>`;
}

function selectOption(idx) {
  quizState.answers[quizState.currentQuestion] = idx;
  renderQuizQuestion();
}

function nextQuestion() {
  if (quizState.answers[quizState.currentQuestion] === undefined) return;
  if (quizState.currentQuestion < QUIZ_QUESTIONS.length - 1) {
    quizState.currentQuestion++;
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
}

function prevQuestion() {
  if (quizState.currentQuestion > 0) {
    quizState.currentQuestion--;
    renderQuizQuestion();
  }
}

function showQuizResult() {
  // Calculate personality
  const score = {};
  quizState.answers.forEach((ansIdx, qIdx) => {
    const personality = QUIZ_QUESTIONS[qIdx].personality[ansIdx];
    score[personality] = (score[personality] || 0) + 1;
  });
  const personality = Object.entries(score).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Tech';
  const result = QUIZ_RESULTS[personality];

  // Auto-create lead
  const lead = generateLead('Lead mới', DB.leads.length);
  lead.name = quizState.userInfo.name;
  lead.phone = quizState.userInfo.phone;
  lead.email = quizState.userInfo.email;
  lead.class = quizState.userInfo.class;
  lead.source = 'Quiz';
  lead.doneQuiz = true;
  lead.leadScore = Math.min(100, lead.leadScore + 20);
  lead.scoreLabel = lead.leadScore >= 70 ? 'Nóng' : lead.leadScore >= 40 ? 'Ấm' : 'Lạnh';
  lead.quizResult = personality;
  lead.createdAt = new Date().toLocaleDateString('vi-VN');
  DB.leads.unshift(lead);

  const card = document.getElementById('quizCardArea');
  if (!card) return;
  card.innerHTML = `
  <div class="quiz-result">
    <div class="quiz-result-icon" style="font-size:56px">${result.icon}</div>
    <div class="quiz-result-title">${result.title}</div>
    <div class="quiz-result-desc">${result.desc}</div>
    <div class="quiz-result-courses">
      ${result.courses.map(c => `
      <div class="quiz-course-card">
        <div class="quiz-course-name">${IC.crown} ${c.name}</div>
        <div class="quiz-course-desc">${c.desc}</div>
      </div>`).join('')}
    </div>
    <div style="background:linear-gradient(135deg,#eef2ff,#e0e7ff);border-radius:var(--radius);padding:14px;margin-bottom:20px;text-align:left;border:1.5px solid #c7d2fe">
      <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--primary);margin-bottom:4px">${IC.checkCircle} Hồ sơ của bạn đã được tạo tự động</div>
      <div style="font-size:12px;color:var(--text-muted)">Chuyên viên tư vấn sẽ liên hệ với ${quizState.userInfo.name} trong vòng 24h để tư vấn chi tiết về các ngành học phù hợp.</div>
    </div>
    <div style="display:flex;gap:10px;justify-content:center">
      <button class="btn btn-primary" onclick="navigateTo('crm')">${IC.users} Xem hồ sơ trong CRM</button>
      <button class="btn btn-secondary" onclick="renderQuiz(document.getElementById('pageContent'))">${IC.refresh} Làm lại Quiz</button>
    </div>
  </div>`;

  showToast(`Tạo lead "${quizState.userInfo.name}" từ Quiz thành công!`, 'success');
}
