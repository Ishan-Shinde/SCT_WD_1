
window.addEventListener("load", () => {
  const loader = document.querySelector(".preloader");
  loader.classList.add("hide");
  setTimeout(() => loader.style.display = "none", 600);
});


window.addEventListener("scroll", () => {
  const navBar = document.querySelector(".main-nav");
  if (window.scrollY > 60) {
    navBar.classList.add("sticky");
  } else {
    navBar.classList.remove("sticky");
  }
});


const navButtons = document.querySelectorAll(".nav-btn");
navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    navButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});


window.addEventListener("hashchange", () => {
  const currentHash = window.location.hash;
  navButtons.forEach(btn => {
    if (btn.getAttribute("href") === currentHash) {
      navButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
  });
});
