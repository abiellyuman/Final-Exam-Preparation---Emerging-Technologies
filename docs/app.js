import {chapters67} from "./chapters-67.js";
import {chapters89} from "./chapters-89.js";
import {drawChart, labs} from "./labs.js";

const chapters = [...chapters67, ...chapters89];
const chapterStyle = {
  6: {theme: "lime", icon: "◎"},
  7: {theme: "blue", icon: "⌁"},
  8: {theme: "purple", icon: "▱"},
  9: {theme: "orange", icon: "⇄"},
};

const byId = id => document.getElementById(id);
const prefix = "emerging-tech-flight-deck:";
const allQuestions = chapters.flatMap(chapter => chapter.questions.map(question => ({...question, chapter})));

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const initialProgress = read("studied", []);
const studied = new Set(Array.isArray(initialProgress) ? initialProgress.filter(id => chapters.some(chapter => chapter.id === id)) : []);
let activeRoute = "overview";
let labIndex = 0;
let labChart;
let quiz;
let moveFocus = false;

function pdfLink(chapter, pages) {
  const path = `./sources/${encodeURIComponent(chapter.file)}`;
  return pages ? `${path}#page=${parseInt(pages, 10)}` : path;
}

function updateProgress() {
  byId("progress-count").textContent = `${studied.size} / ${chapters.length}`;
  byId("progress-bar").value = studied.size;
  byId("progress-caption").textContent = `${studied.size} of ${chapters.length} chapters marked studied`;
  const next = chapters.find(chapter => !studied.has(chapter.id));
  byId("start-link").href = next ? `#chapter-${next.id}` : "#practice";
  byId("start-link").innerHTML = `${next ? `Start Chapter ${next.id}` : "Start Exam Practice"} <span aria-hidden="true">→</span>`;

  byId("chapter-nav").innerHTML = chapters.map(({id, title}) => `
    <a href="#chapter-${id}" data-nav="chapter-${id}" ${activeRoute === `chapter-${id}` ? 'aria-current="page"' : ""}>
      <span class="nav-number" aria-label="Chapter ${id}">${String(id).padStart(2, "0")}</span>${title}
      ${studied.has(id) ? '<span class="nav-done" aria-label="Studied">✓</span>' : ""}
    </a>
  `).join("");

  byId("chapter-cards").innerHTML = chapters.map(({id, title, description, lessons}) => {
    const {theme, icon} = chapterStyle[id];
    return `<a class="chapter-card ${theme}" href="#chapter-${id}">
      <div class="card-top"><span class="chapter-icon" aria-hidden="true">${icon}</span><span class="card-tag">CHAPTER ${String(id).padStart(2, "0")}</span></div>
      <h3>${title}</h3><p>${description}</p>
      <div class="card-bottom"><span>${studied.has(id) ? "✓ Studied" : `${lessons.length} lessons`}</span><span class="card-arrow" aria-hidden="true">→</span></div>
    </a>`;
  }).join("");
}

