export default function About() {
  return (
    <section
      id="about"
      className="border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 py-8 sm:py-12 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[36px]">
            About Me
          </h2>

          <div className="space-y-4 text-base leading-7 text-slate-300">
            <p>
              My research focuses on developing intelligent systems
              for medical image understanding, segmentation, and generation,
              integrating visual, linguistic, and geometric information.
            </p>

            <p>
              I bring together academic research and industry experience
              to translate advances in artificial intelligence into
              practical solutions for complex real-world challenges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
