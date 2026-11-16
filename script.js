const wrapper = document.getElementById("expandWrapper");
const expandButton = document.getElementById("expandButton");
const content = document.getElementById("loginContent");
const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const message = document.getElementById("formMessage");

function setExpanded(expanded) {
  wrapper.classList.toggle("expanded", expanded);
  expandButton.setAttribute("aria-expanded", String(expanded));
  content.setAttribute("aria-hidden", String(!expanded));
  if (expanded) {
    window.setTimeout(() => username.focus(), 500);
  } else {
    message.textContent = "";
    expandButton.focus();
  }
}

expandButton.addEventListener("click", () => {
  setExpanded(!wrapper.classList.contains("expanded"));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!username.value.trim() || !password.value.trim()) {
    message.textContent = "Please enter your username and password.";
    return;
  }
  message.textContent = "Demo sign-in submitted. Connect a backend to authenticate.";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && wrapper.classList.contains("expanded")) {
    setExpanded(false);
  }
});
