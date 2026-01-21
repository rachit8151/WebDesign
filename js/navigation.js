const mainContent = document.getElementById("mainContent");
const user = localStorage.getItem("username");
document.getElementById("welcomeUser").innerText = user;
document.addEventListener("DOMContentLoaded", () => {
    const user = localStorage.getItem("username");

    if (user) {
        document.getElementById("welcomeUser").textContent = user;
    } else {
        // Safety fallback
        document.getElementById("welcomeUser").textContent = "Student";
    }
});

function loadDashboard() {
    mainContent.innerHTML = `
        <h2>Dashboard</h2>
        <p>Access all campus services digitally.</p>
    `;
}

function loadNoticeBoard() {
    document.getElementById("mainContent").innerHTML = `
        <h2>📢 Digital Notice Board</h2>

        <div class="notice-controls">
            <select id="noticeFilter" onchange="renderNotices()">
                <option value="all">All</option>
                <option value="exam">Exams</option>
                <option value="event">Events</option>
                <option value="holiday">Holidays</option>
                <option value="circular">Circulars</option>
            </select>
        </div>

        <div id="noticeList" class="notice-list"></div>
    `;

    renderNotices();
}


function loadLibrary() {
    mainContent.innerHTML = `
        <h2>📚 Library</h2>
        <p>Book: Data Structures</p>
        <button onclick="checkBook()">Check Availability</button>
        <p id="bookStatus"></p>
    `;
}

function loadBooking() {
    document.getElementById("mainContent").innerHTML = `
        <h2>🏫 Facility Booking</h2>

        <div class="booking-form">

            <label>Facility Type</label>
            <select id="facilityType" onchange="updateSubFacility()">
                <option value="">Select Facility</option>
                <option value="hall">Seminar Hall</option>
                <option value="lab">Computer Lab</option>
                <option value="ground">Sports Ground</option>
            </select>

            <label>Facility Name</label>
            <select id="facilityName">
                <option value="">Select Facility Name</option>
            </select>

            <label>Date</label>
            <input type="date" id="bookingDate">

            <label>Time Slot</label>
            <select id="timeSlot">
                <option value="">Select Time Slot</option>
                <option>09:00 – 11:00</option>
                <option>11:00 – 01:00</option>
                <option>02:00 – 04:00</option>
            </select>

            <button onclick="submitBooking()">Request Booking</button>
        </div>

        <div id="bookingMessage"></div>

        <h3 style="margin-top:25px;">📋 Booking History</h3>
        <table class="booking-table">
            <thead>
                <tr>
                    <th>Facility</th>
                    <th>Date</th>
                    <th>Time Slot</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody id="bookingHistory">
                <tr><td colspan="4">No bookings yet</td></tr>
            </tbody>
        </table>
    `;

    renderBookingHistory();
}
