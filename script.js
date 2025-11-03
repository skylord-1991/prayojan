document.getElementById("calcBtn").addEventListener("click", () => {
  const date1 = new Date(document.getElementById("date1").value);
  const date2 = new Date(document.getElementById("date2").value);

  if (!date1 || !date2 || isNaN(date1) || isNaN(date2)) {
    document.getElementById("result").textContent = "Please select both dates.";
    return;
  }

  const diffTime = Math.abs(date2 - date1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  document.getElementById("result").textContent = `Difference: ${diffDays} days`;
});
