import { motion } from "framer-motion";
import { Layers, Code, Zap, DollarSign, Users, Shield } from "lucide-react";

const features = [
  { icon: Layers, title: "Layer 1, Built to Be Open", desc: "A sovereign, scalable base layer designed from the ground up for openness and interoperability." },
  { icon: Code, title: "EVM Compatible, Ethereum Ready", desc: "Deploy your existing Solidity smart contracts seamlessly with full Ethereum tooling support." },
  { icon: Zap, title: "Fast Finality", desc: "3-second block times with 2000+ TPS ensure near-instant transaction confirmations." },
  { icon: DollarSign, title: "Low Fees, High Throughput", desc: "Fractions of a cent per transaction, enabling micro-payments and mass-scale dApps." },
  { icon: Users, title: "Human-Friendly Onboarding", desc: "Simplified wallet creation and intuitive interfaces for mainstream adoption." },
  { icon: Shield, title: "Built-in Transparency", desc: "On-chain governance and open validator sets ensure trust and accountability." },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturesSection = () => (
  <section id="learn" className="py-24 relative">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Key Features of <span className="gradient-text-red">MST Blockchain</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Engineered for real-world performance, developer experience, and user accessibility.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map((f) => (
          <motion.div key={f.title} variants={item} className="glass-card-glow p-6 group cursor-pointer">
            <div className="accent-line mb-4" />
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <f.icon size={20} className="text-primary" />
            </div>
            <h3 className="font-display text-sm font-semibold mb-2 text-foreground">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default FeaturesSection;
