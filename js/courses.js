// ============================================================
// COURSES.JS – Thông tin Khóa học
// ============================================================

const COURSES_DATA = [
    {
        id: 'CS01', name: 'Công nghệ thông tin', code: 'CNTT',
        field: 'Công nghệ', duration: '4 năm', tuition: '32.000.000 đ/năm',
        students: 420, satisfaction: 92, enrolled2026: 85,
        color: '#2563eb', bg: '#eff6ff', icon: IC.website,
        desc: 'Đào tạo kỹ sư CNTT toàn diện với chương trình chuẩn quốc tế, bao gồm lập trình, mạng, an ninh mạng và cloud computing.',
        skills: ['Lập trình Python, Java, C++', 'Phát triển Web/App', 'Cơ sở dữ liệu & Cloud', 'An ninh mạng', 'Trí tuệ nhân tạo'],
        jobs: ['Kỹ sư phần mềm', 'Chuyên viên IT', 'DevOps Engineer', 'Data Engineer'],
        salary: '15–45 triệu/tháng',
        admission: 'Xét học bạ THPT ≥ 6.5 hoặc thi tuyển',
        scholarship: 'Lên đến 50% học phí (top 30%)',
        partners: ['FPT Software', 'VNG', 'VNPT', 'Viettel'],
        trend: [280, 310, 360, 390, 420], hot: true,
    },
    {
        id: 'CS02', name: 'Quản trị kinh doanh', code: 'QTKD',
        field: 'Kinh doanh', duration: '4 năm', tuition: '28.000.000 đ/năm',
        students: 380, satisfaction: 89, enrolled2026: 72,
        color: '#16a34a', bg: '#dcfce7', icon: IC.barChart,
        desc: 'Trang bị kiến thức toàn diện về quản lý doanh nghiệp, chiến lược kinh doanh, tài chính và marketing trong môi trường hội nhập quốc tế.',
        skills: ['Quản lý chiến lược', 'Tài chính doanh nghiệp', 'Marketing & Sales', 'Quản lý chuỗi cung ứng', 'Lãnh đạo & Nhân sự'],
        jobs: ['Quản lý kinh doanh', 'Giám đốc điều hành', 'Business Analyst', 'Chuyên viên đầu tư'],
        salary: '12–40 triệu/tháng',
        admission: 'Xét học bạ THPT ≥ 6.0',
        scholarship: 'Lên đến 40% học phí',
        partners: ['Vingroup', 'Masan', 'Techcombank', 'PWC'],
        trend: [250, 290, 330, 360, 380], hot: true,
    },
    {
        id: 'CS03', name: 'Kỹ thuật phần mềm', code: 'KTPM',
        field: 'Công nghệ', duration: '4 năm', tuition: '34.000.000 đ/năm',
        students: 290, satisfaction: 94, enrolled2026: 60,
        color: '#7c3aed', bg: '#f5f3ff', icon: IC.lightning,
        desc: 'Chuyên sâu về phát triển phần mềm chất lượng cao, kiến trúc hệ thống, và phương pháp agile hiện đại theo chuẩn CDIO.',
        skills: ['Software Architecture', 'Agile/Scrum', 'UI/UX Design', 'Testing & QA', 'Mobile App Development'],
        jobs: ['Senior Developer', 'Software Architect', 'Product Manager', 'CTO/Tech Lead'],
        salary: '18–55 triệu/tháng',
        admission: 'Xét học bạ THPT ≥ 7.0 hoặc thi tuyển',
        scholarship: 'Lên đến 50% học phí',
        partners: ['Axon Active', 'NashTech', 'KMS Technology', 'Base.vn'],
        trend: [180, 210, 245, 268, 290], hot: true,
    },
    {
        id: 'CS04', name: 'Marketing số', code: 'MKT',
        field: 'Kinh doanh', duration: '4 năm', tuition: '26.000.000 đ/năm',
        students: 260, satisfaction: 87, enrolled2026: 55,
        color: '#d97706', bg: '#fef3c7', icon: IC.send,
        desc: 'Đào tạo chuyên gia Marketing số với kỹ năng SEO, chạy quảng cáo, phân tích dữ liệu và xây dựng thương hiệu trên các nền tảng digital.',
        skills: ['Facebook/Google Ads', 'SEO & Content Marketing', 'Data Analytics', 'Social Media Management', 'E-commerce Marketing'],
        jobs: ['Digital Marketing Manager', 'Growth Hacker', 'Brand Manager', 'E-commerce Specialist'],
        salary: '10–35 triệu/tháng',
        admission: 'Xét học bạ THPT ≥ 6.0',
        scholarship: 'Lên đến 35% học phí',
        partners: ['Novaon', 'Dentsu', 'Ogilvy Vietnam', 'MoMo'],
        trend: [150, 185, 220, 245, 260], hot: false,
    },
    {
        id: 'CS05', name: 'Ngôn ngữ Anh', code: 'NNA',
        field: 'Ngôn ngữ', duration: '4 năm', tuition: '24.000.000 đ/năm',
        students: 220, satisfaction: 85, enrolled2026: 48,
        color: '#0891b2', bg: '#ecfeff', icon: IC.website,
        desc: 'Phát triển năng lực tiếng Anh toàn diện kết hợp kỹ năng biên phiên dịch chuyên nghiệp, chuẩn bị cho môi trường làm việc quốc tế.',
        skills: ['IELTS/TOEFL 7.0+', 'Biên phiên dịch', 'Business English', 'Academic Writing', 'Cross-cultural Communication'],
        jobs: ['Phiên dịch viên', 'Giáo viên tiếng Anh', 'Content Writer', 'International Relations'],
        salary: '10–28 triệu/tháng',
        admission: 'Xét học bạ THPT ≥ 6.0',
        scholarship: 'Lên đến 30% học phí',
        partners: ['British Council', 'IDP', 'Pearson', 'Hội đồng Anh'],
        trend: [160, 175, 195, 210, 220], hot: false,
    },
    {
        id: 'CS06', name: 'Khoa học dữ liệu', code: 'KHDL',
        field: 'Công nghệ', duration: '4 năm', tuition: '35.000.000 đ/năm',
        students: 180, satisfaction: 96, enrolled2026: 40,
        color: '#ec4899', bg: '#fdf2f8', icon: IC.lineChart,
        desc: 'Ngành học mới nhất kết hợp thống kê, lập trình và trí tuệ nhân tạo để khai thác giá trị từ dữ liệu lớn trong kỷ nguyên 4.0.',
        skills: ['Machine Learning/AI', 'Python & R', 'Big Data Analytics', 'Data Visualization', 'Business Intelligence'],
        jobs: ['Data Scientist', 'ML Engineer', 'Business Intelligence Analyst', 'AI Researcher'],
        salary: '20–60 triệu/tháng',
        admission: 'Xét học bạ THPT ≥ 7.5 (Toán ≥ 8.0)',
        scholarship: 'Lên đến 60% học phí (ngành mũi nhọn)',
        partners: ['Google', 'Microsoft', 'Grab', 'Shopee'],
        trend: [60, 90, 120, 155, 180], hot: true,
    },
];

