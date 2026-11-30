(() => {
  "use strict";

  const app = document.getElementById("app");
  const headerTag = document.querySelector(".header-tag");
  if (headerTag) headerTag.textContent = `${HERBS.length} herba`;

  const ICONS = {
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4C11 4 5 8 4 16c0 3 2 4 4 4 8 0 12-8 12-16Z"/><path d="M4 20c2-6 6-10 12-13"/></svg>`
  };

  const state = {
    screen: "start",
    baseTotal: 10,
    questions: [],
    index: 0,
    score: 0,
    selected: null,
    wrong: [],
    best: loadBest()
  };

  function loadBest() {
    try {
      const raw = localStorage.getItem("kuizHerbaBest");
      if (!raw) return null;
      const best = JSON.parse(raw);
      return best && typeof best.pct === "number" ? best : null;
    } catch (error) {
      return null;
    }
  }

  function saveBest() {
    const total = state.questions.length;
    if (!total) return;
    const pct = Math.round((state.score / total) * 100);
    const best = state.best;
    if (!best || pct > best.pct || (pct === best.pct && total > best.total)) {
      state.best = {
        pct,
        score: state.score,
        total,
        date: new Date().toISOString()
      };
      try {
        localStorage.setItem("kuizHerbaBest", JSON.stringify(state.best));
      } catch (error) {
        /* localStorage tidak tersedia */
      }
    }
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return map[character];
    });
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function nameVariants(name) {
    const lower = name.toLowerCase();
    const stripped = lower.replace(/^(daun|buah|akar|batang|pokok|bunga|ibu|kayu|rumput)\s+/, "");
    return [lower, stripped];
  }

  function mentionsHerb(text, name) {
    return nameVariants(name).some((variant) => {
      const escaped = variant.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(text);
    });
  }

  function buildQuestions(pool, count) {
    return shuffle(pool)
      .slice(0, count)
      .map((herb) => {
        const questionText = `${herb.kegunaan} ${herb.kaedah}`.toLowerCase();
        const distractorPool = HERBS.filter((candidate) => {
          return candidate.no !== herb.no && !mentionsHerb(questionText, candidate.nama);
        });
        const distractors = shuffle(distractorPool).slice(0, 3);
        return {
          herb,
          options: shuffle([herb, ...distractors])
        };
      });
  }

  function startQuiz(onlyNos) {
    const isRetry = Array.isArray(onlyNos) && onlyNos.length > 0;
    const pool = isRetry ? HERBS.filter((herb) => onlyNos.includes(herb.no)) : HERBS.slice();
    const count = isRetry ? pool.length : Math.min(state.baseTotal, pool.length);

    state.questions = buildQuestions(pool, count);
    state.index = 0;
    state.score = 0;
    state.selected = null;
    state.wrong = [];
    state.screen = "quiz";
    scrollTop();
    render();
  }

  function render() {
    if (state.screen === "start") {
      renderStart();
    } else if (state.screen === "quiz") {
      renderQuiz();
    } else {
      renderResult();
    }
    document.body.classList.toggle("quiz-mode", state.screen === "quiz");
  }

  function renderStart() {
    const available = HERBS.length;
    const counts = [10, 20, available].filter((value, index, array) => {
      return value <= available && array.indexOf(value) === index;
    });
    if (!counts.includes(state.baseTotal)) {
      state.baseTotal = counts[0];
    }

    const best = state.best;
    const bestHtml = best
      ? `<div class="best-score">${ICONS.trophy}<span>Rekod terbaik: <strong>${best.pct}%</strong> (${best.score}/${best.total})</span></div>`
      : "";

    app.innerHTML = `
      <section class="start-screen">
        <div class="hero">
          <p class="eyebrow">Siri Pengubatan Islam · Jilid 2</p>
          <h1>Kenal herba,<br>uji ingatan.</h1>
          <p class="hero-sub">Lihat gambar, baca kegunaan dan kaedah rawatan, kemudian pilih nama herba yang betul daripada 4 pilihan.</p>
          <div class="hero-chips">
            <span>${available} herba</span>
            <span>4 pilihan jawapan</span>
            <span>Tanpa login</span>
          </div>
        </div>

        <div class="panel">
          <h2>Bilangan soalan</h2>
          <div class="segmented" role="group" aria-label="Bilangan soalan">
            ${counts
              .map((count) => {
                const label = count === available ? "Semua" : String(count);
                const sub = count === available ? `(${available})` : "soalan";
                return `<button type="button" class="seg-btn ${state.baseTotal === count ? "active" : ""}" data-total="${count}" aria-pressed="${state.baseTotal === count}">${label}<small>${sub}</small></button>`;
              })
              .join("")}
          </div>
          ${bestHtml}
        </div>

        <button type="button" class="btn btn-primary btn-block" id="start-btn">Mula Kuiz</button>
        <button type="button" class="btn btn-ghost" id="share-quiz-btn">${ICONS.share}<span>Kongsi pautan kuiz</span></button>
        <p class="fineprint">Setiap soalan ada 4 pilihan jawapan. Pilih satu jawapan yang betul.</p>
        <p class="fineprint">Kuiz ini untuk tujuan pendidikan, bukan nasihat perubatan.</p>
      </section>
    `;
  }

  function renderQuiz() {
    const round = state.questions[state.index];
    const question = round.herb;
    const total = state.questions.length;
    const progress = ((state.index + 1) / total) * 100;
    const isLast = state.index === total - 1;
    const answered = state.selected !== null;
    const selectedOption = answered ? round.options[state.selected] : null;
    const isCorrect = answered && selectedOption.no === question.no;
    const kegunaanClass = question.kegunaan.startsWith("Tidak dinyatakan")
      ? "info-text muted"
      : "info-text kegunaan";

    const optionsHtml = round.options
      .map((option, index) => {
        let classes = "option";
        if (answered) {
          if (option.no === question.no) {
            classes += " correct";
          } else if (index === state.selected) {
            classes += " wrong";
          } else {
            classes += " dimmed";
          }
        }
        const letter = "ABCD"[index];
        const icon = answered && option.no === question.no
          ? ICONS.check
          : answered && index === state.selected
            ? ICONS.x
            : "";
        return `<button type="button" class="${classes}" data-option="${index}" ${answered ? "disabled" : ""} aria-pressed="${index === state.selected}">
          <span class="option-letter">${letter}</span>
          <span class="option-name">${escapeHtml(option.nama)}</span>
          ${icon ? `<span class="option-icon">${icon}</span>` : ""}
        </button>`;
      })
      .join("");

    let actions = "";
    if (answered) {
      const feedbackClass = isCorrect ? "good" : "bad";
      const feedbackIcon = isCorrect ? ICONS.check : ICONS.x;
      const feedbackTitle = isCorrect ? "Betul!" : "Salah.";
      const feedbackText = isCorrect
        ? `Jawapan: ${escapeHtml(question.nama)}`
        : `Jawapan betul: ${escapeHtml(question.nama)}`;
      const feedbackSci = question.saintifik
        ? `<span class="feedback-sci">${escapeHtml(question.saintifik)}</span>`
        : "";
      actions = `<div class="feedback ${feedbackClass}" role="status">
          ${feedbackIcon}
          <span class="feedback-copy">
            <strong>${feedbackTitle}</strong>
            <span>${feedbackText}</span>
            ${feedbackSci}
          </span>
        </div>
        <div class="action-row single">
          <button type="button" class="btn btn-primary" id="next-btn">${isLast ? "Lihat Keputusan" : "Soalan Seterusnya"}</button>
        </div>`;
    }

    app.innerHTML = `
      <section class="quiz-screen">
        <div class="quiz-top">
          <span class="quiz-count">Soalan ${state.index + 1} / ${total}</span>
          <span class="score-pill">${ICONS.trophy} Skor ${state.score}</span>
        </div>
        <div class="progress" aria-hidden="true"><span style="width:${progress}%"></span></div>

        <article class="herb-card">
          <div class="image-wrap">
            <div class="image-blur" style="background-image:url('${question.img}')" aria-hidden="true"></div>
            <img src="${question.img}" alt="Gambar herba untuk soalan ini" decoding="async">
          </div>
          <div class="herb-info">
            <div class="info-block">
              <div class="info-label">Kegunaan</div>
              <p class="${kegunaanClass}">${escapeHtml(question.kegunaan)}</p>
            </div>
            <div class="info-block">
              <div class="info-label">Kaedah rawatan</div>
              <p class="info-text">${escapeHtml(question.kaedah)}</p>
            </div>
          </div>

          <div class="options-wrap">
            <p class="question-prompt">${answered ? "Jawapan yang betul ditandakan hijau." : "Pilih nama herba ini:"}</p>
            <div class="options">${optionsHtml}</div>
          </div>
        </article>

        ${actions ? `<div class="action-bar">${actions}</div>` : ""}
      </section>
    `;

    if (!isLast) {
      const next = state.questions[state.index + 1];
      const preload = new Image();
      preload.src = next.herb.img;
    }
  }

  function chooseOption(index) {
    if (state.selected !== null) return;
    const round = state.questions[state.index];
    const option = round.options[index];
    if (!option) return;

    state.selected = index;
    if (option.no === round.herb.no) {
      state.score += 1;
    } else {
      state.wrong.push(round.herb);
    }
    renderQuiz();
    revealSelectedOption(index);
  }

  function revealSelectedOption(index) {
    const option = document.querySelector(`[data-option="${index}"]`);
    if (!option) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.requestAnimationFrame(() => {
      option.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center"
      });
    });
  }

  function nextQuestion() {
    if (state.index >= state.questions.length - 1) {
      saveBest();
      state.screen = "result";
      scrollTop();
      renderResult();
      return;
    }
    state.index += 1;
    state.selected = null;
    scrollTop();
    renderQuiz();
  }

  function renderResult() {
    const total = state.questions.length;
    const pct = total ? Math.round((state.score / total) * 100) : 0;
    const wrong = state.wrong;

    let title = "Teruskan!";
    let message = "Setiap ulangan membantu anda mengenal herba dengan lebih baik.";
    if (pct === 100) {
      title = "Sempurna!";
      message = "Anda menjawab kesemuanya dengan betul. Pengetahuan herba anda sangat baik.";
    } else if (pct >= 70) {
      title = "Bagus!";
      message = "Anda sudah mengenal sebahagian besar herba. Semak senarai di bawah untuk yang terlepas.";
    } else if (pct >= 40) {
      title = "Boleh lagi!";
      message = "Asas anda sudah ada. Cuba ulang herba yang salah dan lihat gambar dengan teliti.";
    }

    const review = wrong.length
      ? `<div class="review-head"><h2>Yang perlu diulang</h2><span>${wrong.length} herba</span></div>
        <ul class="review-list">
          ${wrong
            .map(
              (herb) => `<li class="review-item">
                <img src="${herb.img}" alt="" loading="lazy">
                <div>
                  <strong>${escapeHtml(herb.nama)}</strong>
                  <span>${escapeHtml(herb.kegunaan)}</span>
                </div>
              </li>`
            )
            .join("")}
        </ul>`
      : "";

    app.innerHTML = `
      <section class="result-screen">
        <div class="result-hero">
          <p class="eyebrow">Keputusan</p>
          <h1>${title}</h1>
          <div class="score-ring" style="--pct:${pct}">
            <div class="score-ring-inner">
              <div class="score-big">${state.score}<span style="font-size:18px;color:var(--muted)">/${total}</span></div>
              <div class="score-of">betul</div>
              <div class="score-pct">${pct}%</div>
            </div>
          </div>
          <p>${message}</p>
          <div class="badge-line">${ICONS.leaf} ${wrong.length ? `${wrong.length} herba untuk diulang` : "Semua betul"}</div>
        </div>

        ${review}

        <div class="result-actions">
          <div class="action-row">
            <button type="button" class="btn btn-primary" id="restart-btn">Cuba Lagi</button>
            <button type="button" class="btn btn-outline" id="share-btn">${ICONS.share}<span>Kongsi</span></button>
          </div>
          ${wrong.length ? `<button type="button" class="btn btn-gold btn-block" id="retry-wrong-btn">Ulang ${wrong.length} Yang Salah</button>` : ""}
          <button type="button" class="btn btn-ghost" id="home-btn">Kembali ke Muka Depan</button>
        </div>
        <p class="share-note">Skor disimpan pada peranti ini sahaja. Tiada data dihantar ke mana-mana.</p>
      </section>
    `;
  }

  function currentUrl() {
    if (location.protocol === "file:") return location.href;
    return location.origin + location.pathname.replace(/index\.html$/, "");
  }

  function shareContent(text) {
    const url = currentUrl();

    if (navigator.share) {
      navigator.share({ title: "Kuiz Herba", text, url }).catch(() => {
        /* pengguna batalkan kongsi */
      });
      return;
    }

    window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener");
  }

  function shareScore() {
    const total = state.questions.length;
    const pct = total ? Math.round((state.score / total) * 100) : 0;
    shareContent(`Saya dapat ${state.score}/${total} (${pct}%) dalam Kuiz Herba! Cuba uji pengetahuan anda:`);
  }

  function shareQuiz() {
    shareContent(`Cuba Kuiz Herba — kenal herba daripada gambar, kegunaan dan kaedah rawatan. Ada ${HERBS.length} herba dan 4 pilihan jawapan:`);
  }

  app.addEventListener("click", (event) => {
    const optionButton = event.target.closest("[data-option]");
    if (optionButton) {
      chooseOption(Number(optionButton.dataset.option));
      return;
    }

    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.total) {
      state.baseTotal = Number(button.dataset.total);
      renderStart();
      return;
    }

    switch (button.id) {
      case "start-btn":
        startQuiz();
        break;
      case "next-btn":
        nextQuestion();
        break;
      case "restart-btn":
        startQuiz();
        break;
      case "retry-wrong-btn":
        startQuiz(state.wrong.map((herb) => herb.no));
        break;
      case "share-btn":
        shareScore();
        break;
      case "share-quiz-btn":
        shareQuiz();
        break;
      case "home-btn":
        state.screen = "start";
        state.questions = [];
        state.wrong = [];
        state.score = 0;
        state.selected = null;
        scrollTop();
        renderStart();
        break;
      default:
        break;
    }
  });

  renderStart();
})();
