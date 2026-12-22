var count = 0;
var liked = false;

function plus() {
  count = count + 1;
  document.getElementById("count").textContent = count;
  document.getElementById("noteText").textContent = "After clicking + " + count + " times"
}

function minus() {
  count = count - 1;
  document.getElementById("count").textContent = count;
  document.getElementById("noteText").textContent = "After clicking -";
}

function resetCount() {
  count = 0;
  document.getElementById("count").textContent = count;
  document.getElementById("noteText").textContent = "Start"
}

function toggleMode() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark") == true) {
    document.getElementById("modeTitle").textContent = "Dark Mode";
    document.getElementById("modeText").textContent = "The page is dark now.";
    document.getElementById("modeBtnText").textContent = "Light Mode";
    document.getElementById("modeIcon").className = "fa-regular fa-sun";
    document.getElementById("noteText").textContent = 'After clicking "Dark Mode"';
  } else {
    document.getElementById("modeTitle").textContent = "Light Mode";
    document.getElementById("modeText").textContent = "The page is light now.";
    document.getElementById("modeBtnText").textContent = "Dark Mode";
    document.getElementById("modeIcon").className = "fa-regular fa-moon";
    document.getElementById("noteText").textContent = "Start";
  }
}

function togglePassword() {
  var input = document.getElementById("passInput");

  if (input.type == "password") {
    input.type = "text";
    document.getElementById("passBtnText").textContent = "Hide";
    document.getElementById("eyeIcon").className = "fa-regular fa-eye-slash";
    document.getElementById("noteText").textContent = 'After clicking "Show"';
  } else {
    input.type = "password";
    document.getElementById("passBtnText").textContent = "Show";
    document.getElementById("eyeIcon").className = "fa-regular fa-eye";
    document.getElementById("noteText").textContent = "Start";
  }
}

function sayHello() {
  var name = document.getElementById("nameInput").value;
  var msg = document.getElementById("helloMsg");

  if (name == "") {
    msg.textContent = "Your message shows here";
    msg.className = "msg";
  } else {
    msg.textContent = "Hello, " + name + "!";
    msg.className = "msg done";
    document.getElementById("noteText").textContent = 'After clicking "Say Hello"';
  }
}

function toggleLike() {
  if (liked == false) {
    liked = true;
    document.getElementById("likeBtn").className = "btn btn-outline like-btn liked";
    document.getElementById("likeText").textContent = "Liked";
    document.getElementById("likeCount").textContent = "1 like";
    document.getElementById("heartIcon").className = "fa-solid fa-heart";
    document.getElementById("noteText").textContent = "After clicking the heart";
  } else {
    liked = false;
    document.getElementById("likeBtn").className = "btn btn-outline like-btn";
    document.getElementById("likeText").textContent = "Like";
    document.getElementById("likeCount").textContent = "0 likes";
    document.getElementById("heartIcon").className = "fa-regular fa-heart";
    document.getElementById("noteText").textContent = "Start";
  }
}