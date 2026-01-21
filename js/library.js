// =======================
// LIBRARY DATA
// =======================
let books = [
    { id: 1, name: "Data Structures", available: 10, total: 15, issuedOn: null, returnBy: null },
    { id: 2, name: "Operating Systems", available: 0, total: 10, issuedOn: null, returnBy: null },
    { id: 3, name: "DBMS", available: 8, total: 8, issuedOn: null, returnBy: null }
];

// =======================
// DATE HELPERS
// =======================
function formatDate(date) {
    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

function getReturnDate(issueDate) {
    const d = new Date(issueDate);
    d.setDate(d.getDate() + 7); // 7-day return policy
    return d;
}

// =======================
// RENDER LIBRARY
// =======================
function loadLibrary(search = "", status = "all", sort = "asc") {
    const mainContent = document.getElementById("mainContent");

    let filteredBooks = [...books];

    // Search
    if (search) {
        filteredBooks = filteredBooks.filter(b =>
            b.name.toLowerCase().includes(search.toLowerCase())
        );
    }

    // Status filter
    if (status !== "all") {
        filteredBooks = filteredBooks.filter(b =>
            status === "available" ? b.available > 0 : b.available === 0
        );
    }

    // Sort
    filteredBooks.sort((a, b) =>
        sort === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name)
    );

    let html = `
        <h2>📚 Library Services</h2>

        <div class="library-controls">
            <input class="search-box" placeholder="Search book..."
                value="${search}"
                onkeyup="loadLibrary(this.value, getStatus(), getSort())">

            <select onchange="loadLibrary(getSearch(), this.value, getSort())">
                <option value="all" ${status === "all" ? "selected" : ""}>All</option>
                <option value="available" ${status === "available" ? "selected" : ""}>Available</option>
                <option value="issued" ${status === "issued" ? "selected" : ""}>Issued</option>
            </select>

            <select onchange="loadLibrary(getSearch(), getStatus(), this.value)">
                <option value="asc" ${sort === "asc" ? "selected" : ""}>Sort A–Z</option>
                <option value="desc" ${sort === "desc" ? "selected" : ""}>Sort Z–A</option>
            </select>
        </div>

        <table class="library-table">
            <thead>
                <tr>
                    <th>Book Name</th>
                    <th>Status</th>
                    <th>Available / Total</th>
                    <th>Issue / Return Dates</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
    `;

    filteredBooks.forEach(book => {
        const statusText = book.available > 0 ? "Available" : "Issued";
        const statusClass = book.available > 0 ? "available" : "issued";

        let dateInfo = "-";
        if (book.issuedOn) {
            dateInfo = `
                Issued: ${formatDate(new Date(book.issuedOn))}<br>
                Return By: ${formatDate(new Date(book.returnBy))}
            `;
        }

        const actionBtn = book.available > 0
            ? `<button class="issue-btn" onclick="issueBook(${book.id})">Issue</button>`
            : `<button class="return-btn" onclick="returnBook(${book.id})">Return</button>`;

        html += `
            <tr>
                <td>${book.name}</td>
                <td class="${statusClass}">${statusText}</td>
                <td>${book.available} / ${book.total}</td>
                <td>${dateInfo}</td>
                <td>${actionBtn}</td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    mainContent.innerHTML = html;
}

// =======================
// HELPERS
// =======================
function getSearch() {
    return document.querySelector(".search-box")?.value || "";
}
function getStatus() {
    return document.querySelector(".library-controls select:nth-child(2)")?.value || "all";
}
function getSort() {
    return document.querySelector(".library-controls select:nth-child(3)")?.value || "asc";
}

// =======================
// ISSUE / RETURN
// =======================
function issueBook(bookId) {
    books = books.map(book => {
        if (book.id === bookId && book.available > 0) {
            book.available--;
            const issueDate = new Date();
            book.issuedOn = issueDate;
            book.returnBy = getReturnDate(issueDate);
        }
        return book;
    });

    loadLibrary(getSearch(), getStatus(), getSort());
}

function returnBook(bookId) {
    books = books.map(book => {
        if (book.id === bookId && book.available < book.total) {
            book.available++;
            book.issuedOn = null;
            book.returnBy = null;
        }
        return book;
    });

    loadLibrary(getSearch(), getStatus(), getSort());
}
