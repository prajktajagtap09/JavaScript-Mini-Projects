
let seconds = 60;
let interval = null;

const timer = document.getElementById("timer");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

function updateTimer() {
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = seconds % 60;

    timer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");

    if (seconds === 0) {
        clearInterval(interval);
        interval = null;
        alert("Time is up!");
        return;
    }

    seconds--;
}

startBtn.addEventListener("click", () => {
    if (interval === null) {
        updateTimer();

        interval = setInterval(updateTimer, 1000);
    }
});

stopBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
});

resetBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    seconds = 60;
    timer.textContent = "01:00";
});
