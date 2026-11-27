// Hearth Ledger — small SVG charts, drawn by hand from the household's
// own figures. No chart library: a bar chart is a row of rectangles, a donut
// is a circle with a dash pattern, and both stay readable at phone width.

export function barChart(rows, options = {}) {
  const width = options.width ?? 560;
  const rowHeight = 34;
  const labelWidth = 110;
  const height = rows.length * rowHeight + 8;
  const max = Math.max(...rows.map((r) => r.value), 1);
  const barArea = width - labelWidth - 64;
  const bars = rows.map((row, i) => {
    const y = 8 + i * rowHeight;
    const w = Math.max(2, (row.value / max) * barArea);
    return `<g>
      <text x="0" y="${y + 15}" class="chart-label">${escapeXml(row.label)}</text>
      <rect x="${labelWidth}" y="${y + 2}" width="${w}" height="18" rx="4" fill="${row.color}"/>
      <text x="${labelWidth + w + 8}" y="${y + 15}" class="chart-value">$${Math.round(row.value).toLocaleString("en-US")}</text>
    </g>`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart of ${escapeXml(options.label ?? "spending")}" class="chart">${bars}</svg>`;
}

export function donutChart(segments, options = {}) {
  const size = options.size ?? 220;
  const center = size / 2;
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  let offset = 0;
  const arcs = segments.map((segment) => {
    const fraction = segment.value / total;
    const dash = fraction * circumference;
    const gap = circumference - dash;
    const circle = `<circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="${segment.color}" stroke-width="26" stroke-dasharray="${dash.toFixed(1)} ${gap.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${center} ${center})"/>`;
    offset += dash;
    return circle;
  }).join("");
  const legend = segments.map((segment) => {
    const share = Math.round((segment.value / total) * 100);
    return `<li><span class="dot" style="background:${segment.color}"></span>${escapeXml(segment.label)} — <strong>${share}%</strong></li>`;
  }).join("");
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart of spending by category" class="donut">
      <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="#efe7d8" stroke-width="26"/>
      ${arcs}
      <text x="${center}" y="${center - 4}" text-anchor="middle" class="donut-total">$${Math.round(total).toLocaleString("en-US")}</text>
      <text x="${center}" y="${center + 18}" text-anchor="middle" class="donut-caption">spent in Nov</text>
    </svg>
    <ul class="donut-legend">${legend}</ul>
  </div>`;
}

export function trendChart(points, options = {}) {
  const width = options.width ?? 560;
  const height = 180;
  const padLeft = 44;
  const padBottom = 24;
  const max = Math.max(...points.map((p) => p.value), 1);
  const stepX = (width - padLeft - 12) / Math.max(points.length - 1, 1);
  const coords = points.map((point, i) => {
    const x = padLeft + i * stepX;
    const y = height - padBottom - (point.value / max) * (height - padBottom - 24);
    return { x, y, ...point };
  });
  const line = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const area = `${line} L${coords[coords.length - 1].x.toFixed(1)},${height - padBottom} L${coords[0].x.toFixed(1)},${height - padBottom} Z`;
  const dots = coords.map((c) => `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4" fill="#2e6f57"/><text x="${c.x.toFixed(1)}" y="${(height - 6).toFixed(1)}" text-anchor="middle" class="chart-label">${escapeXml(c.label)}</text><text x="${c.x.toFixed(1)}" y="${(c.y - 10).toFixed(1)}" text-anchor="middle" class="chart-value">$${Math.round(c.value).toLocaleString("en-US")}</text>`).join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Monthly spending trend" class="chart"><path d="${area}" fill="#2e6f57" opacity="0.12"/><path d="${line}" fill="none" stroke="#2e6f57" stroke-width="2.5" stroke-linejoin="round"/>${dots}</svg>`;
}

export function escapeXml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
