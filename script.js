const VARIANT = 15;

const sysInfo = {
  userAgent: navigator.userAgent,
  platform: navigator.platform || navigator.userAgentData?.platform || "unknown",
  language: navigator.language
};

localStorage.setItem("systemInfo", JSON.stringify(sysInfo));

const savedSysInfo = JSON.parse(localStorage.getItem("systemInfo"));
const sysInfoContainer = document.getElementById("sys-info");

if (sysInfoContainer && savedSysInfo) {
  sysInfoContainer.textContent =
    "Платформа: " + savedSysInfo.platform +
    " | Мова: " + savedSysInfo.language +
    " | Браузер: " + savedSysInfo.userAgent;
}

const reviewsContainer = document.getElementById("reviews-list");

if (reviewsContainer) {
  fetch("https://jsonplaceholder.typicode.com/posts/" + VARIANT + "/comments")
    .then(function (response) {
      return response.json();
    })
    .then(function (comments) {
      reviewsContainer.innerHTML = "";
      comments.forEach(function (comment) {
        const item = document.createElement("div");
        item.className = "review-item";

        const title = document.createElement("strong");
        title.textContent = comment.name + " (" + comment.email + ")";

        const body = document.createElement("p");
        body.textContent = comment.body;

        item.appendChild(title);
        item.appendChild(body);
        reviewsContainer.appendChild(item);
      });
    })
    .catch(function () {
      reviewsContainer.textContent = "Не вдалося завантажити коментарі.";
    });
}

const modal = document.getElementById("feedback-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

setTimeout(function () {
  if (modal) {
    modal.classList.remove("hidden");
  }
}, 60000);

if (closeModalBtn && modal) {
  closeModalBtn.addEventListener("click", function () {
    modal.classList.add("hidden");
  });
}

const themeToggleBtn = document.getElementById("theme-toggle-btn");

function applyTheme(mode) {
  if (mode === "dark") {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }
}

const currentHour = new Date().getHours();
let currentTheme = currentHour >= 7 && currentHour < 21 ? "light" : "dark";
applyTheme(currentTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", function () {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(currentTheme);
  });
}