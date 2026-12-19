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
    <section
      id="recognition"
      className="border-t border-white/10 bg-[#0a101b]"
    >
      <div className="mx-auto max-w-7xl px-6 py-8 sm:py-12 lg:px-12">
        <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[36px]">
          News &amp; Recognition
        </h2>

        <p className="mt-3 text-base text-slate-400">
          Featured coverage from Yeshiva University
        </p>

        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {articles.map((article) => (
            <article
              key={article.href}
              className="grid gap-3 py-6 md:grid-cols-[170px_1fr] md:gap-8"
            >
              <p className="text-sm font-medium text-slate-400 md:pt-1">
                {article.date}
              </p>

              <div>
                <h3 className="text-base font-semibold leading-relaxed text-white sm:text-lg">
                  {article.title}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-cyan-300 transition hover:text-cyan-100 hover:underline"
                  >
                    Read Article ↗
                  </a>

                  {article.certificate && (
                    <a
                      href={article.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-amber-300 transition hover:text-amber-100 hover:underline"
                    >
                      View Certificate ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
