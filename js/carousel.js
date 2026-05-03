(function () {
  var track = document.getElementById("carouselTrack");
  if (!track) return;

  var count = parseInt(track.getAttribute("data-count"), 10) || track.children.length;
  if (count < 1) return;

  var index = 0;
  var touchStartX = null;
  var btnPrev = document.getElementById("carouselPrev");
  var btnNext = document.getElementById("carouselNext");

  function setRotation() {
    var deg = (-360 / count) * index;
    track.style.transform = "rotateY(" + deg + "deg)";
  }

  function next() {
    index = (index + 1) % count;
    setRotation();
  }

  function prev() {
    index = (index - 1 + count) % count;
    setRotation();
  }

  if (btnPrev) btnPrev.addEventListener("click", prev);
  if (btnNext) btnNext.addEventListener("click", next);

  track.addEventListener(
    "touchstart",
    function (e) {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );

  track.addEventListener(
    "touchend",
    function (e) {
      if (touchStartX == null || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 40) {
        if (dx < 0) next();
        else prev();
      }
    },
    { passive: true }
  );

  setRotation();
})();
