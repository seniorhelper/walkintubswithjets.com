(function () {
  "use strict";
  var fig = document.getElementById("jm"); if (!fig) { return; }
  var T = {"back": "Back: 2 water jets aim a firm stream behind you. A V back layout is an option.", "calves": "Calves: 2 water jets aim moving water at the back of your lower legs.", "feet": "Feet: 2 water jets at the foot end send water across your soles.", "air": "Air: a separate 20-jet upgrade. Soft bubbles rise from the seat and floor."};
  var out = document.getElementById("jm-out"), chips = fig.querySelector(".jm-chips");
  function pick(k) {
    out.textContent = T[k];
    fig.setAttribute("data-on", k);
    Array.prototype.forEach.call(chips.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-z") === k)); });
  }
  chips.hidden = false;
  fig.addEventListener("click", function (e) { var t = e.target.closest("[data-z]"); if (t) { pick(t.getAttribute("data-z")); } });
  pick("back");
})();
