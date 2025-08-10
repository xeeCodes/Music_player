let volume = document.getElementById("volume");
let song = document.getElementById("song");
let ctrlIcon = document.getElementById("ctrlIcon");
let showTime = document.getElementById("my-time");

let songTotalDuration=song.duration;

//now mapping the song duration to the slider

song.onloadedmetadata = function() {

    volume.max = song.duration;
    volume.value = song.currentTime;
        updateTimeDisplay(); 

}

//now controll the playing and pause of the song

function playPause() {

    if(ctrlIcon.classList.contains("fa-play")) {
        song.play();
        ctrlIcon.classList.remove("fa-play");
        ctrlIcon.classList.add("fa-pause");
    } else {
        song.pause();
        ctrlIcon.classList.remove("fa-pause");
        ctrlIcon.classList.add("fa-play");
    }
}

//now we need to move the slider to wrt the song current time
setInterval(() => {
    volume.value = song.currentTime;
}, 1000);


song.addEventListener("timeupdate", () => {
    volume.value = song.currentTime;
    updateTimeDisplay();
});

volume.oninput = function() {
    song.play();
    song.currentTime = volume.value;
}

//now the function for backward button

function backward() {
        song.currentTime -= 1;
        volume.value = song.currentTime;

}
//now the function for forward button

function forward() {
        song.currentTime += 1;
        volume.value = song.currentTime;

}

//here i am showing my time 
// Time display function
function updateTimeDisplay() {
    let minutes = Math.floor(song.currentTime / 60);
    let seconds = Math.floor(song.currentTime % 60);
    let totalMinutes = Math.floor(song.duration / 60);
    let totalSeconds = Math.floor(song.duration % 60);
    showTime.innerHTML = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}/${totalMinutes}:${totalSeconds < 10 ? '0' : ''}${totalSeconds}`;
}
