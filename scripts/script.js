// модальне вікно
let openModal = document.querySelector(".open-modal");
let closeModal = document.querySelector(".close-modal");
let modalWraper = document.querySelector(".modal-wrapper");

let grifs = document.querySelectorAll(".news-name-wrapper");
console.log(grifs);

let oi = document.querySelector(".job");
let oi1 = document.querySelector(".job1");

for (let i = 0; i <= 7; i = i + 1) {
  grifs[i].addEventListener("click", function () {
    modalWraper.style.display = "flex";
    if (i === 0 || i === 1 || i === 2 || i === 3 || i === 4 || i === 7) {
      oi.style.display = "block";
      oi1.style.display = "none";
    } else {
      oi.style.display = "none";
      oi1.style.display = "block";
    }
  });
}

grifs[0].style.backgroundColor = "yellow";
grifs[1].style.backgroundColor = "yellow";
grifs[2].style.backgroundColor = "yellow";
grifs[3].style.backgroundColor = "yellow";
grifs[4].style.backgroundColor = "yellow";
grifs[5].style.backgroundColor = "red";
grifs[6].style.backgroundColor = "red";
grifs[7].style.backgroundColor = "yellow";
// console.log(openModal);
// console.log(closeModal);
// console.log(modalWraper);

openModal.addEventListener("click", function () {
  modalWraper.style.display = "flex";
  oi.style.display = "block";
  oi1.style.display = "none";
});

closeModal.addEventListener("click", function () {
  modalWraper.style.display = "none";
});

modalWraper.addEventListener("click", function () {
  if (event.target === modalWraper) {
    modalWraper.style.display = "none";
  }
});

//tabs
let tabs = document.querySelectorAll(".tab");
let cards = document.querySelectorAll(".card");
//console.log(tabs);
//console.log(cards);

for (let tab of tabs) {
  tab.addEventListener("click", job);
}

function job(event) {
  for (let tab of tabs) {
    tab.classList.remove("tabs-active");
  }
  event.target.classList.add("tabs-active");
  let filter = event.target.getAttribute("data-target");
  console.log(filter);

  for (let card of cards) {
    let filter67 = card.getAttribute("data-id");
    if (filter === filter67) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  }
}

//Слайдер
let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let next = document.querySelector(".nextBtn");
let back = document.querySelector(".backBtn");
console.log(slides);
console.log(dots);
console.log(next);
console.log(back);

let number = 0;
vidmak();

function vidmak() {
  for (let slide of slides) {
    slide.style.display = "none";
  }
  for (let dot of dots) {
    dot.classList.remove("active");
  }
  slides[number].style.display = "flex";
  dots[number].classList.add("active");
}

next.addEventListener("click", function () {
  number = number + 1;
  if (number === 4) {
    number = 0;
  }
  vidmak();
});

back.addEventListener("click", function () {
  number = number - 1;
  if (number === -1) {
    number = 3;
  }
  vidmak();
});

for (let i = 0; i <= 3; i = i + 1) {
  dots[i].addEventListener("click", function () {
    number = i;
    vidmak();
  });
}

let runButton = document.querySelector(".run");
let bonus = document.querySelector(".bonus");
console.log(runButton);
console.log(bonus);
runButton.addEventListener("mouseenter", lovy);

function lovy() {
  let bonusWidth = bonus.clientWidth;
  let bonusHight = bonus.clientHeight;
  let newX = Math.random() * (bonusWidth - 100) + "px";
  let newY = Math.random() * (bonusHight - 100) + "px";
  runButton.style.left = newX;
  runButton.style.top = newY;
}

runButton.addEventListener("click", function () {
  alert("Незеритова сокира");
});
