// ============================
// DOM ELEMENTS
// ============================
const containerMain = document.querySelector(".container-main") as HTMLDivElement;
const btnJoin = document.querySelector(".btn-join") as HTMLButtonElement;
const popup = document.querySelector(".container-popup") as HTMLDivElement;
const closeTab = document.querySelector(".fa-xmark") as HTMLElement;

// ============================
// EVENT LISTENERS
// ============================

btnJoin.addEventListener("click", () => {
    popup.classList.add("active");
    containerMain.classList.add("active");
});

closeTab.addEventListener("click", () => {
    popup.classList.remove("active");
    containerMain.classList.remove("active");

});