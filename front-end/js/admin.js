document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("adminLoginForm");
  const msg = document.getElementById("adminLoginMessage");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (msg) {
      msg.classList.remove("d-none");
    }
  });
});


