import { T } from "@/components/Language";
export function FinancialDetails() {
  return (
    <section className="detail-grid">
      <article className="panel">
      <div className="eyebrow"><T text={"01 / Context"} /></div>
      <h2><T text={"The challenge"} /></h2>
      <p><T text={"Financial information is stored in relational databases, but users may not know SQL. How can they ask questions about their portfolio in natural language while keeping database access controlled?"} /></p></article>
      <article className="panel">
      <div className="eyebrow"><T text={"02 / Approach"} /></div>
      <h2><T text={"The solution"} /></h2>
      <p><T text={"A Streamlit interface, a local language model through Ollama, and Python business functions that retrieve portfolio balances, transactions and positions. The project explores function calling and Text-to-SQL as two approaches to structured data access."} /></p></article>
      <article className="panel architecture wide">
      <div className="eyebrow"><T text={"03 / System design"} /></div>
      <h2><T text={"Technical architecture"} /></h2>
      <p><T text={"Target function-calling workflow"} /></p>
      <div className="flow">
      <div className="node">Streamlit<small><T text={"User question"} /></small></div><span>→</span>
      <div className="node">Ollama<small><T text={"Tool selection"} /></small></div><span>→</span>
      <div className="node"><T text={"Python tools"} /><small><T text={"Business logic"} /></small></div><span>→</span>
      <div className="node">SQLite<small><T text={"Read-only access"} /></small></div></div>
      <p><T text={"Tool results are returned to the model to formulate an answer. The separate Text-to-SQL experiment uses an isolated in-memory database for a single client."} /></p></article>
      <article className="panel">
      <div className="eyebrow"><T text={"04 / Engineering"} /></div>
      <h2><T text={"Implementation & quality"} /></h2>
      <p><T text={"Parameterized SQL queries, separate database and business logic layers, unit tests and a GitHub Actions workflow. The demonstration uses synthetic data and does not implement real authentication."} /></p></article>
      <div className="panel">
      <h2><T text={"Project at a glance"} /></h2>
      <p><strong>Type</strong><br /><T text={"Personal engineering project"} /></p>
      <p><strong><T text={"Focus"} /></strong><br /><T text={"Local LLMs · Data access · Software quality"} /></p>
      <p><strong><T text={"Technologies"} /></strong></p>
      <div className="tags"><span>Python</span><span>SQL</span><span>SQLite</span><span>Ollama</span><span>Streamlit</span><span>pytest</span><span>Ruff</span><span>uv</span><span>GitHub Actions</span></div></div>
      <div className="panel wide">
      <h2><T text={"Demo dataset"} /></h2>
      <div className="metrics">
      <div className="metric"><strong>100</strong><small>Clients</small></div>
      <div className="metric"><strong>200</strong><small><T text={"Portfolios"} /></small></div>
      <div className="metric"><strong>10k</strong><small>Transactions</small></div></div>
      <p><T text={"Synthetic data only. These figures describe the dataset, not model performance."} /></p></div></section>
  );
}
