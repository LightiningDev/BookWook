const firebaseConfig = {
    apiKey: "AIzaSyAPH5IfSKXKHSau2M4wCToX2MxBrBbvNY0",
    authDomain: "bookwook-web.firebaseapp.com",
    projectId: "bookwook-web",
    storageBucket: "bookwook-web.appspot.com",
    messagingSenderId: "411419095149",
    appId: "1:411419095149:web:543b9780fe2c406c9a8f64"
  };
  firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();
  
  const author = sessionStorage.getItem("authorName");
  const bookId = new URLSearchParams(location.search).get("id");
  
  db.collection("books").doc(bookId).get().then(doc => {
    if (!doc.exists) return alert("Book not found");
    const book = doc.data();
  
    document.getElementById("bookTitle").textContent = book.title;
    document.getElementById("bookAuthor").textContent = "by " + book.author;
    document.getElementById("bookGenre").textContent = "Genre: " + book.genre;
    document.getElementById("bookStats").textContent = `👍 ${book.likes} | 👎 ${book.dislikes}`;
    document.getElementById("bookContent").textContent = book.content;
  }).catch(err => {
    console.error("Error loading book:", err);
    alert("Failed to load book.");
  });
  
  function vote(type) {
    if (!author) return alert("Login required to vote");
  
    const ref = db.collection("books").doc(bookId);
    ref.get().then(doc => {
      if (!doc.exists) return alert("Book not found");
      const book = doc.data();
      const voters = book.voters || {};
  
      if (voters[author]) {
        alert("You already voted on this book");
        return;
      }
  
      voters[author] = type;
      const update = {
        voters
      };
      update[type === "like" ? "likes" : "dislikes"] = book[type === "like" ? "likes" : "dislikes"] + 1;
  
      ref.update(update).then(() => {
        alert("Vote recorded!");
        location.reload();
      }).catch(err => {
        console.error("Error updating vote:", err);
        alert("Failed to record vote.");
      });
    }).catch(err => {
      console.error("Error fetching book:", err);
      alert("Failed to load book for voting.");
    });
  }
  