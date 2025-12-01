const images = [
  "img/img1.png",
  "img/img2.png",
  "img/img3.png",
  "img/img4.png"
];

let current = 0;

const imgElement = document.getElementById("displayed");
const counter = document.getElementById("counter");

document.getElementById("next").onclick = () => {
  current = (current + 1) % images.length;
  update();
};

document.getElementById("previous").onclick = () => {
  current = (current - 1 + images.length) % images.length;
  update();
};

function update() {
  imgElement.src = images[current];
  counter.textContent = `${current + 1}/${images.length}`;
}

update();
