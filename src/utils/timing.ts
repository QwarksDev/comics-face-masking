export function throttle(fn: () => void, intervalMs: number) {
  let waiting = false;
  let pending = false;

  const release = () => {
    if (!pending) {
      waiting = false;
      return;
    }
    pending = false;
    fn();
    setTimeout(release, intervalMs);
  };

  return () => {
    if (waiting) {
      pending = true;
      return;
    }
    waiting = true;
    fn();
    setTimeout(release, intervalMs);
  };
}
