'use strict';
// 文字を大きくする設定。画面を描く前に拡大率を決める。幅320px分は残す。
try {
  if (localStorage.getItem('hatake.biyori.v1.text') === 'large') {
    document.documentElement.dataset.text = 'large';
    const scale = Math.max(1, Math.min(1.2, Math.min(screen.width, screen.height) / 320)).toFixed(3);
    document.querySelector('meta[name=viewport]').content = 'initial-scale=' + scale + ',viewport-fit=cover';
  }
} catch {}
