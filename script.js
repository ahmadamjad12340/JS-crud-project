
let books = JSON.parse(localStorage.getItem("BooksData")) || [];
const bookList = document.getElementById("book-list");
const form = document.getElementById("BookForm");

// read
function renderBooks() {
  bookList.innerHTML = "";
  for (let i = 0; i < books.length; i++) {
    const div = document.createElement("div");
    div.innerHTML = `
      <span>${books[i].title} by ${books[i].author}</span>   
      <button onclick="removeBook(${i})">Remove</button>
      <button onclick="updateBook(${i})">Update</button>
    `;
    bookList.appendChild(div);
  }
}

// Create 
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  if (title && author) {
    books.push({ title, author });
    localStorage.setItem("BooksData", JSON.stringify(books));
    renderBooks();
    form.reset();
  }
});
// Delete 
function removeBook(index) {
  books = books.filter((_, i) => i !== index);
  // books.splice(index, 1);
  localStorage.setItem("BooksData", JSON.stringify(books));
  renderBooks();
}
// update 
function updateBook(index) {
  const newTitle = prompt("Enter new title:", books[index].title);
  const newAuthor = prompt("Enter new author:", books[index].author);
  if (newTitle && newAuthor) {
    books[index] = { title: newTitle, author: newAuthor };
    localStorage.setItem("BooksData", JSON.stringify(books));
    renderBooks();
  }
}

renderBooks();
