const menuToggle = document.querySelector(".menu-toggle");
const navigationLinks = document.querySelector(".nav-links");
const currentYear = document.querySelector("#current-year");
const questStages = document.querySelectorAll(".quest-stage");
const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");

if (menuToggle && navigationLinks) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    navigationLinks.classList.toggle("is-open", !isExpanded);
  });

  navigationLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      navigationLinks.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menuToggle.setAttribute("aria-expanded", "false");
      navigationLinks.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

if (contactForm && contactStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const senderName = String(formData.get("name") || "").trim();

    contactStatus.textContent = `Thanks${senderName ? `, ${senderName}` : ""}! This demo form doesn't send messages yet.`;
    contactStatus.hidden = false;
  });
}

if (questStages.length > 0) {
  const progressBar = document.querySelector("#quest-progress");
  const progressFill = document.querySelector("#quest-progress-fill");
  const progressCount = document.querySelector("#quest-count");
  const xpTotal = document.querySelector("#quest-xp");
  const questStatus = document.querySelector("#quest-status");
  const totalStages = questStages.length;
  const unlockedStages = new Set();
  let totalXp = 0;

  questStages.forEach((stage) => {
    const stageId = stage.dataset.questStage;
    const xpValue = Number(stage.dataset.xp);
    const button = stage.querySelector(".stage-button");
    const reward = stage.querySelector(".stage-reward");
    const badge = document.querySelector(`[data-badge="${stageId}"]`);

    if (!stageId || !button || !reward || !badge || !Number.isFinite(xpValue) || xpValue <= 0) {
      return;
    }

    button.addEventListener("click", () => {
      if (unlockedStages.has(stageId)) {
        return;
      }

      unlockedStages.add(stageId);
      totalXp += xpValue;
      const completedStages = unlockedStages.size;
      const progress = Math.round((completedStages / totalStages) * 100);

      stage.classList.add("is-unlocked");
      button.disabled = true;
      button.setAttribute("aria-pressed", "true");
      button.querySelector("span").textContent = "Achievement unlocked";
      reward.hidden = false;
      badge.classList.add("is-earned");
      badge.querySelector(".badge-lock").textContent = "✓";

      if (progressBar) {
        progressBar.setAttribute("aria-valuenow", String(progress));
        progressBar.setAttribute("aria-valuetext", `${progress}% complete`);
      }

      if (progressFill) {
        progressFill.style.width = `${progress}%`;
      }

      if (progressCount) {
        progressCount.textContent = `${completedStages} / ${totalStages}`;
      }

      if (xpTotal) {
        xpTotal.textContent = String(totalXp);
      }

      if (questStatus) {
        questStatus.textContent = completedStages === totalStages
          ? "Quest complete—all four achievements unlocked!"
          : `Nice work! ${totalStages - completedStages} ${totalStages - completedStages === 1 ? "achievement" : "achievements"} left to unlock.`;
      }
    });
  });
}