function renderChapter(chapter) {
  const {theme} = chapterStyle[chapter.id];
  const section = byId("chapter-page");
  section.className = `page inner-page ${theme}`;
  section.innerHTML = `
    <header class="page-intro">
      <p class="eyebrow"><span></span> CHAPTER ${String(chapter.id).padStart(2, "0")}</p>
      <h1 id="chapter-heading">${chapter.title}</h1>
      <p>${chapter.intro}</p>
      <div class="chapter-actions">
        <button class="button primary" type="button" id="mark-chapter" aria-pressed="${studied.has(chapter.id)}">${studied.has(chapter.id) ? "✓ Studied" : "Mark chapter studied"}</button>
        <a class="button secondary" href="#practice/${chapter.id}">Practice this chapter <span aria-hidden="true">→</span></a>
        <a class="button secondary" href="${pdfLink(chapter)}" target="_blank" rel="noopener">Open chapter PDF <span class="external-icon" aria-hidden="true"></span></a>
      </div>
    </header>
    <div class="chapter-grid-inner">
      ${chapter.lessons.map(({title, body, example, pages}) => `
        <article class="lesson">
          <h2>${title}</h2>
          <p>${body}</p>
          <aside><strong>Example.</strong> ${example}</aside>
          <a class="in-text-source" href="${pdfLink(chapter, pages)}" target="_blank" rel="noopener">Chapter ${chapter.id} PDF · ${/^\d+$/.test(pages) ? "p." : "pp."} ${pages} <span class="external-icon" aria-hidden="true"></span></a>
        </article>`).join("")}
    </div>
    <div class="chapter-actions">
      ${labs.flatMap((lab, index) => lab.chapter === chapter.id ? [`<a class="button secondary" href="#lab/${index}">${lab.tab} lab <span aria-hidden="true">→</span></a>`] : []).join("")}
    </div>`;

  byId("mark-chapter").addEventListener("click", event => {
    const button = event.currentTarget;
    if (studied.has(chapter.id)) studied.delete(chapter.id);
    else studied.add(chapter.id);
    write("studied", [...studied]);
    button.textContent = studied.has(chapter.id) ? "✓ Studied" : "Mark chapter studied";
    button.setAttribute("aria-pressed", String(studied.has(chapter.id)));
    updateProgress();
  });
}

function renderLab(index) {
  labIndex = index;
  const lab = labs[index];
  const chapter = chapters.find(item => item.id === lab.chapter);
  const tabs = byId("lab-tabs");
  const panel = byId("lab-panel");
  tabs.innerHTML = labs.map(({tab}, position) => `<button type="button" role="tab" id="lab-tab-${position}" aria-controls="lab-panel" aria-selected="${position === index}" tabindex="${position === index ? 0 : -1}">${tab}</button>`).join("");
  tabs.querySelectorAll("button").forEach((button, position) => {
    button.addEventListener("click", () => selectLab(position));
    button.addEventListener("keydown", event => {
      const next = {
        ArrowRight: (position + 1) % labs.length,
        ArrowLeft: (position + labs.length - 1) % labs.length,
        Home: 0,
        End: labs.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectLab(next);
    });
  });

  panel.setAttribute("aria-labelledby", `lab-tab-${index}`);
  panel.innerHTML = `
    <div class="lab-copy">
      <h2>${lab.title}</h2><p>${lab.intro}</p>
      ${lab.formula ? `<p class="formula">${lab.formula}</p>
        <dl class="variables">${lab.variables.map(([symbol, definition]) => `<div><dt>${symbol}</dt><dd>${definition}</dd></div>`).join("")}</dl>` : ""}
      <div class="controls">
        ${lab.controls.map(([id, label, min, max, step, initial, units]) => `<div class="control">
          <label for="control-${id}">${label}</label><output id="output-${id}" for="control-${id}">${initial} ${units}</output>
          <input id="control-${id}" type="range" min="${min}" max="${max}" step="${step}" value="${initial}" aria-valuetext="${initial} ${units}">
        </div>`).join("")}
        ${lab.metrics ? `<div class="control"><label for="chart-metric">Comparison measure</label><select id="chart-metric">
          ${lab.metrics.map(({label}, position) => `<option value="${position}">${label}</option>`).join("")}
        </select></div>` : ""}
      </div>
      <a class="in-text-source" href="${pdfLink(chapter, String(lab.page))}" target="_blank" rel="noopener">Chapter ${lab.chapter} PDF · p. ${lab.page} <span class="external-icon" aria-hidden="true"></span></a>
    </div>
    <div class="lab-graph">
      <p id="lab-result" class="lab-results" aria-live="polite"></p>
      <p id="graph-caption" class="graph-caption"></p>
      <canvas id="lab-chart" class="lab-chart" role="img" aria-describedby="graph-caption"></canvas>
    </div>`;

  function refreshChart() {
    const values = Object.fromEntries(lab.controls.map(([id, , , , , , units]) => {
      const input = byId(`control-${id}`);
      const display = [input.value, units].filter(Boolean).join(" ");
      byId(`output-${id}`).textContent = display;
      input.setAttribute("aria-valuetext", display);
      return [id, Number(input.value)];
    }));
    if (lab.metrics) values.metric = Number(byId("chart-metric").value);
    const {headline, caption, chart} = lab.evaluate(values);
    byId("lab-result").textContent = headline;
    byId("graph-caption").textContent = caption;
    byId("lab-chart").setAttribute("aria-label", chart.bars ? `Bar comparison: ${headline}` : `${chart.yLabel} by ${chart.xLabel}. Selected result: ${headline}`);
    labChart = chart;
    drawChart(byId("lab-chart"), labChart);
  }

  panel.querySelectorAll("input, select").forEach(input => input.addEventListener("input", refreshChart));
  refreshChart();
}

function selectLab(index) {
  if (labIndex !== index) {
    history.replaceState(null, "", `#lab/${index}`);
    renderLab(index);
  }
  byId(`lab-tab-${index}`).focus();
}

function shuffled(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const partner = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[partner]] = [copy[partner], copy[index]];
  }
  return copy;
}

