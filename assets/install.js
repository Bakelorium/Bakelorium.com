// Platform detection for /install/. detectPlatform is pure so node can test it.

// One of "android", "ios", "windows", "macos", "linux", or null.
// iPadOS 13+ reports itself as a Mac, so a "Mac" with a touch screen is iOS.
function detectPlatform(userAgent, platform, maxTouchPoints) {
  var ua = String(userAgent || "");
  var pf = String(platform || "");
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua) || /iphone|ipad|ipod/i.test(pf)) return "ios";
  if (/mac/i.test(pf) || /macintosh|mac os x/i.test(ua)) {
    return maxTouchPoints > 1 ? "ios" : "macos";
  }
  if (/win/i.test(pf) || /windows/i.test(ua)) return "windows";
  if (/cros/i.test(ua)) return null;
  if (/linux|x11/i.test(pf) || /linux|x11/i.test(ua)) return "linux";
  return null;
}

// Copies the detected platform's row into the "For your device" band and
// shows it. Leaves the band hidden when nothing matched.
function showDetectedPlatform(doc, id) {
  if (!id) return;
  var row = doc.querySelector('.install-item[data-platform="' + id + '"]');
  var band = doc.getElementById("install-detected");
  if (!row || !band) return;
  var copy = row.cloneNode(true);
  copy.classList.add("is-detected");
  band.querySelector(".install-detected-slot").appendChild(copy);
  band.hidden = false;
}

// Lets node (and its tests) require this file; browsers skip it.
if (typeof module !== "undefined") {
  module.exports = { detectPlatform: detectPlatform };
}
