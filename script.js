function changeColor() {
    let element = document.getElementById("light");
    if (element.style.backgroundColor === "yellow") {
        element.style.backgroundColor = "green";
    } else if (element.style.backgroundColor === "green"){
        element.style.backgroundColor = "red";
    } else {
        element.style.backgroundColor = "yellow";
    }
}

let color = ["red", "yellow", "green"];
let indexColor = 0; 

function autoChangeColor() {
    let element = document.getElementById("light"); 
    ++indexColor;
    if (indexColor === color.length) {
        indexColor = 0;
    }
    element.style.backgroundColor = color[indexColor];
}

window.onload = function() {
    setInterval(autoChangeColor, 10000);
};