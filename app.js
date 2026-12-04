// Egyetemi típusok (régi oldalakhoz)
const ALL_TYPES = ["Zárthelyi", "Pót-ZH", "Aláíráspótló ZH", "Feladatgyűjtemény", "AI-generált"];

// Érettségi szűrőlisták
const ALL_CURRICULUMS = ["2005-2016", "2017-2023", "2024-"];
const ALL_SEASONS = ["május", "október", "próba"];

let CURRENT_PROBLEMS = [];
let isErettsegi = false;

// Kiválasztott szűrők
let selectedTypes = new Set();        // Egyetemi
let selectedCurriculums = new Set();  // Érettségi követelményrendszer
let selectedSeasons = new Set();      // Érettségi időszak

let currentMode = "list";
let currentRandomId = null;

// Inkrementális rendereléshez (batching)
const BATCH_SIZE = 15;
let currentRenderedList = [];
let renderedCount = 0;
let sentinelObserver = null;

const KATEX_OPTIONS = {
    delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
    ],
    throwOnError: false
};

// Csak a látható feladatok szövegét rendereli (a zárt megoldásokat még nem!)
const katexCardObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        if (!card.dataset.katexDone && window.renderMathInElement) {
            const body = card.querySelector(".problem-body");
            if (body) {
                renderMathInElement(body, KATEX_OPTIONS);
            }
            card.dataset.katexDone = "true";
        }
        observer.unobserve(card);
    });
}, { rootMargin: "400px 0px" });

// Megoldás (<details>) kinyitásakor futtatja csak a KaTeX-et
document.addEventListener("toggle", (e) => {
    const details = e.target;
    if (details.open && details.classList.contains("solution-details") && !details.dataset.katexDone) {
        if (window.renderMathInElement) {
            renderMathInElement(details, KATEX_OPTIONS);
        }
        details.dataset.katexDone = "true";
    }
}, true);

function init() {
    const topic = document.body.dataset.topic;
    isErettsegi = document.body.dataset.system === "erettsegi";
    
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

function getCurriculum(p) {
    if (p.curriculum) return p.curriculum;
    const y = Number(p.year);
    if (y <= 2016) return "2005-2016";
    if (y <= 2023) return "2017-2023";
    return "2024-";
}

function buildChipGroup(containerId, items, selectedSet, countFn) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";

    items.forEach(item => {
        const count = countFn(item);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip" + (selectedSet.has(item) ? " active" : "") + (count === 0 ? " disabled" : "");
        btn.textContent = `${item} (${count})`;
        btn.onclick = () => {
            if (selectedSet.has(item)) selectedSet.delete(item);
            else selectedSet.add(item);
            renderChips();
            applyFilters();
        };
        container.appendChild(btn);
    });
}

function renderChips() {
    if (isErettsegi) {
        buildChipGroup(
            "filter-curriculums",
            ALL_CURRICULUMS,
            selectedCurriculums,
            c => CURRENT_PROBLEMS.filter(p => getCurriculum(p) === c).length
        );
        buildChipGroup(
            "filter-seasons",
            ALL_SEASONS,
            selectedSeasons,
            s => CURRENT_PROBLEMS.filter(p => p.season === s).length
        );
    } else {
        buildChipGroup(
            "filter-types",
            ALL_TYPES,
            selectedTypes,
            type => CURRENT_PROBLEMS.filter(p => p.type === type).length
        );
    }
}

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
    if (isErettsegi) {
        const onlyPart1 = document.getElementById("chk-part-1")?.checked || false;
        const onlyPart2 = document.getElementById("chk-part-2")?.checked || false;

        return CURRENT_PROBLEMS.filter(p => {
            if (selectedCurriculums.size > 0 && !selectedCurriculums.has(getCurriculum(p))) return false;
            if (selectedSeasons.size > 0 && !selectedSeasons.has(p.season)) return false;
            if (onlyPart1 !== onlyPart2) {
                if (onlyPart1 && p.part !== "I") return false;
                if (onlyPart2 && p.part !== "II") return false;
            }
            return true;
        });
    } else {
        const hideImsc = document.getElementById("chk-hide-imsc")?.checked || false;
        const onlyImsc = document.getElementById("chk-only-imsc")?.checked || false;

        return CURRENT_PROBLEMS.filter(p => {
            if (hideImsc && p.imsc) return false;
            if (onlyImsc && !p.imsc) return false;
            if (selectedTypes.size > 0 && !selectedTypes.has(p.type)) return false;
            return true;
        });
    }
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
    selectedCurriculums.clear();
    selectedSeasons.clear();

    ["chk-hide-imsc", "chk-only-imsc", "chk-part-1", "chk-part-2"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.checked = false;
    });

    currentMode = "list";
    document.getElementById("btn-list-mode").classList.add("btn-active");
    document.getElementById("btn-random-mode").classList.remove("btn-active");
    renderChips();
    applyFilters();
}

