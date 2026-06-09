const dataset = [
    { title: "Introduction to jQuery", category: "Tech", description: "Learn how to simplify DOM manipulation and event handling using jQuery core functions." },
    { title: "Advanced CSS Layouts", category: "Design", description: "Master Flexbox and CSS Grid layouts to build responsive and modern web interfaces." },
    { title: "SEO Fundamentals", category: "Marketing", description: "Boost your web application visibility on major search engines using on-page strategies." },
    { title: "Building Rest APIs", category: "Tech", description: "A comprehensive backend guide to handling JSON arrays and application logic securely." },
    { title: "UI/UX Prototyping Tools", category: "Design", description: "An evaluation of high-fidelity prototyping systems for web and native application views." },
    { title: "Content Strategy Essentials", category: "Marketing", description: "How to target technical and specific market audiences through keyword-rich articles." }
];

$(document).ready(function() {
    if ($("#resultsSection").length) {
        renderResults(dataset, "");

        $("#searchBtn").on("click", function() {
            executeSearch();
        });

        $("#searchInput, #categoryFilter").on("input change", function() {
            executeSearch();
        });
    } 
    
    if ($("#summaryContainer").length) {
        loadSummaryPage();
    }
});

function executeSearch() {
    const query = $("#searchInput").val().trim().toLowerCase();
    const selectedCategory = $("#categoryFilter").val();

    const filteredData = dataset.filter(item => {
        const matchesQuery = item.title.toLowerCase().includes(query) || 
                             item.description.toLowerCase().includes(query);
        const matchesCategory = (selectedCategory === "all") || (item.category === selectedCategory);
        
        return matchesQuery && matchesCategory;
    });

    renderResults(filteredData, query);

    localStorage.setItem("lastSearchQuery", query);
    localStorage.setItem("lastCategory", selectedCategory);
    localStorage.setItem("filteredCount", filteredData.length);
    localStorage.setItem("serializedData", JSON.stringify(filteredData));
}

function renderResults(items, highlightQuery) {
    const container = $("#resultsSection");
    container.empty(); 

    if (items.length === 0) {
        container.append(`<div class="no-matches">No matches match your criteria. Try adjusting filters or your keyword query.</div>`);
        return;
    }

    items.forEach(item => {
        let titleText = item.title;
        let descText = item.description;

        if (highlightQuery !== "") {
            const regex = new RegExp(`(${escapeRegExp(highlightQuery)})`, "gi");
            titleText = titleText.replace(regex, `<span class="highlight">$1</span>`);
            descText = descText.replace(regex, `<span class="highlight">$1</span>`);
        }

        const cardHTML = `
            <div class="result-card">
                <h3>${titleText}</h3>
                <p>${descText}</p>
                <span class="category-tag">${item.category}</span>
            </div>
        `;
        container.append(cardHTML);
    });

    if ($("#goToSummary").length === 0 && $("#resultsSection").children('.no-matches').length === 0) {
        $(".container").append(`<button id="goToSummary" style="margin-top:20px; background-color:#10b981;" onclick="window.location.href='results.html'">View Export Summary</button>`);
    }
}

function loadSummaryPage() {
    const query = localStorage.getItem("lastSearchQuery") || "None";
    const category = localStorage.getItem("lastCategory") || "All";
    const totalMatches = localStorage.getItem("filteredCount") || "0";
    const dataItems = JSON.parse(localStorage.getItem("serializedData")) || [];

    $("#searchSummary").html(`Searched Keyword: <span>"${query}"</span> | Target Filter Category: <span>${category}</span>`);
    $("#matchCount").text(totalMatches);

    const viewContainer = $("#summaryResultsDisplay");
    if (dataItems.length === 0) {
        viewContainer.append("<p class='no-matches'>No target data items matching tracking indexes found.</p>");
    } else {
        dataItems.forEach(item => {
            viewContainer.append(`
                <div class="result-card" style="border-left-color: #10b981;">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <span class="category-tag" style="background-color:#10b981;">${item.category}</span>
                </div>
            `);
        });
    }
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
