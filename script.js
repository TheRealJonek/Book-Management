// Book data
let books = [
    { title: "Atomic Habits", author: "James Clear", year: 2018, genre: "Self-help" },
    { title: "War and Peace", author: "Leo Tolstoy", year: 1867, genre: "Historical novel" },
    { title: "The Da Vinci Code", author: "Dan Brown", year: 2003, genre: "Mystery thriller" }
];

// Display books in table
function displayBooks() {
    const tableBody = document.querySelector("#bookTable tbody");
    tableBody.innerHTML = "";

    books.forEach(book => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.year}</td>
            <td>${book.genre}</td>
        `;

        tableBody.appendChild(row);
    });
}

// Adding books
document.getElementById("addForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("addTitle").value.trim();
    const author = document.getElementById("addAuthor").value.trim();
    const year = document.getElementById("addYear").value;
    const genre = document.getElementById("addGenre").value.trim();

    if (!title || !author || !year || !genre || isNaN(year)) {
        showMessage("!!!Please enter valid book details!!!");
        return;
    }

    if (books.some(book => book.title === title)) {
        showMessage("!!!Book already exists!!!");
        return;
    }

    books.push({ title, author, year, genre });
    displayBooks();
    showMessage("!!!Book added successfully!!!");
});

// Updating books
document.getElementById("updateForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const year = document.getElementById("year").value;
    const genre = document.getElementById("genre").value.trim();

    const book = books.find(b => b.title === title);

    if (!book) {
        showMessage("Book not found.");
        return;
    }

    book.author = author;
    book.year = year;
    book.genre = genre;

    displayBooks();
    showMessage("Book updated successfully.");
});

// Removing books
function removeBook() {
    const title = document.getElementById("removeTitle").value.trim();
    const index = books.findIndex(b => b.title === title);

    if (index === -1) {
        showMessage("Book not found.");
        return;
    }

    books.splice(index, 1);
    displayBooks();
    showMessage("Book removed successfully.");
}

// Display messages
function showMessage(text) {
    document.getElementById("message").textContent = text;
}

// Initial load
displayBooks();
