// ===============================
// FOR MY RUHII ❤️
// script.js
// ===============================

// Loader
const loader = document.getElementById("loader");
const startBtn = document.getElementById("startBtn");

startBtn.onclick = () => {
    loader.style.opacity = "0";
    loader.style.transition = "1s";

    setTimeout(() => {
        loader.style.display = "none";
    }, 1000);
};

// ===============================
// LOVE COUNTER ❤️
// ===============================

const loveCounter = document.getElementById("loveCounter");

// CHANGE YEAR IF NEEDED
const startDate = new Date("Febraury 12, 2026 00:00:00");

function updateCounter(){

    const now = new Date();

    let diff = now - startDate;

    if(diff < 0){
        loveCounter.innerHTML="Forever Begins Soon ❤️";
        return;
    }

    let days=Math.floor(diff/(1000*60*60*24));

    let years=Math.floor(days/365);
    days%=365;

    let months=Math.floor(days/30);
    days%=30;

    let hours=Math.floor((diff%(1000*60*60*24))/(1000*60*60));

    let minutes=Math.floor((diff%(1000*60*60))/(1000*60));

    let seconds=Math.floor((diff%(1000*60))/1000);

    loveCounter.innerHTML=
    `
    ❤️ ${years} Years <br>
    🌸 ${months} Months <br>
    💕 ${days} Days <br>
    ⏰ ${hours} Hours ${minutes} Minutes ${seconds} Seconds
    `;
}

setInterval(updateCounter,1000);

updateCounter();


// ===============================
// SUNFLOWER 🌻
// ===============================

const flower=document.getElementById("sunflower");
const flowerMessage=document.getElementById("flowerMessage");

flower.onclick=()=>{

flower.style.transform="scale(1.4) rotate(25deg)";

flowerMessage.innerHTML=
`
🌻

I LOVE YOU RUHII ❤️

`;

setTimeout(()=>{

flower.style.transform="scale(1)";

},500);

};


// ===============================
// MUSIC
// ===============================

const song=document.getElementById("song");
const musicBtn=document.getElementById("musicBtn");

musicBtn.onclick=()=>{

if(song.paused){

song.play();
musicBtn.innerHTML="Pause Music ❤️";

}else{

song.pause();
musicBtn.innerHTML="Play Music ❤️";

}

};


// ===============================
// HEARTS ❤️
// ===============================

const hearts=document.getElementById("hearts");

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(15+Math.random()*30)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,350);


// ===============================
// BUTTERFLIES 🦋
// ===============================

const butterflies=document.getElementById("butterflies");

for(let i=0;i<12;i++){

let b=document.createElement("div");

b.className="butterfly";

b.innerHTML="🦋";

b.style.left=Math.random()*100+"vw";
b.style.top=Math.random()*100+"vh";

b.style.animationDuration=(8+Math.random()*8)+"s";

butterflies.appendChild(b);

}

document.addEventListener("mousemove",(e)=>{

document.querySelectorAll(".butterfly").forEach((b)=>{

let x=e.clientX/35;
let y=e.clientY/35;

b.style.transform=
`translate(${x}px,${y}px)`;

});

});


// ===============================
// FIREFLIES ✨
// ===============================

for(let i=0;i<40;i++){

let fire=document.createElement("div");

fire.className="firefly";

fire.style.left=Math.random()*100+"vw";

fire.style.top=Math.random()*100+"vh";

document.body.appendChild(fire);

}

document.addEventListener("mousemove",(e)=>{

document.querySelectorAll(".firefly").forEach((f)=>{

let rect=f.getBoundingClientRect();

let dx=rect.left-e.clientX;
let dy=rect.top-e.clientY;

let distance=Math.sqrt(dx*dx+dy*dy);

if(distance<120){

f.style.left=(rect.left+dx/5)+"px";
f.style.top=(rect.top+dy/5)+"px";

}

});

});


// ===============================
// FINAL SURPRISE ❤️
// ===============================

const surprise=document.getElementById("surpriseBtn");
const finalMessage=document.getElementById("finalMessage");

surprise.onclick=()=>{

finalMessage.style.display="block";

for(let i=0;i<200;i++){

setTimeout(createHeart,i*20);

}

};


// ===============================
// PARALLAX
// ===============================

window.addEventListener("scroll",()=>{

let scroll=window.scrollY;

document.querySelector(".hero").style.backgroundPositionY=scroll*0.4+"px";

});


// ===============================
// SMOOTH APPEAR
// ===============================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity=1;
entry.target.style.transform="translateY(0px)";

}

});

});

document.querySelectorAll("section").forEach(section=>{

section.style.opacity=0;
section.style.transform="translateY(80px)";
section.style.transition="1s";

observer.observe(section);

});