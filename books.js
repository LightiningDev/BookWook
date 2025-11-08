console.log("Books module loaded");

function loadBooks() {
  db.collection("books").get().then(snapshot => {
    let html = "";
    snapshot.forEach(doc => {
      const book = doc.data();
      html += `
        <div class="book-entry">
          <strong>${book.title}</strong> by ${book.author}<br>
          Genre: ${book.genre}<br>
          Likes: ${book.likes} | Dislikes: ${book.dislikes}
        </div>
      `;
    });
    document.getElementById("bookList").innerHTML = html || "<p>No books found.</p>";
    console.log("Books loaded:", snapshot.size);
  }).catch(err => {
    console.error("Error loading books:", err);
    document.getElementById("bookList").innerHTML = "<p>Error loading books.</p>";
  });
}

window.addEventListener("DOMContentLoaded", loadBooks);
