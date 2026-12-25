// =====================================
// CLOCKVERSE - DIGITAL CLOCK
// =====================================

// UPDATED DIGITAL CLOCK

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    const clockFormat = localStorage.getItem("clockFormat") || "12";

    let displayHours = hours;

    if (clockFormat === "12") {
        displayHours = hours % 12;
        if (displayHours === 0) displayHours = 12;
    }

    document.getElementById("hours").textContent =
        String(displayHours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    document.getElementById("ampm").textContent =
        clockFormat === "12" ? ampm : "";

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("fullDate").textContent =
        now.toLocaleDateString("en-US", options);

    document.getElementById("todayDate").textContent =
        now.toLocaleDateString("en-US", options);

   let greeting;

if (hours >= 5 && hours < 12) {
    greeting = "Good Morning! ☀️";
} else if (hours >= 12 && hours < 17) {
    greeting = "Good Afternoon! 🌸";
} else if (hours >= 17 && hours < 21) {
    greeting = "Good Evening! ✨";
} else {
    greeting = "Good Night! 🌙";
}

document.getElementById("greeting").textContent = greeting;
}

// Update every second

updateClock();

setInterval(updateClock, 1000);


// =====================================
// SIDEBAR NAVIGATION
// =====================================

const navButtons = document.querySelectorAll(".nav-btn");

const pages = document.querySelectorAll(".page");

navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        navButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        button.classList.add("active");

        const pageId = button.getAttribute("data-page");

        document.getElementById(pageId).classList.add("active");

    });

});


// =====================================
// DARK AND LIGHT MODE
// =====================================

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeButton.textContent = "☀️";

        localStorage.setItem("clockTheme", "light");

    }

    else {

        themeButton.textContent = "🌙";

        localStorage.setItem("clockTheme", "dark");

    }

});


// Save Theme

const savedTheme = localStorage.getItem("clockTheme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    themeButton.textContent = "☀️";

}
// ALARM CLOCK

let alarmTimeValue = null;
let alarmInterval = null;
let alarmAudio = null;

const setAlarmBtn = document.getElementById("setAlarmBtn");
const stopAlarmBtn = document.getElementById("stopAlarmBtn");
const alarmTimeInput = document.getElementById("alarmTime");
const alarmMessage = document.getElementById("alarmMessage");

function playAlarm() {
        if (localStorage.getItem("clockSound") === "off") return;
    alarmAudio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
    );

    alarmAudio.loop = true;

    alarmAudio.play().catch(function () {
        alarmMessage.textContent =
            "Please allow sound in your browser.";
    });
}

if (setAlarmBtn) {
    setAlarmBtn.addEventListener("click", function () {

        if (!alarmTimeInput.value) {
            alarmMessage.textContent = "Please select an alarm time!";
            return;
        }

        alarmTimeValue = alarmTimeInput.value;

        clearInterval(alarmInterval);

        alarmMessage.textContent =
            "Alarm set for " + alarmTimeValue;

        alarmInterval = setInterval(function () {

            const now = new Date();

            const currentTime =
                String(now.getHours()).padStart(2, "0") +
                ":" +
                String(now.getMinutes()).padStart(2, "0");

            if (currentTime === alarmTimeValue) {
                clearInterval(alarmInterval);
                alarmMessage.textContent = "⏰ Wake up! Alarm is ringing!";
                playAlarm();
                alarmTimeValue = null;
            }

        }, 1000);
    });
}

if (stopAlarmBtn) {
    stopAlarmBtn.addEventListener("click", function () {

        clearInterval(alarmInterval);

        if (alarmAudio) {
            alarmAudio.pause();
            alarmAudio.currentTime = 0;
        }

        alarmTimeValue = null;
        alarmMessage.textContent = "Alarm stopped.";
    });
}
// COUNTDOWN TIMER

let timerInterval = null;
let timerRemainingSeconds = 0;
let timerRunning = false;

const minutesInput = document.getElementById("timerMinutes");
const secondsInput = document.getElementById("timerSeconds");

const timerDisplay = document.getElementById("timerDisplay");
const timerMessage = document.getElementById("timerMessage");

const startTimerBtn = document.getElementById("startTimerBtn");
const pauseTimerBtn = document.getElementById("pauseTimerBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");

// Update timer display
function updateTimerDisplay() {
    let minutes = Math.floor(timerRemainingSeconds / 60);
    let seconds = timerRemainingSeconds % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");
}

