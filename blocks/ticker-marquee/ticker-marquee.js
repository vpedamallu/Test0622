/*
 * Ticker Marquee Block
 * Renders a continuously scrolling horizontal strip of short text items
 * (e.g. activity names) separated by a middot. Authored as a simple list
 * of items; the block duplicates the track to create a seamless loop.
 */

export default function decorate(block) {
  // Collect item labels from authored rows/cells.
  const items = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const text = cell.textContent.trim();
      if (text) items.push(text);
    });
  });

  // Build a single track of spans separated by separators.
  const buildTrack = () => {
    const track = document.createElement('div');
    track.className = 'ticker-marquee-track';
    items.forEach((label, i) => {
      const span = document.createElement('span');
      span.className = 'ticker-marquee-item';
      span.textContent = label;
      track.append(span);
      if (i < items.length - 1 || items.length > 1) {
        const sep = document.createElement('span');
        sep.className = 'ticker-marquee-sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '·';
        track.append(sep);
      }
    });
    return track;
  };

  block.textContent = '';
  // Duplicate the track so the animation can loop seamlessly.
  block.append(buildTrack(), buildTrack());
}
