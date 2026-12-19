const articles = [
  {
    date: "June 8, 2026",
    title: "AI System Identifies and Describes Tumors in Medical Scans",
    href: "https://www.yu.edu/news/katz/doctor-ai-system-identifies-and-describes-tumors-medical-scans",
  },
  {
    date: "November 2, 2025",
    title: "Understanding Information Novelty in AI Diffusion Models",
    href: "https://www.yu.edu/news/katz/study-reveals-ai-diffusion-models-mostly-rearrange-not-reinvent-what-they-learn",
  },
  {
    date: "December 15, 2023",
    title: "Emerging Research Award — Future Technologies Conference 2023",
    href: "https://www.yu.edu/news/katz/researchers-using-ai-reduce-accidents-self-driving-cars-receive-award",
    certificate: "/awards/emerging-research-award-2023.pdf",
  },
];

export default function Recognition() {
  return (
    <section id="recognition" className="section">
      <div className="wrap">
        <h2>News &amp; Recognition</h2>
        <p className="intro">Featured coverage from Yeshiva University</p>

        <div className="news">
          {articles.map((article) => (
            <article key={article.href} className="card lift">
              <p className="news-date">{article.date}</p>
              <h3>{article.title}</h3>
              <div className="links">
                <a href={article.href} target="_blank" rel="noopener noreferrer">
                  Read Article ↗
                </a>
                {article.certificate && (
                  <a
                    href={article.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Certificate ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
