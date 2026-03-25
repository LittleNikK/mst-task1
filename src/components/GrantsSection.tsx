import { motion } from "framer-motion";
import { Rocket, Wrench, TrendingUp } from "lucide-react";

const grants = [
  { icon: Rocket, title: "Init Grant", amount: "₹50k", desc: "For developers initiating new ideas, side projects, or experimental protocols." },
  { icon: Wrench, title: "Build Grant", amount: "₹100k", desc: "For projects that have moved beyond proof-of-concept. Ideal for testnet-ready applications." },
  { icon: TrendingUp, title: "Scale Grant", amount: "₹500k", desc: "Reserved for production-ready systems and mature teams. Prioritizes high-throughput dApps." },
];

const GrantsSection = () => (
  <section className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          <span className="gradient-text-red">ChainBuilders</span> Grants
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Funding to accelerate the next generation of blockchain innovation.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {grants.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass-card-glow p-8 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 border border-primary/20">
              <g.icon size={24} className="text-primary" />
            </div>
            <h3 className="font-display text-lg font-bold mb-1">{g.title}</h3>
            <div className="font-display text-3xl font-bold gradient-text-red mb-4">{g.amount}</div>
            <p className="text-sm text-muted-foreground mb-6">{g.desc}</p>
            <button className="btn-outline-glow text-xs w-full">Apply Now</button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GrantsSection;