function createProblemCardHtml(p) {
    let badgesHtml = `<span class="badge">${p.year}</span>`;
    if (isErettsegi) {
        badgesHtml += `<span class="badge">${getCurriculum(p)}</span>`;
        if (p.season) badgesHtml += `<span class="badge">${p.season}</span>`;
        if (p.part) badgesHtml += `<span class="badge">${p.part}. rész</span>`;
    } else {
        if (p.type) badgesHtml += `<span class="badge">${p.type}</span>`;
        if (p.imsc) badgesHtml += `<span class="badge badge-imsc">IMSC</span>`;
    }

    const pointsText = typeof p.points === "number" ? `${p.points} pont` : (p.points || "");
    const imageHtml = p.image
        ? `<div style="margin: 12px 0; text-align: center;"><img src="${p.image}" alt="Feladat ábra" loading="lazy" style="max-width: 100%; border-radius: 6px;"></div>`
        : "";

    return `
        <article class="problem-card">
            <div class="problem-header">
                <div class="problem-meta">
                    ${badgesHtml}
                    <span class="problem-title">${p.title}</span>
                </div>
                <span class="problem-points">${pointsText}</span>
            </div>
            <div class="problem-body">
                ${p.statementHtml}
                ${imageHtml}
            </div>
            ${p.solutionHtml ? `
            <div class="solution-wrapper">
                <details class="solution-details">
                    <summary>Megoldás megtekintése</summary>
                    <div class="solution-content">
                        ${p.solutionHtml}
                    </div>
                </details>
            </div>` : ""}
        </article>
    `;
}

function appendNextBatch() {
    const container = document.getElementById("problems-container");
    const oldSentinel = document.getElementById("scroll-sentinel");
    if (oldSentinel) oldSentinel.remove();

    const nextItems = currentRenderedList.slice(renderedCount, renderedCount + BATCH_SIZE);
    if (nextItems.length === 0) return;

    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = nextItems.map(createProblemCardHtml).join("");

    const fragment = document.createDocumentFragment();
    while (tempDiv.firstElementChild) {
        const card = tempDiv.firstElementChild;
        katexCardObserver.observe(card);
        fragment.appendChild(card);
    }

    container.appendChild(fragment);
    renderedCount += nextItems.length;

    // Ha maradt még betöltendő feladat, teszünk egy őrszemet a lista aljára
    if (renderedCount < currentRenderedList.length) {
        const sentinel = document.createElement("div");
        sentinel.id = "scroll-sentinel";
        sentinel.style.height = "20px";
        container.appendChild(sentinel);
        sentinelObserver.observe(sentinel);
    }
}

function renderProblems(list) {
    const container = document.getElementById("problems-container");
    if (sentinelObserver) sentinelObserver.disconnect();

    currentRenderedList = list;
    renderedCount = 0;
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = `<div class="empty-state">Nincs a beállított szűrőknek megfelelő feladat.</div>`;
        return;
    }

    sentinelObserver = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
            appendNextBatch();
        }
    }, { rootMargin: "500px 0px" });

    appendNextBatch();
}

document.addEventListener("DOMContentLoaded", init);