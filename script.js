// =========================
// LOCAL STORAGE
// =========================

let postsData =
JSON.parse(
  localStorage.getItem("posts")
) || [];

// =========================
// ELEMENTS
// =========================

const feed =
document.querySelector(
  ".feed"
);

const uploadBtn =
document.getElementById(
  "uploadBtn"
);

const postUpload =
document.getElementById(
  "postUpload"
);

const captionInput =
document.getElementById(
  "captionInput"
);

const searchInput =
document.getElementById(
  "searchInput"
);

const themeBtn =
document.getElementById(
  "themeBtn"
);

// =========================
// NOTIFICATION SYSTEM
// =========================

function showNotification(text){

  const notification =
  document.createElement(
    "div"
  );

  notification.classList.add(
    "notification"
  );

  notification.innerText =
  text;

  document.body.appendChild(
    notification
  );

  setTimeout(()=>{

    notification.remove();

  },2500);

}

// =========================
// LIKE SYSTEM
// =========================

function handleLike(btn){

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

}

// =========================
// SAVE SYSTEM
// =========================

function handleSave(btn){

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

        showNotification(
          "Post Saved"
        );

      }else{

        btn.style.color =
        "white";

      }

  });

}

// =========================
// COMMENT SYSTEM
// =========================

function handleComment(btn){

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

}

// =========================
// SHARE SYSTEM
// =========================

function handleShare(btn){

  btn.addEventListener(
    "click",
    ()=>{

      navigator.clipboard.writeText(
        window.location.href
      );

      showNotification(
        "Post link copied!"
      );

  });

}

// =========================
// FOLLOW SYSTEM
// =========================

function handleFollow(btn){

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

}

// =========================
// CREATE POST FUNCTION
// =========================

function createPost(
  imageUrl,
  userName,
  captionText = ""
){

  const div =
  document.createElement(
    "div"
  );

  div.classList.add(
    "post"
  );

  div.innerHTML = `

    <div class="post-top">

      <img
        src="https://i.pravatar.cc/50?99"
      >

      <div class="post-user">

        <h3>${userName}</h3>

        <button class="follow-btn">

          Follow

        </button>

      </div>

    </div>

    <img
      class="post-image"
      src="${imageUrl}"
    >

    <div class="icons">

      <i class="fa-regular fa-heart like-btn"></i>

      <i class="fa-regular fa-comment"></i>

      <i class="fa-regular fa-paper-plane share-btn"></i>

      <i class="fa-regular fa-bookmark save-btn"></i>

      <i class="fa-solid fa-trash delete-btn"></i>

    </div>

    <p class="like-count">

      0 likes

    </p>

    <p class="post-caption">

      <b>${userName}</b>

      ${captionText}

    </p>

    <div class="comments-section">

      <div class="comments"></div>

      <div class="comment-input-box">

        <input
          type="text"
          class="comment-input"
          placeholder="Add a comment..."
        >

        <button class="comment-btn">

          Post

        </button>

      </div>

    </div>

  `;

  feed.prepend(div);

  // =========================
  // HEART ANIMATION
  // =========================

  const heart =
  document.createElement(
    "i"
  );

  heart.className =
  "fa-solid fa-heart heart-animation";

  div.appendChild(
    heart
  );

  // =========================
  // BUTTONS
  // =========================

  const likeBtn =
  div.querySelector(
    ".like-btn"
  );

  const saveBtn =
  div.querySelector(
    ".save-btn"
  );

  const commentBtn =
  div.querySelector(
    ".comment-btn"
  );

  const shareBtn =
  div.querySelector(
    ".share-btn"
  );

  const followBtn =
  div.querySelector(
    ".follow-btn"
  );

  const deleteBtn =
  div.querySelector(
    ".delete-btn"
  );

  const postImage =
  div.querySelector(
    ".post-image"
  );

  // =========================
  // FUNCTION CALLS
  // =========================

  handleLike(
    likeBtn
  );

  handleSave(
    saveBtn
  );

  handleComment(
    commentBtn
  );

  handleShare(
    shareBtn
  );

  handleFollow(
    followBtn
  );

  // =========================
  // DELETE SYSTEM
  // =========================

  deleteBtn.addEventListener(
    "click",
    ()=>{

      div.remove();

      showNotification(
        "Post Deleted"
      );

    }
  );

  // =========================
  // DOUBLE CLICK LIKE
  // =========================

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

      const likeCount =
      div.querySelector(
        ".like-count"
      );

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

}

