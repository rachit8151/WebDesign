// =======================
// BOOKING DATA
// =======================
let bookings = [];

// 🔔 Success sound
const successSound = new Audio("../sounds/tring.mp3");

// =======================
// UPDATE SUB FACILITY
// =======================
function updateSubFacility() {
    const type = document.getElementById("facilityType").value;
    const nameSelect = document.getElementById("facilityName");

    let options = `<option value="">Select Facility Name</option>`;

    if (type === "hall") {
        options += `
            <option>Pushpam Hall</option>
            <option>Manjula Hall</option>
            <option>Savita BA Hall</option>
        `;
    } 
    else if (type === "lab") {
        options += `
            <option>Lab F204</option>
            <option>Lab F104</option>
            <option>Lab D204</option>
            <option>Lab D104</option>
        `;
    } 
    else if (type === "ground") {
        options += `<option>Main Sports Ground</option>`;
    }

    nameSelect.innerHTML = options;
}

// =======================
// SUBMIT BOOKING
// =======================
function submitBooking() {
    const facilityType = document.getElementById("facilityType").value;
    const facilityName = document.getElementById("facilityName").value;
    const date = document.getElementById("bookingDate").value;
    const slot = document.getElementById("timeSlot").value;
    const msg = document.getElementById("bookingMessage");

    if (!facilityType || !facilityName || !date || !slot) {
        msg.innerHTML = `<div class="error-msg">❌ Please fill all fields</div>`;
        return;
    }

    // 📅 Date validation (no past date)
    const today = new Date();
    today.setHours(0,0,0,0);
    const selectedDate = new Date(date);

    if (selectedDate < today) {
        msg.innerHTML = `<div class="error-msg">❌ Past dates are not allowed</div>`;
        return;
    }

    // 🔒 Slot availability check
    const slotTaken = bookings.some(b =>
        b.facility === facilityName &&
        b.date === date &&
        b.slot === slot
    );

    if (slotTaken) {
        msg.innerHTML = `<div class="error-msg">❌ This slot is already booked</div>`;
        return;
    }

    // Save booking
    bookings.push({
        facility: facilityName,
        date,
        slot,
        status: "Requested"
    });

    msg.innerHTML = `
        <div class="success-msg">
            ✅ Booking request submitted successfully
        </div>
    `;

    successSound.play();
    renderBookingHistory();
}

// =======================
// RENDER BOOKING HISTORY
// =======================
function renderBookingHistory() {
    const tbody = document.getElementById("bookingHistory");
    if (!tbody) return;

    if (bookings.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4">No bookings yet</td></tr>`;
        return;
    }

    tbody.innerHTML = bookings.map(b => `
        <tr>
            <td>${b.facility}</td>
            <td>${b.date}</td>
            <td>${b.slot}</td>
            <td>${b.status}</td>
        </tr>
    `).join("");
}
