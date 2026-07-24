import {
  info,
  success,
  error,
  defaultModules,
} from "@pnotify/core/dist/PNotify.js";
import * as PNotifyMobile from "@pnotify/mobile/dist/PNotifyMobile.js";
import "@pnotify/mobile/dist/PNotifyMobile.css";
defaultModules.set(PNotifyMobile, {});
import "@pnotify/core/dist/BrightTheme.css";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/mobile/dist/PNotifyMobile.css";
import { debounce } from 'throttle-debounce';
import Chart from 'chart.js/auto';

const textRef = document.querySelector(".text");
const btnRef = document.querySelector(".start__btn");
const keys = ["в", "л", "а", "д", "и", "с", "л", "а", "в", "1"];
let curentKeyIndex = 0;

btnRef.addEventListener("click", (e) => {
  info({
    text: "Натисніть правильну клавішу щоб виграти.",
    delay: 2000,
  });

  textRef.textContent = keys[curentKeyIndex];

  start(keys, textRef, curentKeyIndex);
});

function start(array, text, cIndex) {
  window.addEventListener("keydown", debounce( 30, (e) => {
    if (e.key === text.textContent) {
      if (cIndex !== 9) {
        cIndex += 1;
      } else {
        cIndex = 0;
      }
      textRef.textContent = array[cIndex];
      success({
        text: "Правильна відповідь!",
        delay: 500,
      });
    } else {
      error({
        text: "НЕ Правильна відповідь!",
        delay: 500,
      });
    }
  }));
}


const chartData = {
  labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"],
  datasets: [
    {
      label: "Продажі за останній місяць",
      data: [150, 220, 180, 200, 250, 300, 280, 350, 400, 380, 420, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200, 1250, 1300, 1350],
      backgroundColor: "#2196f3",
      borderColor: "#2196f3",
      borderWidth: 1,
    },
  ],
};

const config = {
type: 'line',
data: chartData,
options: {}
};

const salesChart = new Chart(
  document.getElementById('sales-chart'),
  config
);