function startQuiz(chapterId, pool) {
  const questions = pool ?? allQuestions.filter(({chapter}) => chapterId === "all" || String(chapter.id) === chapterId);
  quiz = {chapterId, retry: Boolean(pool), questions: shuffled(questions), index: 0, selected: null, score: 0, mistakes: []};
  renderPractice();
  byId("question-heading").focus();
}

function renderPractice() {
  const panel = byId("practice-panel");
  if (!quiz) {
    const records = read("quiz-scores", {});
    const resultLabel = id => {
      const result = records[id];
      return Number.isInteger(result?.score) && Number.isInteger(result?.total) ? ` · Last score ${result.score}/${result.total}` : "";
    };
    panel.innerHTML = `<div class="quiz-card">
      <h2>Choose a practice set</h2>
      <div class="quiz-choices">
        <a class="button primary" href="#practice/all">All chapters · ${allQuestions.length} questions${resultLabel("all")}</a>
        ${chapters.map(chapter => `<a class="button secondary" href="#practice/${chapter.id}">Chapter ${chapter.id} · ${chapter.questions.length} questions${resultLabel(chapter.id)}</a>`).join("")}
      </div>
    </div>`;
    return;
  }

  const {questions, index, selected, score, mistakes, chapterId} = quiz;
  const completed = index === questions.length;
  if (completed) {
    panel.innerHTML = `<div class="quiz-card">
      <p class="quiz-meta">PRACTICE COMPLETE</p>
      <h2 id="question-heading" tabindex="-1">You got ${score} out of ${questions.length} correct.</h2>
      <p class="feedback">${mistakes.length ? `Review the reasoning on the ${mistakes.length} ${mistakes.length === 1 ? "question" : "questions"} you missed.` : "You answered every question correctly in this round."}</p>
      <div class="quiz-navigation">
        <a class="button secondary" href="#practice">Choose another set</a>
        <button type="button" class="button primary" id="retry-quiz">${mistakes.length ? "Retry missed questions" : "Practice again"}</button>
      </div>
    </div>`;
    byId("retry-quiz").addEventListener("click", () => startQuiz(chapterId, mistakes.length ? mistakes : undefined));
    return;
  }

  const question = questions[index];
  const {chapter, options, answer, explanation} = question;
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  panel.innerHTML = `<div class="quiz-card">
    <p class="quiz-meta">QUESTION ${index + 1} / ${questions.length} · CHAPTER ${chapter.id}</p>
    <h2 id="question-heading" tabindex="-1">${question.question}</h2>
    <div class="answers">
      ${options.map((option, position) => {
        const correct = selected !== null && position === answer;
        const incorrect = selected !== null && position === selected && position !== answer;
        return `<button type="button" class="answer ${correct ? "correct" : ""} ${incorrect ? "incorrect" : ""}" data-answer="${position}" ${selected !== null ? "disabled" : ""}>${letters[position]}. ${option}${correct ? " ✓" : ""}${incorrect ? " ✕" : ""}</button>`;
      }).join("")}
    </div>
    ${selected === null ? "" : `<p class="feedback" id="quiz-feedback" tabindex="-1"><strong>${selected === answer ? "Correct." : `Correct answer: ${letters[answer]}.`}</strong> ${explanation}</p>`}
    <div class="quiz-navigation">
      <a class="button secondary" href="#practice">Choose another set</a>
      <button class="button primary" id="next-question" type="button" ${selected === null ? "disabled" : ""}>${index + 1 === questions.length ? "See results" : "Next question"} <span aria-hidden="true">→</span></button>
    </div>
  </div>`;
  panel.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => {
    quiz.selected = Number(button.dataset.answer);
    if (quiz.selected === answer) quiz.score++;
    else quiz.mistakes.push(question);
    renderPractice();
    byId("quiz-feedback").focus();
  }));
  byId("next-question").addEventListener("click", () => {
    quiz.index++;
    quiz.selected = null;
    if (quiz.index === questions.length && !quiz.retry) {
      const results = read("quiz-scores", {});
      results[chapterId] = {score, total: questions.length};
      write("quiz-scores", results);
    }
    renderPractice();
    byId("question-heading").focus();
  });
}

