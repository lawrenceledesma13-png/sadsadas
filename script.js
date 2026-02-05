"use strict";

// ✅ GIF array
const gifs = [
  "https://media.tenor.com/B61VWJ0QlscAAAAM/jjk-jujutsu-kaisen.gif",
  "https://media.tenor.com/_WrndL6W9QIAAAAM/sashas4-sasha.gif",
  "https://i.pinimg.com/originals/90/5f/eb/905feb7f5a879b363d80296eea9495f4.gif",
  "https://media.tenor.com/zZOt7alSzAMAAAAM/gojo-gojo-satoru.gif",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7Ub1SWOZlS6qp_OCyHNvfGWVMO1R8Fe3HVQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7Ub1SWOZlS6qp_OCyHNvfGWVMO1R8Fe3HVQ&s"
];

// ✅ DOM elements
const title = document.querySelector(".title");
const btnContainer = document.querySelector(".buttons");
const yesBtn = document.querySelector(".btn-yes");
const noBtn = document.querySelector(".btn-no");
const img = document.querySelector(".img");

// ✅ Variables
const MAX_IMAGES = gifs.length - 1;
let play = true;
let noCount = 0;
let noButtonSize = 1;
let yesButtonSize = 1;

// ✅ YES button click
yesBtn.addEventListener("click", () => {
  title.innerHTML = "HAPPY VALENTINES DAY!! 💗";
  btnContainer.classList.add("hidden");
  changeImage("yes");
});

// ✅ NO button click
noBtn.addEventListener("click", () => {
  if (!play) return;

  noCount++;
  const imageIndex = Math.min(noCount - 1, MAX_IMAGES);
  changeImage(imageIndex);
  resizeYesButton();
  shrinkNoButton();
  updateNoButtonText();

  if (noCount >= MAX_IMAGES + 1) play = false;
});

// ✅ Resize YES button
function resizeYesButton() {
  yesButtonSize *= 1.2;
  yesBtn.style.transform = `scale(${yesButtonSize})`;
}

// ✅ Shrink NO button
function shrinkNoButton() {
  noButtonSize *= 0.90;
  noBtn.style.transform = `scale(${noButtonSize})`;
}

// ✅ Generate NO button messages
function generateMessage(noCount) {
  const messages = [
    "No? :)",
    "Are you sure? :(",
    "Adri, Plsss :(",
    "HAHAHAHAHAHA :P",
    "BLEHHH :P",
    "Nope not happening :P"
  ];
  return messages[Math.min(noCount, messages.length - 1)];
}

// ✅ Change image safely
function changeImage(image) {
  if (!img) {
    console.error("Image element not found");
    return;
  }

  if (image === "yes") {
    img.src = "https://64.media.tumblr.com/cdd17783f638a7c0f394f53ec214a860/aa28a6e60c3fadc7-f4/s540x810/727cc013663a51f0d978e04d570903793bc61e38.gif";
    return;
  }

  if (typeof gifs[image] === "undefined") {
    console.error("GIF index not found:", image);
    return;
  }

  img.src = gifs[image];
}

// ✅ Update NO button text
function updateNoButtonText() {
  noBtn.innerHTML = generateMessage(noCount);
}
