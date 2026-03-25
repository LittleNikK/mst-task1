import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5">
              <span className="text-xs font-medium text-primary">India's First Layer-1 Blockchain</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
              <span className="text-foreground">Adoption Demands </span>
              <span className="gradient-text">Easy, Intuitive Technology</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
              India's first Layer-1 blockchain designed for scalability, security, and real-world adoption.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary-glow">Start Building</button>
              <button className="btn-outline-glow">Explore Ecosystem</button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-14">
              {[
                { value: "2000+", label: "TPS" },
                { value: "3 sec", label: "Block Time" },
                { value: "₹0.50", label: "Avg Fee" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl font-bold gradient-text-red">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Glowing orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex items-center justify-center"
          >


          <div className="relative w-80 h-80 flex items-center justify-center">
            {/* ROTATING CONTAINER */}
              <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">

             {/* Outer Glow */}
               <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse-glow" />

                        {/* Ring 1 */}
                <div className="absolute inset-8 rounded-full border border-primary/20" />

                {/* Ring 2 */}
                <div className="absolute inset-16 rounded-full border border-primary/30" />

                {/* Orbit Dots (NOW WILL ROTATE 🔥) */}
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-2 h-2 rounded-full bg-primary"
                    style={{
                      top: `${50 + 45 * Math.sin((deg * Math.PI) / 180)}%`,
                      left: `${50 + 45 * Math.cos((deg * Math.PI) / 180)}%`,
                      boxShadow: "0 0 10px hsl(0 100% 55% / 0.8)",
                    }}
                  />
                ))}
                </div>

                {/* CENTER (NOT ROTATING) */}
                <div className="absolute inset-[6.5rem] rounded-full bg-background flex items-center justify-center z-10">
                  <span className="font-display text-primary font-bold text-xl">MST</span>
                </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
