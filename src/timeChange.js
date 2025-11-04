// moment js
import moment from "moment";
// console.log(moment().format("LTS")); // 2025-11-04T14:30:00+02:00

let timeBlock = document.querySelector(".timeBlock");
let dateBlock = document.querySelector(".dateBlock");
setInterval(() => {
  timeBlock.textContent = moment().format("LTS");
  dateBlock.textContent = moment().format("L");
}, 500);
