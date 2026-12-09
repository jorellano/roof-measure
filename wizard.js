/* Wizard steps (Measure B layout). The measuring logic stays in app.js. */
(function () {
  const $ = (id) => document.getElementById(id), B = document.body, result = $("result");
  const isOn = () => result.style.display === "block";
  const refit = () => {
    try {
      if (typeof mapObj === "undefined" || !mapObj) return;
      mapObj.invalidateSize();
      const g = (typeof facetGroup !== "undefined" && facetGroup && facetGroup.getLayers().length) ? facetGroup : featGroup;
      if (g && g.getLayers().length) mapObj.fitBounds(g.getBounds(), { padding: [28, 28], maxZoom: 20 });
    } catch (e) { /* map not ready */ }
  };
  const text = (id) => ($(id) ? $(id).textContent : "");
  const setPitch = (v) => { const b = document.querySelector(`#pitch button[data-v="${v}"]`); if (b) b.click(); };
  let step = 1;
  const labels = ["ADDRESS", "YOUR ROOF", "PITCH", "SQUARES AND SECTIONS"];
  const go = (n) => {
    step = n; B.dataset.step = n;
    $("wz-label").textContent = `STEP ${n} OF 4 · ${labels[n - 1]}`;
    document.querySelectorAll(".wz-prog i").forEach((i, k) => { i.classList.toggle("on", k < n - 1); i.classList.toggle("cur", k === n - 1); });
    const done = $("wz-done"); done.innerHTML = "";
    const card = (k, v) => { const d = document.createElement("div"); d.className = "dcard"; d.innerHTML = '<span class="ck">✓</span><div><small></small><b></b></div>'; d.querySelector("small").textContent = k; d.querySelector("b").textContent = v; return d; };
    if (n >= 2) done.appendChild(card("Address", (text("r-addr").split(" · ")[0]) || $("addr").value));
    if (n >= 3) done.appendChild(card("Roof confirmed", text("r-plan") + " sq ft footprint"));
    if (n >= 4) done.appendChild(card("Pitch", text("r-pitch")));
    $("wz-back").style.visibility = n === 1 ? "hidden" : "visible";
    const top = document.querySelector(".wz-top"); if (top && !$("wz-roofy")) top.style.display = n === 1 ? "none" : "flex";
    if (n === 2 || n === 4) { setTimeout(refit, 60); setTimeout(refit, 400); }
    window.scrollTo(0, 0);
  };
  window.__wzgo = go;
  let last = false;
  new MutationObserver(() => {
    const on = isOn(); if (on === last) return; last = on;
    if (on) go(2); else if (step !== 1) go(1);
  }).observe(result, { attributes: true, attributeFilter: ["style"] });
  $("wz-yes").onclick = () => go(3);
  $("wz-back").onclick = () => go(Math.max(1, step - 1));
  document.querySelectorAll("#wz-opts .opt").forEach((b) => b.onclick = () => { document.querySelectorAll("#wz-opts .opt").forEach((x) => x.classList.toggle("on", x === b)); });
  $("wz-cont").onclick = () => { const on = document.querySelector("#wz-opts .opt.on"); if (on) setPitch(on.dataset.v); go(4); };
  go(1);
})();
