const ALL_TYPES = ["Zárthelyi", "Pót-ZH", "Aláíráspótló ZH", "Feladatgyűjtemény", "AI-generált"];

let CURRENT_PROBLEMS = [];
let selectedTypes = new Set();
let currentMode = "list";
let currentRandomId = null;

function init() {
    const topic = document.body.dataset.topic;
    
    if (typeof TOPIC_PROBLEMS !== "undefined" && topic && TOPIC_PROBLEMS[topic]) {
        CURRENT_PROBLEMS = TOPIC_PROBLEMS[topic];
    } else {
        CURRENT_PROBLEMS = [];
        console.warn("Nem található feladatlista ehhez a témakörhöz:", topic);
    }

    document.getElementById("total-count").textContent = CURRENT_PROBLEMS.length;
    renderChips();
    applyFilters();
}

function renderChips() {
    const typeContainer = document.getElementById("filter-types");
    typeContainer.innerHTML = "";
    ALL_TYPES.forEach(type => {
        const count = CURRENT_PROBLEMS.filter(p => p.type === type).length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip" + (selectedTypes.has(type) ? " active" : "") + (count === 0 ? " disabled" : "");
        btn.textContent = `${type} (${count})`;
        btn.onclick = () => {
            if (selectedTypes.has(type)) selectedTypes.delete(type);
            else selectedTypes.add(type);
            renderChips();
            applyFilters();
        };
        typeContainer.appendChild(btn);
    });
}

// Gondoskodik róla, hogy a két IMSC szűrő ne lehessen egyszerre aktív
function toggleImscFilter(source) {
    const chkHide = document.getElementById("chk-hide-imsc");
    const chkOnly = document.getElementById("chk-only-imsc");

    if (source === "hide" && chkHide.checked && chkOnly) {
        chkOnly.checked = false;
    } else if (source === "only" && chkOnly.checked && chkHide) {
        chkHide.checked = false;
    }

    applyFilters();
}

function getFilteredProblems() {
    const hideImsc = document.getElementById("chk-hide-imsc")?.checked || false;
    const onlyImsc = document.getElementById("chk-only-imsc")?.checked || false;

    return CURRENT_PROBLEMS.filter(p => {
        if (hideImsc && p.imsc) return false;
        if (onlyImsc && !p.imsc) return false;
        if (selectedTypes.size > 0 && !selectedTypes.has(p.type)) return false;
        return true;
    });
}

function setMode(mode) {
    currentMode = mode;
    const btnList = document.getElementById("btn-list-mode");
    const btnRand = document.getElementById("btn-random-mode");

    if (mode === "list") {
        btnList.classList.add("btn-active");
        btnRand.classList.remove("btn-active");
        applyFilters();
    } else {
        btnRand.classList.add("btn-active");
        btnList.classList.remove("btn-active");
        pickRandom();
    }
}

function pickRandom() {
    currentMode = "random";
    document.getElementById("btn-random-mode").classList.add("btn-active");
    document.getElementById("btn-list-mode").classList.remove("btn-active");

    const pool = getFilteredProblems();
    document.getElementById("visible-count").textContent = pool.length;

    if (pool.length === 0) {
        currentRandomId = null;
        renderProblems([]);
        return;
    }

    let chosen = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && chosen.id === currentRandomId) {
        chosen = pool[(pool.indexOf(chosen) + 1) % pool.length];
    }
    currentRandomId = chosen.id;
    renderProblems([chosen]);
}

function applyFilters() {
    const filtered = getFilteredProblems();
    document.getElementById("visible-count").textContent = filtered.length;

    if (currentMode === "list") {
        renderProblems(filtered);
    } else {
        if (!filtered.some(p => p.id === currentRandomId)) {
            pickRandom();
        } else {
            const current = filtered.find(p => p.id === currentRandomId);
            renderProblems([current]);
        }
    }
}

function resetFilters() {
    selectedTypes.clear();
    const chkHide = document.getElementById("chk-hide-imsc");
    const chkOnly = document.getElementById("chk-only-imsc");
    if (chkHide) chkHide.checked = false;
    if (chkOnly) chkOnly.checked = false;

    currentMode = "list";
    document.getElementById("btn-list-mode").classList.add("btn-active");
    document.getElementById("btn-random-mode").classList.remove("btn-active");
    renderChips();
    applyFilters();
}

function renderProblems(list) {
    const container = document.getElementById("problems-container");
    if (list.length === 0) {
        container.innerHTML = `<div class="empty-state">Nincs a beállított szűrőknek megfelelő feladat.</div>`;
        return;
    }

    container.innerHTML = list.map(p => `
        <article class="problem-card">
            <div class="problem-header">
                <div class="problem-meta">
                    <span class="badge">${p.year}</span>
                    <span class="badge">${p.type}</span>
                    ${p.imsc ? '<span class="badge badge-imsc">IMSC</span>' : ''}
                    <span class="problem-title">${p.title}</span>
                </div>
                <span class="problem-points">${p.points}</span>
            </div>
            <div class="problem-body">
                ${p.statementHtml}
            </div>
            <div class="solution-wrapper">
                <details class="solution-details">
                    <summary>Megoldás megtekintése</summary>
                    <div class="solution-content">
                        ${p.solutionHtml}
                    </div>
                </details>
            </div>
        </article>
    `).join("");

    if (window.renderMathInElement) {
        renderMathInElement(container, {
            delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "$", right: "$", display: false }
            ],
            throwOnError: false
        });
    }
}

document.addEventListener("DOMContentLoaded", init);