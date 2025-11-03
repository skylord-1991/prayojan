export function renderDateDiff(container) {
  container.innerHTML = `
    <h2>Date Difference Calculator</h2>
    <input type="date" id="date1"> to 
    <input type="date" id="date2">
    <button id="calcBtn">Calculate</button>
    <p id="result"></p>
  `;

  document.getElementById("calcBtn").addEventListener("click", () => {
    const d1 = new Date(document.getElementById("date1").value);
    const d2 = new Date(document.getElementById("date2").value);

    if (isNaN(d1) || isNaN(d2)) {
      document.getElementById("result").textContent = "Please select both dates.";
      return;
    }

    const diff = Math.abs(d2 - d1);
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    document.getElementById("result").textContent = `Difference: ${days} days`;
  });
}
