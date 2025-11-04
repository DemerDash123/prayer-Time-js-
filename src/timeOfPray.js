// axios api
import axios from "axios";

// function getPrayerTimes() {
function getPrayerTimes(info = "Oman") {
  axios
    .get(
      `https://api.aladhan.com/v1/timingsByCity/03-11-2025?city=Mecca&country=${info}&method=2`
    )
    .then(function (response) {
      let prayerTimes = document.querySelectorAll(".prayerTimes li");

      prayerTimes.forEach((element) => {
        element.children[1].textContent =
          response.data.data.timings[element.classList[0]];
      });
    });
}

// Make a request for a user with a given ID
let countrySelection = document.getElementById("countrySelection");
countrySelection.addEventListener("click", (e) => {
  countrySelection.setAttribute("data-selected", e.target.value);
  getPrayerTimes(
    countrySelection.getAttribute("data-selected", e.target.value)
  );
});
window.onload = () => {
  getPrayerTimes();
};
