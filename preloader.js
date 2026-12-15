document.body.insertAdjacentHTML(
    "afterbegin",
    '<div id="preloader"><div class="spinner"></div></div>'
);
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    preloader.style.visibility="hidden";
});