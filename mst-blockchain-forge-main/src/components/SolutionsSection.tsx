import { motion } from "framer-motion";
import { FileCode, Sparkles } from "lucide-react";

const solutions = [
  {
    icon: FileCode,
    title: "Supports Solidity",
    desc: "Write, deploy, and manage smart contracts using the most popular blockchain programming language. Full EVM compatibility means your existing tools work out of the box.",
    tags: ["Remix", "Hardhat", "Truffle", "Web3.js"],
  },
  {
    icon: Sparkles,
    title: "SARAL Protocol",
    desc: "Web3 access simplified. SARAL removes complexity by abstracting gas fees, wallet management, and onboarding — making blockchain accessible to everyone.",
    tags: ["Gasless Txns", "Social Login", "Fiat On-ramp", "1-Click Deploy"],
  },
];

const SolutionsSection = () => (
  <section className="py-24 relative">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Powerful <span className="gradient-text-red">Solutions</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {solutions.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="glass-card-glow p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-[80px]" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 border border-primary/20">
                <s.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 text-xs rounded-full border border-border bg-secondary/50 text-secondary-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SolutionsSection;
