const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");

function showResult(type) {
  result.hidden = false;
  result.innerHTML = "";

  if (type === "yes") {
    const img = document.createElement("img");
    img.src = "images/yes.png";
    img.alt = "Yes photo";
    result.appendChild(img);
  }

  if (type === "no") {
    const errorText = document.createElement("div");
    errorText.classList.add("error-text");
    errorText.textContent = "error, please try again";
    result.appendChild(errorText);
  }
}

yesBtn.addEventListener("click", () => showResult("yes"));
noBtn.addEventListener("click", () => showResult("no"));
