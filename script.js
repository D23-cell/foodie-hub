const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    const row = this.closest("tr");
    const dishName = row.cells[0].innerText;
    const price = row.cells[1].innerText;

    alert(
      "Shabaash! Aapka " + dishName + " (" + price + ") order ho gaya hai. 😋",
    );

    this.innerText = "Ordered ✅";
    this.style.background = "#bdc3c7";
    this.disabled = true;
  });
});
const searchInput = document.getElementById("menuSearch");
const tableRows = document.querySelectorAll("table tr:not(:first-child)");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toLowerCase();

  tableRows.forEach((row) => {
    const dishName = row.cells[0].innerText.toLowerCase();

    if (dishName.includes(filter)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    filterButtons.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");

    const type = this.getAttribute("data-type");

    tableRows.forEach((row) => {
      const dishType = row.cells[2].innerText.toLowerCase();

      if (type === "all") {
        row.style.display = "";
      } else if (
        type === "veg" &&
        dishType.includes("veg") &&
        !dishType.includes("non-veg")
      ) {
        row.style.display = "";
      } else if (type === "non-veg" && dishType.includes("non-veg")) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  });
});
