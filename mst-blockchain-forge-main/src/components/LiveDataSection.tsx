import { motion } from "framer-motion";
import { Box, ArrowRightLeft } from "lucide-react";

const mockBlocks = [
  { number: "#4,231,890", time: "3 sec ago", txns: 45, validator: "0x8f3a...c21d" },
  { number: "#4,231,889", time: "6 sec ago", txns: 32, validator: "0x1b7e...a98f" },
  { number: "#4,231,888", time: "9 sec ago", txns: 58, validator: "0x5d2c...f4b1" },
  { number: "#4,231,887", time: "12 sec ago", txns: 21, validator: "0x9a4f...e7c3" },
];

const mockTxns = [
  { hash: "0xa3f1...8b2c", from: "0x7e2a...1d4f", to: "0x3c8b...9e1a", value: "1.5 MST" },
  { hash: "0xb7d2...4e9a", from: "0x1f6c...8a3b", to: "0x9d4e...2c7f", value: "0.8 MST" },
  { hash: "0xc9e3...6f1d", from: "0x4a8d...7b2e", to: "0x6f1c...3d9a", value: "12.3 MST" },
  { hash: "0xd2f4...1a8e", from: "0x8c3b...5e7d", to: "0x2a9f...4c1b", value: "0.05 MST" },
];

const LiveDataSection = () => (
  <section className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Blockchain <span className="gradient-text-red">Live Data</span>
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Blocks */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Box size={18} className="text-primary" />
            <h3 className="font-display text-sm font-bold">Latest Blocks</h3>
          </div>
          <div className="space-y-3">
            {mockBlocks.map((b) => (
              <div key={b.number} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors border border-border/30">
                <div>
                  <span className="text-sm font-mono text-primary">{b.number}</span>
                  <span className="text-xs text-muted-foreground ml-3">{b.time}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {b.txns} txns
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Transactions */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <ArrowRightLeft size={18} className="text-primary" />
            <h3 className="font-display text-sm font-bold">Latest Transactions</h3>
          </div>
          <div className="space-y-3">
            {mockTxns.map((t) => (
              <div key={t.hash} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors border border-border/30">
                <div>
                  <span className="text-sm font-mono text-primary">{t.hash}</span>
                  <div className="text-xs text-muted-foreground mt-1">
                    {t.from} → {t.to}
                  </div>
                </div>
                <span className="text-xs font-semibold text-foreground">{t.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default LiveDataSection;
