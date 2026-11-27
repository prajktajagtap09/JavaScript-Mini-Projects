
const form = document.getElementById("astroform");

const result = document.getElementById("result");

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

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const surname = document.getElementById("surname").value;

    const day = Number(document.getElementById("day").value);
    const month = Number(document.getElementById("month").value);
    const year = Number(document.getElementById("year").value);

    const dob = new Date(year, month - 1, day);

    if (
        dob.getDate() !== day ||
        dob.getMonth() !== month - 1 ||
        dob.getFullYear() !== year ||
        dob > new Date()
    ) {
        result.textContent = "Please enter a valid date of birth!";
        return;
    }

    let zodiac = zodiacSigns.find((item) => {

        const [startMonth, startDay] = item.start;
        const [endMonth, endDay] = item.end;

        const afterStart =
            month > startMonth ||
            (month === startMonth && day >= startDay);

        const beforeEnd =
            month < endMonth ||
            (month === endMonth && day <= endDay);

        if (startMonth > endMonth) {
            return afterStart || beforeEnd;
        }

        return afterStart && beforeEnd;

    });

    result.innerHTML = `
        <h2>Hello ${name} ${surname}!</h2>
        <h3>Your Zodiac Sign is:</h3>
        <h1>${zodiac.sign} ${zodiac.name}</h1>
        <p>Date of Birth: ${day}/${month}/${year}</p>
    `;

});
