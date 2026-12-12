import notebookLessons from "./lessons";
import openHouseGames from "./open-house-games.json";
const lessons = [...notebookLessons, ...openHouseGames];
const images = ["mailbox", "seller-text", "hoa", "hoa", "hoa", "hoa"];
export function mountLessonPlayer(root, selected, track) {
  const el = (s) => root.querySelector(s);
  const coreSceneCount = 3;
  let index = 2;
  let step = 0;
  let started = false;
  let completed = false;
  const earned = new Set();
  const stampKey = "greyson-open-house-completed-v1";
  let stamps = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(stampKey));
    if (Array.isArray(saved)) {
      stamps = new Set(openHouseGames.filter(game => saved.includes(game.slug)).map(game => game.slug));
    }
  } catch { /* The games also work when storage is unavailable. */ }
  let won = false;
  const select = el("select"),
    next = el(".action"),
    pick = el(".opts"),
    feedback = el(".feedback");
  function makeButton(label, fn) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.className = "cursor-interaction";
    b.onclick = fn;
    return b;
  }
  let counted = 1,
    share = 0;
  const calc = el(".calculator"),
    display = el(".calc-display");
  const dailyRate = 649 / 30;
  let usedCalculator = false;
  let value = "0",
    accumulator = null,
    operation = "",
    fresh = true;
  function clearCalc() {
    value = "0";
    accumulator = null;
    operation = "";
    fresh = true;
  }
  function calcKey(key) {
    usedCalculator = true;
    if (key === "Clear" || value === "Error") {
      clearCalc();
      if (key === "Clear") {
        display.textContent = value;
        return;
      }
    }
    if (/^\d$/.test(key) || key === ".") {
      if (fresh) {
        value = "0";
        fresh = false;
      }
      if (key === "." && !value.includes(".")) value += ".";
      if (key !== "." && value.length < 15)
        value = value === "0" ? key : value + key;
    } else if (key === "⌫") {
      if (!fresh) value = value.slice(0, -1) || "0";
    } else {
      let n = Number(value);
      if (operation && !fresh) {
        if (operation === "÷") n = accumulator / n;
        if (operation === "×") n = accumulator * n;
        if (operation === "+") n = accumulator + n;
        if (operation === "−") n = accumulator - n;
        value = Number.isFinite(n) ? String(n) : "Error";
      }
      accumulator = n;
      operation = key === "=" ? "" : key;
      fresh = true;
    }
    display.textContent =
      (value.length > 14 && Number.isFinite(Number(value))
        ? String(Number(Number(value).toPrecision(12)))
        : value) + (operation && fresh ? " " + operation : "");
  }
  el(".calc-keys").replaceChildren();
  for (const key of [
    "7",
    "8",
    "9",
    "÷",
    "4",
    "5",
    "6",
    "×",
    "1",
    "2",
    "3",
    "−",
    "0",
    ".",
    "⌫",
    "+",
  ]) {
    const k = makeButton(key, () => calcKey(key));
    if (key === "⌫") k.setAttribute("aria-label", "Delete last digit");
    el(".calc-keys").append(k);
  }
  function syncReadout() {
    const readout = pick.querySelector(".outside-display");
    if (!readout) return;
    readout.hidden = !usedCalculator;
    readout.textContent = usedCalculator
      ? "Calculator display · " + display.textContent
      : "";
  }
  calc.onclose = syncReadout;
  el(".equals").onclick = () => calcKey("=");
  el(".clear-calc").onclick = () => calcKey("Clear");
  el(".close-calc").onclick = () => calc.close();
  calc.onkeydown = (e) => {
    const map = {
      "/": "÷",
      "*": "×",
      "-": "−",
      Backspace: "⌫",
      Delete: "Clear",
    };
    const k = map[e.key] || e.key;
    if (/^[0-9.+÷×−=]$/.test(k) || k === "Clear" || k === "⌫") {
      e.preventDefault();
      calcKey(k);
    }
  };
  function loadDailyRate() {
    clearCalc();
    value = String(dailyRate);
    display.textContent = String(Number(dailyRate.toPrecision(12)));
  }
  el(".load-rate").onclick = () => {
    loadDailyRate();
    usedCalculator = true;
  };
  function correctAnswer() {
    won = true;
    if (step === lessons[index].pages.length - 1 && !completed) {
      completed = true;
      if (lessons[index].slug) {
        stamps.add(lessons[index].slug);
        try {
          localStorage.setItem(stampKey, JSON.stringify([...stamps]));
        } catch { /* Keep progress for this visit. */ }
      }
      track("exam_scene_complete", index);
    }
    if (step === lessons[index].pages.length - 1 && index < coreSceneCount)
      earned.add(index);
    show(true);
    next.focus({
      preventScroll: true,
    });
    pick.querySelector(".answer-win").scrollIntoView({
      block: "nearest",
    });
  }
  function drawCalendar(mode) {
    const panel = document.createElement("div");
    panel.className = "hoa-cal";
    const daily =
      mode === "deal" ? share : mode === "practice" || mode === "one" ? 5 : 10;
    const start = mode === "one" ? 30 : mode === "practice" ? 25 : 21;
    const end = mode === "count" ? 20 + counted : 30;
    const active = mode !== "month" && mode !== "deal";
    const total = Math.max(0, end - start + 1);
    const label = document.createElement("strong");
    label.textContent = "June 2026 · HOA dues";
    panel.append(label);
    const grid = document.createElement("div");
    grid.className = "hoa-grid";
    if (mode !== "owners" || won) grid.setAttribute("aria-hidden", "true");
    for (const day of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) {
      const h = document.createElement("small");
      h.textContent = day;
      grid.append(h);
    }
    grid.append(document.createElement("span"));
    for (let n = 1; n <= 30; n++) {
      if (mode === "owners" && !won) {
        const key = makeButton(String(n), () => {
          if (n === start) {
            correctAnswer();
            return;
          }
          feedback.textContent =
            n < start
              ? "Sam still owns the house that day. Try the day the sale closes."
              : n === 25
                ? "That’s moving day. You bought the house four days earlier. Try your closing day."
                : "You already own the house by then. Which day did you buy it?";
        });
        key.classList.add("date-choice");
        key.setAttribute("aria-label", "June " + n);
        grid.append(key);
        continue;
      }
      const cell = document.createElement("div"),
        date = document.createElement("small"),
        cost = document.createElement("b");
      const marked = active && n >= start && n <= end;
      cell.className = "hoa-date" + (marked ? " marked" : "");
      date.textContent = (marked ? "✓ " : "") + n;
      cost.textContent =
        mode === "owners" ? (n < start ? "Seller" : "Buyer") : "$" + daily;
      if (mode === "owners" && n === start) {
        date.textContent = String(n);
        date.className = "circled";
      }
      cell.append(date, cost);
      grid.append(cell);
    }
    panel.append(grid);
    const summary = document.createElement("div");
    summary.className = "hoa-total";
    summary.setAttribute("aria-live", "polite");
    if (mode === "owners" && won)
      summary.textContent = "Seller · June 1–20. Buyer · June 21–30.";
    if (mode === "one") summary.textContent = "Buyer’s day · June 30 · $5";
    if (mode === "deal") {
      summary.textContent =
        share === 5
          ? "Every day has $5. All $150 is on the calendar."
          : "$" +
            (150 - 30 * share) +
            " left to spread" +
            (share ? " · $" + share + " on each day" : "");
    }
    if (mode === "month") summary.textContent = "30 days × $10 = $300";
    if (mode === "practice")
      summary.textContent = "✓ Buyer’s dates: June 25–30 · $5 each";
    if (mode === "split")
      summary.textContent = "✓ Buyer: June 21–30 · 10 days × $10 = $100";
    if (mode === "count")
      summary.textContent =
        (counted === 1 ? "✓ June 21" : "✓ June 21–" + end) +
        " · " +
        counted +
        (counted === 1 ? " day" : " days") +
        " × $10 = $" +
        total * 10;
    panel.append(summary);
    if (mode === "deal") {
      if (share < 5) {
        const deal = makeButton(
          share === 0 ? "Put $1 on every day" : "Add another $1 to every day",
          () => {
            share++;
            show();
            (
              pick.querySelector(".deal") ||
              pick.querySelector(".answer-options button")
            ).focus();
          },
        );
        deal.classList.add("deal");
        panel.append(deal);
      }
    }
    if (mode === "count" && counted < 10) {
      const add = makeButton("Count one more day", () => {
        counted++;
        show();
        (pick.querySelector(".add-day") || next).focus();
      });
      add.classList.add("add-day");
      panel.append(add);
      panel.append(
        makeButton("Show all my days", () => {
          counted = 10;
          show();
          next.focus();
        }),
      );
    }
    pick.append(panel);
  }
  function addRetryNotice(parent) {
    const message = document.createElement("div");
    message.className = "retry-message";
    message.setAttribute("role", "alert");
    parent.append(message);
    return (hint) => {
      feedback.textContent = "";
      const title = document.createElement("strong");
      title.textContent = "Not quite. Try again.";
      const clue = document.createElement("span");
      clue.textContent = hint;
      message.replaceChildren(title, clue);
    };
  }
  function show(celebrate = false) {
    const g = lessons[index],
      p = step,
      page = g.pages[p];
    const s = page.whenSplit && share === 5 ? page.whenSplit : page;
    select.selectedIndex = index;
    const scene = el(".scene");
    const image = s.illustration;
    scene.hidden = !image && (p > 0 || !g.alt);
    scene.classList.toggle("month-guide", Boolean(image));
    const source = image?.src ?? g.image ?? "/exam-practice/" + images[index] + ".webp";
    scene.style.backgroundImage = scene.hidden ? "none" : `url("${source}")`;
    scene.classList.toggle("tour-art", Boolean(g.slug));
    scene.setAttribute("aria-label", image?.alt ?? g.alt);
    el("h2").textContent = s.heading || g.title;
    el(".dialogue").textContent = p === 0 ? g.quote : "";
    el(".ask").textContent = s.lead;
    pick.replaceChildren();

    feedback.textContent = "";
    if (s.detail && !(s.calendar === "deal" && share === 5)) {
      const d = document.createElement("p");
      d.textContent = s.detail;
      pick.append(d);
    }
    if (s.define && won) {
      const box = document.createElement("div");
      box.className = "slip";
      const term = document.createElement("strong");
      term.textContent = "Proration (pro-RAY-shun)";
      const meaning = document.createElement("p");
      meaning.textContent =
        "Splitting a bill by time. Each person pays for their days.";
      box.append(term, meaning);
      pick.append(box);
    }
    if (s.dates) {
      const days = document.createElement("div");
      days.className = "dates";
      for (let i = 24; i <= 30; i++) {
        const d = document.createElement("span");
        d.textContent = "Jun " + i;
        days.append(d);
      }
      pick.append(days);
    }
    if (s.calc && !won) {
      if (s.money) {
        const rate = document.createElement("p");
        rate.className = "slip";
        const amount = document.createElement("strong");
        amount.textContent = "$21.6333… per day";
        rate.append("From the last step: ", amount);
        pick.append(rate);
      }
      pick.append(
        makeButton("Open calculator", () => {
          el(".calc-guide").textContent = s.money
            ? "Multiply by 7"
            : "Try " + s.calc;
          el(".load-rate").hidden = !s.money;
          calc.showModal();
        }),
      );
      const readout = document.createElement("p");
      readout.className = "outside-display";
      readout.setAttribute("aria-live", "polite");
      pick.append(readout);
      syncReadout();
    }
    if (s.calendar) drawCalendar(s.calendar);
    if (s.note) {
      const note = document.createElement("div");
      note.className = "slip";
      note.textContent = s.note;
      pick.append(note);
    }
    if (won) {
      const mark = document.createElement("strong");
      mark.className = "yes";
      mark.textContent = "YES!";
      const reason = document.createElement("span");
      reason.className = "reason";
      reason.textContent = s.win;
      const result = document.createElement("div");
      result.className = "answer-win" + (celebrate ? " just-won" : "");
      result.setAttribute("role", "status");
      pick.append(result);
      result.append(mark, reason);
    } else if (s.money) {
      const form = document.createElement("form");
      form.className = "money";
      const label = document.createElement("label");
      label.textContent = "Your answer in dollars ";
      const input = document.createElement("input");
      input.inputMode = "decimal";
      input.placeholder = "0.00";
      label.append(input);
      const check = document.createElement("button");
      check.type = "submit";
      check.textContent = "Check";
      form.append(label, check);
      pick.append(form);
      const retry = addRetryNotice(pick);
      const notice = pick.querySelector(".retry-message");
      notice.id = "gi-retry-amount";
      input.setAttribute("aria-describedby", notice.id);
      input.oninput = () => {
        input.removeAttribute("aria-invalid");
        notice.replaceChildren();
      };
      form.onsubmit = (e) => {
        e.preventDefault();
        const amount = input.value.trim().replace(/^\$/, "").trim();
        if (/^151\.43$/.test(amount)) {
          correctAnswer();
          return;
        }
        input.setAttribute("aria-invalid", "true");
        retry(
          !amount
            ? "Type your answer in dollars and cents, then press Check."
            : amount === "151.41"
              ? "Keep the full daily rate on the calculator. Multiply by 7, then round your total."
              : "Compare the digits you typed with your calculator. Round to the nearest cent, then press Check again.",
        );
        input.focus();
      };
      pick.append(
        makeButton("Walk me through it", () => {
          feedback.textContent = s.hint;
        }),
      );
    } else if (s.choices) {
      if (s.prompt) {
        const question = document.createElement("p");
        question.className = "ask";
        question.textContent = s.prompt;
        pick.append(question);
      }
      const choices = document.createElement("div");
      choices.className = "opts answer-options";
      pick.append(choices);
      const retry = addRetryNotice(pick);
      s.choices.forEach((a, j) => {
        const b = makeButton(a, () => {
          if (j !== s.right) {
            retry(s.why[j]);
            return;
          }
          correctAnswer();
        });
        choices.append(b);
      });
      let hintStep = 0;
      const walkthrough = s.walkthrough;
      const h = makeButton(walkthrough?.[0].button ?? "Walk me through it", () => {
        if (!walkthrough) {
          feedback.textContent = s.hint;
          return;
        }
        feedback.textContent = walkthrough[hintStep].text;
        hintStep++;
        if (hintStep < walkthrough.length) h.textContent = walkthrough[hintStep].button;
        else {
          h.hidden = true;
          choices.querySelector("button").focus({ preventScroll: true });
        }
      });
      h.classList.add("hint");
      pick.append(h);
    }
    if (index === 2 && p === g.pages.length - 1 && won) {
      const harder = makeButton("Try the harder $649 HOA challenge", () =>
        startScene(coreSceneCount),
      );
      harder.classList.add("action-bonus");
      pick.append(harder);
    }
    const tour = Boolean(g.slug);
    el(".tour-start").hidden = tour;
    el(".previous").hidden = p === 0;
    el(".score").hidden = Boolean(s.heading);
    el(".score").textContent =
      "Agent Notebook · " + earned.size + " / 3 skills earned";
    if (tour) {
      el(".score").textContent = `Round ${p + 1} of ${g.pages.length} · ${stamps.size}/${openHouseGames.length} games earned`;
    }
    next.hidden =
      (s.calendar === "deal" && share < 5) ||
      Boolean((s.choices || s.money || s.calendar === "owners") && !won) ||
      (s.calendar === "count" && counted < 10);
    if (tour) {
      if (p + 1 < g.pages.length) next.textContent = "Play round " + (p + 2);
      else next.textContent = lessons[index + 1] ? "Next: " + lessons[index + 1].title : "Replay the open house";
    } else {
      next.textContent = s.next || (earned.size === 3 ? "Play again" : "Try another scene");
    }
  }
  function enterStep() {
    won = false;
    const page = lessons[index].pages[step];
    if (page.calc) {
      usedCalculator = false;
      if (page.money) loadDailyRate();
      else {
        clearCalc();
        display.textContent = value;
      }
    }
    if (page.calendar === "count") counted = 1;
    if (page.calendar === "deal") share = 0;
    show();
    el(".lesson-body").scrollTop = 0;
  }
  function startScene(selected) {
    clearCalc();
    display.textContent = value;
    started = false;
    completed = false;
    index = selected;
    step = 0;
    counted = 1;
    share = 0;
    enterStep();
  }
  next.onclick = () => {
    if (next.hidden) return;
    if (!started) {
      started = true;
      track("exam_scene_start", index);
    }
    if (step + 1 < lessons[index].pages.length) {
      step++;
      enterStep();
      return;
    }
    if (lessons[index].slug) {
      startScene(index + 1 < lessons.length ? index + 1 : notebookLessons.length);
      return;
    }
    if (index >= coreSceneCount) {
      startScene(2);
      return;
    }
    if (earned.size === coreSceneCount) {
      earned.clear();
      startScene(2);
      return;
    }
    let nextScene = (index + 1) % coreSceneCount;
    while (earned.has(nextScene)) nextScene = (nextScene + 1) % coreSceneCount;
    startScene(nextScene);
  };
  el(".previous").onclick = () => {
    if (step > 0) {
      step--;
      enterStep();
    }
  };
  el(".tour-start").onclick = () => startScene(notebookLessons.length);
  select.onchange = () => startScene(select.selectedIndex);
  select.disabled = false;
  startScene(selected);
  return () => {
    select.disabled = true;
    calc.onclose = null;
    calc.onkeydown = null;
    if (calc.open) calc.close();
  };
}
