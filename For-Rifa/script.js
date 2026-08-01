// AOS
AOS.init({
    duration: 1200,
    once: true
});

// ======================
// Music
// ======================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = musicBtn.querySelector("i");

let playing = false;

musicBtn.addEventListener("click", () => {

    if (playing) {
        music.pause();
        musicIcon.className = "fa-solid fa-music";
    } else {
        music.play();
        musicIcon.className = "fa-solid fa-volume-high";
    }

    playing = !playing;

});

// ======================
// Slider
// ======================

const slides = document.querySelectorAll(".slide");

let current = 0;

function showSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

}

function nextSlide(){

    current++;

    if(current>=slides.length){
        current=0;
    }

    showSlide(current);

}

setInterval(nextSlide,4000);

// Manual

document.querySelector(".next").onclick=()=>{

    nextSlide();

};

document.querySelector(".prev").onclick=()=>{

    current--;

    if(current<0){
        current=slides.length-1;
    }

    showSlide(current);

};

// ======================
// No Button Run Away
// ======================

const noBtn = document.getElementById("noBtn");

function moveNoButton(){

    const x = Math.random()*250-125;
    const y = Math.random()*180-90;

    noBtn.style.transform=`translate(${x}px,${y}px)`;

}

noBtn.addEventListener("mouseover",moveNoButton);
noBtn.addEventListener("click",moveNoButton);

// ======================
// Fireworks
// ======================

const fireworksContainer = document.getElementById("fireworks");

const fireworks = new Fireworks.default(fireworksContainer,{
    autoresize:true,
    opacity:0.6,
    acceleration:1.05,
    friction:0.97,
    gravity:1.5,
    particles:120,
    traceLength:4,
    explosion:7
});

// ======================
// Confetti
// ======================

function celebrate(){

    confetti({

        particleCount:250,

        spread:180,

        origin:{
            y:0.6
        }

    });

}

// ======================
// YES BUTTON
// ======================

const yesBtn=document.getElementById("yesBtn");

yesBtn.addEventListener("click",()=>{

    celebrate();

    fireworks.start();

    music.play();

    musicIcon.className="fa-solid fa-volume-high";

    Swal.fire({

        title:"❤️ I Love You ❤️",

        text:"Happy Birthday My Princess. Thank you for being the most beautiful part of my life.",

        icon:"success",

        confirmButtonText:"Forever ❤️",

        background:"#111",

        color:"#fff"

    });

});

// ======================
// Auto Music after first click
// ======================

document.body.addEventListener("click",()=>{

    if(!playing){

        music.play();

        playing=true;

        musicIcon.className="fa-solid fa-volume-high";

    }

},{once:true});