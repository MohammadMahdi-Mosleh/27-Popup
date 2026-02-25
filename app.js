"use strict";
// ============================
// DOM ELEMENTS
// ============================
const containerMain = document.querySelector(".container-main");
const btnJoin = document.querySelector(".btn-join");
const popup = document.querySelector(".container-popup");
const closeTab = document.querySelector(".fa-xmark");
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
