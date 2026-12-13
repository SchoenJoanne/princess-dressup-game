// 衣橱和舞台上的小徽章
window.badge = (() => {
  const icons = {
    sets:'<path fill="#ea87ae" d="M15 4v4M25 4v4M10 12l6-5q4 5 8 0l6 5-3 8 10 13q-17 7-34 0l10-13z"/><path fill="#fff2bb" d="M13 19h14v4H13z"/><path fill="#fffcce" d="M30 1l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
    pose:'<path fill="#b28de9" d="M5 11q15 15 30-4l-11 14 6 9-7-1-5 9-1-9-10 3 9-11z"/><circle cx="19" cy="9" r="5" fill="#ffbc92"/>',
    face:'<circle fill="#ffd9b7" cx="20" cy="21" r="15"/><path fill="#af6b51" d="M4 21C2 0 34-2 36 17Q23 15 22 9Q17 18 4 21z"/><path d="M13 22v3M27 22v3M17 28q3 4 6 0" stroke-width="2.6"/>',
    dress:'<path fill="#87d5ed" d="M11 5q9 9 18 0l-4 13q11 6 12 15-17 7-34 0 2-10 12-15z"/><path d="M15 18h10M17 24l-4 10m10-10 4 10"/><path fill="#fff" d="M8 5l7 2-2 6-8-2zm24 0-7 2 2 6 8-2z"/>',
    top:'<path fill="#ffa6a5" d="M13 6Q20 15 27 6L38 14 32 22 29 20V34H11V20L8 22 2 14Z"/><path fill="#fff" d="M20 18c5-6 10 2 0 7-10-5-5-13 0-7z"/>',
    bottom:'<path fill="#bb9dec" d="M10 8h20v6l7 17q-16 6-34 0l7-17z"/><path d="M10 14h20M17 14l-4 18M23 14l4 18"/><circle fill="#ffd274" cx="20" cy="11" r="2"/>',
    hair:'<path fill="#c67c56" d="M20 4Q4 4 6 22q1 9-4 9 7 8 17-2 13 10 19 2-5-2-4-14Q33 4 20 4Z"/><path fill="#ffe0bd" d="M11 19q7-1 12-7l6 8c-1 14-17 14-18-1z"/><path stroke="#ffe49d" d="M11 13q3-6 9-6"/>',
    headwear:'<path fill="#ffcc57" d="M3 10l10 10L20 4l7 16 10-10-5 22H8Z"/><path fill="#f46297" d="M20 15l4 6-4 5-4-5z"/><path d="M8 28h24"/><g fill="#fff6ae"><circle cx="4" cy="10" r="3"/><circle cx="36" cy="10" r="3"/><circle cx="20" cy="5" r="3"/></g>',
    handheld:'<g fill="#d89967"><circle cx="10" cy="11" r="7"/><circle cx="30" cy="11" r="7"/><circle cx="20" cy="22" r="14"/></g><ellipse cx="20" cy="26" rx="8" ry="6" fill="#ffe4bc"/><path d="M14 19v1M26 19v1M19 24h2" stroke-width="3"/>',
    bag:'<path fill="none" stroke-width="3" d="M12 18Q12-6 25 7Q28 10 28 18"/><path fill="#ff8faa" d="M7 14h26l3 20H4z"/><path d="M7 15q13 16 26 0"/><circle fill="#ffdd85" cx="20" cy="23" r="4"/>',
    shoes:'<path fill="#9ae3dd" d="M5 10q15 24 24 13 11 0 8 7H18L8 21v10H5z"/><path fill="#fffcbf" d="M28 13l2 6 5 1-5 2-2 5-2-5-6-2 6-1z"/>',
    scene:'<path fill="#ffe3b6" d="M5 17h30v18H5zM14 10h12v23H14z"/><path fill="#ae91ea" d="M2 18l7-11 6 11zm23 0 6-11 7 11zM13 11l7-10 7 10zM16 35v-7q4-9 8 0v7Z"/><path d="M20 16v3"/>',
    sound:'<path fill="#ffe4a7" d="M4 15h6l10-9v28l-10-9H4z"/><path stroke-width="3" d="M26 13q6 7 0 14M31 7q11 13 0 26"/>',
    mute:'<path fill="#ffe4a7" d="M4 15h6l10-9v28l-10-9H4z"/><path stroke-width="3" d="M26 15l10 10m-10 0 10-10"/>',
    random:'<g transform="rotate(-15 20 20)"><rect x="5" y="5" width="30" height="30" rx="7" fill="#ad8cec"/><path stroke="white" stroke-width="5" d="M13 13h.1m14 0h.1M20 20h.1M13 27h.1m14 0h.1"/></g>',
    reset:'<path fill="#ffcb72" d="M8 26L28 4 36 12 14 32 4 36Z"/><path fill="#ff8eb6" d="M24 8l5-5 8 8-5 5z"/><path d="M8 26l6 6"/>',
    confetti:'<path fill="#ffad86" d="M4 36l8-24 16 16z"/><path d="M10 19l11 11M8 26l6 6M20 4q7 4-2 10M26 21q7-6 10 1"/><path fill="#fbd559" d="M31 2l2 5 5 1-4 3v5l-4-3-5 1 2-5-2-4 5 1z"/><circle cx="34" cy="30" r="2" fill="#a186ec"/>',
    photo:'<path fill="#fff5dd" d="M3 12h9l4-6h9l4 6h8v22H3z"/><circle cx="20" cy="22" r="8" fill="#bc9bea"/><circle cx="18" cy="20" r="2.5" fill="white" stroke="none"/>'
  };
  return key=>'<svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="'+(['sound','mute'].includes(key)?'#fff2cd':'#713e65')+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">'+icons[key]+'</svg>';
})();
