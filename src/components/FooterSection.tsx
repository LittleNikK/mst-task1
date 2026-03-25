import { Github, Twitter, MessageCircle, Send } from "lucide-react";

const FooterSection = () => (
  <footer className="border-t border-border/50 py-16">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
              <span className="font-display text-primary font-bold text-sm">M</span>
            </div>
            <span className="font-display text-sm font-bold">MST</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Building the future of decentralized technology for India and beyond.
          </p>
        </div>

        {/* Links */}
        {[
          { title: "Community", links: ["Community Hub", "KYC Policies", "AML Policies", "Blogs"] },
          { title: "Solutions", links: ["Retail, Commerce & Supply Chain", "NFTs, Arts & Culture", "Decentralized Finance (DeFi)", "Enterprise Consumer Apps"] },
          { title: "Build", links: ["Contact Us","Testnet & Faucet","Documentation", "Developer Grants","Partners"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-display text-sm font-bold mb-4">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Newsletter */}
      <div className="glass-card p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-display text-sm font-bold mb-1">Stay Updated</h4>
          <p className="text-xs text-muted-foreground">Get the latest news and updates from MST Blockchain.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <input className="flex-1 md:w-64 bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50" placeholder="Enter your email" />
          <button className="btn-primary-glow text-xs px-5">Subscribe</button>
        </div>
      </div>

      {/* Bottom */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">© 2024 MST Blockchain. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {[Twitter, Github, MessageCircle, Send].map((Icon, i) => (
            <a key={i} href="#" className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-border/50">
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default FooterSection;
