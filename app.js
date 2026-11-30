"use strict";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let isPersian = true;

const translations = {
  en: {
    status: "SIGNAL CONNECTED",
    kicker: "OFF THE MAP. OUT OF THE FEED.",
    headline: 'You don’t have<br>to <span>prove</span> anything here.',
    intro: "An independent space for curiosity, making, and thoughts that don't have names yet.",
    enter: "ENTER THE SYSTEM", note: "No account. No prescribed route.",
    manifestoLabel: "ABOUT THIS SPACE",
    manifesto: "The internet is full of places trying to keep your attention. NOCT doesn't need anything from you. Wander, discover something, or just pause for a few minutes.",
    consoleLabel: "INTERACTIVE CONSOLE",
    welcome: "Welcome to the NOCT shell. Enter a command to begin.",
    help: "Commands: help, about, explore, clear",
    hint: "This is a local console; commands run only in this page.",
    run: "RUN ↵", placeholder: "Type a command...", commandLabel: "Command",
    signalsLabel: "ARCHIVE SIGNALS",
    s1: "Incomplete memory", s1d: "What is missing isn't always lost.",
    s1x: "Sometimes the mind sets details aside to keep moving. The empty space is part of the story, too.",
    s2: "White noise", s2d: "Not every sound is a message.",
    s2x: "When everything seems important, silence can be the most precise choice.",
    s3: "Point of origin", s3d: "A beginning doesn't always look like one.",
    s3x: "Some paths don't start with a grand decision. They begin with a small shift in perspective.",
    closing: "If you found nothing, perhaps that was enough.",
    back: "Back to top ↑", footer: "Made for no one; open to everyone.",
    unknown: "Unknown command. Type help to see available commands.",
    about: "NOCT is an independent digital space. No account, no forced destination.",
    explore: "Three archive signals are waiting below. Open one."
  },
  fa: {
    status: "اتصال برقرار است", placeholder: "یک فرمان بنویس...",
    commandLabel: "فرمان",
    unknown: "این فرمان شناخته‌شده نیست. برای دیدن راهنما بنویس help.",
    about: "NOCT یک فضای دیجیتال مستقل است؛ بدون حساب و بدون مقصد اجباری.",
    explore: "سه سیگنال آرشیو پایین صفحه منتظرند. یکی را باز کن."
  }
};

const originalCopy = new Map();
$$("[data-i]").forEach((el) => originalCopy.set(el, el.innerHTML));

function translate() {
  const language = isPersian ? "fa" : "en";
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = isPersian ? "rtl" : "ltr";
  document.body.dir = isPersian ? "rtl" : "ltr";
  $("#language").textContent = isPersian ? "EN" : "FA";

  $$("[data-i]").forEach((el) => {
    const key = el.dataset.i;
    if (isPersian) {
      if (originalCopy.has(el)) el.innerHTML = originalCopy.get(el);
    } else if (translations.en[key]) {
      el.innerHTML = translations.en[key];
    }
  });

  $("#command").placeholder = dictionary.placeholder;
  $("#command").setAttribute("aria-label", dictionary.commandLabel);
  $("#language").setAttribute("aria-label", isPersian ? "Switch language to English" : "تغییر زبان به فارسی");
}

$("#language").addEventListener("click", () => {
  isPersian = !isPersian;
  translate();
});

function printLine(message, command = "") {
  const paragraph = document.createElement("p");
  if (command) {
    const prompt = document.createElement("span");
    prompt.className = "prompt-symbol";
    prompt.textContent = "› ";
    paragraph.append(prompt, document.createTextNode(command));
  } else {
    paragraph.textContent = message;
  }
  $("#output").append(paragraph);
  $("#output").scrollTop = $("#output").scrollHeight;
}

$("#command-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#command");
  const command = input.value.trim().toLowerCase();
  if (!command) return;

  printLine("", command);
  input.value = "";
  const dictionary = isPersian ? translations.fa : translations.en;
  const responses = {
    help: isPersian ? "فرمان‌ها: help ، about ، explore ، clear" : translations.en.help,
    about: dictionary.about,
    explore: dictionary.explore
  };

  if (command === "clear") {
    $("#output").replaceChildren();
  } else {
    printLine(responses[command] || dictionary.unknown);
  }
});

$$(".signal").forEach((button, index) => {
  const detail = button.querySelector(".signal-detail");
  const detailId = `signal-detail-${index + 1}`;
  detail.id = detailId;
  button.setAttribute("aria-controls", detailId);
  button.setAttribute("aria-expanded", "false");

  button.addEventListener("click", () => {
    const wasOpen = button.classList.contains("open");
    $$(".signal").forEach((item) => {
      item.classList.remove("open");
      item.setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      button.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

function updateClock() {
  const now = new Date();
  $("#clock").textContent = [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}
updateClock();
window.setInterval(updateClock, 1000);
