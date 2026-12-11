/* Momentivo — the only script on the site.
   1. The split-flap board in the hero.
   No cookies, no storage, no network requests. */
(function () {
  "use strict";

  var reduceQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false, addEventListener: function () {} };

  /* ---------- 1. Split-flap board ---------- */
  var board = document.querySelector("[data-flap-board]");
  if (board) {
    var row = board.querySelector(".flap-row");
    var pauseBtn = board.querySelector(".board-pause");
    var words = (board.getAttribute("data-words") || "").split("|").filter(Boolean);
    var size = parseInt(row.style.getPropertyValue("--cells"), 10) || 12;
    var ALPHABET = " ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ";
    var cells = Array.prototype.slice.call(row.querySelectorAll(".ch"));
    var index = 0;
    var timer = null;
    var paused = false;
    var HOLD_MS = 2600;
    var STEP_MS = 70;

    function pad(word) {
      word = word.toUpperCase().slice(0, size);
      var left = Math.floor((size - word.length) / 2);
      return (new Array(left + 1).join(" ") + word + new Array(size + 1).join(" ")).slice(0, size);
    }

    function setInstant(word) {
      var text = pad(word);
      cells.forEach(function (ch, i) { ch.textContent = text.charAt(i); });
    }

    // Each cell steps through a few letters of the alphabet before it lands,
    // like a real departure board. Cells start a little apart.
    function flipTo(word, done) {
      var target = pad(word);
      var pending = cells.length;
      cells.forEach(function (ch, i) {
        var goal = target.charAt(i);
        var current = ch.textContent || " ";
        if (current === goal) { if (--pending === 0) done(); return; }
        var steps = 2 + Math.floor(Math.random() * 4);
        var pos = Math.max(0, ALPHABET.indexOf(current));
        var cell = ch.parentNode;
        setTimeout(function tick() {
          if (steps-- > 0) {
            pos = (pos + 1 + Math.floor(Math.random() * 3)) % ALPHABET.length;
            ch.textContent = ALPHABET.charAt(pos);
          } else {
            ch.textContent = goal;
          }
          cell.classList.remove("flip");
          void cell.offsetWidth; // restart the CSS animation
          cell.classList.add("flip");
          if (steps >= 0) setTimeout(tick, STEP_MS);
          else if (--pending === 0) done();
        }, i * 35);
      });
    }

    function next() {
      if (paused || reduceQuery.matches || document.hidden) return;
      index = (index + 1) % words.length;
      flipTo(words[index], function () { timer = setTimeout(next, HOLD_MS); });
    }

    function stop() { clearTimeout(timer); timer = null; }
    function start() { stop(); if (!paused && !reduceQuery.matches) timer = setTimeout(next, HOLD_MS); }

    function syncPauseButton() {
      if (!pauseBtn) return;
      // Under reduced motion the board does not move, so no pause control is needed.
      pauseBtn.hidden = reduceQuery.matches;
      pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      pauseBtn.textContent = paused ? pauseBtn.getAttribute("data-play") : pauseBtn.getAttribute("data-pause");
    }

    if (words.length) {
      setInstant(words[0]);
      syncPauseButton();
      start();
      if (pauseBtn) {
        pauseBtn.addEventListener("click", function () {
          paused = !paused;
          syncPauseButton();
          if (paused) stop(); else start();
        });
      }
      var onMotionChange = function () {
        stop();
        if (reduceQuery.matches) setInstant(words[0]);
        syncPauseButton();
        start();
      };
      if (reduceQuery.addEventListener) reduceQuery.addEventListener("change", onMotionChange);
      else if (reduceQuery.addListener) reduceQuery.addListener(onMotionChange);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) stop(); else start();
      });
    }
  }

})();
