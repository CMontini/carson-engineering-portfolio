import SiteShell from "../components/SiteShell";

const credentials = [
  { title: "Introduction to Systems Engineering Specialization", issuer: "University of Colorado Boulder", date: "December 2026", id: "BIG9B2B21O5O", type: "Specialization", url: "https://www.coursera.org/account/accomplishments/specialization/BIG9B2B21O5O" },
  { title: "Introduction to Machine Learning", issuer: "Duke University", date: "December 2026", id: "7QTLKVG1BMP9", type: "Course certificate", url: "https://www.coursera.org/account/accomplishments/records/7QTLKVG1BMP9" },
  { title: "Systems Engineering and Program Management", issuer: "University of Colorado Boulder", date: "December 2026", id: "E6NK6U9XOMMV", type: "Course certificate", url: "https://www.coursera.org/account/accomplishments/records/E6NK6U9XOMMV" },
  { title: "Applying Systems Engineering to the Design Process", issuer: "University of Colorado Boulder", date: "December 2026", id: "W2RR06LK11OR", type: "Course certificate", url: "https://www.coursera.org/account/accomplishments/records/W2RR06LK11OR" },
  { title: "The Need for Systems Engineering", issuer: "University of Colorado Boulder", date: "November 2026", id: "2KKRFEVDMX2D", type: "Course certificate", url: "https://www.coursera.org/account/accomplishments/records/2KKRFEVDMX2D" },
];

export default function Certifications() {
  return <SiteShell><main>
    <section className="page-intro engineering-intro"><div className="engineering-intro-copy">
      <p className="eyebrow">Learning &amp; credentials</p><h1>Certifications &amp; professional development</h1>
      <p>Verified coursework and specializations in systems engineering, program management, and machine learning.</p>
    </div><div className="archive-summary"><div><strong>05</strong><span>Credentials</span></div><div><strong>02</strong><span>Universities</span></div><div><strong>2026</strong><span>Most recent</span></div></div></section>
    <section className="section pad-section"><div className="archive-heading"><div><p className="eyebrow">Credential register</p><h2>Certifications &amp; certificates</h2></div><p>Issued credentials and completed learning, with direct verification links.</p></div>
      <div className="constraint-grid">{credentials.map(c => <article key={c.id}><span>{c.type} · {c.date}</span><h3>{c.title}</h3><p>{c.issuer}</p><p>Credential ID: {c.id}</p><a href={c.url} target="_blank" rel="noreferrer">VIEW CREDENTIAL ↗</a></article>)}</div>
    </section>
  </main></SiteShell>;
}
