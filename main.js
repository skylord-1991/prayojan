import { renderDateDiff } from "./tools/date-diff.js";
import { loadArticlesList } from "./articles/articleLoader.js";

const content = document.getElementById("content");

document.getElementById("navTools").addEventListener("click", () => {
  showTools();
});

document.getElementById("navArticles").addEventListener("click", () => {
  loadArticlesList(content);
});

function showTools() {
  content.innerHTML = `
    <h2>Tools</h2>
    <button id="openDateTool">Date Difference Calculator</button>
  `;
  document.getElementById("openDateTool").addEventListener("click", () => {
    renderDateDiff(content);
  });
}

// default section
showTools();
