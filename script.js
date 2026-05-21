// 10x10 Grid
let container = document.querySelector('#grid-container');
container.style.display = 'flex';
container.style.flexWrap = 'wrap';
container.style.maxWidth = '600px';
container.style.width = '100%';
container.style.marginTop = '20px';
container.style.border = '1px solid red';

let frag = document.createDocumentFragment();
for (let i = 1; i <= 100; i++) {
	let divEl = document.createElement('div');
	divEl.classList = 'box';
	divEl.textContent = i;
	frag.appendChild(divEl);
}
container.appendChild(frag);

// Guessing Game
let num = Math.floor(Math.random() * 100);
if (num <= 0) num++;
if (num > 100) num--;

let guessesLeft = 9;
let won = false;

do {
	let guess = prompt('Guess the number:');

	if (guess > num) {
		let highBoxes = document.querySelectorAll(
			`#grid-container div:nth-Child(n + ${guess})`,
		);
		highBoxes.forEach((box) => (box.style.backgroundColor = 'red'));

		alert('Guess is too high');
	} else if (guess < num) {
		let lowBoxes = document.querySelectorAll(
			`#grid-container div:nth-Child(-n + ${guess})`,
		);
		lowBoxes.forEach((box) => (box.style.backgroundColor = 'red'));

		alert('Guess is too low');
	} else {
		document.querySelector(
			`#grid-container div:nth-Child(${guess})`,
		).style.backgroundColor = 'lightgreen';

		alert('You got it right!');
		won = true;
		break;
	}

	guessesLeft--;
} while (guessesLeft >= 0);

let subTitle = document.createElement('h2');
subTitle.textContent = `You ${won ? 'had' : 'have'} ${won ? guessesLeft : '0'} guess(es) left! The number was ${num}!`;
document.querySelector('h1').after(subTitle);
