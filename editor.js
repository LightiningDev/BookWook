console.log("Editor module loaded");

const firebaseConfig = {
  apiKey: "AIzaSyAPH5IfSKXKHSau2M4wCToX2MxBrBbvNY0",
  authDomain: "bookwook-web.firebaseapp.com",
  projectId: "bookwook-web",
  appId: "1:411419095149:web:543b9780fe2c406c9a8f64"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "login.html";
  else console.log("Logged in as:", user.email);
});

document.getElementById("bookForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const user = auth.currentUser;
  if (!user) return alert("Not signed in");

  const title = document.getElementById("title").value.trim();
  const genre = document.getElementById("genre").value.trim();
  const content = document.getElementById("content").value.trim();

  db.collection("books").add({
    title,
    genre,
    content,
    author: user.email,
    likes: 0,
    dislikes: 0,
    created: firebase.firestore.FieldValue.serverTimestamp()
  }).then(() => {
    alert("Book published!");
    window.location.href = "reader.html";
  }).catch(err => alert("Error: " + err.message));
});
