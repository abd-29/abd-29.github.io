import { ImageSlot } from "@/components/ImageSlot";

export default function AboutPage() {
  return (
    <main className="about">
      <h1 className="page-title">About<span className="blue">.</span></h1>
      <p className="lead">A journey through mathematics, data and software engineering.</p>
      <section className="introbox">
      <div>
      <div className="eyebrow">A little about me</div>
      <h2>Building reliable solutions with data.</h2>
      <p>I&apos;m Abdoulaye Wade Touré, a Data Science master&apos;s student and GNSS algorithms apprentice. My background in applied mathematics and statistics shapes how I approach data engineering, software development and intelligent applications.</p></div>
      <div className="focus">
      <div className="eyebrow">My focus</div><strong>Data Engineering</strong><span>Data pipelines · Cloud · Software architecture</span></div></section>
      <div className="layout">
      <section>
      <h2 className="section-title">Professional experience</h2>
      <div className="timeline">
      <article className="entry">
      <div className="entry-head">
      <div className="logo-slot"><ImageSlot src="/images/logos/safran.webp" alt="safran" /></div>
      <div>
      <div className="date">September 2025 — Present</div>
      <h3>Safran Data Systems</h3>
      <div className="role">Mathematics &amp; GNSS Algorithms Apprentice</div></div></div>
      <ul>
      <li>Develop and evaluate positioning and estimation algorithms for satellite navigation.</li>
      <li>Work on numerical modelling, filtering and GNSS data processing.</li></ul>
      <div className="tags"><span>Python</span><span>GNSS</span><span>Kalman filtering</span><span>Optimization</span></div></article>
      <article className="entry">
      <div className="entry-head">
      <div className="logo-slot"><ImageSlot src="/images/logos/quantlake.webp" alt="quantlake" /></div>
      <div>
      <div className="date">Previous internship</div>
      <h3>Quantlake</h3>
      <div className="role">Data &amp; Software Engineering Intern</div></div></div>
      <ul>
      <li>Develop data ingestion pipelines and cloud-based applications.</li>
      <li>Build intelligent solutions for querying financial data.</li></ul>
      <div className="tags"><span>Python</span><span>SQL</span><span>AWS</span><span>ETL</span><span>FastAPI</span><span>RAG</span></div></article></div>
      <h2 className="section-title">Volunteering</h2>
      <div className="timeline">
      <article className="entry">
      <div className="entry-head">
      <div className="logo-slot"><ImageSlot src="/images/logos/arser.webp" alt="arser" /></div>
      <div>
      <div className="date">May 2026 — Present</div>
      <h3>ARSER</h3>
      <div className="role">Volunteer Software Developer</div></div></div>
      <ul>
      <li>Develop and deploy digital platforms for student association services.</li></ul>
      <div className="tags"><span>JavaScript</span><span>PostgreSQL</span><span>Supabase</span><span>GitHub</span></div></article></div></section><aside>
      <h2 className="section-title">Education</h2>
      <div className="panel">
      <div className="edu">
      <div className="logo-slot"><ImageSlot src="/images/logos/ubs.webp" alt="ubs" /></div>
      <div><strong>Master’s in Data Science</strong>
      <p>Université Bretagne Sud</p></div></div>
      <div className="edu">
      <div className="logo-slot"><ImageSlot src="/images/logos/reims.webp" alt="reims" /></div>
      <div><strong>Master 1 in Statistics</strong>
      <p>Université de Reims</p></div></div>
      <div className="edu">
      <div className="logo-slot"><ImageSlot src="/images/logos/bachelor.webp" alt="bachelor" /></div>
      <div><strong>Bachelor’s in Applied Mathematics</strong></div></div></div>
      <h2 className="section-title">Technical skills</h2>
      <div className="panel skills">
      <h3>Languages &amp; databases</h3>
      <div className="tags"><span>Python</span><span>SQL</span><span>R</span><span>C</span><span>PostgreSQL</span></div>
      <h3>Data engineering</h3>
      <div className="tags"><span>ETL</span><span>Airflow</span><span>dbt</span><span>Kafka</span></div>
      <h3>Cloud &amp; software</h3>
      <div className="tags"><span>AWS</span><span>Docker</span><span>Git</span><span>GitHub Actions</span><span>FastAPI</span></div>
      <h3>AI &amp; analytics</h3>
      <div className="tags"><span>Machine Learning</span><span>RAG</span><span>Ollama</span><span>Power BI</span><span>Dash</span><span>Streamlit</span></div></div></aside></div>
      <p className="notice" aria-live="polite"></p></main>
  );
}
