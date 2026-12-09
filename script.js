"use strict";

const labelsLocal = {
  hours: document.querySelector("#local .hours"),
  minutes: document.querySelector("#local .minutes"),
  seconds: document.querySelector("#local .seconds"),
  date: document.querySelector("#local .date"),
};

const labelsIndia = {
  hours: document.querySelector("#india .hours"),
  minutes: document.querySelector("#india .minutes"),
  seconds: document.querySelector("#india .seconds"),
  date: document.querySelector("#india .date"),
};

const buttonsTheme = document.querySelectorAll(".themes button");
const html = document.documentElement;

// Theme switcher
for (const button of buttonsTheme) {
  button.addEventListener("click", function () {
    html.dataset.theme = button.dataset.theme;
  });
}

//formatting for clock
const locale = "de-DE";
const baseOptionsFormatting = {
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hourCycle: "h23",
  year: "numeric",
  month: "numeric",
  day: "numeric",
};
const timezoneIndia = { timeZone: "Asia/Kolkata" };

const formatterLocal = new Intl.DateTimeFormat(locale, baseOptionsFormatting);
const formatterIndia = new Intl.DateTimeFormat(locale, {
  ...baseOptionsFormatting,
  ...timezoneIndia,
});

//format clock strings
function formatClock(input) {
  return String(input).padStart(2, "0");
}

//get parts of the time string
function getTimePart(timeObjectArray, reqType) {
  return timeObjectArray.find((object) => object.type === reqType).value;
}

//update labels of clock
function updateLabels(labels, values) {
  labels.hours.textContent = values.hours;
  labels.minutes.textContent = values.minutes;
  labels.seconds.textContent = values.seconds;
  labels.date.textContent = values.date;
}

//get the current time
function getCurrentTime() {
  const now = new Date();

  const nowLocal = formatterLocal.formatToParts(now);
  const nowHours = formatClock(getTimePart(nowLocal, "hour"));
  const nowMinutes = formatClock(getTimePart(nowLocal, "minute"));
  const nowSeconds = formatClock(getTimePart(nowLocal, "second"));

  const nowYear = getTimePart(nowLocal, "year");
  const nowMonth = formatClock(getTimePart(nowLocal, "month"));
  const nowDay = formatClock(getTimePart(nowLocal, "day"));
  const nowDate = `${nowDay}.${nowMonth}.${nowYear}`;

  const nowIndia = formatterIndia.formatToParts(now);
  const nowHoursIndia = formatClock(getTimePart(nowIndia, "hour"));
  const nowMinutesIndia = formatClock(getTimePart(nowIndia, "minute"));
  const nowSecondsIndia = formatClock(getTimePart(nowIndia, "second"));

  const nowYearIndia = getTimePart(nowIndia, "year");
  const nowMonthIndia = formatClock(getTimePart(nowIndia, "month"));
  const nowDayIndia = formatClock(getTimePart(nowIndia, "day"));
  const nowDateIndia = `${nowDayIndia}.${nowMonthIndia}.${nowYearIndia}`;

  return {
    local: {
      hours: nowHours,
      minutes: nowMinutes,
      seconds: nowSeconds,
      date: nowDate,
    },
    india: {
      hours: nowHoursIndia,
      minutes: nowMinutesIndia,
      seconds: nowSecondsIndia,
      date: nowDateIndia,
    },
  };
}

//display time
function clock() {
  const { local, india } = getCurrentTime();
  updateLabels(labelsLocal, local);
  updateLabels(labelsIndia, india);
}

//update time
//instead of setIntervall I am using setTimeout with a calclulation, when the next second will be. With set intervall the time was out of sync.
//Logic: call clock function, then calculate the ms to next second. Then scheduele the tick function to run on the next second
function tick() {
  clock();
  const msToNextSecond = 1000 - (Date.now() % 1000);
  setTimeout(tick, msToNextSecond);
}

tick();
