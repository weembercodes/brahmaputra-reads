/* Brahmaputra Reads: concept site by Ember Codes. No libraries. */
(function () {
  "use strict";
  var q = function (s, r) { return (r || document).querySelector(s); };
  var qa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function inr(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); }

  var mb = q(".menu-btn"), nav = q("#nav");
  if (mb) mb.addEventListener("click", function () { var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o ? "true" : "false"); mb.textContent = o ? "Close" : "Menu"; });

  /* impact slider: what an amount buys (book 150, camp seat 600, classroom kit 2,500) */
  var imp = q("#impact");
  if (imp) {
    var amt = q("#amt");
    function upd() {
      var a = +amt.value, monthly = q('input[name="freq"]:checked', imp).value === "month", yr = monthly ? a * 12 : a, rows = [];
      q("#amt-out").textContent = inr(a) + (monthly ? " a month" : "");
      if (yr >= 2500) rows.push([Math.floor(yr / 2500), Math.floor(yr / 2500) === 1 ? "classroom kit of 120 books" : "classroom kits of 120 books"]);
      var rest = yr >= 2500 ? yr % 2500 : yr;
      if (yr >= 600) rows.push([Math.floor(yr / 600), Math.floor(yr / 600) === 1 ? "child through a ten-day reading camp" : "children through a ten-day reading camp"]);
      rows.unshift([Math.floor(yr / 150), Math.floor(yr / 150) === 1 ? "picture book for the boat library" : "picture books for the boat library"]);
      q("#buys").innerHTML = rows.slice(0, 3).map(function (r, i) { return "<li><b>" + r[0] + "</b><span>" + (i ? "or " : "") + r[1] + (monthly && i === 0 ? " each year" : "") + "</span></li>"; }).join("");
    }
    amt.addEventListener("input", upd); imp.addEventListener("change", upd); upd();
  }

  /* volunteer matching */
  var vf = q("#vol");
  if (vf) {
    function match() {
      var langs = qa('input[name="lang"]:checked', vf).map(function (i) { return i.value; }), when = qa('input[name="when"]:checked', vf).map(function (i) { return i.value; }), n = 0;
      qa(".role").forEach(function (r) {
        var rl = r.dataset.langs.split(" "), rw = r.dataset.when.split(" ");
        var ok = langs.length && when.length && langs.some(function (l) { return rl.indexOf(l) > -1; }) && when.some(function (w) { return rw.indexOf(w) > -1; });
        r.classList.toggle("match", !!ok); q(".tagm", r).hidden = !ok; if (ok) n++;
      });
      q("#match-line").textContent = !langs.length || !when.length ? "Pick a language and a time to see your matches." : n ? n + (n === 1 ? " role fits you." : " roles fit you.") : "No exact match yet. Try adding a time or a language.";
      q("#minor").hidden = vf.age.value !== "minor";
      return n;
    }
    vf.addEventListener("change", match); match();
    vf.addEventListener("submit", function (e) {
      e.preventDefault();
      q("#v-name-err").textContent = vf.name.value.trim().length > 1 ? "" : "Please add your name.";
      q("#v-email-err").textContent = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(vf.email.value.trim()) ? "" : "Please add a valid email.";
      if (q("#v-name-err").textContent) return vf.name.focus();
      if (q("#v-email-err").textContent) return vf.email.focus();
      var roles = qa(".role.match h3").map(function (h) { return h.textContent; }), box = q("#vol-ok");
      q("h2", box).textContent = "Thank you, " + vf.name.value.trim().split(" ")[0] + "!";
      q("p", box).textContent = (roles.length ? "Your matches: " + roles.join(", ") + ". " : "") + "On a real site, a volunteer coordinator would write within a week to invite you to a short orientation. This is a concept, so nothing was sent.";
      vf.hidden = true; box.hidden = false; box.focus();
    });
  }
})();
