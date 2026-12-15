export function FinancialDetails() {
  return (
    <section className="detail-grid">
      <article className="panel">
      <div className="eyebrow">01 / Context</div>
      <h2>The challenge</h2>
      <p>Financial information is stored in relational databases, but users may not know SQL. How can they ask questions about their portfolio in natural language while keeping database access controlled?</p></article>
      <article className="panel">
      <div className="eyebrow">02 / Approach</div>
      <h2>The solution</h2>
      <p>A Streamlit interface, a local language model through Ollama, and Python business functions that retrieve portfolio balances, transactions and positions. The project explores function calling and Text-to-SQL as two approaches to structured data access.</p></article>
      <article className="panel architecture wide">
      <div className="eyebrow">03 / System design</div>
      <h2>Technical architecture</h2>
      <p>Target function-calling workflow</p>
      <div className="flow">
      <div className="node">Streamlit<small>User question</small></div><span>→</span>
      <div className="node">Ollama<small>Tool selection</small></div><span>→</span>
      <div className="node">Python tools<small>Business logic</small></div><span>→</span>
      <div className="node">SQLite<small>Read-only access</small></div></div>
      <p>Tool results are returned to the model to formulate an answer. The separate Text-to-SQL experiment uses an isolated in-memory database for a single client.</p></article>
      <article className="panel">
      <div className="eyebrow">04 / Engineering</div>
      <h2>Implementation &amp; quality</h2>
      <p>Parameterized SQL queries, separate database and business logic layers, unit tests and a GitHub Actions workflow. The demonstration uses synthetic data and does not implement real authentication.</p></article>
      <div className="panel">
      <h2>Project at a glance</h2>
      <p><strong>Type</strong><br />Personal engineering project</p>
      <p><strong>Focus</strong><br />Local LLMs · Data access · Software quality</p>
      <p><strong>Technologies</strong></p>
      <div className="tags"><span>Python</span><span>SQL</span><span>SQLite</span><span>Ollama</span><span>Streamlit</span><span>pytest</span><span>Ruff</span><span>uv</span><span>GitHub Actions</span></div></div>
      <div className="panel wide">
      <h2>Demo dataset</h2>
      <div className="metrics">
      <div className="metric"><strong>100</strong><small>Clients</small></div>
      <div className="metric"><strong>200</strong><small>Portfolios</small></div>
      <div className="metric"><strong>10k</strong><small>Transactions</small></div></div>
      <p>Synthetic data only. These figures describe the dataset, not model performance.</p></div></section>
  );
}
