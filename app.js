// הדפסה בסיסית לטרמינל
console.log("Hello, Node.js!");

// שימוש במשתנים ופונקציות פשוטות
const developers = ["Frontend", "Backend", "Fullstack"];

console.log("אנחנו מריצים קוד מחוץ לדפדפן! הנה רשימת המפתחים:");
developers.forEach((dev, index) => {
    console.log(`${index + 1}. ${dev} Developer`);
});