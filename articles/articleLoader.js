export async function loadArticlesList(container) {
  container.innerHTML = `
    <h2>Articles</h2>
    <button id="openArticle">Read: Why Prayojan?</button>
  `;

  document.getElementById("openArticle").addEventListener("click", async () => {
    let response, text;

    try {
      // First, try to fetch from /articles/article1 (works locally via Node)
      response = await fetch("/articles/article1");
      if (!response.ok) throw new Error("fallback");
      text = await response.text();
    } catch {
      // If it fails (on GitHub Pages), fetch the static .md file
      response = await fetch("./articles/article1.md");
      text = await response.text();
      // Convert markdown manually to HTML
      text = text
        .replace(/^# (.*$)/gim, "<h3>$1</h3>")
        .replace(/\n/g, "<br>");
    }

    container.innerHTML = `<div>${text}</div>`;
  });
}
