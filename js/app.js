import { auth, db } from "./firebase-config.js";
import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const userInfo = document.getElementById("user-info");
const welcomeText = document.getElementById("welcome-text");
const logoutBtn = document.getElementById("logout-btn");

const navButtons = document.querySelectorAll(".nav-btn");
const viewSections = {
  dashboard: document.getElementById("view-dashboard"),
  courses: document.getElementById("view-courses"),
  "course-detail": document.getElementById("view-course-detail")
};

function setActiveView(viewName) {
  if (!viewSections[viewName]) return;

  Object.entries(viewSections).forEach(([key, section]) => {
    section.classList.toggle("hidden", key !== viewName);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setActiveView(btn.dataset.view);
  });
});

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  try {
    const userSnap = await getDoc(doc(db, "users", user.uid));
    if (userSnap.exists()) {
      const profile = userSnap.data();
      userInfo.textContent = `${profile.name} (${profile.role})`;
      welcomeText.textContent = `Welcome, ${profile.name}. Signed in as ${profile.role}.`;
    } else {
      userInfo.textContent = user.email;
      welcomeText.textContent = "Signed in (user profile document not found).";
    }
  } catch (err) {
    userInfo.textContent = user.email || "Signed in";
    welcomeText.textContent = "Could not load user profile.";
  }
});

logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "index.html";
});