function renderCourses(container) {
    let activeField = 'Tất cả';
    const fields = ['Tất cả', 'Công nghệ', 'Kinh doanh', 'Ngôn ngữ'];

    const render = (filter) => {
        const filtered = filter === 'Tất cả' ? COURSES_DATA : COURSES_DATA.filter(c => c.field === filter);
        container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div>
          <div class="page-title">${IC.crown} Thông tin Khóa học</div>
          <div class="page-subtitle">Danh sách ngành đào tạo, học phí, cơ hội nghề nghiệp và điều kiện tuyển sinh</div>
        </div>
      </div>
      <div class="page-header-actions">
        <div class="view-toggle">
          ${fields.map(f => `<button class="view-toggle-btn${f === filter ? ' active' : ''}" onclick="renderCoursesFilter('${f}')" style="padding:4px 12px;font-size:12px;width:auto">${f}</button>`).join('')}
        </div>
        <button class="btn btn-secondary btn-sm" onclick="showToast('Đang xuất danh sách ngành...','info')">${IC.download} Tải brochure</button>
      </div>
    </div>

    <!-- Summary stats -->
    <div style="display:flex;gap:12px;padding:16px 20px;background:var(--surface);border-bottom:1px solid var(--border)">
      ${[
                { label: 'Tổng ngành học', val: COURSES_DATA.length, color: 'var(--primary)' },
                { label: 'Tổng sinh viên', val: COURSES_DATA.reduce((s, c) => s + c.students, 0).toLocaleString(), color: 'var(--success)' },
                { label: 'Hài lòng TB', val: Math.round(COURSES_DATA.reduce((s, c) => s + c.satisfaction, 0) / COURSES_DATA.length) + '%', color: 'var(--warning)' },
                { label: 'Nhập học 2026', val: COURSES_DATA.reduce((s, c) => s + c.enrolled2026, 0), color: 'var(--purple)' },
            ].map(s => `
      <div style="display:flex;align-items:center;gap:10px;padding:8px 16px;background:var(--bg);border-radius:var(--radius);border:1.5px solid var(--border)">
        <div>
          <div style="font-size:16px;font-weight:800;color:${s.color}">${s.val}</div>
          <div style="font-size:10.5px;color:var(--text-muted)">${s.label}</div>
        </div>
      </div>`).join('')}
    </div>

    <!-- Charts -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:20px 20px 0">
      <div class="chart-card">
        <div class="chart-title">${IC.barChart} Số sinh viên hiện tại theo ngành</div>
        <div class="chart-canvas-wrapper" style="height:200px"><canvas id="courseStudentChart"></canvas></div>
      </div>
      <div class="chart-card">
        <div class="chart-title">${IC.trending} Xu hướng nhập học 5 năm qua</div>
        <div class="chart-canvas-wrapper" style="height:200px"><canvas id="courseTrendChart"></canvas></div>
      </div>
    </div>

    <!-- Course Cards Grid -->
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px;padding:14px 20px 24px">
      ${filtered.map(c => renderCourseCard(c)).join('')}
    </div>`;

        setTimeout(() => initCourseCharts(filtered), 200);
    };

    window.renderCoursesFilter = (f) => render(f);
    render(activeField);
}

function renderCourseCard(c) {
    return `
  <div class="chart-card" style="border-top:3px solid ${c.color};cursor:default">
    <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:12px">
      <div style="width:44px;height:44px;border-radius:12px;background:${c.bg};color:${c.color};display:flex;align-items:center;justify-content:center;flex-shrink:0">${c.icon}</div>
      <div style="flex:1">
        <div style="display:flex;align-items:center;gap:6px">
          <div style="font-size:13.5px;font-weight:700">${c.name}</div>
          ${c.hot ? `<span class="chip chip-danger" style="font-size:9.5px">HOT</span>` : ''}
        </div>
        <div style="font-size:11px;color:var(--text-muted)">${c.code} · ${c.field} · ${c.duration}</div>
      </div>
      <div style="text-align:right;flex-shrink:0">
        <div style="font-size:12.5px;font-weight:700;color:${c.color}">${c.tuition}</div>
        <div style="font-size:10px;color:var(--text-muted)">mỗi năm</div>
      </div>
    </div>

    <div style="font-size:12px;color:var(--text-muted);line-height:1.55;margin-bottom:12px">${c.desc}</div>

    <!-- Stats row -->
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px">
      ${[
            { label: 'Sinh viên', val: c.students, color: c.color },
            { label: 'Hài lòng', val: c.satisfaction + '%', color: '#16a34a' },
            { label: 'Nhập học 2026', val: c.enrolled2026, color: '#d97706' },
        ].map(s => `
      <div style="text-align:center;padding:8px;background:var(--bg);border-radius:8px">
        <div style="font-size:14px;font-weight:800;color:${s.color}">${s.val}</div>
        <div style="font-size:10px;color:var(--text-muted)">${s.label}</div>
      </div>`).join('')}
    </div>

    <!-- Skills -->
    <div style="margin-bottom:10px">
      <div style="font-size:10.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">Kỹ năng đào tạo</div>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        ${c.skills.map(s => `<span class="tag" style="font-size:10px">${s}</span>`).join('')}
      </div>
    </div>

    <!-- Jobs -->
    <div style="margin-bottom:10px">
      <div style="font-size:10.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">Vị trí việc làm</div>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        ${c.jobs.map(j => `<span class="tag tag-course" style="font-size:10px">${j}</span>`).join('')}
      </div>
    </div>

    <!-- Details -->
    <div class="divider"></div>
    <div style="display:flex;flex-direction:column;gap:5px;font-size:11.5px">
      <div style="display:flex;gap:8px"><span style="color:var(--text-muted);min-width:110px">Mức lương TB:</span><span style="font-weight:700;color:${c.color}">${c.salary}</span></div>
      <div style="display:flex;gap:8px"><span style="color:var(--text-muted);min-width:110px">Học bổng:</span><span style="font-weight:600;color:var(--success)">${c.scholarship}</span></div>
      <div style="display:flex;gap:8px"><span style="color:var(--text-muted);min-width:110px">Điều kiện XTS:</span><span style="font-weight:500">${c.admission}</span></div>
      <div style="display:flex;gap:8px"><span style="color:var(--text-muted);min-width:110px">Đối tác:</span><span style="color:var(--text-muted)">${c.partners.join(', ')}</span></div>
    </div>

    <button class="btn btn-primary w-full" style="margin-top:12px;justify-content:center;font-size:12.5px"
      onclick="showToast('Chuyển đến đăng ký tư vấn ngành ${c.name}!','success')">
      ${IC.send} Đăng ký tư vấn ngành này
    </button>
  </div>`;
}

function initCourseCharts(filtered) {
    const data = filtered || COURSES_DATA;

    const ctx1 = document.getElementById('courseStudentChart')?.getContext('2d');
    if (ctx1) new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: data.map(c => c.code),
            datasets: [{
                label: 'Sinh viên',
                data: data.map(c => c.students),
                backgroundColor: data.map(c => c.color + '99'),
                borderColor: data.map(c => c.color),
                borderWidth: 2, borderRadius: 6,
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    const ctx2 = document.getElementById('courseTrendChart')?.getContext('2d');
    if (ctx2) new Chart(ctx2, {
        type: 'line',
        data: {
            labels: ['2022', '2023', '2024', '2025', '2026'],
            datasets: data.slice(0, 4).map(c => ({
                label: c.code,
                data: c.trend,
                borderColor: c.color,
                backgroundColor: c.color + '22',
                borderWidth: 2, tension: 0.4, fill: true,
                pointRadius: 3, pointBackgroundColor: c.color,
            }))
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: 'top', labels: { font: { size: 10 } } } },
            scales: { y: { beginAtZero: true } }
        }
    });
}
