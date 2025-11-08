console.log("Auth module loaded");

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
  if (!user) {
    console.warn("Not signed in");
    window.location.href = "login.html";
    return;
  }

  db.collection("users").doc(user.email).get().then(doc => {
    if (!doc.exists) {
      console.warn("User profile not found");
      document.getElementById("username").textContent = "Unknown";
      return;
    }

    const data = doc.data();
    const authorName = data.authorName || "Unknown";
    document.getElementById("username").textContent = authorName;
    window.localStorage.setItem("authorName", authorName);
    console.log("Signed in as:", authorName);
  }).catch(err => {
    console.error("Error loading user profile:", err);
    document.getElementById("username").textContent = "Error";
  });
});
