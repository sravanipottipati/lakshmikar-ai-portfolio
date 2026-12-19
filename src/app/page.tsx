import Image from "next/image";
import About from "@/components/About";
import DesktopNavigation from "@/components/DesktopNavigation";
import Experience from "@/components/Experience";
import MobileNavigation from "@/components/MobileNavigation";
import Publications from "@/components/Publications";
import Recognition from "@/components/Recognition";

const expertise = [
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
];

export default function Home() {
  return (
    <main>
      <DesktopNavigation />
      <MobileNavigation />

      {/* Hero */}
      <section id="home" className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>Lakshmikar Reddy Polamreddy</h1>
            <p className="degree">Ph.D. in Mathematics with AI Specialization</p>
            <h2>AI Research Scientist</h2>
            <p className="tagline">
              Advancing medical image intelligence through computer vision,
              multimodal learning, and generative AI.
            </p>
            <p className="open-to">
              Open to research collaborations and professional opportunities.
            </p>

            <div className="buttons">
              <a href="#publications">Explore My Research ↗</a>
              <a
                href="/documents/Lakshmikar_Polamreddy_CV.pdf"
                download="Lakshmikar_Polamreddy_CV.pdf"
              >
                Download CV ↓
              </a>
            </div>
          </div>

          <Image
            src="/images/lakshmikar-profile.png"
            alt="Lakshmikar Reddy Polamreddy"
            width={1066}
            height={1600}
            preload
            sizes="(max-width: 640px) 100vw, 760px"
            className="portrait"
          />
        </div>
      </section>

      <About />
      <Experience />

      {/* Expertise */}
      <section id="expertise" className="section">
        <div className="wrap">
          <h2>Technical Expertise</h2>
          <div className="two-col expertise">
            {expertise.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tags">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Publications />
      <Recognition />

      {/* Contact */}
      <section id="contact" className="section contact">
        <div className="wrap">
          <h2>Get in Touch</h2>
          <p>Open to research collaborations and professional opportunities.</p>

          <a href="mailto:lakshmikarpolamreddy@gmail.com" className="email">
            lakshmikarpolamreddy@gmail.com
          </a>

          <div className="buttons">
            <a
              href="/documents/Lakshmikar_Polamreddy_CV.pdf"
              download="Lakshmikar_Polamreddy_CV.pdf"
            >
              Download CV ↓
            </a>
          </div>

          <div className="profiles">
            <a
              href="https://github.com/LakshmikarPolamreddy"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/lakshmikar-reddy-polamreddy"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://scholar.google.com/citations?user=NQun8LoAAAAJ"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Scholar ↗
            </a>
          </div>
        </div>
      </section>

      <footer>© 2026 Lakshmikar Reddy Polamreddy. All rights reserved.</footer>
    </main>
  );
}
