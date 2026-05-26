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
// AUTH CHECK
// =========================

onAuthStateChanged(
  auth,
  (user)=>{

    if(user){

      console.log(
        "User Logged In:",
        user.email
      );

      const userName =
      document.getElementById(
        "userName"
      );

      if(userName){

        userName.innerText =
        "Welcome " +
        user.email;

      }

    }else{

      window.location.href =
      "login.html";

    }

});

// =========================
// LOGOUT SYSTEM
// =========================

const logoutBtn =
document.getElementById(
  "logoutBtn"
);

if(logoutBtn){

  logoutBtn.addEventListener(
    "click",
    ()=>{

      signOut(auth)
      .then(()=>{

        window.location.href =
        "login.html";

      });

  });

}

// =========================
// SEARCH SYSTEM
// =========================

const searchInput =
document.getElementById(
  "searchInput"
);

if(searchInput){

  searchInput.addEventListener(
    "keyup",
    ()=>{

      const value =
      searchInput.value
      .toLowerCase();

      const exploreItems =
      document.querySelectorAll(
        ".explore-item"
      );

      exploreItems.forEach(
        (item)=>{

          const text =
          item.innerText
          .toLowerCase();

          if(
            text.includes(value)
          ){

            item.style.display =
            "block";

          }else{

            item.style.display =
            "none";

          }

      });

  });

}

// =========================
// IMAGE POPUP SYSTEM
// =========================

const exploreImages =
document.querySelectorAll(
  ".explore-item img"
);

exploreImages.forEach(
  (img)=>{

    img.addEventListener(
      "click",
      ()=>{

        const popup =
        document.createElement(
          "div"
        );

        popup.classList.add(
          "image-popup"
        );

        popup.innerHTML = `

          <div class="popup-content">

            <img src="${img.src}">

          </div>

        `;

        document.body.appendChild(
          popup
        );

        popup.addEventListener(
          "click",
          ()=>{

            popup.remove();

        });

    });

});

// =========================
// HOVER EFFECT
// =========================

const exploreItems =
document.querySelectorAll(
  ".explore-item"
);

exploreItems.forEach(
  (item)=>{

    item.addEventListener(
      "mouseover",
      ()=>{

        item.style.transform =
        "scale(1.03)";

        item.style.transition =
        "0.3s";

    });

    item.addEventListener(
      "mouseout",
      ()=>{

        item.style.transform =
        "scale(1)";

    });

});

// =========================
// LIKE SYSTEM
// =========================

const heartBtns =
document.querySelectorAll(
  ".explore-heart"
);

heartBtns.forEach(
  (btn)=>{

    btn.addEventListener(
      "click",
      ()=>{

        btn.classList.toggle(
          "fa-solid"
        );

        btn.classList.toggle(
          "fa-regular"
        );

        if(
          btn.classList.contains(
            "fa-solid"
          )
        ){

          btn.style.color =
          "red";

        }else{

          btn.style.color =
          "white";

        }

    });

});

// =========================
// SHARE SYSTEM
// =========================

const shareBtns =
document.querySelectorAll(
  ".explore-share"
);

shareBtns.forEach(
  (btn)=>{

    btn.addEventListener(
      "click",
      ()=>{

        navigator.clipboard.writeText(
          window.location.href
        );

        alert(
          "Link copied!"
        );

    });

});

// =========================
// FOLLOW SYSTEM
// =========================

const followBtns =
document.querySelectorAll(
  ".follow-btn"
);

followBtns.forEach(
  (btn)=>{

    btn.addEventListener(
      "click",
      ()=>{

        if(
          btn.innerText ===
          "Follow"
        ){

          btn.innerText =
          "Following";

          btn.style.background =
          "gray";

        }else{

          btn.innerText =
          "Follow";

          btn.style.background =
          "#0095f6";

        }

    });

});

// =========================
// DARK MODE SYSTEM
// =========================

const themeBtn =
document.getElementById(
  "themeBtn"
);

if(themeBtn){

  themeBtn.addEventListener(
    "click",
    ()=>{

      document.body.classList.toggle(
        "light-mode"
      );

      if(
        document.body.classList.contains(
          "light-mode"
        )
      ){

        themeBtn.innerText =
        "Dark Mode";

      }else{

        themeBtn.innerText =
        "Light Mode";

      }

  });

}

// =========================
// MOBILE NAVBAR EFFECT
// =========================

const navLinks =
document.querySelectorAll(
  ".mobile-navbar a"
);

navLinks.forEach(
  (link)=>{

    link.addEventListener(
      "click",
      ()=>{

        navLinks.forEach(
          (item)=>{

            item.style.color =
            "white";

        });

        link.style.color =
        "hotpink";

    });

});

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
// DOUBLE CLICK LIKE
// =========================

exploreImages.forEach(
  (img)=>{

    img.addEventListener(
      "dblclick",
      ()=>{

        const parent =
        img.closest(
          ".explore-item"
        );

        const likeBtn =
        parent.querySelector(
          ".explore-heart"
        );

        likeBtn.classList.remove(
          "fa-regular"
        );

        likeBtn.classList.add(
          "fa-solid"
        );

        likeBtn.style.color =
        "red";

    });

});