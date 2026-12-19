import MobileNavigation from "@/components/MobileNavigation";
import Image from "next/image";
import About from "@/components/About";
import Publications from "@/components/Publications";
import Recognition from "@/components/Recognition";
import Experience from "@/components/Experience";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      {/* Desktop navigation */}
      <header className="sticky top-0 z-50 mx-auto hidden max-w-7xl items-center justify-between border-b border-white/[0.08] bg-[#080b12]/85 px-6 py-5 shadow-[0_8px_35px_rgba(0,0,0,0.12)] backdrop-blur-2xl md:flex lg:px-12">
        <a href="#" className="text-xl font-bold tracking-tight">
          LR<span className="text-cyan-400">.</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm font-medium text-slate-400 md:flex">
          {[
            ["About", "#about"],
            ["Experience", "#experience"],
            ["Expertise", "#expertise"],
            ["Research & Publications", "#publications"],
            ["News & Recognition", "#recognition"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="transition-colors duration-200 hover:text-cyan-300"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="mailto:lakshmikarpolamreddy@gmail.com"
          className="rounded-full border border-slate-700 px-5 py-2 text-sm transition hover:border-cyan-400"
        >
          Get in touch ↗
        </a>
      </header>

      {/* Mobile navigation */}
      <MobileNavigation />

      {/* Hero */}
      <section
        id="home"
        className="mx-auto max-w-7xl px-6 py-8 sm:py-12 lg:px-12"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="min-w-0">
            <h1 className="text-[clamp(2.3rem,4.5vw,4rem)] font-semibold leading-[1.1] tracking-tight text-white">
              Lakshmikar Reddy
              <span className="block text-cyan-300">
                Polamreddy
              </span>
            </h1>

            <p className="mt-5 text-base font-medium leading-relaxed text-slate-300 sm:text-lg">
              Ph.D. in Mathematics with AI Specialization
            </p>

            <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
              AI Research Scientist
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
              Advancing medical image intelligence through computer
              vision, multimodal learning, and generative AI.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#publications"
                className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                Explore Research ↗
              </a>

              <a
                href="/documents/Lakshmikar_Polamreddy_CV.pdf"
                download="Lakshmikar_Polamreddy_CV.pdf"
                className="rounded-full border border-slate-600 px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-300"
              >
                Download CV ↓
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[300px] lg:max-w-[340px]">
            <Image
              src="/images/lakshmikar-profile.png"
              alt="Lakshmikar Reddy Polamreddy"
              width={600}
              height={800}
              priority
              sizes="(max-width: 768px) 300px, 340px"
              className="aspect-[3/4] w-full rounded-2xl border border-white/10 object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* About Me */}
      <About />
      <Experience />

      {/* Expertise */}
      <section
        id="expertise"
        className="border-t border-white/10 bg-[#080b12]"
      >
        <div className="mx-auto max-w-7xl px-6 py-8 sm:py-12 lg:px-12">
          <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[36px]">
            Technical Expertise
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-8 md:grid-cols-2">
            {[
              {
                title: "Computer Vision & Medical AI",
                skills: [
                  "Medical Imaging",
                  "Image Segmentation",
                  "3D Computer Vision",
                  "CNNs",
                  "Geometric Learning",
                ],
              },
              {
                title: "Deep Learning & Frameworks",
                skills: [
                  "PyTorch",
                  "Transformers",
                  "NumPy & Pandas",
                  "Matplotlib & Seaborn",
                  "Model Evaluation",
                ],
              },
              {
                title: "Generative & Multimodal AI",
                skills: [
                  "Diffusion Models",
                  "GANs",
                  "Mamba / State-Space Models",
                  "Vision-Language Models",
                  "LLMs, LoRA & RAG",
                ],
              },
              {
                title: "Programming, Data & Platforms",
                skills: [
                  "Python & SQL",
                  "R",
                  "Snowflake",
                  "Streamlit",
                  "Tableau",
                  "ETL Pipelines",
                  "Statistical Analysis",
                  "Data Visualization",
                ],
              },
            ].map((group) => (
              <article
                key={group.title}
                className="border-t border-white/10 pt-5"
              >
                <h3 className="text-lg font-semibold tracking-tight text-cyan-300">
                  {group.title}
                </h3>

                <p className="mt-3 text-base leading-7 text-slate-300">
                  {group.skills.join(", ")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Publications */}
      <Publications />
      <Recognition />


      {/* Contact */}
      <section
        id="contact"
        className="border-t border-white/10 bg-[#080b12]"
      >
        <div className="mx-auto max-w-7xl px-6 py-8 text-center sm:py-12 lg:px-12">
          <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[36px]">
            Get in Touch
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-400">
            Open to research collaborations and professional opportunities.
          </p>

          <div className="mt-5">
            <a
              href="mailto:lakshmikarpolamreddy@gmail.com"
              className="break-words text-base font-medium text-cyan-300 transition-colors hover:text-cyan-100 hover:underline sm:text-lg"
            >
              lakshmikarpolamreddy@gmail.com
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <a
              href="https://github.com/LakshmikarPolamreddy"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/lakshmikar-reddy-polamreddy"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://scholar.google.com/citations?user=NQun8LoAAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
            >
              Google Scholar ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#080b12] px-6 py-6">
        <p className="mx-auto max-w-7xl text-center text-sm text-slate-500">
          © 2026 Lakshmikar Reddy Polamreddy. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
