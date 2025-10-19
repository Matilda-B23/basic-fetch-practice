fetch(
  "https://dan-collins-dev.github.io/dummy-data-fetching-repo/data/users.json"
)
  .then((response) => response.json())
  .then((data) => {
  const userSection = document.getElementsByClassName("UserSection")[0];
    data.forEach((employee) => {
      const employeeBox = document.createElement("div");
      employeeBox.classList.add("EmployeeBox", "hidden");
      employeeBox.dataset.years = employee.yearsEmployed;
      employeeBox.innerHTML = `
<div>${employee.firstName} ${employee.lastName}</div>
<div>${employee.companyName}</div>
<div>${employee.email}</div>
<div>${employee.yearsEmployed}</div>
`;
      userSection.appendChild(employeeBox);
    });
  });
const showAll = document.querySelector(".GetAllButton");
const underTen = document.querySelector(".UnderTen");
const reset = document.querySelector(".Reset");
showAll.addEventListener("click", () => {
  document.querySelectorAll(".EmployeeBox").forEach((box) => {
    box.classList.remove("hidden");
  });
});
underTen.addEventListener("click", () => {
  document.querySelectorAll(".EmployeeBox").forEach((box) => {
    box.classList.add("hidden");
    if (Number(box.dataset.years) < 10) {
      box.classList.remove("hidden");
    }
  });
});
reset.addEventListener("click", () => {
  document.querySelectorAll(".EmployeeBox").forEach((box) => {
    box.classList.add("hidden");
  });
});
