import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const contacts = [
  { icon: Mail, label: "Email", value: "support@mstblockchain.com" },
  { icon: Phone, label: "Phone", value: "+91 800-MST-CHAIN" },
  { icon: MapPin, label: "Address", value: "Blockchain Tower, Sector 62, Noida, India" },
];

const ContactSection = () => (
  <section className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Get in <span className="gradient-text-red">Touch</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {contacts.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card-glow p-6 text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 border border-primary/20">
              <c.icon size={20} className="text-primary" />
            </div>
            <h3 className="font-display text-sm font-bold mb-1">{c.label}</h3>
            <p className="text-sm text-muted-foreground">{c.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ContactSection;
