import "./style.css";

import Typed from "typed.js";
import confetti from "canvas-confetti";

const startBtn = document.querySelector("#startBtn");

const letter = document.querySelector("#letter");

const photo = document.querySelector("#photoSection");

const ending = document.querySelector("#ending");

const loveBtn = document.querySelector("#loveBtn");

startBtn.addEventListener("click",()=>{

    letter.classList.remove("hidden");

    photo.classList.remove("hidden");

    ending.classList.remove("hidden");

    startBtn.style.display="none";

    new Typed("#typed",{

        strings:[`
Happy Birthday, mahal.

Hindi ko alam kung paano ko eksaktong mailalarawan kung gaano ako kasaya simula nang dumating ka sa buhay ko. Ang alam ko lang, mas gumaan ang lahat. Yung mga araw na dati parang mabigat, naging mas magaan dahil nandiyan ka.

Salamat sa pagiging ikaw. Sa oras, pag-intindi, lambing, at sa simpleng presensya mo na hindi mo man laging napapansin, pero napakalaki ng naitulong sa akin. Hindi mo kailangang maging perpekto para mahalin kita, dahil mahal kita sa kung sino ka.

Ngayong kaarawan mo, hiling ko lang na maging masaya ka, gumaling sa inyong karamdaman at mga anak natin, at matupad ang mga pangarap mo. Gusto kong makita kang ngumiti hindi lang ngayon, kundi sa marami pang birthdays na darating. At tulad ng sinabi ko, di man kita makasama sa araw na ito pipilitin kong maging espesyal ang bawat araw mo na kasama mo ako kahit hindi mo na kaarawan.

Salamat sa pagmamahal na ibinibigay mo sa akin. Hindi ko man laging masabi, pero araw-araw kitang pinipili at araw-araw kitang mamahalin.

Enjoy your special day, mahal. Deserve mo ang lahat ng magaganda sa mundo. Maraming salamat at dumating ka sa buhay ko.

Happy Birthday, my Naya. ILOVEYOUSOMUCH! :* :* :*
        `],

        typeSpeed:35,

        showCursor:false

    });

    window.scrollTo({

        top:window.innerHeight,

        behavior:"smooth"

    });

});

loveBtn.addEventListener("click",()=>{

    confetti({

        particleCount:250,

        spread:180,

        origin:{y:.6}

    });

    alert("I love you more than words can explain. ❤️");

});