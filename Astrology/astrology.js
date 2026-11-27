
const zodiacSigns = [
    { name: "Capricorn", sign: "♑", start: [12, 22], end: [1, 19] },
    { name: "Aquarius", sign: "♒", start: [1, 20], end: [2, 18] },
    { name: "Pisces", sign: "♓", start: [2, 19], end: [3, 20] },
    { name: "Aries", sign: "♈", start: [3, 21], end: [4, 19] },
    { name: "Taurus", sign: "♉", start: [4, 20], end: [5, 20] },
    { name: "Gemini", sign: "♊", start: [5, 21], end: [6, 20] },
    { name: "Cancer", sign: "♋", start: [6, 21], end: [7, 22] },
    { name: "Leo", sign: "♌", start: [7, 23], end: [8, 22] },
    { name: "Virgo", sign: "♍", start: [8, 23], end: [9, 22] },
    { name: "Libra", sign: "♎", start: [9, 23], end: [10, 22] },
    { name: "Scorpio", sign: "♏", start: [10, 23], end: [11, 21] },
    { name: "Sagittarius", sign: "♐", start: [11, 22], end: [12, 21] }
];

const compliments = [
    "You are amazing! ✨",
    "You are beautiful! ❤️",
    "You are intelligent! 🧠",
    "You are strong! 💪",
    "You are special! 🌟",
    "You are talented! 🎨",
    "You are hardworking! 👏",
    "You are kind-hearted! 💖",
    "You are wonderful! 🌸",
    "You are confident! 😊",
    "You are unique! 🌈",
    "You are inspiring! 🌻",
    "You are positive! ☀️",
    "You are creative! 🎯",
    "You are fearless! 🦁",
    "You are brilliant! 💡",
    "You are a star! ⭐",
    "You are precious! 💎",
    "You are thoughtful! 🌷",
    "You are courageous! 🦋",
    "You are awesome! 🎉",
    "You have a beautiful smile! 😍",
    "You make people happy! 💕",
    "You are full of energy! ⚡",
    "You are a quick learner! 📚",
    "You deserve happiness! 🌺",
    "You are full of potential! 🚀",
    "You are a blessing! 🙏",
    "You are extraordinary! 🌟",
    "Keep shining every day! ✨",
    "Believe in yourself! ❤️"
];
const victimCardCompliments = [
    "You are my favorite person! ❤️",
    "Your smile makes my day! 😊",
    "You make my world beautiful! 🌎",
    "You are my sunshine! ☀️",
    "You are truly special! 💖",
    "Your kindness is beautiful! 🌸",
    "You make everything better! 🥰",
    "You are my happiness! 💕",
    "Your heart is full of love! ❤️",
    "You are one in a million! 🌟",
    "You make me smile every day! 😍",
    "You are absolutely adorable! 🧸",
    "You are my sweetest thought! 💭",
    "Your presence is magical! ✨",
    "You deserve all the love! 💝",
    "You are beautiful inside and out! 🌹",
    "You make life more wonderful! 🌈",
    "You are my favorite hello! 💌",
    "You are a gift in my life! 🎁",
    "You are simply unforgettable! 💗"
];
const recommendations = [
    "Believe in yourself and your abilities! ✨",
    "Start your day with positive thoughts.",
    "Take time to enjoy the little things.",
    "Focus on your personal growth.",
    "Stay patient; good things take time.",
    "Never stop learning new things.",
    "Trust your decisions.",
    "Spend time with people who support you.",
    "Take care of your health.",
    "Follow your dreams fearlessly.",
    "Be kind to everyone.",
    "Learn from your past mistakes.",
    "Stay away from negative thoughts.",
    "Make time for your hobbies.",
    "Celebrate your small achievements.",
    "Keep your goals clear.",
    "Practice gratitude every day.",
    "Be confident in yourself.",
    "Don't compare your journey with others.",
    "Work hard for your dreams.",
    "Maintain a healthy daily routine.",
    "Keep smiling and stay positive.",
    "Try something new today.",
    "Respect yourself and others.",
    "Stay calm during difficult situations.",
    "Improve your communication skills.",
    "Believe that you can achieve success.",
    "Make every day meaningful.",
    "Never give up on your goals.",
    "Your future depends on today's actions."
];
const predictions = [
    "A new opportunity may come your way! 🌟",
    "You may experience a positive change.",
    "Your hard work may bring good results.",
    "A new friendship could bring happiness.",
    "This is a good time to learn something new.",
    "You may discover a new talent.",
    "A happy moment may surprise you.",
    "Your confidence may help you achieve your goals.",
    "You may receive encouraging news.",
    "A new experience could teach you something valuable.",
    "Your patience may bring positive results.",
    "You may find new inspiration.",
    "An exciting opportunity could be ahead.",
    "You may reconnect with an old friend.",
    "Your efforts may open new doors.",
    "A peaceful moment may refresh your mind.",
    "You may make progress toward your dreams.",
    "A creative idea could bring success.",
    "Your positive attitude may inspire others.",
    "Beautiful possibilities are waiting ahead! ✨"
];

const form = document.getElementById("astroform");

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name  = document.getElementById('name').value;
    const surname  = document.getElementById('surname').value;
    const day  =parseInt( document.getElementById('day').value);
    const month  = parseInt(document.getElementById('month').value);
    const year  = parseInt(document.getElementById('year').value);

const text = `Hi ${name} ${surname} Your Zordic sign is ${zodiacSigns[month-1]}. 
${compliments[day-1]}. ${victimCardCompliments[year%20]}.${recommendations[(day*month)%30]}. ${predictions[(name.length*surname.length)%20]}`;

document.getElementById('result').textContent = text;
});