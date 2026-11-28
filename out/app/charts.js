// Charts drawn from computed totals only: a donut of spending share
// (CSS conic gradient) and the per-category budget bars.
function donutStyle(spending) {
  const total = spending.reduce((s, c) => s + c.spent, 0);
  if (!total) return "background:#edf0e6";
  let acc = 0;
  const stops = spending.map((c) => {
    const start = (acc / total) * 360;
    acc += c.spent;
    const end = (acc / total) * 360;
    return c.color + " " + start.toFixed(1) + "deg " + end.toFixed(1) + "deg";
  });
  return "background:conic-gradient(" + stops.join(", ") + ")";
}

function donutLegend(spending) {
  const total = spending.reduce((s, c) => s + c.spent, 0);
  return spending
    .map((c) => "<li><i style=\"background:" + c.color + "\"></i>" + c.label + " " + pct(c.spent, total) + "%</li>")
    .join("");
}

function budgetBarsHtml(spending) {
  return spending
    .map((c) => {
      const p = pct(c.spent, c.budget);
      const cls = p > 100 ? "bar-fill over" : p >= 90 ? "bar-fill warn" : "bar-fill";
      return (
        "<div class=\"bar-row\"><span>" + c.label + "</span>" +
        "<div class=\"bar-track\"><div class=\"" + cls + "\" style=\"width:" + Math.min(p, 100) + "%\"></div></div>" +
        "<span class=\"num\">" + money(c.spent) + " / " + money(c.budget) + "</span></div>"
      );
    })
    .join("");
}
