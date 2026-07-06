async function loadSections() {
  const targets = document.querySelectorAll("[data-section]");

  for (const target of targets) {
    const sectionPath = target.getAttribute("data-section");

    try {
      const response = await fetch(sectionPath);
      const html = await response.text();
      target.outerHTML = html;
    } catch (error) {
      target.innerHTML = "<p>Section could not be loaded.</p>";
      console.error(`Failed to load section: ${sectionPath}`, error);
    }
  }

  initializeReplyGenerator();
}

document.addEventListener("DOMContentLoaded", loadSections);
