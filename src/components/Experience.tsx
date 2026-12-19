import Image from "next/image";
const companyLogos: Record<string, string> = {
  "Quantegy Analytics Inc.": "/logos/quantegy.png",
  "Modali Consulting": "/logos/modali.png",
  "Cyient Ltd.": "/logos/cyient-logo.png",
  "Tech Mahindra": "/logos/tech-mahindra.png",
  "Infotech Enterprises IT Services Pvt Ltd": "/logos/infotech-logo.png",
  "Yeshiva University": "/logos/yeshiva-university.jpg",
  "Sri Venkateswara University": "/logos/sv-university-emblem.png",
};

const roles = [
  {
    type: "Industry Experience",
    items: [
      {
        role: "Data Scientist",
        organization: "Quantegy Analytics Inc.",
        period: "Jun–Aug 2025 · Jun–Aug 2026",
        location: "New York, NY",
        details: [
          "Built a correctional healthcare analytics product with 60+ interactive reports covering patient census, medications, laboratory services, chronic care, PPD screening, and staff productivity.",
          "Developed SIOP analytics for a global endurance sports organization, combining athlete-registration data and predictive forecasts for sales, event capacity, and inventory planning.",
          "Engineered data pipelines and interactive applications using Python, Pandas, SQL, Snowflake, and Streamlit.",
        ],
      },
      {
        role: "AI Intern",
        organization: "Modali Consulting",
        period: "Sep–Dec 2023",
        location: "New York, NY",
        details: [
          "Developed an LLM-powered plugin for dynamic form generation, integrating APIs and prompting with a Streamlit conversational interface.",
        ],
      },
      {
        role: "Technical Leader",
        organization: "Cyient Ltd.",
        period: "Feb 2014 – Jun 2022",
        location: "Hyderabad, India",
        details: [
          "Built Tableau dashboards for operational KPIs, including first-time-right, on-time delivery, and utilization; used Python for data preparation, exploratory analysis, and visualization.",
        ],
      },
      {
        role: "Senior Design Engineer",
        organization: "Tech Mahindra",
        period: "2011–2013",
        location: "India",
        details: [
          "Contributed to engineering design and technical delivery in cross-functional project environments.",
        ],
      },
      {
        role: "Senior Design Engineer",
        organization: "Infotech Enterprises IT Services Pvt Ltd",
        period: "Jun 2007 – Aug 2010",
        location: "Hyderabad, India",
        details: [
          "Worked on engineering design and technical project delivery.",
        ],
      },
    ],
  },
  {
    type: "Research & Teaching Experience",
    items: [
      {
        role: "Research Assistant",
        organization: "Yeshiva University",
        period: "Jan 2024 – Present",
        location: "New York, NY",
        details: [
          "Developed multimodal architectures for reasoning-guided 2D and 3D medical image segmentation, combining vision-language models, encoder–decoder networks, and geometric representations.",
          "Researched medical image synthesis using diffusion models, Transformers, and Mamba architectures; investigated information-theoretic limits of diffusion models and developed the MedNet dataset and a medical image generation framework.",
          "Introduced a positional reasoning score for evaluating spatial reasoning and visual–text consistency.",
        ],
      },
      {
        role: "Graduate Adjunct Instructor",
        organization: "Yeshiva University",
        period: "May–Jul 2025 · Jul–Aug 2026",
        location: "New York, NY",
        details: [
          "Delivered introductory statistics instruction covering probability, statistical inference, and hypothesis testing.",
          "Guided students through applied statistical analysis using R, RStudio, and Excel.",
        ],
      },
      {
        role: "Graduate Teaching Assistant",
        organization: "Yeshiva University",
        period: "Sep–Dec 2025 · Jan–May 2026",
        location: "New York, NY",
        details: [
          "Supported graduate-level Deep Learning and Neural Networks coursework and technical problem-solving.",
          "Assisted with experimental workflows, neural network evaluation, and interpretation of model results.",
        ],
      },
      {
        role: "Adjunct Faculty",
        organization: "Yeshiva University",
        period: "May–Aug 2024",
        location: "New York, NY",
        details: [
          "Mentored MS Artificial Intelligence students on VetMed GPT, generative image models, and retrieval-augmented generation (RAG) chatbots.",
          "Provided guidance on model benchmarking, experimental evaluation, and technical research writing.",
        ],
      },
    ],
  },
];

const education = [
  {
    degree: "Ph.D. in Mathematics with AI Specialization",
    institution: "Yeshiva University",
    period: "Jan 2024 – Present · Expected Dec 2026",
  },
  {
    degree: "MS in Artificial Intelligence",
    institution: "Yeshiva University",
    period: "Dec 2023",
  },
  {
    degree: "BTech in Mechanical Engineering",
    institution: "Sri Venkateswara University",
    period: "May 2007",
  },
];

type EntryProps = {
  title: string;
  organization: string;
  period: string;
  location?: string;
  details?: string[];
};

function Entry({ title, organization, period, location, details }: EntryProps) {
  const logo = companyLogos[organization];

  return (
    <article className="entry">
      <div className="logo">
        <Image
          src={logo}
          alt={`${organization} logo`}
          width={144}
          height={144}
          className={logo.includes("sv-university") ? "logo-trim" : undefined}
        />
      </div>

      <div>
        <div className="entry-head">
          <h4>{title}</h4>
          <p className="date">{period}</p>
        </div>

        <p className="org">
          {organization}
          {location && <span> · {location}</span>}
        </p>

        {details && (
          <ul>
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section tinted">
      <div className="wrap">
        <h2>Experience &amp; Education</h2>

        {roles.map((group) => (
          <div key={group.type} className="group-block">
            <h3>{group.type}</h3>
            <div className="card">
              {group.items.map((item) => (
                <Entry
                  key={`${item.role}-${item.organization}`}
                  title={item.role}
                  organization={item.organization}
                  period={item.period}
                  location={item.location}
                  details={item.details}
                />
              ))}
            </div>
          </div>
        ))}

        <div className="group-block">
          <h3>Education</h3>
          <div className="card">
            {education.map((item) => (
              <Entry
                key={item.degree}
                title={item.degree}
                organization={item.institution}
                period={item.period}
              />
            ))}
          </div>
        </div>

        <div className="group-block two-col">
          <div>
            <h3>Certifications &amp; Recognition</h3>
            <p>AWS Certified Cloud Practitioner</p>
            <p>
              Advanced Certificate Programme in Data Science — IIIT Bangalore
            </p>
          </div>

          <div>
            <h3>Academic Service</h3>
            <p>
              Peer reviewer for NeurIPS, ICLR, BMVC, IEEE Healthcom, ICASSP,
              and Knowledge-Based Systems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
