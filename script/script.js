const image = document.getElementById("image0");

image.src = "./img/white_lamp.png";

const buttonTxt = document.getElementById("button");

buttonTxt.innerText = 'Button';

buttonTxt.addEventListener ('click' ,

    function() {
        image.src = "./img/yellow_lamp.png";
    }

);