"use strict";

document.getElementById("addSample").addEventListener("click", () => {
  const sample = document.createElement("div");
  sample.className = "ad-slot sample-ad";
  sample.style.width = "300px";
  sample.style.height = "120px";
  sample.style.maxWidth = "100%";
  sample.textContent = "DYNAMIC SAMPLE ADVERTISEMENT";
  document.getElementById("dynamicSamples").appendChild(sample);
});
