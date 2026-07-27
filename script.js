const correctPin = "0603";

function checkPin() {

    const pin = document.getElementById("pin").value;
    const error = document.getElementById("error");

    if (pin === correctPin) {

        document.getElementById("pinPage").classList.add("hidden");

        document.getElementById("letterPage").classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {

        error.innerHTML = "❌ PIN yanlış...";

        navigator.vibrate?.(200);

    }

}

function playMusic() {

    const music = document.getElementById("music");

    if (music.paused) {

        music.play();

    } else {

        music.pause();

    }

}

document
.getElementById("pin")
.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        checkPin();

    }

});

for(let i=0;i<35;i++){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top="110vh";

    heart.style.fontSize=(18+Math.random()*25)+"px";

    heart.style.opacity=Math.random();

    heart.style.pointerEvents="none";

    heart.style.animation=`floatHeart ${6+Math.random()*8}s linear infinite`;

    heart.style.animationDelay=Math.random()*6+"s";

    document.body.appendChild(heart);

}

const style=document.createElement("style");

style.innerHTML=`

@keyframes floatHeart{

0%{

transform:translateY(0) rotate(0deg);

opacity:0;

}

10%{

opacity:1;

}

100%{

transform:translateY(-130vh) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);