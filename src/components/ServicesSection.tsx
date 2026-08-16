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
      "REST and event-driven APIs with Node.js, Express, and FastAPI — designed for correctness under concurrent load, not just the happy path.",
    tags: ["Node.js", "Express", "FastAPI"],
    icon: Server,
  },
  {
    title: "Distributed Systems",
    description:
      "Kafka-based event pipelines, idempotent processing, and fault-tolerant workers that recover cleanly from crashes and partial failures.",
    tags: ["Kafka", "Idempotency", "Fault Tolerance"],
    icon: Network,
  },
  {
    title: "Real-Time & ML Systems",
    description:
      "Low-latency WebSocket backends and anomaly-detection pipelines combining classical models with deep learning for live data streams.",
    tags: ["WebSockets", "LSTM", "Isolation Forest"],
    icon: Activity,
  },
  {
    title: "Cloud & CI/CD",
    description:
      "Dockerized services deployed across managed Postgres, Redis, and Kafka, with automated testing and GitHub Actions pipelines end to end.",
    tags: ["Docker", "GitHub Actions", "Neon / Upstash / Aiven"],
    icon: Cloud,
  },
];

const STATEMENT =
  "I'm dedicated to building backend systems that hold up under real load — architecting Kafka-based ledgers, zero-trust microservices, and sub-second route solvers most people only diagram. The uptime speaks louder than the resume — explore the results.";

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
        <ServicesMarquee label="Services" />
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
