// function tolalMarks(event){
//     let sub1 = Number(document.querySelector("#math").value)
//     let sub2 = Number(document.querySelector("#physics").value)
//     let sub3 = Number(document.querySelector("#english").value)
//     let sub4 = Number(document.querySelector("#islamiyat").value)
//     let sub5 = Number(document.querySelector("#urdu").value)
//     let sub6 = Number(document.querySelector("#biology").value)

//     let sum = sub1 + sub2 + sub3 + sub4 + sub5 + sub6
//     console.log(sum)
// }

let allInput = document.querySelectorAll("input");
let sumOfMark = document.querySelector("#obtainedMarks");
let average = document.querySelector("#percentage");
let grade = document.querySelector("#rank");

function tolalMarks(event) {
  event.preventDefault();
  let sum = 0;
  for (let i = 0; i < allInput.length; i++) {
    let inputBox = allInput[i].value;
    if (inputBox === "") {
      alert("Please enter marks in all fields");
      return;
    }
    let conToNum = Number(inputBox);
    sum += conToNum;
  }
  /*-----------Calculating total marks --------------*/

  sumOfMark.innerHTML = "Obtained Marks:  " + sum;

  /*-----------Calculating percentage --------------*/

  let calcPer = (sum / 600) * 100;
  average.innerHTML = "Percentage:  " + Math.floor(Number(calcPer));

  /*----------Calculating the Grade ---------------*/

  if (calcPer >= 1 && calcPer < 50) {
    grade.innerHTML = "Grade:  " + "Fail";
  } else if (calcPer >= 50 && calcPer < 60) {
    grade.innerHTML = "Grade:  " + "D";
  } else if (calcPer >= 60 && calcPer < 70) {
    grade.innerHTML = "Grade:  " + "C";
  } else if (calcPer >= 70 && calcPer < 80) {
    grade.innerHTML = "Grade:  " + "B";
  } else if (calcPer >= 80 && calcPer < 90) {
    grade.innerHTML = "Grade:  " + "A";
  } else {
    grade.innerHTML = "Grade:  " + "A+";
  }
}
