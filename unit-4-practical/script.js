document.getElementById("calcBtn").addEventListener("click", calculateMarks);

function calculateMarks() {
  let name = document.getElementById("name").value.trim();
  let marks = [
    Number(document.getElementById("s1").value),
    Number(document.getElementById("s2").value),
    Number(document.getElementById("s3").value),
    Number(document.getElementById("s4").value),
    Number(document.getElementById("s5").value)
  ];

  let result = document.getElementById("result");

  if (name === "") {
    result.innerHTML = "<p>Please enter the student name.</p>";
    return;
  }

  for (let i = 0; i < marks.length; i++) {
    if (isNaN(marks[i]) || marks[i] < 0 || marks[i] > 100 || document.getElementById("s" + (i + 1)).value === "") {
      result.innerHTML = "<p>Please enter valid marks between 0 and 100 for all subjects.</p>";
      return;
    }
  }

  let total = marks[0] + marks[1] + marks[2] + marks[3] + marks[4];
  let percentage = (total / 500) * 100;
  let grade = "";

  if (percentage >= 90) {
    grade = "A+";
  } else if (percentage >= 80) {
    grade = "A";
  } else if (percentage >= 70) {
    grade = "B";
  } else if (percentage >= 60) {
    grade = "C";
  } else if (percentage >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  result.innerHTML =
    "<p>Name: " + name + "</p>" +
    "<p>Total Marks: " + total + " / 500</p>" +
    "<p>Percentage: " + percentage.toFixed(2) + "%</p>" +
    "<p>Grade: " + grade + "</p>";
}
