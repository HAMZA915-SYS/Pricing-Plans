const toggle = document.getElementById("billingToggle");
const prices = document.querySelectorAll(".price");

toggle.addEventListener("click", () => {
  const yearly = toggle.getAttribute("aria-pressed") === "true";
  toggle.setAttribute("aria-pressed", String(!yearly));

  prices.forEach(price => {
    const value = yearly
      ? price.dataset.month
      : price.dataset.year;

    price.textContent = `$${value}`;
    price.style.transform = "scale(1.1)";
    setTimeout(() => price.style.transform = "scale(1)", 200);
  });
});
