import { motion } from "framer-motion";
import { Server, Network, Activity, Cloud } from "lucide-react";
import ScrollRevealText from "./ScrollRevealText";
import ServicesMarquee from "./ServicesMarquee";
import ServiceRow from "./ServiceRow";

// TODO: move to src/data/portfolio.json once the service offerings are finalized.
const SERVICES = [
  {
    title: "Backend Engineering",
    description:
      "Design and develop REST APIs, authentication flows and data models, with a focus on clear interfaces, input validation and maintainability.",
    tags: ["Node.js", "Express", "FastAPI"],
    icon: Server,
  },
  {
    title: "Distributed Systems",
    description:
      "Develop event-driven applications using message queues, caching and idempotent processing, with attention to concurrency, data consistency and recovery from failures.",
    tags: ["Kafka", "Idempotency", "Fault Tolerance"],
    icon: Network,
  },
  {
    title: "Real-Time Systems & Applied AI",
    description:
      "Develop applications that process live data and apply AI to practical problems, including WebSocket streaming, anomaly detection, agentic AI and retrieval-augmented generation.",
    tags: ["WebSockets", "Machine Learning", "Agentic AI", "RAG"],
    icon: Activity,
  },
  {
    title: "Cloud & CI/CD",
    description:
      "Containerize services, configure cloud deployments and automate build and test workflows using Docker and GitHub Actions.",
    tags: ["Docker", "GitHub Actions", "Neon / Upstash / Aiven"],
    icon: Cloud,
  },
];

const STATEMENT =
  "I develop software with a focus on reliability, efficiency and maintainability. From API design and data processing to distributed architecture and deployment, I care about how systems behave under load, recover from failures and evolve over time.";

export default function ServicesSection() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="accent-gradient-text mb-10 text-3xl font-semibold md:text-4xl"
        >
          What I Do
        </motion.h2>

        {/* Scroll-scrubbed reveal, ported from the reference template's
            .tw-itm-title.tw-itm-anim effect — text brightens word by word as
            you scroll past it, recolored to the site's off-white/muted pair
            instead of the reference's plain white-on-black. */}
        <ScrollRevealText
          text={STATEMENT}
          className="max-w-4xl text-2xl font-medium leading-snug text-[#f4f1ea] md:text-4xl"
        />
      </div>

      {/* Ported from the reference's marquee-three banner */}
      <div className="my-14">
        <ServicesMarquee label="Engineering Focus" />
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6">
          {SERVICES.map((service, i) => (
            <ServiceRow
              key={service.title}
              index={i}
              title={service.title}
              description={service.description}
              tags={service.tags}
              icon={service.icon}
              alignEnd={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
