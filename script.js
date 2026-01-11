let audioContext = null;
let oscillator = null;
let gainNode = null;

function playTone() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    // Prevent creating multiple oscillators while holding the key
    if (oscillator) return;

    oscillator = audioContext.createOscillator();
    gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = 440;
    gainNode.gain.value = 0.2;

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();
}

function stopTone() {
    if (oscillator) {
        oscillator.stop();
        oscillator.disconnect();
        gainNode.disconnect();

        oscillator = null;
        gainNode = null;
    }
}

document.addEventListener("keydown", (event) => {
    if (event.code === "Space" && !event.repeat) {
        event.preventDefault();
        playTone();
    }
});

document.addEventListener("keyup", (event) => {
    if (event.code === "Space") {
        event.preventDefault();
        stopTone();
    }
});