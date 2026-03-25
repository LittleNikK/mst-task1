import { motion } from "framer-motion";
import { Server, Code2, Search } from "lucide-react";

const roles = [
  { icon: Server, title: "Validator", desc: "MST Blockchain is the first to offer a truly no-code validator experience —making it possible for anyone to become a validator, regardless of technical background. Join the network." },
  { icon: Code2, title: "Developer", desc: "Build decentralized applications with our comprehensive SDK and tools." },
  { icon: Search, title: "Explorer", desc: "Dive into the MST Blockchain with MSTScan — your gateway to real-time insights. Track transactions, view accounts, explore tokens, and uncover the full depth of the ecosystem." 
  },
];

const EcosystemSection = () => (
  <section id="community" className="py-24 relative grid-bg">
    <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Join the <span className="gradient-text-red">Ecosystem</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Whether you're a validator, developer, or explorer — there's a place for you.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {roles.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass-card-glow p-8 text-center group"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors border border-primary/20">
              <r.icon size={24} className="text-primary" />
            </div>
            <h3 className="font-display text-lg font-bold mb-2">{r.title}</h3>
            <p className="text-sm text-muted-foreground mb-6">{r.desc}</p>
            <button className="btn-outline-glow text-xs">Join Now</button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default EcosystemSection;
