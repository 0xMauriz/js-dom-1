const body = document.getElementsByTagName("body");



const image = document.getElementById("image0");

image.src = "./img/white_lamp.png";

const buttonTxt = document.getElementById("button");

buttonTxt.innerText = 'Accendi';

buttonTxt.addEventListener ('click' ,

    function() {

        if (buttonTxt.innerText.includes("Accendi")) {
        image.src = "./img/yellow_lamp.png";
        buttonTxt.innerText = 'Spegni'
    }

    else if (buttonTxt.innerText.includes("Spegni")) {
        image.src = "./img/white_lamp.png";
        buttonTxt.innerText = 'Accendi'

    }
    }

);