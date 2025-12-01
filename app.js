// --- State Variables ---
// Time in seconds (25 minutes * 60 seconds)
let totalSeconds = 0;
let interval; // To store the setInterval reference
let isPaused = true;
let isWorking = true; // Tracks if it's Pomodoro time or break time

// --- DOM Elements ---
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
// ... existing DOM Elements
const resetBtn = document.getElementById('reset-btn');

// NEW: Dark mode button
const modeToggleBtn = document.getElementById('mode-toggle-btn');
const pomodoroMinInput = document.getElementById('pomodoro-min');
const breakMinInput = document.getElementById('break-min');

// --- Helper Function ---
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
            // *** MODIFIED: Get time from input field ***
            totalSeconds = getPomodoroTimeSeconds();
            alert("Time for a new Pomodoro session!");
        } else {
            // *** MODIFIED: Get time from input field ***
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
    clearInterval(interval);
    interval = null;
    isPaused = true;
    isWorking = true; // Always reset to Pomodoro session

    // *** MODIFIED: Get time from input field ***
    totalSeconds = getPomodoroTimeSeconds(); 

    timerDisplay.textContent = formatTime(totalSeconds);
    updateButtons();
}


function getPomodoroTimeSeconds() {
    // Read value from the input and convert to an integer
    return parseInt(pomodoroMinInput.value) * 60; 
}

function getBreakTimeSeconds() {
    return parseInt(breakMinInput.value) * 60;
}

function toggleDarkMode() {
    // Toggles the 'dark-mode' class on the body element
    document.body.classList.toggle('dark-mode');
    
    // Update button text based on the current state
    if (document.body.classList.contains('dark-mode')) {
        modeToggleBtn.textContent = 'Light Mode';
    } else {
        modeToggleBtn.textContent = 'Dark Mode';
    }
}
// --- Event Listeners ---
// --- Event Listeners -
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
modeToggleBtn.addEventListener('click', toggleDarkMode);
// *** MODIFIED: Call resetTimer() instead of the old setup ***
// Initial setup: Reads the default 25 from the input and displays it.
resetTimer();
// Initial setup
