
// =========================
// FIREBASE IMPORT
// =========================

import { auth }
from "./firebase.js";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// =========================
// ELEMENTS
// =========================

const loginForm =
document.getElementById(
  "loginForm"
);

const username =
document.getElementById(
  "username"
);

const password =
document.getElementById(
  "password"
);

const togglePassword =
document.getElementById(
  "togglePassword"
);

const signupBtn =
document.getElementById(
  "signupBtn"
);

// =========================
// AUTO LOGIN CHECK
// =========================

onAuthStateChanged(
  auth,
  (user)=>{

    if(user){

      window.location.href =
      "index.html";

    }

});

// =========================
// LOGIN SYSTEM
// =========================

if(loginForm){

  loginForm.addEventListener(
    "submit",
    (e)=>{

      e.preventDefault();

      const email =
      username.value;

      const pass =
      password.value;

      signInWithEmailAndPassword(
        auth,
        email,
        pass
      )

      .then((userCredential)=>{

        alert(
          "Login Success"
        );

        window.location.href =
        "index.html";

      })

      .catch((error)=>{

        alert(
          error.message
        );

      });

  });

}

// =========================
// SIGNUP SYSTEM
// =========================

if(signupBtn){

  signupBtn.addEventListener(
    "click",
    ()=>{

      const email =
      username.value;

      const pass =
      password.value;

      if(
        email === "" ||
        pass === ""
      ){

        alert(
          "Fill all fields"
        );

        return;

      }

      createUserWithEmailAndPassword(
        auth,
        email,
        pass
      )

      .then((userCredential)=>{

        alert(
          "Account Created"
        );

        window.location.href =
        "index.html";

      })

      .catch((error)=>{

        alert(
          error.message
        );

      });

  });

}

// =========================
// SHOW / HIDE PASSWORD
// =========================

if(togglePassword){

  togglePassword.addEventListener(
    "click",
    ()=>{

      if(
        password.type ===
        "password"
      ){

        password.type =
        "text";

        togglePassword.classList.remove(
          "fa-eye"
        );

        togglePassword.classList.add(
          "fa-eye-slash"
        );

      }else{

        password.type =
        "password";

        togglePassword.classList.remove(
          "fa-eye-slash"
        );

        togglePassword.classList.add(
          "fa-eye"
        );

      }

  });

}

// =========================
// PAGE LOAD EFFECT
// =========================

window.addEventListener(
  "load",
  ()=>{

    document.body.style.opacity =
    "1";

});