const startAt = window.VALENTINE_START_AT;
let intervalId;

function updateCountdown() {
  const remaining = startAt.getTime() - Date.now();
  if (remaining <= 0) {
    window.clearInterval(intervalId);
    window.location.replace("../Login/login.html");
    return false;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const values = {
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };

  Object.entries(values).forEach(([unit, value]) => {
    document.getElementById(unit).textContent = String(value).padStart(2, "0");
  });
  return true;
}

if (updateCountdown()) {
  intervalId = window.setInterval(updateCountdown, 1000);
}
