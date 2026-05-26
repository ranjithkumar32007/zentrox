
// =========================
// FIREBASE IMPORTS
// =========================

import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// =========================
// FIREBASE CONFIG
// =========================

const firebaseConfig = {

  apiKey:
  "AIzaSyAQ-bv6DPMI-agu2DEhjwUdRoIBBhoTB0U",

  authDomain:
  "zentro-clone-392ab.firebaseapp.com",

  projectId:
  "zentro-clone-392ab",

  storageBucket:
  "zentro-clone-392ab.firebasestorage.app",

  messagingSenderId:
  "205261031195",

  appId:
  "1:205261031195:web:117c0f1f3552c1ba84f5be"

};

// =========================
// INITIALIZE FIREBASE
// =========================

const app =
initializeApp(firebaseConfig);

// =========================
// AUTH EXPORT
// =========================

export const auth =
getAuth(app);