// Read time from input fields
function getInputTime() {
    let minutes = Number(minutesInput.value);
    let seconds = Number(secondsInput.value);

    if (
        minutesInput.value === "" ||
        secondsInput.value === "" ||
        !Number.isInteger(minutes) ||
        !Number.isInteger(seconds) ||
        minutes < 0 ||
        minutes > 999 ||
        seconds < 0 ||
        seconds > 59
    ) {
        timerMessage.textContent = "Please enter valid time!";
        return null;
    }

    if (minutes === 0 && seconds === 0) {
        timerMessage.textContent = "Please enter a time greater than zero!";
        return null;
    }

    return (minutes * 60) + seconds;
}

// Timer sound
function playTimerSound() {
        if (localStorage.getItem("clockSound") === "off") return;
    try {
        const audioContext = new AudioContext();
        const oscillator = audioContext.createOscillator();

        oscillator.connect(audioContext.destination);
        oscillator.frequency.value = 800;
        oscillator.type = "sine";

        oscillator.start();

        setTimeout(function () {
            oscillator.stop();
            audioContext.close();
        }, 1000);

    } catch (error) {
        console.log("Timer sound could not play.");
    }
}

// Start timer
startTimerBtn.addEventListener("click", function () {

    if (timerRunning) return;

    if (timerRemainingSeconds === 0) {
        const selectedTime = getInputTime();

        if (selectedTime === null) return;

        timerRemainingSeconds = selectedTime;
    }

    timerRunning = true;
    timerMessage.textContent = "Timer is running...";

    timerInterval = setInterval(function () {

        if (timerRemainingSeconds > 0) {
            timerRemainingSeconds--;
            updateTimerDisplay();
        }

        if (timerRemainingSeconds === 0) {
            clearInterval(timerInterval);
            timerRunning = false;

            timerMessage.textContent = "⏰ Time is up!";
            playTimerSound();
        }

    }, 1000);
});

// Pause timer
pauseTimerBtn.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerRunning = false;

    timerMessage.textContent = "Timer paused.";
});

// Reset timer
resetTimerBtn.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerRunning = false;

    const selectedTime = getInputTime();

    if (selectedTime === null) {
        timerRemainingSeconds = 0;
        updateTimerDisplay();
        return;
    }

    timerRemainingSeconds = selectedTime;
    updateTimerDisplay();

    timerMessage.textContent = "Timer is ready!";
});

// Update display when input changes
minutesInput.addEventListener("input", function () {
    if (!timerRunning) {
        timerRemainingSeconds = 0;
        updateTimerDisplay();
    }
});

secondsInput.addEventListener("input", function () {
    if (!timerRunning) {
        timerRemainingSeconds = 0;
        updateTimerDisplay();
    }
});

// Initial display
timerRemainingSeconds = getInputTime() || 0;
updateTimerDisplay();
// STOPWATCH

let stopwatchInterval = null;
let stopwatchStartTime = 0;
let stopwatchElapsed = 0;
let stopwatchRunning = false;
let lapCount = 0;

const stopwatchDisplay = document.getElementById("stopwatchDisplay");
const startStopwatch = document.getElementById("startStopwatch");
const pauseStopwatch = document.getElementById("pauseStopwatch");
const resetStopwatch = document.getElementById("resetStopwatch");
const lapStopwatch = document.getElementById("lapStopwatch");
const lapList = document.getElementById("lapList");

// Format stopwatch time
function formatStopwatchTime(milliseconds) {
    let totalCentiseconds = Math.floor(milliseconds / 10);

    let hours = Math.floor(totalCentiseconds / 360000);
    let minutes = Math.floor((totalCentiseconds % 360000) / 6000);
    let seconds = Math.floor((totalCentiseconds % 6000) / 100);
    let centiseconds = totalCentiseconds % 100;

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(centiseconds).padStart(2, "0")
    );
}

// Update stopwatch display
function updateStopwatch() {
    let currentTime = stopwatchElapsed;

    if (stopwatchRunning) {
        currentTime += performance.now() - stopwatchStartTime;
    }

    stopwatchDisplay.textContent = formatStopwatchTime(currentTime);
}

// Start stopwatch
startStopwatch.addEventListener("click", function () {

    if (stopwatchRunning) return;

    stopwatchStartTime = performance.now();
    stopwatchRunning = true;

    stopwatchInterval = setInterval(updateStopwatch, 10);
});

// Pause stopwatch
pauseStopwatch.addEventListener("click", function () {

    if (!stopwatchRunning) return;

    stopwatchElapsed += performance.now() - stopwatchStartTime;

    stopwatchRunning = false;
    clearInterval(stopwatchInterval);

    updateStopwatch();
});

// Reset stopwatch
resetStopwatch.addEventListener("click", function () {

    clearInterval(stopwatchInterval);

    stopwatchRunning = false;
    stopwatchElapsed = 0;
    stopwatchStartTime = 0;
    lapCount = 0;

    stopwatchDisplay.textContent = "00:00:00.00";
    lapList.innerHTML = "";
});

