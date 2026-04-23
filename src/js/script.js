const faqButtons = document.querySelectorAll("button#faq-button");

faqButtons.forEach((button) => {
  button.addEventListener("click", () => toggleFaq(button));
});

function toggleFaq(button) {
  const article = button.closest("article");
  const answer = article.querySelector("p");
  const icon = button.querySelector("img");

  answer.classList.toggle("hidden");

  const isExpanded = !answer.classList.contains("hidden");
  button.setAttribute("aria-expanded", isExpanded);

  if (answer.classList.contains("hidden")) {
    icon.src = "./src/assets/images/icon-plus.svg";
    icon.alt = "plus";
  } else {
    icon.src = "./src/assets/images/icon-minus.svg";
    icon.alt = "minus";
  }
}
