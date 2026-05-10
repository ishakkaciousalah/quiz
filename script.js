let score = 0;
let answered = 0;

const correct = {
  q1: "C",
  q2: "B"
};

// Question 1
document.querySelectorAll(".question1 button").forEach(btn => {
  btn.addEventListener("click", () => {

    if (btn.innerText.includes(correct.q1)) {
      score++;
    }

    answered++;
    check();
  });
});

// Question 2
document.querySelectorAll(".question2 button").forEach(btn => {
  btn.addEventListener("click", () => {

    if (btn.innerText.includes(correct.q2)) {
      score++;
    }

    answered++;
    check();
  });
});

function check() {
  if (answered === 2) {
    alert(`Score: ${score}/2`);
  }
}