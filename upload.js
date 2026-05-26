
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

const feed =
document.querySelector(
  ".feed"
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
// CREATE POST
// =========================

function createUploadedPost(
  imageUrl,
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
        src="https://i.pravatar.cc/50?100"
      >

      <div class="post-user">

        <h3>You</h3>

        <button class="follow-btn">

          Following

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

      <b>You</b>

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
  // LIKE
  // =========================

  const likeBtn =
  div.querySelector(
    ".like-btn"
  );

  likeBtn.addEventListener(
    "click",
    ()=>{

      likeBtn.classList.toggle(
        "fa-solid"
      );

      likeBtn.classList.toggle(
        "fa-regular"
      );

      const likeCount =
      div.querySelector(
        ".like-count"
      );

      let count =
      parseInt(
        likeCount.innerText
      );

      if(
        likeBtn.classList.contains(
          "fa-solid"
        )
      ){

        likeBtn.style.color =
        "red";

        count++;

      }else{

        likeBtn.style.color =
        "white";

        count--;

      }

      likeCount.innerText =
      count + " likes";

  });

  // =========================
  // SAVE
  // =========================

  const saveBtn =
  div.querySelector(
    ".save-btn"
  );

  saveBtn.addEventListener(
    "click",
    ()=>{

      saveBtn.classList.toggle(
        "fa-solid"
      );

      saveBtn.classList.toggle(
        "fa-regular"
      );

      if(
        saveBtn.classList.contains(
          "fa-solid"
        )
      ){

        saveBtn.style.color =
        "gold";

      }else{

        saveBtn.style.color =
        "white";

      }

  });

  // =========================
  // COMMENT
  // =========================

  const commentBtn =
  div.querySelector(
    ".comment-btn"
  );

  commentBtn.addEventListener(
    "click",
    ()=>{

      const input =
      div.querySelector(
        ".comment-input"
      );

      const comments =
      div.querySelector(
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

  // =========================
  // SHARE
  // =========================

  const shareBtn =
  div.querySelector(
    ".share-btn"
  );

  shareBtn.addEventListener(
    "click",
    ()=>{

      navigator.clipboard.writeText(
        window.location.href
      );

      showNotification(
        "Post link copied!"
      );

  });

  // =========================
  // DELETE
  // =========================

  const deleteBtn =
  div.querySelector(
    ".delete-btn"
  );

  deleteBtn.addEventListener(
    "click",
    ()=>{

      div.remove();

      showNotification(
        "Post Deleted"
      );

  });

  // =========================
  // DOUBLE CLICK LIKE
  // =========================

  const postImage =
  div.querySelector(
    ".post-image"
  );

  const heart =
  document.createElement(
    "i"
  );

  heart.className =
  "fa-solid fa-heart heart-animation";

  div.appendChild(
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
// LOAD SAVED POSTS
// =========================

function loadPosts(){

  postsData.forEach(
    (post)=>{

      createUploadedPost(
        post.image,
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

});

// =========================
// UPLOAD BUTTON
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

      createUploadedPost(
        e.target.result,
        captionInput.value
      );

      postUpload.value =
      "";

      captionInput.value =
      "";

      showNotification(
        "Post Uploaded Successfully"
      );

    };

    reader.readAsDataURL(
      file
    );

});