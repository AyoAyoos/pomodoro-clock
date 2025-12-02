// --- State Variables ---
let totalSeconds = 0;
let interval; // To store the setInterval reference
let isPaused = true;
let isWorking = true; // Tracks if it's Pomodoro time (true) or break time (false)

// --- DOM Elements ---
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');

// Elements for the custom time inputs
const pomodoroMinInput = document.getElementById('pomodoro-min');
const breakMinInput = document.getElementById('break-min');

// --- Helper Functions to Get Time from Inputs ---
function getPomodoroTimeSeconds() {
    // Read value from the input and convert to an integer (minutes * 60)
    return parseInt(pomodoroMinInput.value) * 60; 
}

function getBreakTimeSeconds() {
    return parseInt(breakMinInput.value) * 60;
}

// --- Helper Function to Format Time ---
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    // Pad with leading zero if needed
    const displayMinutes = String(minutes).padStart(2, '0');
    const displaySeconds = String(remainingSeconds).padStart(2, '0');
    return `${displayMinutes}:${displaySeconds}`;
}

// --- Main Timer Logic ---
function updateTimer() {
    if (totalSeconds <= 0) {
        clearInterval(interval);
        // Switch between work and break time
        isWorking = !isWorking;
        
        if (isWorking) {
            // Start new Pomodoro (get time from input)
            totalSeconds = getPomodoroTimeSeconds();
            alert("Time for a new Pomodoro session!");
        } else {
            // Start short break (get time from input)
            totalSeconds = getBreakTimeSeconds();
            alert("Take a short break!");
        }
        
        // Ensure display updates immediately and timer restarts
        isPaused = true;
        updateButtons();
    }

    if (!isPaused) {
        totalSeconds--;
    }
    
    timerDisplay.textContent = formatTime(totalSeconds);
}

// --- Button Handlers ---
function updateButtons() {
    // Disable Start if not paused, disable Pause if paused
    startBtn.disabled = !isPaused || totalSeconds === 0;
    pauseBtn.disabled = isPaused;
}

function startTimer() {
    if (isPaused) {
        isPaused = false;
        // Start the interval if it's not already running
        if (!interval) {
             interval = setInterval(updateTimer, 1000);
        }
    }
    updateButtons();
}

function pauseTimer() {
    isPaused = true;
    updateButtons();
}

function resetTimer() {
    // Stop the timer, clear its reference, and reset state
    clearInterval(interval);
    interval = null;
    isPaused = true;
    isWorking = true; // Always reset to the Pomodoro work session

    // Get the time from the input fields
    totalSeconds = getPomodoroTimeSeconds(); 

    // Update the display and button states
    timerDisplay.textContent = formatTime(totalSeconds);
    updateButtons();
}


// --- Event Listeners ---
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);


// --- Initial Setup ---
// This single call ensures the time and buttons are set correctly when the page loads.
resetTimer();