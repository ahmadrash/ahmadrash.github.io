(function () {
  var root = document.querySelector("[data-publications]");
  if (!root) return;

  var entries = Array.prototype.slice.call(root.querySelectorAll(".pub-entry"));
  var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-filter]"));
  var count = root.querySelector("[data-count]");
  var total = entries.length;
  var active = "all";

  // Topic slugs used before the six-category scheme, kept so saved links still work.
  var legacy = {
    alignment: "alignment-decoding",
    efficiency: "efficient-ml",
    reliability: "reliability-evaluation",
    "language-modeling": "nlp-generation"
  };

  function topicFromLocation() {
    var params = new URLSearchParams(window.location.search);
    var topic = params.get("topic");
    if (!topic) {
      var hash = window.location.hash.replace(/^#/, "");
      if (hash.indexOf("topic=") === 0) topic = hash.slice(6);
    }
    topic = topic || "all";
    return legacy[topic] || topic;
  }

  function entryByHash() {
    var hash = window.location.hash.replace(/^#/, "");
    if (!hash || hash.indexOf("topic=") === 0) return null;
    var target = document.getElementById(hash);
    return target && target.classList.contains("pub-entry") ? target : null;
  }

  function writeUrl(push) {
    var url = new URL(window.location.href);
    if (active === "all") url.searchParams.delete("topic");
    else url.searchParams.set("topic", active);
    if (url.hash.indexOf("#topic=") === 0) url.hash = "";
    var next = url.pathname + url.search + url.hash;
    if (next === window.location.pathname + window.location.search + window.location.hash) return;
    window.history[push ? "pushState" : "replaceState"]({}, "", next);
  }

  function applyFilter(topic) {
    var known = buttons.some(function (button) { return button.getAttribute("data-filter") === topic; });
    active = known ? topic : "all";
    var visible = 0;
    entries.forEach(function (entry) {
      var topics = (entry.getAttribute("data-topics") || "").split(/\s+/);
      var show = active === "all" || topics.indexOf(active) !== -1;
      entry.hidden = !show;
      if (show) visible += 1;
    });

    document.querySelectorAll("[data-year-group]").forEach(function (group) {
      group.hidden = !group.querySelector(".pub-entry:not([hidden])");
    });

    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-filter") === active ? "true" : "false");
    });

    if (count) {
      count.textContent = active === "all"
        ? total + " publications"
        : "Showing " + visible + " of " + total + " publications";
    }
  }

  function revealHashTarget() {
    var target = entryByHash();
    if (!target) return;
    if (target.hidden) {
      applyFilter("all");
      writeUrl(false);
    }
    target.scrollIntoView();
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter"));
      writeUrl(true);
    });
  });

  window.addEventListener("popstate", function () {
    applyFilter(topicFromLocation());
  });
  window.addEventListener("hashchange", revealHashTarget);

  applyFilter(topicFromLocation());
  writeUrl(false);
  revealHashTarget();
})();
