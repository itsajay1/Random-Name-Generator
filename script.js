/*let rand = Math.random();
let first, second, third;

if (rand < 0.33) {
  first = "Crazy";
} else if (rand < 0.66 && rand >= 0.33) {
  first = "Crunchy";
} else {
  first = "Social";
}

rand = Math.random();
if (rand < 0.33) {
  second = "Foods";
} else if (rand < 0.66 && rand >= 0.33) {
  second = "Shoes";
} else {
  second = "Garments";
}

rand = Math.random();
if (rand < 0.33) {
  third = "Hub";
} else if (rand < 0.66 && rand >= 0.33) {
  third = "Limited";
} else {
  third = "Natural";
}

console.log(`${first} ${second} ${third}`)
*/


/*
// Example for first names
const firstInput = document.getElementById('firstInput').value;
const firstArray = firstInput.split(',').map(first => first.trim()).filter(Boolean);

// Example for second names
const secondInput = document.getElementById('secondInput').value;
const secondArray = secondInput.split(',').map(second => second.trim()).filter(Boolean);

// Example for third names
const thirdInput = document.getElementById('thirdInput').value;
const thirdArray = thirdInput.split(',').map(third => third.trim()).filter(Boolean);
*/


function getRandomElement(arr) {
    return arr.length ? arr[Math.floor(Math.random() * arr.length)] : '';
}

function generateRandomName() {
    // Get input values and convert to arrays
    const firstArray = document.getElementById('firstInput').value.split(',').map(s => s.trim()).filter(Boolean);
    const secondArray = document.getElementById('secondInput').value.split(',').map(s => s.trim()).filter(Boolean);
    const thirdArray = document.getElementById('thirdInput').value.split(',').map(s => s.trim()).filter(Boolean);

    // Pick one random name from each array
    const first = getRandomElement(firstArray);
    const second = getRandomElement(secondArray);
    const third = getRandomElement(thirdArray);

    // Combine and show result
    const combinedName = `${first} ${second} ${third}`;
    document.getElementById('result').textContent = combinedName;
}

document.getElementById('generateBtn').onclick = generateRandomName;