// BOOK DATA

let books = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        description: "A journey of dreams, destiny and discovering your purpose.",
        available: true,
        favorite: false,
        cover: 1,
        icon: "✨"
    },

    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self-Help",
        description: "Learn how small habits can create remarkable results.",
        available: true,
        favorite: false,
        cover: 2,
        icon: "🌱"
    },

    {
        id: 3,
        title: "The Psychology of Money",
        author: "Morgan Housel",
        category: "Self-Help",
        description: "Understand how people think about money and wealth.",
        available: true,
        favorite: false,
        cover: 3,
        icon: "💰"
    },

    {
        id: 4,
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Technology",
        description: "A practical guide to writing readable software.",
        available: true,
        favorite: false,
        cover: 4,
        icon: "💻"
    },

    {
        id: 5,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        category: "Self-Help",
        description: "Learn important lessons about financial education.",
        available: false,
        favorite: false,
        cover: 5,
        icon: "📈"
    },

    {
        id: 6,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Science",
        description: "Explore the universe, time, space and black holes.",
        available: true,
        favorite: false,
        cover: 6,
        icon: "🌌"
    },

    {
        id: 7,
        title: "Wings of Fire",
        author: "A. P. J. Abdul Kalam",
        category: "History",
        description: "An inspiring autobiography of a great Indian scientist.",
        available: true,
        favorite: false,
        cover: 7,
        icon: "🚀"
    },

    {
        id: 8,
        title: "Ikigai",
        author: "Hector Garcia",
        category: "Self-Help",
        description: "Discover ideas about purpose, happiness and longevity.",
        available: true,
        favorite: false,
        cover: 8,
        icon: "🌸"
    }
];


// ELEMENTS

const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const favoritesFilter = document.getElementById("favoritesFilter");
const emptyMessage = document.getElementById("emptyMessage");

let showFavorites = false;


// DISPLAY BOOKS

function displayBooks() {

    let searchText = searchInput.value.toLowerCase();
    let selectedCategory = categoryFilter.value;

    let filteredBooks = books.filter(book => {

        let matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        let matchesCategory =
            selectedCategory === "All" ||
            book.category === selectedCategory;

        let matchesFavorites =
            !showFavorites || book.favorite;

        return matchesSearch && matchesCategory && matchesFavorites;
    });

    bookGrid.innerHTML = "";

    if (filteredBooks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    filteredBooks.forEach(book => {

        let card = document.createElement("div");

        card.className = "book-card";

        card.innerHTML = `

            <div class="book-cover cover-${book.cover}">

                <div class="cover-inner cover-${book.cover}">

                    <div class="cover-icon">${book.icon}</div>

                    <h3>${escapeHTML(book.title)}</h3>

                    <p>BOOKNEST COLLECTION</p>

                </div>

            </div>

            <div class="book-info">

                <span class="category">
                    ${escapeHTML(book.category)}
                </span>

                <h3>${escapeHTML(book.title)}</h3>

                <p class="author">
                    By ${escapeHTML(book.author)}
                </p>

                <p class="description">
                    ${escapeHTML(book.description)}
                </p>

                <div class="book-bottom">

                    <span class="availability ${
                        book.available ? "" : "borrowed"
                    }">

                        ${
                            book.available
                            ? "● Available"
                            : "● Borrowed"
                        }

                    </span>

                    <div class="book-actions">

                        <button
                            class="favorite-btn ${
                                book.favorite ? "liked" : ""
                            }"
                            onclick="toggleFavorite(${book.id})"
                            title="Add to favorites">

                            ${book.favorite ? "❤️" : "🤍"}

                        </button>

                        <button
                            class="borrow-btn ${
                                book.available ? "" : "return"
                            }"
                            onclick="toggleBorrow(${book.id})">

                            ${
                                book.available
                                ? "Borrow"
                                : "Return"
                            }

                        </button>

                    </div>

                </div>

            </div>
        `;

        bookGrid.appendChild(card);
    });

    updateStats();
}


// SAFE TEXT

function escapeHTML(text) {

    return String(text).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


// SEARCH

searchInput.addEventListener("input", displayBooks);


// CATEGORY FILTER

categoryFilter.addEventListener("change", displayBooks);


// FAVORITES FILTER

favoritesFilter.addEventListener("click", function() {

    showFavorites = !showFavorites;

    favoritesFilter.classList.toggle("active", showFavorites);

    displayBooks();
});


// ADD TO FAVORITES

function toggleFavorite(id) {

    let book = books.find(book => book.id === id);

    if (book) {
        book.favorite = !book.favorite;
    }

    displayBooks();
}


// BORROW / RETURN

function toggleBorrow(id) {

    let book = books.find(book => book.id === id);

    if (!book) return;

    book.available = !book.available;

    if (book.available) {
        alert("Book returned successfully! 📚");
    } else {
        alert("Book borrowed successfully! Enjoy reading! 📖");
    }

    displayBooks();
}


// STATISTICS

function updateStats() {

    document.getElementById("totalBooks").textContent =
        books.length;

    document.getElementById("availableBooks").textContent =
        books.filter(book => book.available).length;

    document.getElementById("borrowedBooks").textContent =
        books.filter(book => !book.available).length;

    document.getElementById("favoriteBooks").textContent =
        books.filter(book => book.favorite).length;
}


// ADD BOOK MODAL

function openAddBook() {

    document.getElementById("bookModal").classList.add("show");
}

function closeAddBook() {

    document.getElementById("bookModal").classList.remove("show");
}


// ADD NEW BOOK

document.getElementById("addBookForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let title = document.getElementById("newTitle").value.trim();
    let author = document.getElementById("newAuthor").value.trim();
    let category = document.getElementById("newCategory").value;
    let description = document.getElementById("newDescription").value.trim();

    if (!title || !author || !description) {
        alert("Please fill in all fields.");
        return;
    }

    let newBook = {

        id: Date.now(),

        title: title,

        author: author,

        category: category,

        description: description,

        available: true,

        favorite: false,

        cover: Math.floor(Math.random() * 8) + 1,

        icon: "📖"
    };

    books.unshift(newBook);

    this.reset();

    closeAddBook();

    // Reset filters so the newly added book is visible
    searchInput.value = "";
    categoryFilter.value = "All";
    showFavorites = false;
    favoritesFilter.classList.remove("active");

    displayBooks();

    alert("New book added successfully! 📚");
});


// DARK MODE

document.getElementById("themeBtn").addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        this.textContent = "☀️";
    } else {
        this.textContent = "🌙";
    }
});


// CLOSE MODAL BY CLICKING OUTSIDE

document.getElementById("bookModal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeAddBook();
    }
});


// INITIALIZE

displayBooks();