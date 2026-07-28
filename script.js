const servingsCount = document.getElementById('servings-count');
const increaseBtn = document.getElementById('increase-btn');
const decreaseBtn = document.getElementById('decrease-btn');

let count = 2;

increaseBtn.addEventListener('click', () => {
    count++;
    servingsCount.textContent = count;
});

decreaseBtn.addEventListener('click', () => {
    if (count > 1) {
        count--;
        servingsCount.textContent = count;
    }
});