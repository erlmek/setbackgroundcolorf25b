const colArray = ["red", "green", "yellow", "blue", "orange"]

function addColors(btn) {
    ddColor.innerHTML = ""
    colArray.forEach(fillDropdown);
}

function fillDropdown(item) {
    const el = document.createElement("option");
    el.textContent = item;
    ddColor.appendChild(el);
}

function setBackgroundColor() {
    const selindex = ddColor.selectedIndex;
    const selectedOption = ddColor.options[selindex];
    const color = selectedOption.innerText;
    bdy.style.backgroundColor = color;
}

let bdy = document.querySelector("body");
const ddColor = document.getElementById("ddColor");
const pbFillDropdown = document.getElementById("pbFillDropdown");

pbFillDropdown.addEventListener("click", addColors);
ddColor.addEventListener('change', setBackgroundColor)
