const quotes = [
     "Stay positive and keep moving forward!",
    "Small steps lead to big achievements!",
    "Don't be afraid to fail!",
    "Be stronger than your excuses!",
    "Work hard in silence, let success make the noise!",
    "Make yourself proud!",
    "Great things take time!",
    "Learn from yesterday, live for today!",
    "Believe you can and you're halfway there!",
    "Difficult roads often lead to beautiful destinations!",
    "Focus on progress, not perfection!",
    "Your future is created by what you do today!"
];

const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click',()=> {
    const index = Math.floor(Math.random()*12);
    quote.textContent = quotes[index];
})