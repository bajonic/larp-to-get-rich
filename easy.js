
let score = 0;
let clickPower = 1;
let multiplier = 1;

let autoLevel = 0;
let doubleLevel = 0;

let autoPrice = 50;
let doublePrice = 100;

let cursorOwned = false;
let megaOwned = false;


const scoreDisplay = document.getElementById("score");
const clickButton = document.getElementById("clickButton");

const shopOverlay = document.getElementById("shopOverlay");
const openShop = document.getElementById("openShop");


openShop.addEventListener("click", () => {
    shopOverlay.classList.add("active");
});


function closeShop() {
    shopOverlay.classList.remove("active");
}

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


document.getElementById("autoBuy").addEventListener("click", function() {
    if (score < autoPrice) return;

    score -= autoPrice;
    autoLevel++;

    autoPrice = Math.ceil(autoPrice * 1.5);

    updateGame();
});


document.getElementById("doubleBuy").addEventListener("click", function() {
    if (score < doublePrice) return;

    score -= doublePrice;
    doubleLevel++;

    multiplier *= 2;

    doublePrice = Math.ceil(doublePrice * 1.6);

    updateGame();
});


document.getElementById("cursorBuy").addEventListener("click", function() {
    if (cursorOwned || score < 250) return;

    score -= 250;
    clickPower += 2;

    cursorOwned = true;

    this.textContent = "OWNED";
    this.disabled = true;

    updateGame();
});


document.getElementById("megaBuy").addEventListener("click", function() {
    if (megaOwned || score < 1000) return;

    score -= 1000;
    clickPower += 10;

    megaOwned = true;

    this.textContent = "OWNED";
    this.disabled = true;

    updateGame();
});


document.getElementById("prestigeBuy").addEventListener("click", function() {
    if (score < 1000000) return;

    if (!confirm("Are you sure you want to prestige?")) return;

    score = 0;
    clickPower = 1;
    multiplier = 1;

    autoLevel = 0;
    doubleLevel = 0;

    autoPrice = 50;
    doublePrice = 100;

    cursorOwned = false;
    megaOwned = false;

    document.getElementById("cursorBuy").textContent = "BUY";
    document.getElementById("cursorBuy").disabled = false;

    document.getElementById("megaBuy").textContent = "BUY";
    document.getElementById("megaBuy").disabled = false;

    updateGame();

    alert("👑 PRESTIGE SUCCESSFUL!");
});


function updateGame() {
    scoreDisplay.textContent = Math.floor(score);

    document.getElementById("power").textContent = clickPower;
    document.getElementById("multiplier").textContent = multiplier;

    document.getElementById("autoRate").textContent = autoLevel * 2;

    document.getElementById("autoLevel").textContent =
        "Level: " + autoLevel;

    document.getElementById("autoprice").textContent =
        autoPrice + " KOIN";

    document.getElementById("doubleLevel").textContent =
        "Level: " + doubleLevel;

    document.getElementById("doublePrice").textContent =
        doublePrice + " KOIN";
}


setInterval(function() {
    score += (autoLevel * 2 / 10) * multiplier;
    updateGame();
}, 100);


updateGame();
