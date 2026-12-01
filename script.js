/* はじめてのWeb制作 共通スクリプト */
(() => {
  "use strict";

  // スマートフォン用目次
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "目次を閉じる" : "目次を開く");
    });

    sidebar.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        sidebar.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 学習進捗
  const progressChecks = [...document.querySelectorAll(".progress-check")];
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");

  function updateProgress() {
    const completed = progressChecks.filter(check => check.checked).length;
    const total = progressChecks.length;
    if (progressFill) {
      progressFill.style.width = (total ? completed / total * 100 : 0) + "%";
    }
    if (progressText) {
      progressText.textContent = completed + " / " + total + " 完了";
    }
  }

  progressChecks.forEach(check => check.addEventListener("change", updateProgress));
  updateProgress();

  // コードのコピー（Clipboard APIが使えない環境にも対応）
  document.querySelectorAll(".copy-button").forEach(button => {
    button.addEventListener("click", async () => {
      const target = document.getElementById(button.dataset.copy);
      if (!target) return;

      const text = target.textContent;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const temporary = document.createElement("textarea");
          temporary.value = text;
          temporary.style.position = "fixed";
          temporary.style.opacity = "0";
          document.body.appendChild(temporary);
          temporary.select();
          const copied = document.execCommand("copy");
          temporary.remove();
          if (!copied) throw new Error("コピーに失敗しました");
        }

        const original = button.textContent;
        button.textContent = "コピーしました";
        button.disabled = true;
        window.setTimeout(() => {
          button.textContent = original;
          button.disabled = false;
        }, 1800);
      } catch (error) {
        button.textContent = "コピーできません";
        window.setTimeout(() => { button.textContent = "コピー"; }, 1800);
        console.error("コードのコピーに失敗しました", error);
      }
    });
  });

  // 理解度チェック
  const gradeButton = document.getElementById("gradeButton");
  const quizResult = document.getElementById("quizResult");

  if (gradeButton && quizResult) {
    gradeButton.addEventListener("click", () => {
      const questions = [...document.querySelectorAll(".quiz-question")];
      let score = 0;
      let unanswered = 0;

      questions.forEach(question => {
        const selected = question.querySelector('input[type="radio"]:checked');
        question.classList.remove("correct", "incorrect");

        if (!selected) {
          unanswered++;
          question.classList.add("incorrect");
          return;
        }

        if (selected.value === question.dataset.answer) {
          score++;
          question.classList.add("correct");
        } else {
          question.classList.add("incorrect");
        }
      });

      quizResult.className = "quiz-result show";
      if (unanswered) {
        quizResult.innerHTML = "<strong>未回答の問題があります。</strong><p>" +
          unanswered + "問に回答してから、もう一度採点してください。</p>";
        return;
      }

      const total = questions.length;
      const percentage = total ? Math.round(score / total * 100) : 0;
      let message;
      if (score === total) message = "全問正解です！素晴らしい！";
      else if (percentage >= 80) message = "よくできました！間違えた問題を復習しましょう。";
      else if (percentage >= 60) message = "合格ラインです。間違えた問題を復習しましょう。";
      else message = "もう一度教材を読み直してみましょう。";

      quizResult.innerHTML = "<h3>採点結果</h3><p class=\"quiz-score\">" +
        score + " / " + total + " 問正解</p><p>正答率：" +
        percentage + "%</p><strong>" + message + "</strong>";
      quizResult.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // 現在表示中の目次項目を強調
  const sections = document.querySelectorAll(".main-content section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-15% 0px -75% 0px" });

    sections.forEach(section => observer.observe(section));
  }

  console.log("はじめてのWeb制作：共通スクリプトを読み込みました。");
})();