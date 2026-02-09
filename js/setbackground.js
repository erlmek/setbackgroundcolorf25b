const inp = document.querySelector(".inpColor");
console.log(inp);

const pbCol = document.querySelector(".pbSetColor");
console.log(pbCol);

const inpColor = document.querySelector(".inpColorValue");
const inpColorPicker = document.getElementById("inpColorPicker");

const pbIncFont = document.querySelector(".pbIncreaseFont");

pbCol.textContent = "Tryk mig for set color";

let bdy = document.querySelector("body");
console.log(bdy);

const pTags = document.getElementsByTagName('p')
const pArray = Array.from(pTags)

let pTagFontSize = 8;

function increaseFont(element) {
    let fontSize = element.style.fontSize;
    console.log("fontsz=" + fontSize)
    element.style.fontSize = pTagFontSize + "px";
}

function increaseFontPTags() {
    pTagFontSize++;
    pArray.forEach(increaseFont);
}

function useColorPicker() {
    let col = inpColorPicker.value;
    console.log(col);
    bdy.style.backgroundColor = col;
    pbCol.style.color = col;
    inpColor.value = bdy.style.backgroundColor;
}

function setBackgroundColor() {
    let col = inp.value;
    console.log(col);
    bdy.style.backgroundColor = col;
    pbCol.style.color = col;
    inpColor.value = bdy.style.backgroundColor;
}

pbIncFont.addEventListener("click", increaseFontPTags);

pbCol.addEventListener("click", setBackgroundColor);

document.addEventListener("keyup", setBackgroundColor);

inpColorPicker.addEventListener("input", useColorPicker);