const notes = byId("study-notes");
notes.value = read("notes", "");
byId("download-notes").disabled = !notes.value.trim();
notes.addEventListener("input", () => {
  const saved = write("notes", notes.value);
  byId("note-status").textContent = saved ? "Saved in this browser. Download a copy to take it to another device." : "Browser storage is unavailable. Download a copy to keep your notes.";
  byId("download-notes").disabled = !notes.value.trim();
});
byId("download-notes").addEventListener("click", () => {
  const blob = new Blob([notes.value], {type: "text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const download = document.createElement("a");
  download.href = url;
  download.download = "flight-deck-study-notes.txt";
  download.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

function closeMenu() {
  byId("sidebar").classList.remove("open");
  byId("menu-toggle").setAttribute("aria-expanded", "false");
}

function route() {
  const [requested, detail] = location.hash.slice(1).split("/");
  const chapter = chapters.find(({id}) => requested === `chapter-${id}`);
  activeRoute = chapter || ["lab", "practice", "notes"].includes(requested) ? requested : "overview";
  const pages = {overview: "overview", lab: "lab-page", practice: "practice-page", notes: "notes-page", chapter: "chapter-page"};
  const page = chapter ? "chapter" : activeRoute;
  Object.entries(pages).forEach(([key, id]) => { byId(id).hidden = key !== page; });
  const titles = {overview: "Overview", lab: "Formula Lab", practice: "Exam Practice", notes: "My Notes"};
  byId("breadcrumb").textContent = chapter?.title ?? titles[activeRoute];
  document.title = activeRoute === "overview" ? "Flight Deck · Emerging Technologies" : `${byId("breadcrumb").textContent} · Flight Deck`;
  updateProgress();
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === activeRoute) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (chapter) renderChapter(chapter);
  if (page === "lab") renderLab(labs[Number(detail)] ? Number(detail) : 0);
  if (page === "practice") {
    if (detail === "all" || chapters.some(({id}) => String(id) === detail)) startQuiz(detail);
    else {
      quiz = null;
      renderPractice();
    }
  }
  closeMenu();
  window.scrollTo(0, 0);
  if (moveFocus && !(page === "practice" && quiz)) byId("main").focus({preventScroll: true});
  moveFocus = true;
}

byId("menu-toggle").addEventListener("click", () => {
  const open = byId("sidebar").classList.toggle("open");
  byId("menu-toggle").setAttribute("aria-expanded", String(open));
  if (open) byId("sidebar").querySelector('[aria-current="page"]')?.focus();
});
byId("sidebar").addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link || !byId("sidebar").classList.contains("open")) return;
  closeMenu();
  if (link.hash === location.hash) byId("menu-toggle").focus();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && byId("sidebar").classList.contains("open")) {
    closeMenu();
    byId("menu-toggle").focus();
  }
});
window.addEventListener("hashchange", () => {
  if (location.hash !== "#main") route();
});
window.addEventListener("resize", () => {
  if (activeRoute === "lab" && labChart) drawChart(byId("lab-chart"), labChart);
});
route();
