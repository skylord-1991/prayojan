export async function loadArticlesList(container) {
  container.innerHTML = `
    <h2>Articles</h2>
    <button id="openArticle">Read: Why Prayojan?</button>
  `;

  document.getElementById("openArticle").addEventListener("click", async () => {
    const res = await fetch("./articles/article1.md");
    const text = await res.text();

    const html = text
      .replace(/^# (.*$)/gim, "<h3>$1</h3>")
      .replace(/\n/g, "<br>");

    container.innerHTML = `<div>${html}</div>`;
  });
}
