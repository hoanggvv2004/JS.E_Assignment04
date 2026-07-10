const images = [
    "../images/dog1.jpg",
    "../images/dog2.jpg",
    "../images/dog3.jpg"
];

let index = 0;

const imageContainer = document.getElementById("imageContainer");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");

function renderImage() {
    imageContainer.innerHTML = `<img src="${images[index]}" alt="">`;
}

renderImage();

backBtn.addEventListener("click", function () {
    index--;

    if (index < 0) {
        index = 0;
    }

    renderImage();
});

nextBtn.addEventListener("click", function () {
    index++;

    if (index >= images.length) {
        index = images.length - 1;
    }

    renderImage();
});