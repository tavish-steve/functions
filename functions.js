// 1. Student Grading System
function getGrade(score) {
    if (score >= 80 && score <= 100) return 'A';
    else if (score >= 70 && score <= 79) return 'B';
    else if (score >= 60 && score <= 69) return 'C';
    else if (score >= 50 && score <= 59) return 'D';
    else if (score >= 0 && score < 50) return 'F';
    else return 'Invalid score';
}

console.log('Grade:', getGrade(prompt('Enter score (0-100):')));

// 2. Password Strength Checker
function checkPasswordStrength(password) {
    return password.length >= 8 ? 'Strong' : 'Weak';
}
console.log('Password Strength:', checkPasswordStrength(prompt('Enter password:')));

// 3. Reverse Number
function reverseNumber(num) {
    return parseInt(num.toString().split('').reverse().join(''));
}
console.log('Reversed Number:', reverseNumber(prompt('Enter a number:')));

// 4. Average of 4 Numbers
function averageOf4Numbers(a, b, c, d) {
    return (a + b + c + d) / 4;
}



let nums = prompt('Enter 4 numbers (comma separated):').split(',');
console.log('Average:', averageOf4Numbers(parseInt(nums[0]), parseInt(nums[1]), parseInt(nums[2]), parseInt(nums[3])));
