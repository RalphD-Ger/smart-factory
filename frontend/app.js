const statusText = document.getElementById("machine-status");
const toggleButton = document.getElementById("toggle-machine");

let isRunning = false;

toggleButton.addEventListener("click", () => {
    isRunning = !isRunning;

    if (isRunning) {
        statusText.textContent = "Status: In Operation";
        toggleButton.textContent = "Stop Machine";
    } else {
        statusText.textContent = "Status: Stopped";
        toggleButton.textContent = "Start Machine";
    }
});