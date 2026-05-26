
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
        "Logged In:",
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

      })

      .catch((error)=>{

        console.log(error);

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

      const posts =
      document.querySelectorAll(
        ".post"
      );

      posts.forEach(
        (post)=>{

          const user =
          post.querySelector("h3")
          .innerText
          .toLowerCase();

          if(
            user.includes(value)
          ){

            post.style.display =
            "block";

          }else{

            post.style.display =
            "none";

          }

      });

  });

}

// =========================
// THEME SYSTEM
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
// LIKE SYSTEM
// =========================

const allLikeBtns =
document.querySelectorAll(
  ".like-btn"
);

allLikeBtns.forEach(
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

        const post =
        btn.closest(
          ".post"
        );

        const likeCount =
        post.querySelector(
          ".like-count"
        );

        let count =
        parseInt(
          likeCount.innerText
        );

        if(
          btn.classList.contains(
            "fa-solid"
          )
        ){

          btn.style.color =
          "red";

          count++;

        }else{

          btn.style.color =
          "white";

          count--;

        }

        likeCount.innerText =
        count + " likes";

    });

});

// =========================
// SAVE SYSTEM
// =========================

const allSaveBtns =
document.querySelectorAll(
  ".save-btn"
);

allSaveBtns.forEach(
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
          "gold";

        }else{

          btn.style.color =
          "white";

        }

    });

});

// =========================
// COMMENT SYSTEM
// =========================

const allCommentBtns =
document.querySelectorAll(
  ".comment-btn"
);

allCommentBtns.forEach(
  (btn)=>{

    btn.addEventListener(
      "click",
      ()=>{

        const post =
        btn.closest(
          ".post"
        );

        const input =
        post.querySelector(
          ".comment-input"
        );

        const comments =
        post.querySelector(
          ".comments"
        );

        const text =
        input.value.trim();

        if(text === "")
        return;

        const comment =
        document.createElement(
          "p"
        );

        comment.classList.add(
          "comment"
        );

        comment.innerHTML =
        `<b>You:</b> ${text}`;

        comments.appendChild(
          comment
        );

        input.value = "";

    });

});

// =========================
// DELETE SYSTEM
// =========================

const allDeleteBtns =
document.querySelectorAll(
  ".delete-btn"
);

allDeleteBtns.forEach(
  (btn)=>{

    btn.addEventListener(
      "click",
      ()=>{

        const post =
        btn.closest(
          ".post"
        );

        post.remove();

    });

});

// =========================
// SHARE SYSTEM
// =========================

const allShareBtns =
document.querySelectorAll(
  ".share-btn"
);

allShareBtns.forEach(
  (btn)=>{

    btn.addEventListener(
      "click",
      ()=>{

        navigator.clipboard.writeText(
          window.location.href
        );

        alert(
          "Post link copied!"
        );

    });

});

// =========================
// FOLLOW SYSTEM
// =========================

const allFollowBtns =
document.querySelectorAll(
  ".follow-btn"
);

allFollowBtns.forEach(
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
// DOUBLE CLICK LIKE
// =========================

const allPosts =
document.querySelectorAll(
  ".post"
);

allPosts.forEach(
  (post)=>{

    const postImage =
    post.querySelector(
      ".post-image"
    );

    const likeBtn =
    post.querySelector(
      ".like-btn"
    );

    const likeCount =
    post.querySelector(
      ".like-count"
    );

    // HEART ICON

    const heart =
    document.createElement(
      "i"
    );

    heart.className =
    "fa-solid fa-heart heart-animation";

    post.appendChild(
      heart
    );

    // DOUBLE CLICK

    postImage.addEventListener(
      "dblclick",
      ()=>{

        heart.classList.add(
          "show-heart"
        );

        setTimeout(()=>{

          heart.classList.remove(
            "show-heart"
          );

        },800);

        let count =
        parseInt(
          likeCount.innerText
        );

        if(
          !likeBtn.classList.contains(
            "fa-solid"
          )
        ){

          likeBtn.classList.remove(
            "fa-regular"
          );

          likeBtn.classList.add(
            "fa-solid"
          );

          likeBtn.style.color =
          "red";

          count++;

          likeCount.innerText =
          count + " likes";

        }

    });

});

// =========================
// STORY EFFECT
// =========================

const stories =
document.querySelectorAll(
  ".story"
);

stories.forEach(
  (story)=>{

    story.addEventListener(
      "click",
      ()=>{

        story.style.opacity =
        "0.6";

        setTimeout(()=>{

          story.style.opacity =
          "1";

        },300);

    });

});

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