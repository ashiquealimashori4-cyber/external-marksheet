
var num1 = +prompt("Enter your Physics marks:");
var num2 = +prompt("Enter your Math marks:");
var num3 = +prompt("Enter your Chemistry marks:");
var num4 = +prompt("Enter your English marks:");
var num5 = +prompt("Enter your Biology marks:");

var obtainedMarks = num1 + num2 + num3 + num4 + num5;
var totalMarks = 420;

var percentage = (obtainedMarks / totalMarks) * 100;
var grade;

if (percentage >= 90 && percentage <= 100) {
    grade = "A+";
}
else if (percentage >= 80) {
    grade = "A";
}
else if (percentage >= 70) {
    grade = "B";
}
else if (percentage >= 60) {
    grade = "C";
}
else if (percentage >= 50) {
    grade = "D";
}
else if (percentage >= 40) {
    grade = "E";
}
else {
    grade = "Fail";
}

document.write(`
<h2>SAMEER</h2>

<table border="1" cellpadding="10" cellspacing="0">
<tr>
    <th>Subject</th>
    <th>Obtained Marks</th>
    <th>Total Marks</th>
</tr>
<tr>
    <th>Physics</th>
    <td>${num1}</td>
    <td>100</td>
</tr>
<tr>
    <th>Math</th>
    <td>${num2}</td>
    <td>75</td>
</tr>
<tr>
    <th>Chemistry</th>
    <td>${num3}</td>
    <td>75</td>
</tr>
<tr>
    <th>English</th>
    <td>${num4}</td>
    <td>85</td>
</tr>
<tr>
    <th>Biology</th>
    <td>${num5}</td>
    <td>85</td>
</tr>

<tr>
    <th>Total</th>
    <td>${obtainedMarks}</td>
    <td>${totalMarks}</td>
</tr>

<tr>
    <th colspan="3">
        Percentage: ${percentage.toFixed(2)}%
    </th>
</tr>

<tr>
    <th colspan="3">
        Grade: ${grade}
    </th>
</tr>
</table>
`);
