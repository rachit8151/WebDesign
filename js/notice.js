// =======================
// NOTICE DATA (STATIC)
// =======================
const notices = [
    {
        title: "Semester 6 Exam Schedule",
        category: "exam",
        date: "2026-03-10",
        description: "Semester 6 exams will start from 15th March 2026."
    },
    {
        title: "Annual Tech Fest",
        category: "event",
        date: "2026-02-05",
        description: "Tech Fest 2026 will be held in the main auditorium."
    },
    {
        title: "Republic Day Holiday",
        category: "holiday",
        date: "2026-01-26",
        description: "College will remain closed on 26th January."
    },
    {
        title: "Fee Payment Circular",
        category: "circular",
        date: "2026-01-20",
        description: "Last date for fee payment is 31st January 2026."
    }
];

// =======================
// RENDER NOTICES
// =======================
function renderNotices() {
    const filter = document.getElementById("noticeFilter")?.value || "all";
    const container = document.getElementById("noticeList");

    let filtered = notices;

    if (filter !== "all") {
        filtered = notices.filter(n => n.category === filter);
    }

    // Sort by date (latest first)
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (filtered.length === 0) {
        container.innerHTML = `<p class="no-notice">No notices available</p>`;
        return;
    }

    container.innerHTML = filtered.map(n => `
        <div class="notice-card ${n.category}">
            <div class="notice-header">
                <h4>${n.title}</h4>
                <span>${formatDate(n.date)}</span>
            </div>
            <p>${n.description}</p>
        </div>
    `).join("");
}

// =======================
// DATE FORMAT
// =======================
function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}
