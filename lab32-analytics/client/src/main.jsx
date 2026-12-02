import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';
import { line, scaleLinear, scalePoint, max } from 'd3';
import './style.css';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function PriceChart({ rows }) {
  const [active, setActive] = useState(null);
  const width = 840;
  const height = 330;
  const x = scalePoint(rows.map(({ category }) => category), [72, width - 35]).padding(.45);
  const y = scaleLinear([0, (max(rows, ({ averagePrice }) => averagePrice) || 1) * 1.18], [257, 36]).nice(5);
  const path = line().x(({ category }) => x(category)).y(({ averagePrice }) => y(averagePrice));
  const selected = rows.find(({ category }) => category === active);
  const tooltipBelow = selected && y(selected.averagePrice) < 145;

  return (
    <figure>
      <div className="plot-scroll">
        <div className="plot">
          <svg viewBox={`0 0 ${width} ${height}`} aria-labelledby="chart-label" role="group">
            <title id="chart-label">Average price in US dollars by product category</title>
            {y.ticks(5).map((tick) => (
              <g key={tick}>
                <line x1="72" x2={width - 35} y1={y(tick)} y2={y(tick)} className="gridline" />
                <text x="60" y={y(tick)} dy=".35em" textAnchor="end">{tick}</text>
              </g>
            ))}
            <text x="72" y="21" className="axis-label">Average price (USD)</text>
            <text x={width / 2} y="315" textAnchor="middle" className="axis-label">Product category</text>
            {rows.length > 1 && <path d={path(rows)} className="series" />}
            {rows.map(({ category, averagePrice, productCount }) => (
              <g key={category}>
                <text x={x(category)} y="282" textAnchor="middle">{category}</text>
                <circle cx={x(category)} cy={y(averagePrice)} r="22" tabIndex={0} role="img"
                  aria-label={`${category}: ${money.format(averagePrice)}, ${productCount} products`}
                  className="point-hit"
                  onMouseEnter={() => setActive(category)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(category)}
                  onBlur={() => setActive(null)} />
                <circle cx={x(category)} cy={y(averagePrice)} r={active === category ? 8 : 6}
                  className="point" aria-hidden="true" />
              </g>
            ))}
          </svg>
          {selected && <div role="tooltip" className={tooltipBelow ? "tooltip below" : "tooltip"}
            style={{ left: `${100 * x(selected.category) / width}%`, top: `${100 * y(selected.averagePrice) / height}%` }}>
            <strong>{selected.category}</strong>
            <span>{money.format(selected.averagePrice)} average</span>
            <small>{selected.productCount} products</small>
          </div>}
        </div>
      </div>
      <figcaption>Categories are sorted alphabetically. Hover over a point or focus it with Tab to see the exact price and product count.</figcaption>
    </figure>
  );
}

function Analytics() {
  const [state, setState] = useState({ loading: true, error: false, rows: [] });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const request = new AbortController();
    fetch('/api/analytics/summary', { signal: request.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(({ data }) => setState({ loading: false, error: false, rows: data }))
      .catch(() => {
        if (!request.signal.aborted) setState({ loading: false, error: true, rows: [] });
      });
    return () => request.abort();
  }, [attempt]);

  function refresh() {
    setState({ loading: true, error: false, rows: [] });
    setAttempt((previous) => previous + 1);
  }

  return <>
    <header><nav aria-label="Main navigation">
      <a className="brand" href="/">PixelMarket</a>
      <a className="current" href="/analytics" aria-current="page">Analytics</a>
    </nav></header>
    <main>
      <h1>Catalog price analytics</h1>
      <p className="intro">Compare average prices across the digital products in the catalog.</p>
      <section className="card" aria-labelledby="average-heading">
        <div className="section-top">
          <div>
            <h2 id="average-heading">Average price by category</h2>
            <p>{state.rows.length > 0 && `${state.rows.length} categories · ${state.rows.reduce((total, row) => total + row.productCount, 0)} products`}</p>
          </div>
          <button type="button" onClick={refresh} disabled={state.loading}>Refresh data</button>
        </div>
        {state.loading && <p role="status">Loading analytics…</p>}
        {state.error && <p role="alert">Analytics could not be loaded. Select Refresh data to try again.</p>}
        {!state.loading && !state.error && state.rows.length === 0 && <p role="status">The catalog is empty. Add products to see the chart.</p>}
        {state.rows.length > 0 && <PriceChart rows={state.rows} />}
      </section>
      {state.rows.length > 0 && <section className="card" aria-labelledby="values-heading">
        <h2 id="values-heading">Category totals</h2>
        <table>
          <caption className="sr-only">Average prices and product counts by category</caption>
          <thead><tr><th scope="col">Category</th><th scope="col">Average price</th><th scope="col">Products</th></tr></thead>
          <tbody>{state.rows.map(({ category, averagePrice, productCount }) => (
            <tr key={category}><th scope="row">{category}</th><td>{money.format(averagePrice)}</td><td>{productCount}</td></tr>
          ))}</tbody>
        </table>
      </section>}
    </main>
  </>;
}

createRoot(document.getElementById('root')).render(<Analytics />);
