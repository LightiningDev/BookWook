console.log("Profile module loaded");

function initProfileUI() {
  const panel = document.getElementById("dropdownPanel");
  document.getElementById("profileBox").addEventListener("click", () => {
    panel.style.display = panel.style.display === "block" ? "none" : "block";
  });

  auth.onAuthStateChanged(user => {
    if (!user) return;
    db.collection("users").doc(user.email).get().then(doc => {
      if (doc.exists) {
        const data = doc.data();
        document.getElementById("profilePic").src = data.avatar || "https://via.placeholder.com/40";
        document.getElementById("bioInput").value = data.bio || "";
        document.getElementById("featuredInput").value = data.featured || "";
      }
    });
  });

  document.getElementById("saveProfileBtn").addEventListener("click", () => {
    const user = auth.currentUser;
    if (!user) return;
    const bio = document.getElementById("bioInput").value.trim();
    const featured = document.getElementById("featuredInput").value.trim();
    db.collection("users").doc(user.email).update({ bio, featured })
      .then(() => alert("Profile updated"))
      .catch(err => alert("Error: " + err.message));
  });

  document.getElementById("avatarInput").addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const base64 = e.target.result;
      const user = auth.currentUser;
      if (!user) return;
      db.collection("users").doc(user.email).update({ avatar: base64 }).then(() => {
        document.getElementById("profilePic").src = base64;
        alert("Avatar updated");
      });
    };
    reader.readAsDataURL(file);
  });
}

window.addEventListener("DOMContentLoaded", initProfileUI);
