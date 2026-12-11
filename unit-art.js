// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Each entry is the inside of an SVG with viewBox 0 0 600 180; keep the left ~200 px light (the unit title sits there
// on narrow screens). Classes, styled in lib/units.css:
//   d  a stroke that draws itself in when the unit scrolls into view (--k orders the strokes)
//   t  text or a filled shape that fades in
//   a  faint chalk white instead of the unit colour;  faint  even fainter
// Add an entry when a unit's first lesson is added to index.html.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // 第 1 章 乘法公式: the (a + b)² square split into a², ab, ab, b²
    reset(P('M300 30H460V170H300Z') + P('M410 30V170', 'a') + P('M300 120H460', 'a') +
      Tx(355, 82, 'a²', 22, 'a', 'middle') + Tx(435, 150, 'b²', 18, 'a', 'middle') + Tx(560, 40, '(a + b)²', 24, 'breathe', 'end')),
    // 第 2 章 平方根與畢氏定理: a right triangle with squares on its legs, √2 breathes
    reset(P('M320 150H440V60Z') + P('M320 150V180', 'faint') + P('M440 60h60v90h-60', 'a') + P('M320 150h120v30h-120', 'faint') +
      Tx(560, 40, 'a² + b² = c²', 22, 'breathe', 'end')),
    // 第 3 章 因式分解: the cross of 十字交乘
    reset(P('M380 60L460 130M460 60L380 130') + Tx(360, 68, 'x', 24, 'a', 'end') + Tx(360, 138, 'x', 24, 'a', 'end') +
      Tx(480, 68, '+2', 24, 'a', 'start') + Tx(480, 138, '+3', 24, 'a', 'start') + Tx(560, 175, '(x + 2)(x + 3)', 22, 'breathe', 'end')),
    // 第 4 章 一元二次方程式: the formula, breathing
    reset(Tx(430, 90, 'x² − 5x + 6 = 0', 28, 'breathe', 'middle') + P('M300 110H560', 'a') + Tx(430, 150, 'x = 2  或  x = 3', 22, 'a', 'middle')),
    // 第 5 章 統計資料處理: a cumulative relative-frequency curve rising to 100%
    reset(P('M280 160H580', 'a') + P('M300 170V20', 'a') + P('M300 160L350 140L400 108L450 58L500 34L550 30') +
      Tx(560, 22, '100%', 22, 'breathe', 'end')),
  ];
})();
