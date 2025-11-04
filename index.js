let audio = new Audio("./audio/Pelumi_Deborah_-_Balogun_The_Army_Commander_Ft_Ibquake_CeeNaija.com_.mp3");

let play = document.getElementById("play");
play.addEventListener("click", ()=> {
    audio.play();
})

let pause = document.getElementById("pause");
pause.addEventListener("click", function() {
    audio.pause();
})

let playpause = document.getElementById("playpause");
playpause.addEventListener("click", ()=> {

    if(audio.paused){
        audio.play();
        playpause.innerHTML = "pause";
    }
    else{
        audio.pause();
        playpause.innerHTML = "play";
    }

})

