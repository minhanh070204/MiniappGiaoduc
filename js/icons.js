// ============================================================
// ICONS.JS – Monochrome SVG icon library
// All icons use currentColor so they inherit the parent color
// Usage: IC.users  IC.plus  IC.chart  etc.
// ============================================================
const IC = {
    // ── People ─────────────────────────────────────────────
    users: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="5" r="2.5" stroke="currentColor" stroke-width="1.5"/><path d="M1 14c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="5" r="2" stroke="currentColor" stroke-width="1.4"/><path d="M14.5 14c0-2.21-1.12-4-2.5-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,

    user: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5.5" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M2 14.5c0-3.31 2.69-6 6-6s6 2.69 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,

    // ── Interface actions ───────────────────────────────────
    plus: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 2v9M2 6.5h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,

    close: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2.5 2.5l8 8M10.5 2.5l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,

    chevronDown: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5l3.5 3 3.5-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    arrowRight: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    refresh: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M11 6.5A4.5 4.5 0 112 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M11 3v3.5H7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    filter: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1 2.5h11M3 6.5h7M5 10.5h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,

    search: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="5.5" cy="5.5" r="4" stroke="currentColor" stroke-width="1.5"/><path d="M9.5 9.5L12 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,

    eye: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1 6.5C1 6.5 3 2.5 6.5 2.5S12 6.5 12 6.5 10 10.5 6.5 10.5 1 6.5 1 6.5z" stroke="currentColor" stroke-width="1.4"/><circle cx="6.5" cy="6.5" r="1.8" stroke="currentColor" stroke-width="1.4"/></svg>`,

    edit: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 10.5l2.5-.5 6.5-6.5L9 1.5 2.5 8 2 10.5z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 2.5l2.5 2.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,

    trash: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 3.5h9M5 3.5V2.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v1M5.5 5.5v4M7.5 5.5v4M3 3.5l.5 7.5a.5.5 0 00.5.5h5a.5.5 0 00.5-.5L10 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    save: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 2h7l2 2v7.5a.5.5 0 01-.5.5h-8a.5.5 0 01-.5-.5V2.5A.5.5 0 012 2z" stroke="currentColor" stroke-width="1.4"/><path d="M5 2v3.5h3V2M4 8h5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,

    // ── Data / Charts ───────────────────────────────────────
    barChart: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 12V7h3v5H2zM6.5 12V4h3v8h-3zM11 12V9h3v3h-3z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M1 14h14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,

    lineChart: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 12L5.5 8l3 2.5L13 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M1 14h14M2 2v12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,

    pieChart: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke="currentColor" stroke-width="1.4"/><path d="M8 8V2M8 8l4.5 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,

    target: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="3.5" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="1" fill="currentColor"/></svg>`,

    trending: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M1.5 11L5.5 7l3 2.5L13 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 4h3v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    // ── Communication ───────────────────────────────────────
    chat: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2 1.5h10a1 1 0 011 1v6a1 1 0 01-1 1H6L3 12l.5-2.5H2a1 1 0 01-1-1v-6a1 1 0 011-1z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,

    mail: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="1" y="3" width="12" height="8.5" rx="1" stroke="currentColor" stroke-width="1.3"/><path d="M1 4l6 4 6-4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,

    phone: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M3 1.5h2.5l1.5 3L5.5 6a8 8 0 002.5 2.5l1.5-1.5 3 1.5v2.5a2 2 0 01-2 2C5 13 1 9 1 3.5a2 2 0 012-2z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,

    bell: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2a4 4 0 00-4 4v3l-1.5 2h11L12 9V6a4 4 0 00-4-4z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.5 13a1.5 1.5 0 003 0" stroke="currentColor" stroke-width="1.4"/></svg>`,

    // ── Files & Export ──────────────────────────────────────
    download: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M7 1.5v8M4 7l3 3.5L10 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M1.5 11v1.5h11V11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    fileText: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M3 1.5h6l2.5 2.5v9H3V1.5z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M8 1.5V5h2.5M4.5 6.5h5M4.5 9h5M4.5 11h3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,

    fileSpreadsheet: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2.5 1.5h9v11h-9V1.5z" stroke="currentColor" stroke-width="1.3"/><path d="M2.5 5h9M2.5 8.5h9M6.5 5v7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,

    upload: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M7 10V2M4 5l3-3.5L10 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M1.5 11v1.5h11V11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    database: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><ellipse cx="8" cy="4" rx="5.5" ry="2" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 4v4c0 1.1 2.46 2 5.5 2s5.5-.9 5.5-2V4" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 8v4c0 1.1 2.46 2 5.5 2s5.5-.9 5.5-2V8" stroke="currentColor" stroke-width="1.4"/></svg>`,

    // ── Navigation / Misc ───────────────────────────────────
    home: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 7L8 2l6 5v7.5a.5.5 0 01-.5.5H10v-4H6v4H2.5a.5.5 0 01-.5-.5V7z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,

    settings: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2.5" stroke="currentColor" stroke-width="1.4"/><path d="M8 1.5v1.3M8 13.2v1.3M1.5 8h1.3M13.2 8h1.3M3.5 3.5l.9.9M11.6 11.6l.9.9M3.5 12.5l.9-.9M11.6 4.4l.9-.9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,

    grid: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="1.5" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="1.5" y="9" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="9" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.4"/></svg>`,

    star: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2l1.8 3.8L14 6.5l-3 2.9.7 4.1L8 11.5 4.3 13.5l.7-4.1L2 6.5l4.2-.7L8 2z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,

    crown: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 12h12M2.5 12L2 5l3.5 3L8 2l2.5 6L14 5l-.5 7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    trophy: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M5 1.5h6v5.5a3 3 0 01-6 0V1.5z" stroke="currentColor" stroke-width="1.4"/><path d="M5 4H3l.5 2A2 2 0 005 7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M11 4h2l-.5 2A2 2 0 0111 7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M8 7v3M6 14h4M5.5 10.5h5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,

    lightning: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M8.5 1.5L4 7.5h4.5L5.5 12.5l6-6.5H7L8.5 1.5z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,

    clock: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3"/><path d="M7 4v3.5l2 1.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    calendar: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="2.5" width="11" height="10" rx="1" stroke="currentColor" stroke-width="1.3"/><path d="M4.5 1.5v2M9.5 1.5v2M1.5 6h11" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,

    map: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M7 1.5C4.8 1.5 3 3.3 3 5.5c0 3 4 7 4 7s4-4 4-7c0-2.2-1.8-4-4-4z" stroke="currentColor" stroke-width="1.3"/><circle cx="7" cy="5.5" r="1.3" stroke="currentColor" stroke-width="1.2"/></svg>`,

    quiz: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 5.5c0-.5.25-1 .75-1.3.5-.3 1.25-.3 1.75.1.5.4.75 1 .5 1.7-.25.7-1 .9-1.5 1V8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="7" cy="9.5" r=".5" fill="currentColor"/></svg>`,

    gamepad: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="3.5" width="11" height="7" rx="2" stroke="currentColor" stroke-width="1.3"/><path d="M4 6.5h2M5 5.5v2M9.5 6.5h1M9.5 7h.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,

    website: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3"/><path d="M7 1.5C5.5 3 4.5 5 4.5 7s1 4 2.5 5.5M7 1.5C8.5 3 9.5 5 9.5 7s-1 4-2.5 5.5M1.5 7h11" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,

    // ── Status icons (for toasts/chips) ────────────────────
    checkCircle: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><path d="M5 8.5l2 2 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    xCircle: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,

    infoCircle: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><path d="M8 7v4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="5" r=".8" fill="currentColor"/></svg>`,

    alertTriangle: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2.5L14.5 13.5H1.5L8 2.5z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 6.5v3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="11.5" r=".8" fill="currentColor"/></svg>`,

    // ── Marketing / CRM specific ────────────────────────────
    funnel: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M1.5 2.5h11l-4.5 5v4L6 12.5V7.5L1.5 2.5z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,

    send: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M12.5 1.5l-11 4.5 5 1.5 1.5 5 4.5-11z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M6.5 7.5l4-4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,

    campaign: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M12 3.5v7L7 8.5v-3L12 3.5z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M7 8.5H3a1 1 0 01-1-1v-1a1 1 0 011-1h4" stroke="currentColor" stroke-width="1.3"/><path d="M4 8.5l.5 2.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="12.5" cy="5" r="1.5" fill="currentColor" opacity=".35"/></svg>`,

    score: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M7 1.5l1.5 3.2 3.5.5-2.5 2.5.6 3.5L7 9.5 3.9 11.2l.6-3.5L2 5.2l3.5-.5L7 1.5z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,

    rfm: `<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="7" width="2.5" height="5" stroke="currentColor" stroke-width="1.2"/><rect x="5.5" y="4.5" width="2.5" height="7.5" stroke="currentColor" stroke-width="1.2"/><rect x="9.5" y="2" width="2.5" height="10" stroke="currentColor" stroke-width="1.2"/><path d="M1.5 7L4 4.5l2.5 1 3.5-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};