// =========================
// LOAD POSTS
// =========================

function loadPosts(){

  postsData.forEach(
    (post)=>{

      createPost(
        post.image,
        "Saved User",
        post.caption
      );

  });

}

// =========================
// PAGE LOAD
// =========================

window.addEventListener(
  "load",
  ()=>{

    loadPosts();

    document.body.style.opacity =
    "1";

});

// =========================
// UPLOAD POST
// =========================

uploadBtn.addEventListener(
  "click",
  ()=>{

    const file =
    postUpload.files[0];

    if(!file){

      alert(
        "Select an image first"
      );

      return;

    }

    const reader =
    new FileReader();

    reader.onload =
    function(e){

      const newPost = {

        image:
        e.target.result,

        caption:
        captionInput.value

      };

      postsData.push(
        newPost
      );

      localStorage.setItem(
        "posts",
        JSON.stringify(
          postsData
        )
      );

      createPost(
        e.target.result,
        "You",
        captionInput.value
      );

      postUpload.value =
      "";

      captionInput.value =
      "";

      showNotification(
        "Post Uploaded"
      );

    };

    reader.readAsDataURL(
      file
    );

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

        setTimeout(
          ()=>{

            story.style.opacity =
            "1";

          },
          300
        );

    });

});

// =========================
// STORY POPUP
// =========================

stories.forEach(
  (story)=>{

    story.addEventListener(
      "click",
      ()=>{

        const img =
        story.querySelector(
          "img"
        );

        img.style.border =
        "3px solid gray";

        const popup =
        document.createElement(
          "div"
        );

        popup.classList.add(
          "story-popup"
        );

        popup.innerHTML = `

          <div class="story-view">

            <img src="${img.src}">

          </div>

        `;

        document.body.appendChild(
          popup
        );

        setTimeout(()=>{

          popup.remove();

        },3000);

        popup.addEventListener(
          "click",
          ()=>{

            popup.remove();

        });

    });

});

// =========================
// SEARCH SYSTEM
// =========================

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

          const userName =
          post.querySelector("h3")
          .innerText
          .toLowerCase();

          if(
            userName.includes(value)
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
// DARK MODE SYSTEM
// =========================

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
// DEFAULT POSTS LIKE
// =========================

const allLikeBtns =
document.querySelectorAll(
  ".like-btn"
);

allLikeBtns.forEach(
  (btn)=>{

    handleLike(btn);

});

// =========================
// DEFAULT POSTS SAVE
// =========================

const allSaveBtns =
document.querySelectorAll(
  ".save-btn"
);

allSaveBtns.forEach(
  (btn)=>{

    handleSave(btn);

});

// =========================
// DEFAULT POSTS COMMENT
// =========================

const allCommentBtns =
document.querySelectorAll(
  ".comment-btn"
);

allCommentBtns.forEach(
  (btn)=>{

    handleComment(btn);

});

// =========================
// DEFAULT POSTS SHARE
// =========================

const allShareBtns =
document.querySelectorAll(
  ".share-btn"
);

allShareBtns.forEach(
  (btn)=>{

    handleShare(btn);

});

// =========================
// DEFAULT FOLLOW BUTTONS
// =========================

const allFollowBtns =
document.querySelectorAll(
  ".follow-btn"
);

allFollowBtns.forEach(
  (btn)=>{

    handleFollow(btn);

});

// =========================
// DEFAULT DELETE BUTTONS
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

        showNotification(
          "Post Deleted"
        );

    });

});

// =========================
// DEFAULT DOUBLE CLICK
// =========================

const posts =
document.querySelectorAll(
  ".post"
);

posts.forEach(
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

    const heart =
    document.createElement(
      "i"
    );

    heart.className =
    "fa-solid fa-heart heart-animation";

    post.appendChild(
      heart
    );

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
// POST HOVER EFFECT
// =========================

document.addEventListener(
  "mouseover",
  (e)=>{

    const post =
    e.target.closest(
      ".post"
    );

    if(post){

      post.style.transform =
      "scale(1.01)";

      post.style.transition =
      "0.3s";

    }

});

document.addEventListener(
  "mouseout",
  (e)=>{

    const post =
    e.target.closest(
      ".post"
    );

    if(post){

      post.style.transform =
      "scale(1)";

    }

});