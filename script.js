
const animated = document.querySelectorAll("[data-animate]");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

animated.forEach(el => observer.observe(el));


// Fake AI Resume Analysis
const analyzeBtn = document.getElementById("analyzeBtn");
const resultBox = document.getElementById("resultBox");

analyzeBtn.addEventListener("click", () => {
  resultBox.innerText = "Analyzing with AI...";
  
  setTimeout(() => {
    const score = Math.floor(Math.random() * 30) + 70;
    resultBox.innerText = `✅ Resume Score: ${score}/100 – Strong ATS compatibility`;
  }, 1200);
});