// Record lap
lapStopwatch.addEventListener("click", function () {

    if (!stopwatchRunning) {
        return;
    }

    lapCount++;

    let lapTime = performance.now() - stopwatchStartTime + stopwatchElapsed;

    let lapItem = document.createElement("div");
    lapItem.className = "lap-item";

    let lapName = document.createElement("span");
    lapName.textContent = "Lap " + lapCount;

    let lapValue = document.createElement("span");
    lapValue.textContent = formatStopwatchTime(lapTime);

    lapItem.appendChild(lapName);
    lapItem.appendChild(lapValue);

    lapList.prepend(lapItem);
});
// WORLD CLOCK

function updateWorldClocks() {

    const worldClocks = document.querySelectorAll(".world-time");

    worldClocks.forEach(function(clock) {

        const timezone = clock.getAttribute("data-timezone");

        const currentTime = new Date().toLocaleTimeString("en-US", {
            timeZone: timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });

        clock.textContent = currentTime;

    });
}

// Update immediately
updateWorldClocks();

// Update every second
setInterval(updateWorldClocks, 1000);
// CALENDAR

const calendarGrid = document.getElementById("calendarGrid");
const monthYear = document.getElementById("monthYear");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

let calendarDate = new Date();

function displayCalendar() {

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const today = new Date();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const startingDay = (firstDay + 6) % 7;

    const monthNames = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    monthYear.textContent = monthNames[month] + " " + year;

    // Remove old dates but keep weekday headings
    calendarGrid.innerHTML = `
        <div class="calendar-day">Mon</div>
        <div class="calendar-day">Tue</div>
        <div class="calendar-day">Wed</div>
        <div class="calendar-day">Thu</div>
        <div class="calendar-day">Fri</div>
        <div class="calendar-day">Sat</div>
        <div class="calendar-day">Sun</div>
    `;

    // Empty spaces before first date
    for (let i = 0; i < startingDay; i++) {

        const emptyDate = document.createElement("div");

        emptyDate.className = "calendar-date empty";

        calendarGrid.appendChild(emptyDate);
    }

    // Add all dates
    for (let day = 1; day <= totalDays; day++) {

        const dateBox = document.createElement("div");

        dateBox.className = "calendar-date";
        dateBox.textContent = day;

        // Highlight today's date
        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            dateBox.classList.add("today");
        }

        calendarGrid.appendChild(dateBox);
    }
}

// Previous month
prevMonthBtn.addEventListener("click", function () {

    calendarDate.setMonth(calendarDate.getMonth() - 1);

    displayCalendar();
});

// Next month
nextMonthBtn.addEventListener("click", function () {

    calendarDate.setMonth(calendarDate.getMonth() + 1);

    displayCalendar();
});

// Show calendar
displayCalendar();
// SETTINGS FUNCTIONALITY

const themeSelect = document.getElementById("themeSelect");
const clockFormatSelect = document.getElementById("clockFormat");
const soundSetting = document.getElementById("soundSetting");
const settingsMessage = document.getElementById("settingsMessage");

// Load saved settings
themeSelect.value = localStorage.getItem("clockTheme") || "dark";

clockFormatSelect.value =
    localStorage.getItem("clockFormat") || "12";

soundSetting.value =
    localStorage.getItem("clockSound") || "on";

// Apply saved theme
function applyTheme(theme) {

    if (theme === "light") {
        document.body.classList.add("light-mode");
        themeButton.textContent = "☀️";
    } else {
        document.body.classList.remove("light-mode");
        themeButton.textContent = "🌙";
    }

    localStorage.setItem("clockTheme", theme);
}

// Theme selection
themeSelect.addEventListener("change", function() {

    applyTheme(themeSelect.value);

    settingsMessage.textContent = "Theme updated successfully!";
});

// Clock format selection
clockFormatSelect.addEventListener("change", function() {

    localStorage.setItem("clockFormat", clockFormatSelect.value);

    updateClock();

    settingsMessage.textContent = "Clock format updated!";
});

// Sound selection
soundSetting.addEventListener("change", function() {

    localStorage.setItem("clockSound", soundSetting.value);

    settingsMessage.textContent =
        soundSetting.value === "on"
        ? "Sound enabled!"
        : "Sound disabled!";
});

// Keep theme button connected to settings
themeButton.addEventListener("click", function() {

    const newTheme =
        document.body.classList.contains("light-mode")
        ? "light"
        : "dark";

    themeSelect.value = newTheme;

    localStorage.setItem("clockTheme", newTheme);
});
// HIDE LOADING SCREEN
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.classList.add("loader-hidden");
        }, 1200);
    }
});
