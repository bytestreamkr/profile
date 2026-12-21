const frames = ['│', '╱', '―', '╲']; 

let index = 0;
const spinnerElement = document.getElementById('loading_spinner');

setInterval(() => {
	spinnerElement.textContent = frames[index];
	index = (index + 1) % frames.length;
}, 100);