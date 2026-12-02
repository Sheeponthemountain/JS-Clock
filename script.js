"use strict";

const labelHours = document.querySelector(".hours");
const labelMinutes = document.querySelector(".minutes");
const labelSeconds = document.querySelector(".seconds");
const labelDate = document.querySelector(".date");
const buttonsTheme = document.querySelectorAll(".themes button");
const html = document.documentElement;

for (const button of buttonsTheme) {
  button.addEventListener("click", function () {
    html.dataset.theme = button.dataset.theme;
  });
}

function getCurrentTime() {
  const now = new Date();
  const nowHour = String(now.getHours()).padStart(2, "0");
  const nowMinutes = String(now.getMinutes()).padStart(2, "0");
  const nowSeconds = String(now.getSeconds()).padStart(2, "0");

  const nowYear = String(now.getFullYear());
  const nowMonth = String(now.getMonth() + 1).padStart(2, "0");
  const nowDay = String(now.getDate()).padStart(2, "0");
  const nowDate = `${nowDay}.${nowMonth}.${nowYear}`;

  return {
    hour: nowHour,
    minutes: nowMinutes,
    seconds: nowSeconds,
    date: nowDate,
  };
}

function clock() {
  const { hour, minutes, seconds, date } = getCurrentTime();

  labelHours.textContent = hour;
  labelMinutes.textContent = minutes;
  labelSeconds.textContent = seconds;
  labelDate.textContent = date;
}

function tick() {
  clock();
  const msToNextSecond = 1000 - (Date.now() % 1000);
  setTimeout(tick, msToNextSecond);
}

tick();
