console.log("Search module loaded");

function initSearch() {
  document.getElementById("searchInput").addEventListener("input", function () {
    const name = this.value.trim();
    if (!name) return;

    db.collection("users").doc(name).get().then(doc => {
      if (!doc.exists) {
        document.getElementById("profileView").innerHTML = "<p>No profile found.</p>";
        return;
      }

      const data = doc.data();
      db.collection("books").where("author", "==", name).get().then(snapshot => {
        let booksHTML = "";
        snapshot.forEach(bookDoc => {
          const book = bookDoc.data();
          booksHTML += `<li>${book.title} (${book.genre}) – Likes: ${book.likes}, Dislikes: ${book.dislikes}</li>`;
        });

        document.getElementById("profileView").innerHTML = `
          <div class="profile-view">
            <img src="${data.avatar || 'https://via.placeholder.com/80'}" style="width:80px;border-radius:50%;" alt="Author avatar">
            <h3>${name}</h3>
            <p>${data.bio || 'No bio available.'}</p>
            <p><strong>Featured Book:</strong> ${data.featured || 'None selected'}</p>
            <h4>Books:</h4>
            <ul>${booksHTML || '<li>No books found.</li>'}</ul>
          </div>
        `;
      });
    });
  });
}

window.addEventListener("DOMContentLoaded", initSearch);
