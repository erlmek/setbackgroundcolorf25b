

const colArray2 = [["red","#ff0000"], ["green","#00ff00"], ["yellow","#ffff00"], ["purple","#1f35a9"]]
const colorObjects = [{"name" : "red", "id": "#ff0000"}, {"name" : "green", "id" : "#00ff00"}, {"name" : "yellow", "id" : "#ffff00"}, {"name" : "purple", "id" : "#1f35a9"}]

function addColors2(btn) {
    ddColor2.innerHTML = ""
    colorObjects.forEach(fillDropdown2);
}

function fillDropdown2(item) {
    const el = document.createElement("option");
    //el.textContent = item;  laver array om til string
    el.textContent = item.name
    el.value = item.id
    ddColor2.appendChild(el);
}

function setBackgroundColor2() {
    const col = ddColor2.value;
    bdy.style.backgroundColor = col;
}

const ddColor2 = document.getElementById("ddColor2");
const pbFillDropdown2 = document.getElementById("pbFillDropdown2");

pbFillDropdown2.addEventListener("click", addColors2);
ddColor2.addEventListener('change', setBackgroundColor2)
