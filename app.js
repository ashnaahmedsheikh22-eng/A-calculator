let string = "";

function checkInput(e) {
  
  if (
    (e.key >= "0" && e.key <= "9") ||
    e.key === "Backspace" ||
    e.key === "Delete" ||
    e.key === "ArrowLeft" ||
    e.key === "ArrowRight"
  ) {
    return;
  } else {
    alert("Only numbers are allowed in the calculator");
    e.preventDefault(); 
  }
}
document.getElementById("one").onclick = function () {
  string += "1";
  document.getElementById("input").value = string;
};

document.getElementById("equal").onclick = function () {
  string = eval(string);
  document.getElementById("input").value = string;
};

document.getElementById("two").onclick = function () {
  string += "2";
  document.getElementById("input").value = string;
};

document.getElementById("three").onclick = function () {
  string += "3";
  document.getElementById("input").value = string;
};

document.getElementById("four").onclick = function () {
  string += "4";
  document.getElementById("input").value = string;
};

document.getElementById("five").onclick = function () {
  string += "5";
  document.getElementById("input").value = string;
};

document.getElementById("six").onclick = function () {
  string += "6";
  document.getElementById("input").value = string;
};

document.getElementById("seven").onclick = function () {
  string += "7";
  document.getElementById("input").value = string;
};

document.getElementById("eight").onclick = function () {
  string += "8";
  document.getElementById("input").value = string;
};

document.getElementById("nine").onclick = function () {
  string += "9";
  document.getElementById("input").value = string;
};

document.getElementById("zero").onclick = function () {
  string += "0";
  document.getElementById("input").value = string;
};

document.getElementById("plus").onclick = function () {
  string += "+";
  document.getElementById("input").value = string;
};

document.getElementById("minus").onclick = function () {
  string += "-";
  document.getElementById("input").value = string;
};

document.getElementById("multiply").onclick = function () {
  string += "*";
  document.getElementById("input").value = string;
};

document.getElementById("divide").onclick = function () {
  string += "/";
  document.getElementById("input").value = string;
};

document.getElementById("dot").onclick = function () {
  string += ".";
  document.getElementById("input").value = string;
};

document.getElementById("clear").onclick = function () {
  string = "";
  document.getElementById("input").value = string;
};
