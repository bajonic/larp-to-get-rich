let score = 0;
let clickPower = 1;
let multiplier = 1;

let autoLevel = 0;
let doubleLevel = 0;

let = autoprice = 50;
let doublePrice = 100;

let cursorOwned = false;
let megaOwned = false;

const scoreDisplay = document.getElementById('score');
const clickButton = document.getElementById('clickButton');

const shopOverlay = document.getElementById('shopOverlay');

document.getElementById("openShop").addEventListener("click", () =>{
    shopOverlay.classList.add("active")
});

document.getElementById("closeShop").addEventListener("click", closeShop);

function closeShop() {
    shopOverlay.classList.remove("active");

}

shopOverlay.addEventListener("click", function(event) {
if (event.target === shopOverlay) {
    closeShop();
   }
});

document.addEventListener("keydown", function(event) {
    if(event.key === "Escape" ) {
        closeShop();
    }
});

clickButton.addEventListener("click", function() {
    score += clickPower * multiplier;
    updateGame();
});

document.getElementById("autoBuy").addEventListener("click", function() {
    if (score < autoPrice) return;

    score -= autopricel;
    autoLevel++;

    autoPrice = Math.cell(autoPrice * 1.5);

    updateGame();
});

document.getElementById("doubleBuy").addEventListener("click", function() {
    if(score < doublePrice) return;

    score -= autoPrice;
    autoLevel++;

    autoPrice = Math.cell(autoPrice * 1.5);

    updateGame();
});

document.getElementById("doubleBuy").addEventListener("click", function() {
    if (score < doublePrice) return;

    score -= doublePrice;
    doubleLevel++;

    multiplier *= 2;
    double = Math.cell(doublePrice * 1.6);

    updateGame();
});

document.getAnimations("curosrBuy").addEventListener("click", function() {
    if(cursorOwned || score < 250) return;

    score -= 250;
    clickPower += 2;
    cursorOwned = true;

    this.textContent = "OWNED";
    this.disabled = true;

    updateGame();
});

document.getElementById("megaBuy").addEventListener("click", function() {
    if (megaOwned || score < 1000)return;

    score -= 1000;
    clickPower += 10;
    megaOwned = true;

    this.textContent = "OWNED";
    this.disabled = true;

    updateGame();
});

function updateGame () {
    scoreDisplay.textContent = Math.floor(score);

    document.getElementById("power").textContent = clickPower;
    document.getElementById("multiplier").textContent = multiplier;

    document.getElementById("autoRate")
}