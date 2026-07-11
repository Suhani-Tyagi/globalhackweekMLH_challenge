/* Generates a card from analysis data only. It never reads or draws the uploaded image. */
(function () {
  function roundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  }

  function downloadPaletteCard({ season, undertone, depth, description, colors }) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1500;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;

    const seasonTints = {
      Spring: ['#FFF5E1', '#FFB347'], Summer: ['#F2EFF9', '#AEC6CF'],
      Autumn: ['#FFF3E8', '#CD853F'], Winter: ['#EEF4FF', '#6878A8']
    };
    const [background, accent] = seasonTints[season] || ['#FFFCFD', '#9B8AB8'];
    const gradient = ctx.createLinearGradient(0, 0, width, canvas.height);
    gradient.addColorStop(0, background);
    gradient.addColorStop(1, '#FFFFFF');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, canvas.height);

    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.18;
    ctx.beginPath(); ctx.arc(1040, 145, 210, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(135, 1370, 250, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#6E6478';
    ctx.font = '500 28px sans-serif';
    ctx.letterSpacing = '4px';
    ctx.fillText('YOUR PERSONAL PALETTE', 90, 110);
    ctx.letterSpacing = '0px';
    ctx.fillStyle = '#3D3548';
    ctx.font = '700 92px Georgia, serif';
    ctx.fillText(season, 90, 220);
    ctx.font = 'italic 42px Georgia, serif';
    ctx.fillStyle = '#6E6478';
    ctx.fillText('Color Season', 94, 276);

    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    roundedRect(ctx, 90, 340, 1020, 145, 34);
    ctx.fillStyle = '#3D3548';
    ctx.font = '600 34px sans-serif';
    ctx.fillText(`${undertone} undertone  •  ${depth} depth`, 140, 426);

    ctx.fillStyle = '#6E6478';
    ctx.font = '400 31px sans-serif';
    const words = description.split(' ');
    let line = '', y = 570;
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > 970 && line) { ctx.fillText(line, 90, y); line = word; y += 45; }
      else line = next;
    }
    if (line) ctx.fillText(line, 90, y);

    const tile = 220, gap = 30, startX = 90, startY = 710;
    colors.forEach((color, index) => {
      const x = startX + (index % 4) * (tile + gap);
      const row = Math.floor(index / 4);
      const swatchY = startY + row * 255;
      ctx.fillStyle = color;
      roundedRect(ctx, x, swatchY, tile, tile, 28);
      ctx.fillStyle = '#4D4555';
      ctx.font = '600 23px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(color.toUpperCase(), x + tile / 2, swatchY + tile + 38);
      ctx.textAlign = 'left';
    });
    ctx.fillStyle = '#6E6478';
    ctx.font = '500 24px sans-serif';
    ctx.fillText('Color Palette Finder', 90, 1430);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${season.toLowerCase()}-palette-card.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }, 'image/png');
  }
  window.downloadPaletteCard = downloadPaletteCard;
})();
