// =========================
// FIREBASE IMPORT
// =========================

import { auth }
from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// =========================
// CHECK USER LOGIN
// =========================

onAuthStateChanged(
  auth,
  (user)=>{

    // USER LOGGED IN

    if(user){

      console.log(
        "User Logged In:",
        user.email
      );

      // SHOW USER NAME

      const userName =
      document.getElementById(
        "userName"
      );

      if(userName){

        userName.innerText =
        "Welcome " +
        user.email;

      }

    }

    // USER NOT LOGGED IN

    else{

      window.location.href =
      "login.html";

    }

});

// =========================
// LOGOUT BUTTON
// =========================

const logoutBtn =
document.getElementById(
  "logoutBtn"
);

// CHECK BUTTON EXIST

if(logoutBtn){

  logoutBtn.addEventListener(
    "click",
    ()=>{

      signOut(auth)

      .then(()=>{

        alert(
          "Logged Out"
        );

        window.location.href =
        "login.html";

      })

      .catch((error)=>{

        console.log(error);

      });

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

// =========================
// OPTIONAL ONLINE STATUS
// =========================

const onlineStatus =
document.getElementById(
  "onlineStatus"
);

if(onlineStatus){

  onlineStatus.innerText =
  "Online 🟢";

}

// =========================
// OPTIONAL WELCOME MESSAGE
// =========================

setTimeout(()=>{

  console.log(
    "zentro  Ready"
  );

},1000);