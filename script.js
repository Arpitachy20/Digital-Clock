const timeDisplay = document.getElementById("timeDisplay");
const periodDisplay = document.getElementById("periodDisplay");
const dayDisplay = document.getElementById("dayDisplay");
const dateDisplay = document.getElementById("dateDisplay");
const formatToggle = document.getElementById("formatToggle");
const formatLabel = document.getElementById("formatLabel");

let is12Hour = false;

function padZero(value) {
  return String(value).padStart(2, "0");
}

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  let period = "";

  if (is12Hour) {
    period = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    if (hours === 0) {
      hours = 12;
    }
    formatLabel.textContent = "12-HOUR";
    formatToggle.textContent = "Switch to 24-Hour";
    formatToggle.setAttribute("aria-pressed", "true");
  } else {
    period = "";
    formatLabel.textContent = "24-HOUR";
    formatToggle.textContent = "Switch to 12-Hour";
    formatToggle.setAttribute("aria-pressed", "false");
  }

  timeDisplay.textContent = `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;
  periodDisplay.textContent = period;

  dayDisplay.textContent = now.toLocaleDateString("en-US", { weekday: "long" });
  dateDisplay.textContent = now.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

formatToggle.addEventListener("click", () => {
  is12Hour = !is12Hour;
  updateClock();
});

updateClock();
setInterval(updateClock, 1000);