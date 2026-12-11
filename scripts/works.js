"use strict";

if (typeof window.List === "function") {
    const catalog = new window.List("works-catalog", {
        valueNames: ["work-title", "work-opus", "work-genre"]
    });
    const search = document.querySelector("#work-query");
    const status = document.querySelector("#catalog-status");

    search.addEventListener("input", () => {
        const query = search.value.trim();
        const matches = catalog.search(query);
        if (!query) {
            status.textContent = "";
            return;
        }

        status.textContent = matches.length
            ? `Найдено: ${matches.length} из ${catalog.size()}`
            : "Произведения не найдены.";
    });

    document.querySelector("#catalog-search").hidden = false;
}
