"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Publication = {
  title: string;
  venue: string;
  category: string;
  status: string;
  link?: string;
  code?: string;
  image?: string;
};

const publications: Publication[] = [
  {
    title: "CG-Reasoner: Centroid-Guided Positional Reasoning Segmentation for Medical Imaging with a Robust Visual-Text Consistency Metric",
    image: "/research/cg-reasoner-architecture.png",
    venue: "CVPR 2026",
    link: "https://openaccess.thecvf.com/content/CVPR2026/papers/Polamreddy_CG-Reasoner_Centroid-Guided_Positional_Reasoning_Segmentation_for_Medical_Imaging_with_a_CVPR_2026_paper.pdf",
    category: "Computer Vision",
    status: "Published",
  },
  {
    title: "The Deficit of New Information in Diffusion Models: A Focus on Diverse Samples",
    image: "/research/information-fusion-2025.jpg",
    venue: "Information Fusion 2025",
    link: "https://doi.org/10.1016/j.inffus.2025.103857",
    category: "Generative AI",
    status: "Published",
  },
  {
    title: "Confident Pseudo-Labeled Diffusion Augmentation for Canine Cardiomegaly Detection",
    image: "/research/wacv-canine-methodology.png",
    venue: "WACV 2025 Workshop",
    link: "https://openaccess.thecvf.com/content/WACV2025W/ImageQuality/papers/Zhang_Confident_Pseudo-labeled_Diffusion_Augmentation_for_Canine_Cardiomegaly_Detection_WACVW_2025_paper.pdf",
    category: "Medical AI",
    status: "Published",
  },
  {
    title: "MedNet and U²-ViT: A Nested Vision Transformer Diffusion Framework for Diverse Medical Images Generation",
    code: "https://github.com/LakshmikarPolamreddy/MedNet-U2-ViT",
    image: "/research/mednet-architecture.png",
    venue: "IEEE Healthcom 2026",
    link: "https://arxiv.org/abs/2611.01605",
    category: "Diffusion Models",
    status: "Published",
  },
  {
    title: "WD-Mamba: A W-Mamba Diffusion Model for Enhancing Image Synthesis",
    image: "/research/wd-mamba-iconip-2026.jpeg",
    venue: "ICONIP 2026",
    link: "https://arxiv.org/abs/2612.03254",
    category: "Generative AI",
    status: "Published",
  },
  {
    title: "Leapfrog Latent Consistency Model (LLCM) for Medical Images Generation",
    image: "/research/llcm-architecture.png",
    venue: "ACM/IEEE CHASE 2025",
    link: "https://www.computer.org/csdl/proceedings-article/chase/2025/153900a430/29j5RUxS97a",
    category: "Generative AI",
    status: "Published",
  },
  {
    title: "LaksNet: An End-to-End Deep Learning Model for Self-Driving Cars in Udacity Simulator",
    image: "/research/laksnet-workflow.png",
    venue: "Future Technologies Conference 2023",
    link: "https://link.springer.com/chapter/10.1007/978-3-031-47448-4_1",
    category: "Computer Vision",
    status: "Published",
  },
];

export default function Publications() {
  const [preview, setPreview] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openPreview = (src: string, title: string) => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    setPreview({ src, title });
  };

  const closePreview = () => {
    setPreview(null);
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!preview) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreview(null);
        requestAnimationFrame(() => {
          previousFocusRef.current?.focus();
        });
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [preview]);

  const published = publications.filter(
    (paper) => paper.status === "Published"
  );

  return (
    <section id="publications" className="section tinted">
      <div className="wrap">
        <h2>Research &amp; Publications</h2>

        <p className="intro">
          Research in computer vision, multimodal learning, generative AI, and
          medical image analysis.
        </p>

        <div className="papers-head">
          <h3>Published Papers</h3>
          <span>{published.length} papers</span>
        </div>

        <div className="papers">
          {published.map((paper) => (
            <article key={paper.title} className="paper card lift">
              {paper.image && (
                <button
                  type="button"
                  onClick={() => openPreview(paper.image!, paper.title)}
                  aria-label={`Enlarge research figure for ${paper.title}`}
                  className="figure"
                >
                  <Image
                    src={paper.image}
                    alt={`Research figure for ${paper.title}`}
                    width={1200}
                    height={900}
                    sizes="(max-width: 860px) 100vw, 600px"
                  />
                </button>
              )}

              <div className="paper-text">
                <p className="venue">{paper.venue}</p>
                <h4>{paper.title}</h4>
                <p className="topic">{paper.category}</p>
                {paper.link && (
                  <a href={paper.link} target="_blank" rel="noopener noreferrer">
                    View Paper ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closePreview();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Research figure: ${preview.title}`}
            className="flex max-h-[92vh] w-full max-w-6xl flex-col rounded-2xl border border-white/20 bg-[#042730] p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="max-w-4xl text-sm font-semibold leading-relaxed text-white sm:text-base">
                {preview.title}
              </h3>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closePreview}
                aria-label="Close research image preview"
                className="shrink-0 rounded-full border border-white/20 px-3 py-1 text-xl text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                ×
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-auto rounded-xl bg-white p-3">
              <Image
                src={preview.src}
                alt={`Full research figure for ${preview.title}`}
                width={1600}
                height={1600}
                className="mx-auto h-auto max-h-[75vh] w-auto max-w-full object-contain"
              />
            </div>

            <p className="mt-3 text-center text-xs text-slate-400">
              Press Esc or click outside to close
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
