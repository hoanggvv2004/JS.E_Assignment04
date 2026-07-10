const names = [
    "Anne",
    "Bert",
    "Chris",
    "Dan",
    "Eric",
    "Fiona"
];

const para = document.querySelector("p");

function random(min,max){

    return Math.floor(Math.random()*(max-min))+min;

}

function chooseName(array){

    return array[random(0,array.length)];

}

para.textContent = chooseName(names);