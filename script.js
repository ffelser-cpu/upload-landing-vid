const signupForm = document.querySelector("#signup-form");
const signupNote = document.querySelector("#signup-note");

signupForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  signupForm.reset();
  signupNote.textContent = "Thanks. Your interest has been captured in this prototype.";
});
