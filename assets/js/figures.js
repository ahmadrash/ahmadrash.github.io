// Opens figures in a dialog. Without JavaScript the links go to the full image.
(function () {
  var links = document.querySelectorAll("a[data-zoom]");
  if (!links.length || typeof HTMLDialogElement !== "function") return;

  var dialog = document.createElement("dialog");
  dialog.className = "figure-dialog";
  dialog.setAttribute("aria-label", "Enlarged figure");
  dialog.innerHTML =
    '<div class="figure-dialog-bar"><a target="_blank" rel="noopener">Open original</a>' +
    '<button type="button">Close</button></div><div class="figure-dialog-body" tabindex="0" role="region" aria-label="Figure, scrollable"><img alt=""></div>';
  document.body.appendChild(dialog);

  var image = dialog.querySelector("img");
  var original = dialog.querySelector("a");

  dialog.querySelector("button").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      var thumb = link.querySelector("img");
      image.src = link.href;
      image.alt = thumb ? thumb.alt : link.getAttribute("data-alt") || "";
      original.href = link.href;
      dialog.showModal();
      dialog.querySelector("button").focus();
    });
  });
})();
