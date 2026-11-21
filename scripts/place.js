// Populate current year and last modified timestamp in footer
document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = `Last Modification: ${document.lastModified}`;

// Static weather values matching HTML display (Metric: °C and km/h)
const temperature = 9;
const windSpeed = 12;

// One-line metric wind chill formula
const calculateWindChill = (tempC, speedKmh) =>
  (13.12 + 0.6215 * tempC - 11.37 * Math.pow(speedKmh, 0.16) + 0.3965 * tempC * Math.pow(speedKmh, 0.16)).toFixed(1);

// Only calculate wind chill if metric viability conditions are met (Temp <= 10°C and Wind > 4.8 km/h)
const windChillElement = document.getElementById("windchill");

if (temperature <= 10 && windSpeed > 4.8) {
  windChillElement.innerHTML = `${calculateWindChill(temperature, windSpeed)} &deg;C`;
} else {
  windChillElement.textContent = "N/A";
}