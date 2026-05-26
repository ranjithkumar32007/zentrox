// =========================
// GET ALL REELS
// =========================

const reels =
document.querySelectorAll(
  ".reel"
);

// =========================
// AUTO PLAY VIDEO
// =========================

reels.forEach(
  (reel)=>{

    const video =
    reel.querySelector(
      "video"
    );

    // AUTO PLAY

    video.play();

    // CLICK PLAY / PAUSE

    reel.addEventListener(
      "click",
      ()=>{

        if(video.paused){

          video.play();

        }else{

          video.pause();

        }

    });

    // =========================
    // LIKE SYSTEM
    // =========================

    const likeBtn =
    reel.querySelector(
      ".like-btn"
    );

    const likeCount =
    reel.querySelector(
      ".like-count"
    );

    let liked = false;

    let count =
    parseInt(
      likeCount.innerText
    );

    likeBtn.addEventListener(
      "click",
      ()=>{

        liked = !liked;

        if(liked){

          likeBtn.classList.remove(
            "fa-regular"
          );

          likeBtn.classList.add(
            "fa-solid"
          );

          likeBtn.style.color =
          "red";

          count++;

        }else{

          likeBtn.classList.remove(
            "fa-solid"
          );

          likeBtn.classList.add(
            "fa-regular"
          );

          likeBtn.style.color =
          "white";

          count--;

        }

        likeCount.innerText =
        count;

    });

    // =========================
    // SAVE SYSTEM
    // =========================

    const saveBtn =
    reel.querySelector(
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
    // FOLLOW SYSTEM
    // =========================

    const followBtn =
    reel.querySelector(
      ".follow-btn"
    );

    followBtn.addEventListener(
      "click",
      ()=>{

        if(
          followBtn.innerText ===
          "Follow"
        ){

          followBtn.innerText =
          "Following";

          followBtn.style.background =
          "gray";

        }else{

          followBtn.innerText =
          "Follow";

          followBtn.style.background =
          "#0095f6";

        }

    });

    // =========================
    // SHARE SYSTEM
    // =========================

    const shareBtn =
    reel.querySelector(
      ".share-btn"
    );

    shareBtn.addEventListener(
      "click",
      ()=>{

        navigator.clipboard.writeText(
          window.location.href
        );

        alert(
          "Reel link copied!"
        );

    });

    // =========================
    // DOUBLE CLICK LIKE
    // =========================

    const heart =
    document.createElement(
      "i"
    );

    heart.className =
    "fa-solid fa-heart video-heart";

    reel.appendChild(
      heart
    );

    video.addEventListener(
      "dblclick",
      ()=>{

        // HEART EFFECT

        heart.classList.add(
          "show-heart"
        );

        setTimeout(()=>{

          heart.classList.remove(
            "show-heart"
          );

        },800);

        // AUTO LIKE

        if(!liked){

          liked = true;

          count++;

          likeCount.innerText =
          count;

          likeBtn.classList.remove(
            "fa-regular"
          );

          likeBtn.classList.add(
            "fa-solid"
          );

          likeBtn.style.color =
          "red";

        }

    });

});

// =========================
// SCROLL AUTO PLAY
// =========================

window.addEventListener(
  "scroll",
  ()=>{

    reels.forEach(
      (reel)=>{

        const video =
        reel.querySelector(
          "video"
        );

        const rect =
        reel.getBoundingClientRect();

        if(

          rect.top >= -200 &&

          rect.top <= 200

        ){

          video.play();

        }else{

          video.pause();

        }

    });

});
