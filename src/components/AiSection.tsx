import { motion } from "framer-motion";
import { Bot, Brain, MessageCircle, Zap } from "lucide-react";

const AiSection = () => (
  <section className="py-24 relative">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            MST Buddy – <span className="gradient-text-red">Next-Gen AI</span>
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Your intelligent on-chain assistant. Get real-time insights, resolve queries instantly, and navigate the blockchain effortlessly.
          </p>
          <div className="space-y-4">
            {[
              { icon: Brain, text: "On-Chain Insights & Queries" },
              { icon: Zap, text: "Instant query resolution" },
              { icon: MessageCircle, text: "Platform Guidance & Support" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                  <item.icon size={16} className="text-primary" />
                </div>
                <span className="text-sm text-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Bot size={18} className="text-primary" />
            <span className="font-display text-sm font-bold">MST Buddy</span>
          </div>
          <div className="space-y-3">
            <div className="bg-secondary/50 rounded-lg p-3 text-sm text-muted-foreground max-w-[80%]">
              Ask questions anytime and get accurate, real-time responses—no waiting.
            </div>
            {/* <div className="bg-primary/10 rounded-lg p-3 text-sm text-foreground max-w-[80%] ml-auto border border-primary/20">
              Current gas price is 0.0001 MST (~$0.0003). Network load: 34%. Optimal time to transact! 🚀
            </div> */}
            <div className="bg-secondary/50 rounded-lg p-3 text-sm text-muted-foreground max-w-[80%]">
              Show me the top validators
            </div>
            <div className="bg-primary/10 rounded-lg p-3 text-sm text-foreground max-w-[80%] ml-auto border border-primary/20">
              Top 3 validators by stake: 1) MSTValidator01 (2.4M MST) 2) NodeForge (1.8M MST) 3) ChainGuard (1.2M MST)
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <input className="flex-1 bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50" placeholder="Ask MST Buddy..." />
            <button className="btn-primary-glow text-xs px-4">Send</button>
          </div>
        </motion.div>
      </div>
    </div>

    {/* Floating chat icon */}
    <div className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-primary flex items-center justify-center cursor-pointer animate-pulse-glow hover:scale-110 transition-transform">
      <Bot size={22} className="text-primary-foreground" />
    </div>
  </section>
);

export default AiSection;
