/* ============================================================
   MARKETING.JS - Marketing Funnel Analytics Dashboard
   ============================================================ */

function renderMarketing(container) {
    const statCard = (label, value, color) => `
    <div style="flex:1;background:var(--bg);border-radius:var(--radius);padding:14px;border:1px solid var(--border)">
      <div style="font-size:12px;color:var(--text-muted);font-weight:600;margin-bottom:6px">${label}</div>
      <div style="font-size:24px;font-weight:800;color:${color}">${value}</div>
    </div>
  `;

    container.innerHTML = `
  <div class="page-header">
    <div class="page-header-left">
      <div style="display:flex;align-items:center;gap:12px">
        <div class="page-title">Chiến dịch: THPT Trần Văn Hoài</div>
        <span class="chip chip-success">Đang diễn ra</span>
      </div>
    </div>
    <div class="page-header-right" style="display:flex;align-items:center;gap:10px">
       <span style="font-size:13px;color:var(--text-muted);font-weight:500">Thời gian:</span>
       <button class="btn btn-secondary btn-sm" style="font-weight:600;padding:7px 15px">20/02/2026 - 30/03/2026</button>
    </div>
  </div>

  <div style="padding:20px;max-width:1400px;margin:0 auto;display:flex;flex-direction:column;gap:20px">
    
    <!-- 1. MiniGame Performance Dashboard -->
    <div class="chart-card">
       <div class="chart-title" style="display:flex;justify-content:space-between;align-items:center">
          <div style="display:flex;align-items:center;gap:8px">
             <span style="color:#f59e0b">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2v20"></path><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
             </span> MiniGame Vòng Quay May Mắn
          </div>
          <a href="#" style="font-size:12.5px;color:var(--primary);text-decoration:none;font-weight:600">Xem danh sách Lead &rarr;</a>
       </div>
       <div style="display:flex;gap:12px;margin-top:16px;margin-bottom:24px">
          ${statCard('Số Người Chơi', '1,245', 'var(--text)')}
          ${statCard('Trúng Quà', '850', '#f59e0b')}
          ${statCard('Lead Thu Được', '1,245', 'var(--primary)')}
          ${statCard('Quan Tâm', '320', '#d97706')}
          ${statCard('Chuyển Đổi Thành Công', '45', 'var(--success)')}
       </div>
       <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
          <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px">
             <div style="font-size:13px;font-weight:600;margin-bottom:10px;color:var(--text-muted)">Tỉ Lệ Trúng Quà</div>
             <div id="minigameDonut" style="height:250px"></div>
          </div>
          <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px">
             <div style="font-size:13px;font-weight:600;margin-bottom:10px;color:var(--text-muted)">Phễu Chuyển Đổi</div>
             <div id="minigameFunnel" style="height:250px"></div>
          </div>
       </div>
    </div>

    <!-- 2. Career Quiz Analytics (RIASEC) -->
    <div class="chart-card">
       <div class="chart-title" style="display:flex;justify-content:space-between;align-items:center">
          <div style="display:flex;align-items:center;gap:8px">
             <span style="color:#8b5cf6">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
             </span> Trắc Nghiệm Chọn Ngành RIASEC
          </div>
          <a href="#" style="font-size:12.5px;color:var(--primary);text-decoration:none;font-weight:600">Xem danh sách Lead &rarr;</a>
       </div>
       <div style="display:flex;gap:12px;margin-top:16px;margin-bottom:24px">
          ${statCard('Số Người Chơi', '890', 'var(--text)')}
          ${statCard('Lead Thu Được', '890', 'var(--primary)')}
          ${statCard('Quan Tâm', '650', '#d97706')}
          ${statCard('Chuyển Đổi Thành Công', '125', 'var(--success)')}
       </div>

       <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px">
          <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px">
             <div style="font-size:13px;font-weight:600;margin-bottom:10px;color:var(--text-muted)">Phân Bổ Theo Tính Cách (RIASEC)</div>
             <div id="quizBarChart" style="height:280px"></div>
          </div>
          <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px">
             <div style="font-size:13px;font-weight:600;margin-bottom:20px;color:var(--text-muted)">Phân Bổ Chuyên Ngành P.Hợp Top 5</div>
             <div style="display:flex;flex-direction:column;gap:16px;margin-top:10px">
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed var(--border);padding-bottom:10px">
                   <div style="font-size:13.5px;font-weight:600;color:var(--text)"><span style="color:var(--text-light);margin-right:10px">#1</span> Công nghệ thông tin</div>
                   <div style="font-size:13.5px;font-weight:700;color:var(--primary)">28%</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed var(--border);padding-bottom:10px">
                   <div style="font-size:13.5px;font-weight:600;color:var(--text)"><span style="color:var(--text-light);margin-right:10px">#2</span> Thiết kế đồ họa</div>
                   <div style="font-size:13.5px;font-weight:700;color:var(--primary)">22%</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed var(--border);padding-bottom:10px">
                   <div style="font-size:13.5px;font-weight:600;color:var(--text)"><span style="color:var(--text-light);margin-right:10px">#3</span> Quản trị kinh doanh</div>
                   <div style="font-size:13.5px;font-weight:700;color:var(--primary)">18%</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed var(--border);padding-bottom:10px">
                   <div style="font-size:13.5px;font-weight:600;color:var(--text)"><span style="color:var(--text-light);margin-right:10px">#4</span> Ngôn ngữ Anh</div>
                   <div style="font-size:13.5px;font-weight:700;color:var(--primary)">15%</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                   <div style="font-size:13.5px;font-weight:600;color:var(--text)"><span style="color:var(--text-light);margin-right:10px">#5</span> Kế toán - Tài chính</div>
                   <div style="font-size:13.5px;font-weight:700;color:var(--primary)">10%</div>
                </div>
             </div>
          </div>
       </div>

       <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
          <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px">
             <div style="font-size:13px;font-weight:600;margin-bottom:10px;color:var(--text-muted)">Tỉ Lệ Chuyển Đổi</div>
             <div id="quizDonut" style="height:250px"></div>
          </div>
          <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px">
             <div style="font-size:13px;font-weight:600;margin-bottom:10px;color:var(--text-muted)">Phễu Chuyển Đổi</div>
             <div id="quizFunnel" style="height:250px"></div>
          </div>
       </div>
    </div>

    <!-- 3. Lead Quality Dashboard -->
    <div class="chart-card">
       <div class="chart-title" style="display:flex;justify-content:space-between;align-items:center">
          <div style="display:flex;align-items:center;gap:8px">
             <span style="color:var(--success)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
             </span> Chất Lượng Lead Tổng Thể
          </div>
       </div>
       <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:16px">
          <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px">
             <div style="font-size:13px;font-weight:600;margin-bottom:10px;color:var(--text-muted)">Phân Bổ Điểm Chấm Lead</div>
             <div id="leadQualityBar" style="height:280px"></div>
          </div>
          <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px">
             <div style="font-size:13px;font-weight:600;margin-bottom:10px;color:var(--text-muted)">Độ Nóng Lead (Hot/Warm/Cold)</div>
             <div id="leadQualityDonut" style="height:280px"></div>
          </div>
       </div>
    </div>

  </div>
  `;

    // Render Charts after DOM is ready
    setTimeout(() => {
        // 1. Minigame Donut
        let mgDonut = echarts.init(document.getElementById('minigameDonut'));
        mgDonut.setOption({
            tooltip: { trigger: 'item' },
            legend: { bottom: '0', icon: 'circle', textStyle: { fontFamily: "'Nunito Sans', sans-serif" } },
            color: ['#f59e0b', '#cbd5e1'],
            series: [{
                type: 'pie',
                radius: ['50%', '75%'],
                avoidLabelOverlap: false,
                label: { show: false },
                data: [
                    { value: 850, name: 'Trúng Quà' },
                    { value: 395, name: 'Không Trúng' }
                ]
            }]
        });

        // 2. Minigame Funnel
        let mgFunnel = echarts.init(document.getElementById('minigameFunnel'));
        mgFunnel.setOption({
            tooltip: { trigger: 'item', formatter: "{b} : {c}" },
            color: ['#3b82f6', '#60a5fa', '#fbbf24', '#22c55e'],
            series: [{
                type: 'funnel',
                left: '10%', right: '10%', top: '5%', bottom: '15%',
                minSize: '15%',
                maxSize: '100%',
                sort: 'descending',
                gap: 2,
                label: { show: true, position: 'inside', fontFamily: "'Nunito Sans', sans-serif", fontSize: 13 },
                itemStyle: { borderColor: '#fff', borderWidth: 1 },
                data: [
                    { value: 1245, name: 'Người Chơi' },
                    { value: Math.floor(1245 * 0.75), name: 'Lead' }, // slightly mock the funnel shape for visual appeal
                    { value: 320, name: 'Quan Tâm' },
                    { value: 45, name: 'Chuyển Đổi' }
                ]
            }]
        });

        // 3. Quiz RIASEC Bar
        let qBar = echarts.init(document.getElementById('quizBarChart'));
        qBar.setOption({
            tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: v => v + '%' },
            grid: { left: '3%', right: '8%', bottom: '2%', top: '5%', containLabel: true },
            xAxis: { type: 'value', show: false, max: 100 },
            yAxis: {
                type: 'category',
                data: ['Conventional (Mẫu mực)', 'Enterprising (Khởi nghiệp)', 'Social (Xã hội)', 'Artistic (Nghệ thuật)', 'Investigative (Nghiên cứu)', 'Realistic (Thực tế)'],
                axisLine: { show: false },
                axisTick: { show: false },
                axisLabel: { fontFamily: "'Nunito Sans', sans-serif", color: '#475569' }
            },
            series: [{
                type: 'bar',
                data: [
                    { value: 5, itemStyle: { color: '#cbd5e1' } },
                    { value: 5, itemStyle: { color: '#94a3b8' } },
                    { value: 30, itemStyle: { color: '#22c55e' } },
                    { value: 25, itemStyle: { color: '#f59e0b' } },
                    { value: 20, itemStyle: { color: '#fbbf24' } },
                    { value: 15, itemStyle: { color: '#ef4444' } }
                ],
                barWidth: 8,
                showBackground: true,
                backgroundStyle: { color: 'rgba(200, 200, 200, 0.1)', borderRadius: 10 },
                itemStyle: { borderRadius: 10 },
                label: { show: true, position: 'right', formatter: '{c}%', fontFamily: "'Nunito Sans', sans-serif", color: '#475569', fontSize: 12, distance: 10 }
            }]
        });

        // 4. Quiz Donut
        let qDonut = echarts.init(document.getElementById('quizDonut'));
        qDonut.setOption({
            tooltip: { trigger: 'item' },
            legend: { bottom: '0', icon: 'circle', textStyle: { fontFamily: "'Nunito Sans', sans-serif" } },
            color: ['#22c55e', '#f59e0b', '#cbd5e1'],
            series: [{
                type: 'pie',
                radius: ['50%', '75%'],
                avoidLabelOverlap: false,
                label: { show: false },
                data: [
                    { value: 125, name: 'Chuyển Đổi' },
                    { value: 650, name: 'Quan Tâm' },
                    { value: 115, name: 'Chỉ Chơi' }
                ]
            }]
        });

        // 5. Quiz Funnel
        let qFunnel = echarts.init(document.getElementById('quizFunnel'));
        qFunnel.setOption({
            tooltip: { trigger: 'item', formatter: "{b} : {c}" },
            color: ['#8b5cf6', '#a855f7', '#fbbf24', '#22c55e'],
            series: [{
                type: 'funnel',
                left: '10%', right: '10%', top: '5%', bottom: '15%',
                minSize: '15%',
                maxSize: '100%',
                sort: 'descending',
                gap: 2,
                label: { show: true, position: 'inside', fontFamily: "'Nunito Sans', sans-serif", fontSize: 13 },
                itemStyle: { borderColor: '#fff', borderWidth: 1 },
                data: [
                    { value: 890, name: 'Người Chơi' },
                    { value: Math.floor(890 * 0.8), name: 'Lead' }, // visual layout tweak
                    { value: 650, name: 'Quan Tâm' },
                    { value: 125, name: 'Chuyển Đổi' }
                ]
            }]
        });

        // 6. Lead Quality Bar
        let lqBar = echarts.init(document.getElementById('leadQualityBar'));
        lqBar.setOption({
            tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
            grid: { left: '3%', right: '4%', bottom: '5%', top: '5%', containLabel: true },
            xAxis: {
                type: 'category',
                data: ['0-25', '26-50', '51-75', '76-100'],
                axisTick: { show: false },
                axisLine: { lineStyle: { color: '#e2e8f0' } },
                axisLabel: { fontFamily: "'Nunito Sans', sans-serif", color: '#475569' }
            },
            yAxis: {
                type: 'value',
                splitLine: { lineStyle: { type: 'dashed', color: '#e2e8f0' } },
                axisLabel: { fontFamily: "'Nunito Sans', sans-serif", color: '#475569' }
            },
            series: [{
                type: 'bar',
                data: [100, 450, 900, 650],
                barWidth: 40,
                itemStyle: { color: '#14b8a6', borderRadius: [4, 4, 0, 0] }
            }]
        });

        // 7. Lead Quality Donut
        let lqDonut = echarts.init(document.getElementById('leadQualityDonut'));
        lqDonut.setOption({
            tooltip: { trigger: 'item' },
            legend: { bottom: '0', icon: 'circle', textStyle: { fontFamily: "'Nunito Sans', sans-serif" } },
            color: ['#ef4444', '#f59e0b', '#3b82f6'],
            series: [{
                type: 'pie',
                radius: ['50%', '75%'],
                avoidLabelOverlap: false,
                label: { show: false },
                data: [
                    { value: 30, name: 'Hot (Sẵn sàng chốt)' },
                    { value: 50, name: 'Warm (Đang cân nhắc)' },
                    { value: 20, name: 'Cold (Cần nuôi dưỡng)' }
                ]
            }]
        });

        // Resize on window resize
        window.addEventListener('resize', () => {
            mgDonut.resize(); mgFunnel.resize();
            qBar.resize(); qDonut.resize(); qFunnel.resize();
            lqBar.resize(); lqDonut.resize();
        });

    }, 100);
}
