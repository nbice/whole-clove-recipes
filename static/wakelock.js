(function () {
  if (!('wakeLock' in navigator)) return;

  let lock = null;

  async function acquire() {
    if (lock && !lock.released) return;
    try {
      lock = await navigator.wakeLock.request('screen');
    } catch (e) {
      // permissions, low battery, etc — no-op
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') acquire();
  });

  // Safari only grants the lock from a tap or key press, so keep trying on those
  ['touchend', 'click', 'keydown'].forEach(type => {
    document.addEventListener(type, acquire);
  });

  acquire();
})();
