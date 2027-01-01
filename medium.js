let score = 0;
let clickPower = 1;
let multiplier = 1;

let autoLevel = 0;
let doubleLevel = 0;

let autoPrice = 150;
let doublePrice = 500;

let cursorOwned = false;
let megaOwned = false;

const scoreDisplay = document.getElementById("score");
const clickButton = document.getElementById("clickButton");

const shopOverlay = document.getElementById("shopOverlay");
const openShop = document.getElementById("openShop");
const closeButton = document.getElementById("closeShop");

openShop.addEventListener("click", () => {
    shopOverlay.classList.add("actifve");
});

function closeShop() {
    shopOverlay.classList.remove("active");
}

closeButton.onclick = function(event) {
    event.stopPropagation();
    shopOverlay.classList.remove("active");
};

shopOverlay.addEventListener("click", function(event) {
    if (event.target === shopOverlay) {
        closeShop();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeShop();
    }
});

clickButton.addEventListener("click", function() {
    score += clickPower * multiplier;
    updateGame();
});

document.getElementById("autoBuy").addEventListener("click", function () {
    if (score < autoPrice) return;

    score -= autoPrice;
    autoLevel++;

    autoPrice = Math.ceil(autoPrice * 1.6);

    upadateGame();
});

document.getElementById("doubleBuy").addEventListener