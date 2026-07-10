const names = [
    "Anne",
    "Bert",
    "Chris",
    "Dan",
    "Eric",
    "Fiona"
];

const para = document.querySelector("p");

function chooseName() {

    const randomIndex = Math.floor(Math.random() * names.length);

    para.textContent = names[randomIndex];
}

chooseName();