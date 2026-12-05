// ==========================================
// GALAXY STUDY — Interacción del frontend
// ==========================================

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/** Crea un elemento con clase y texto (siempre como texto, nunca HTML). */
function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function formatMinutes(total) {
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    if (!hours) return `${minutes} min`;
    return minutes ? `${hours} h ${minutes} min` : `${hours} h`;
}

// ---------- Fondo de estrellas ----------

function initStars() {
    const canvas = $("#stars");
    const ctx = canvas.getContext("2d");
    let stars = [];

    function resize() {
        const ratio = window.devicePixelRatio || 1;
        canvas.width = innerWidth * ratio;
        canvas.height = innerHeight * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        const count = Math.round((innerWidth * innerHeight) / 16000);
        stars = Array.from({ length: count }, () => ({
            x: Math.random() * innerWidth,
            y: Math.random() * innerHeight,
            r: Math.random() * 1.1 + 0.3,
            alpha: Math.random() * 0.5 + 0.15,
            speed: Math.random() * 0.012 + 0.003,
            phase: Math.random() * Math.PI * 2,
            hue: Math.random() < 0.7 ? "196, 181, 253" : "125, 211, 252"
        }));
    }

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function draw(time = 0) {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        for (const star of stars) {
            const twinkle = reduceMotion ? 1 : 0.6 + 0.4 * Math.sin(time * star.speed * 0.06 + star.phase);
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${star.hue}, ${star.alpha * twinkle})`;
            ctx.fill();
        }
        if (!reduceMotion) requestAnimationFrame(draw);
    }

    resize();
    addEventListener("resize", () => {
        resize();
        if (reduceMotion) draw();
    });
    draw();
}

// ---------- Navegación activa ----------

function initNav() {
    const links = $$(".nav__link[data-section]");
    const sections = links.map((link) => $(`#${link.dataset.section}`));

    const observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                links.forEach((link) =>
                    link.classList.toggle("is-active", link.dataset.section === entry.target.id)
                );
            }
        },
        { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => section && observer.observe(section));
}

// ---------- Formulario ----------

function initForm() {
    const form = $("#study-form");
    const content = $("#content");
    const contentField = content.closest(".field");
    const charCount = $("#char-count");
    const time = $("#time");
    const timeOutput = $("#time-output");
    const errorBox = $("#form-error");
    const submit = $("#submit-btn");
    const submitLabel = $(".btn__label", submit);

    function updateCount() {
        const length = content.value.trim().length;
        charCount.textContent = `${length.toLocaleString("es-ES")} / 30.000`;
        if (length >= 50) contentField.classList.remove("is-invalid");
    }

    function updateTime() {
        const value = Number(time.value);
        timeOutput.textContent = formatMinutes(value);
        const fill = ((value - time.min) / (time.max - time.min)) * 100;
        time.style.setProperty("--fill", `${fill}%`);
    }

    function showError(message) {
        errorBox.textContent = message;
        errorBox.hidden = false;
    }

    function setLoading(loading) {
        submit.classList.toggle("is-loading", loading);
        submit.disabled = loading;
        submitLabel.textContent = loading ? "Generando tu universo..." : "Generar material";
    }

    content.addEventListener("input", updateCount);
    time.addEventListener("input", updateTime);
    updateCount();
    updateTime();

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        errorBox.hidden = true;

        const text = content.value.trim();
        if (text.length < 50) {
            contentField.classList.add("is-invalid");
            showError("Tus apuntes deben tener al menos 50 caracteres.");
            content.focus();
            return;
        }

        const payload = {
            content: text,
            subject: $("#subject").value.trim() || null,
            study_time_minutes: Number(time.value),
            difficulty: $("input[name='difficulty']:checked", form).value
        };

        setLoading(true);

        try {
            const response = await fetch("/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await response.json().catch(() => null);

            if (!response.ok) {
                const detail = data?.detail;
                const message = Array.isArray(detail)
                    ? detail.map((item) => item.msg).join(" · ")
                    : detail || `Error inesperado (HTTP ${response.status}).`;
                throw new Error(message);
            }

            renderResults(data);
        } catch (error) {
            showError(
                error instanceof TypeError
                    ? "No se pudo conectar con el servidor. Verifica que la API esté en ejecución."
                    : error.message
            );
        } finally {
            setLoading(false);
        }
    });
}

// ---------- Resultados ----------

function renderResults(data) {
    $("#summary").textContent = data.summary;

    // Preguntas
    const questions = $("#questions");
    questions.replaceChildren(
        ...data.questions.map((item, index) => {
            const details = el("details", "qa");
            const summary = el("summary");
            summary.append(el("span", "qa__num", String(index + 1).padStart(2, "0")), el("span", "", item.question));
            details.append(summary, el("p", "", item.answer));
            if (index === 0) details.open = true;
            return details;
        })
    );

    // Rutina
    $("#routine-title").textContent = data.routine.title;
    $("#routine-total").textContent = formatMinutes(data.routine.total_minutes);
    $("#routine").replaceChildren(
        ...data.routine.blocks.map((block) => {
            const li = el("li");
            const head = el("div", "timeline__head");
            head.append(el("h4", "", block.title), el("span", "timeline__time", formatMinutes(block.duration_minutes)));
            li.append(head, el("p", "", block.activity));
            return li;
        })
    );

    // Flashcards
    $("#flashcards").replaceChildren(
        ...data.flashcards.map((card) => {
            const button = el("button", "flashcard");
            button.type = "button";
            button.setAttribute("aria-label", `Flashcard: ${card.front}. Pulsa para ver la respuesta.`);

            const inner = el("div", "flashcard__inner");
            const front = el("div", "flashcard__face flashcard__face--front");
            front.append(el("span", "flashcard__tag", `Pregunta ${card.related_question_number}`), el("p", "flashcard__text", card.front));
            const back = el("div", "flashcard__face flashcard__face--back");
            back.append(el("span", "flashcard__tag", "Respuesta"), el("p", "flashcard__text", card.back));

            inner.append(front, back);
            button.append(inner);
            button.addEventListener("click", () => button.classList.toggle("is-flipped"));
            return button;
        })
    );

    const results = $("#results");
    results.hidden = false;
    activateTab("summary");
    results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function activateTab(name) {
    $$(".tab").forEach((tab) => {
        const active = tab.dataset.tab === name;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active);
    });
    $$(".tab-panel").forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === name));
}

function initTabs() {
    $$(".tab").forEach((tab) => tab.addEventListener("click", () => activateTab(tab.dataset.tab)));
}

// ---------- Inicio ----------

// Este script se comparte entre la página principal y la documentación,
// así que cada parte se inicia solo si sus elementos existen.
const year = $("#year");
if (year) year.textContent = new Date().getFullYear();
initStars();
if ($(".nav__link[data-section]")) initNav();
if ($("#study-form")) {
    initForm();
    initTabs();
}
