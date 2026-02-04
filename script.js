const dice1 = document.getElementById("dice1")
const dice2 = document.getElementById("dice2")
const rotation = [
{x : 0, y : 0},
{x : 180, y : 0},
{x : 0, y : -90},
{x : 0, y : 90},
{x : 90, y : 0},
{x : -90, y : 0}
];

dice1.addEventListener("click", ()=>{
    const roll = Math.floor(Math.random()* 6);
    const spinx = Math.floor(Math.random() * -360);
    const spiny = Math.floor(Math.random() * 360);

    dice1.style.transform = `
    rotateX(${spinx + rotation[roll].x}deg)
    rotateY(${spiny + rotation[roll].y}deg)
    `;
});

dice2.addEventListener("click", ()=>{
    const roll = Math.floor(Math.random()* 6);
    const spinx = Math.floor(Math.random() * -360);
    const spiny = Math.floor(Math.random() * 360);

    dice2.style.transform = `
    rotateX(${spinx + rotation[roll].x}deg)
    rotateY(${spiny + rotation[roll].y}deg)
    `;
});