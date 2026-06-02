let color = ["red", "yellow", "green"];
let indexColor = 0; 

function autoChangeColor() {
    let element = document.getElementById("light"); 
    ++indexColor;
    indexColor = indexColor % color.length;
    element.style.backgroundColor = color[indexColor];
}

window.onload = function() {
    setInterval(autoChangeColor, 10000);
};
