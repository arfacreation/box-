
let box = document.getElementById("box");
let range = document.getElementById("range");

range.addEventListener("input", function () {
  let value = +range.value; 

  if (value <= 20) {
  box.style.boxShadow = "-20px 20px 40px rgba(0, 0, 0, 0.6)";
  } else if (value <= 60) {
    box.style.boxShadow = "10px 10px 20px rgba(0, 0, 0, 0.4)";
  } else if (value <= 100) {
    box.style.boxShadow = "20px 20px 40px rgba(0, 0, 0, 0.6)";
  }
});

let rang = document.getElementById("range");
range.addEventListener("input", function () {
  let value = +rang.value; 

  if (value <= 20) {
    box.style.filter = "blur(2px)";
  } else if (value <= 60) {
    box.style.filter = "blur(6px)";
  } else if (value <= 100) {
    box.style.filter = "blur(10px)";
  }
});

let ran = document.getElementById("ran")
ran.addEventListener("input",function () {
 
  let value = ran.value
  box.style.backgroundColor = value;


})

