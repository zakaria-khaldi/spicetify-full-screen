// NAME: Full Screen
// AUTHOR: zakaria-khaldi
// DESCRIPTION: Press F11 to make Spotify take the whole screen, and F11 again to go back.

(function fullScreen() {
  const page = document.documentElement;

  // In full screen, Chromium keeps F11 for itself unless the page asks for it.
  // Asking for Escape too means it only closes menus and dialogs, as in Firefox's F11 mode.
  // Spotify's own full screen view of the playing song still closes with Escape.
  function claimKeys() {
    const keys = document.fullscreenElement === page ? ["F11", "Escape"] : ["F11"];
    navigator.keyboard?.lock?.(keys).catch((error) => console.error("[fullScreen]", error));
  }
  claimKeys();
  document.addEventListener("fullscreenchange", claimKeys);

  async function toggle() {
    try {
      // Also leaves Spotify's own full screen view of the playing song.
      if (document.fullscreenElement) await document.exitFullscreen();
      else await page.requestFullscreen();
    } catch (error) {
      console.error("[fullScreen]", error);
      window.Spicetify?.showNotification?.("Could not change full screen mode", true);
    }
  }

  // Capture phase, so it works wherever the focus is, including the search box.
  window.addEventListener("keydown", (event) => {
    if (event.key !== "F11" || event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) toggle();
  }, true);

  // The same switch in the profile menu, for keyboards without an easy F11.
  (function addMenuItem() {
    if (!window.Spicetify?.Menu?.Item || !Spicetify.Platform) return setTimeout(addMenuItem, 200);
    const item = new Spicetify.Menu.Item("Full screen (F11)", !!document.fullscreenElement, toggle);
    item.register();
    document.addEventListener("fullscreenchange", () => item.setState(!!document.fullscreenElement));
  })();
})();
