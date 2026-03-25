import { motion } from "framer-motion";
import { ArrowUpDown, Shield, Zap, UserCheck } from "lucide-react";

const ExchangeSection = () => (
  <section className="py-24 relative grid-bg">
    <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
    <div className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Mock dashboard */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 glow-border"
        >
          <div className="flex items-center justify-between mb-6">
            <span className="font-display text-sm font-bold text-primary">BharatcoinX</span>
            <span className="text-xs text-muted-foreground">LIVE</span>
          </div>
          <div className="space-y-3 mb-6">
            {[
              { pair: "BTC/INR", price: "₹72,34,500", change: "+2.4%" },
              { pair: "ETH/INR", price: "₹3,21,800", change: "+1.8%" },
              { pair: "MST/INR", price: "₹45.20", change: "+5.2%" },
            ].map((p) => (
              <div key={p.pair} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/30">
                <span className="text-sm font-medium text-foreground">{p.pair}</span>
                <div className="text-right">
                  <div className="text-sm font-mono text-foreground">{p.price}</div>
                  <div className="text-xs text-green-500">{p.change}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="h-24 rounded-lg bg-secondary/20 border border-border/30 flex items-end p-3 gap-1">
            {[40, 55, 35, 65, 45, 70, 60, 80, 50, 75, 85, 65].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-primary/40" style={{ height: `${h}%` }} />
            ))}
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Centralized Exchange – <span className="gradient-text-red">BharatcoinX</span>
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Trade BTC, ETH, MST and more on India's fastest and most secure centralized exchange.
          </p>
          <div className="space-y-4">
            {[
              { icon: ArrowUpDown, text: "Trade BTC, ETH, and 50+ assets" },
              { icon: Zap, text: "Sub-second execution engine" },
              { icon: Shield, text: "Bank-grade security infrastructure" },
              { icon: UserCheck, text: "Aadhaar-based instant KYC" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                  <item.icon size={16} className="text-primary" />
                </div>
                <span className="text-sm text-foreground">{item.text}</span>
              </div>
            ))}
          </div>
          <button className="btn-primary-glow mt-8">Visit BharatcoinX</button>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ExchangeSection;
