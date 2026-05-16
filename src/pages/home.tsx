import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Activity,
  Target,
  Zap,
  Globe,
  Users,
  TrendingUp,
  ExternalLink,
  ShieldCheck,
  LineChart,
  Smartphone,
  UserPlus,
  Repeat2,
  Layers,
  Gauge,
} from "lucide-react";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center bg-gradient-to-b from-background/90 to-transparent backdrop-blur-sm">
        <div className="text-xl font-bold tracking-tighter text-white">FractLab</div>
        <div className="flex items-center gap-3">
          <a 
            href="https://tradingview.com/u/fract" 
            target="_blank" 
            rel="noreferrer"
            className="hidden sm:block text-sm font-mono tracking-widest uppercase border border-white/20 px-4 py-2 hover:bg-white/10 transition-colors duration-300 text-white/80"
          >
            TradingView
          </a>
          <a 
            href="https://www.moomoo.com/" 
            target="_blank" 
            rel="noreferrer"
            className="text-sm font-mono tracking-widest uppercase bg-[#FF6C00] text-white px-4 py-2 hover:bg-[#e55c00] transition-colors duration-300 flex items-center gap-2"
          >
            Trade on moomoo <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/60 z-10" />
          <img 
            src="/images/chart-bg.png" 
            alt="Dark abstract market chart" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <motion.h1 
              variants={fadeIn}
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50"
            >
              FractLab.
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-xl md:text-2xl text-muted-foreground font-mono max-w-2xl mx-auto mb-10"
            >
              Precision meets depth. Decoding market structure for serious retail traders.
            </motion.p>
            <motion.div variants={fadeIn}>
              <a 
                href="https://fractlab.com" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Explore FractLab <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-border/50 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white opacity-20 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            <motion.div variants={fadeIn} className="flex flex-col items-center text-center">
              <div className="text-5xl md:text-6xl font-bold text-primary mb-4 font-mono">11,000+</div>
              <div className="text-lg text-muted-foreground font-medium uppercase tracking-widest">TradingView Followers</div>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center text-center">
              <div className="text-5xl md:text-6xl font-bold text-accent mb-4 font-mono">24/7</div>
              <div className="text-lg text-muted-foreground font-medium uppercase tracking-widest">Market Coverage</div>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center text-center">
              <div className="text-5xl md:text-6xl font-bold text-white mb-4 font-mono">Deep</div>
              <div className="text-lg text-muted-foreground font-medium uppercase tracking-widest">Technical Analysis</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Thesis / Philosophy */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
            >
              <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                Not sterile fintech. <br/><span className="text-muted-foreground">Not noise.</span>
              </motion.h2>
              <motion.p variants={fadeIn} className="text-xl text-muted-foreground mb-6 leading-relaxed">
                The market is a complex, non-linear system. FractLab brings institutional-grade clarity to retail trading. We ignore the noise and focus entirely on market structure, fractal theory, and high-probability setups.
              </motion.p>
              <motion.p variants={fadeIn} className="text-xl text-muted-foreground leading-relaxed">
                Our approach is rooted in quiet confidence. We don't scream for attention; we let the data, the charts, and the results speak for themselves.
              </motion.p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-[4/3] w-full"
            >
              <img 
                src="/images/fractal-bg.png" 
                alt="Abstract fractal pattern" 
                className="w-full h-full object-cover border border-border/50"
              />
              <div className="absolute inset-0 border border-primary/20 scale-105 pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-32 bg-card relative">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-20 text-center max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">The Analysis</motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-muted-foreground">Uncompromising quality. Every chart tells a story, every pattern has a purpose.</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Market Structure", icon: BarChart3, desc: "Mapping the underlying skeleton of price action to anticipate future moves." },
              { title: "Fractal Patterns", icon: Target, desc: "Identifying self-similar patterns across multiple timeframes for high-conviction entries." },
              { title: "Technical Setups", icon: Activity, desc: "Actionable, precise trade ideas devoid of emotion and driven by logic." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className="p-8 border border-border/50 bg-background hover:border-primary/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <feature.icon className="w-32 h-32 text-primary" />
                </div>
                <feature.icon className="w-10 h-10 text-primary mb-6" />
                <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Options traders: acquisition & retention */}
      <section className="py-32 relative border-y border-border/50 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="max-w-5xl mx-auto"
          >
            <motion.div variants={fadeIn} className="flex items-center gap-4 mb-8">
              <div className="h-[1px] flex-1 bg-accent/40" />
              <span className="font-mono text-accent uppercase tracking-widest text-sm">Options audience</span>
              <div className="h-[1px] flex-1 bg-accent/40" />
            </motion.div>

            <motion.h2
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold mb-6 text-center tracking-tight"
            >
              Attracting—and keeping—serious options traders.
            </motion.h2>
            <motion.p
              variants={fadeIn}
              className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16 leading-relaxed"
            >
              Options traders need more than hot takes: they need structure, volatility context, and risk-aware framing. FractLab’s content is built to convert curious viewers into repeat followers—and to keep execution-aligned partners relevant when complexity rises.
            </motion.p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              <motion.div variants={stagger} className="space-y-8">
                <motion.h3
                  variants={fadeIn}
                  className="text-2xl font-bold flex items-center gap-3"
                >
                  <UserPlus className="w-8 h-8 text-primary shrink-0" />
                  Acquisition
                </motion.h3>
                <motion.ul variants={fadeIn} className="space-y-6 text-muted-foreground">
                  <li className="flex gap-4">
                    <Layers className="w-5 h-5 text-primary mt-1 shrink-0" />
                    <div>
                      <span className="text-foreground font-semibold block mb-1">Structure before strikes</span>
                      Reads start with the underlying trend and key levels—so options viewers immediately see where directional and premium-selling plays actually fit.
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Gauge className="w-5 h-5 text-primary mt-1 shrink-0" />
                    <div>
                      <span className="text-foreground font-semibold block mb-1">Volatility in plain English</span>
                      Context for expansion, contraction, and event risk helps traders choose defined-risk structures instead of chasing gamma for its own sake.
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Zap className="w-5 h-5 text-primary mt-1 shrink-0" />
                    <div>
                      <span className="text-foreground font-semibold block mb-1">Trust that scales with complexity</span>
                      Consistent methodology builds credibility with viewers who are evaluating brokers, data tools, and execution quality—not just tickers.
                    </div>
                  </li>
                </motion.ul>
              </motion.div>

              <motion.div variants={stagger} className="space-y-8">
                <motion.h3
                  variants={fadeIn}
                  className="text-2xl font-bold flex items-center gap-3"
                >
                  <Repeat2 className="w-8 h-8 text-accent shrink-0" />
                  Retention
                </motion.h3>
                <motion.ul variants={fadeIn} className="space-y-6 text-muted-foreground">
                  <li className="flex gap-4">
                    <TrendingUp className="w-5 h-5 text-accent mt-1 shrink-0" />
                    <div>
                      <span className="text-foreground font-semibold block mb-1">Repeatable playbooks</span>
                      Multi-timeframe fractal work gives options traders a reason to return—setups evolve, but the process stays coherent across earnings, indices, and volatility regimes.
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Users className="w-5 h-5 text-accent mt-1 shrink-0" />
                    <div>
                      <span className="text-foreground font-semibold block mb-1">Community depth over hype</span>
                      Followers who trade spreads and rolls stay engaged when discussion stays anchored to levels, invalidation, and risk—not lottery-ticket narratives.
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <ShieldCheck className="w-5 h-5 text-accent mt-1 shrink-0" />
                    <div>
                      <span className="text-foreground font-semibold block mb-1">Partner-ready habit loop</span>
                      When analysis and execution live on the same wavelength—from chart to chain to fill—platforms earn loyalty from traders who cannot afford siloed tools or inconsistent messaging.
                    </div>
                  </li>
                </motion.ul>
              </motion.div>
            </div>

            <motion.p
              variants={fadeIn}
              className="mt-14 text-center text-sm text-muted-foreground font-mono max-w-2xl mx-auto"
            >
              Educational market commentary only—not investment advice. Options involve substantial risk and are not suitable for all investors.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Strategic Value (Moomoo Pitch) */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/numbers-bg.png" 
            alt="Glowing trading numbers" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeIn} className="flex items-center gap-4 mb-8">
                <div className="h-[1px] flex-1 bg-primary" />
                <span className="font-mono text-primary uppercase tracking-widest text-sm">Strategic Influence</span>
                <div className="h-[1px] flex-1 bg-primary" />
              </motion.div>
              
              <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-bold mb-12 text-center tracking-tight">
                An Audience That Listens.
              </motion.h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div variants={fadeIn} className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Users className="w-8 h-8 text-accent mt-1 shrink-0" />
                    <div>
                      <h4 className="text-xl font-bold mb-2">High-Intent Reach</h4>
                      <p className="text-muted-foreground">Commanding the attention of over 11,000 dedicated followers who actively seek advanced trading insights.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <TrendingUp className="w-8 h-8 text-accent mt-1 shrink-0" />
                    <div>
                      <h4 className="text-xl font-bold mb-2">Deep Engagement</h4>
                      <p className="text-muted-foreground">Not just views, but active participation. The community dissects charts, debates setups, and relies on FractLab’s guidance.</p>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div variants={fadeIn} className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Zap className="w-8 h-8 text-accent mt-1 shrink-0" />
                    <div>
                      <h4 className="text-xl font-bold mb-2">Content Authority</h4>
                      <p className="text-muted-foreground">Producing institutional-grade analysis that builds trust—a vital asset for any major brokerage or trading platform.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Globe className="w-8 h-8 text-accent mt-1 shrink-0" />
                    <div>
                      <h4 className="text-xl font-bold mb-2">Strategic Partnerships</h4>
                      <p className="text-muted-foreground">Positioned to bridge the gap between platforms like moomoo.com and an engaged retail audience seeking superior tools.</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* moomoo Bridge Section */}
      <section className="py-32 relative overflow-hidden bg-card border-y border-border/50">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-5xl mx-auto"
          >
            <motion.div variants={fadeIn} className="flex items-center gap-4 mb-8">
              <div className="h-[1px] flex-1 bg-[#FF6C00]/50" />
              <span className="font-mono text-[#FF6C00] uppercase tracking-widest text-sm">Where FractLab Traders Go</span>
              <div className="h-[1px] flex-1 bg-[#FF6C00]/50" />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div variants={stagger}>
                <motion.div variants={fadeIn} className="inline-flex items-center gap-3 mb-6">
                  <span className="text-4xl font-bold tracking-tight text-white">moomoo</span>
                  <span className="text-xs font-mono bg-[#FF6C00]/20 text-[#FF6C00] px-2 py-1 uppercase tracking-widest">Recommended</span>
                </motion.div>
                <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold mb-6 tracking-tight leading-tight">
                  The platform built for traders who take it seriously.
                </motion.h2>
                <motion.p variants={fadeIn} className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  FractLab's analysis is only as powerful as the platform you execute on. moomoo delivers the professional-grade tools, real-time data, and low commissions that serious retail traders demand.
                </motion.p>
                <motion.a
                  variants={fadeIn}
                  href="https://www.moomoo.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-[#FF6C00] text-white px-10 py-5 text-lg font-bold hover:bg-[#e55c00] transition-colors group"
                >
                  Open a moomoo Account
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.a>
                <motion.p variants={fadeIn} className="mt-4 text-xs text-muted-foreground font-mono">
                  moomoo.com — commission-free trading, advanced charting, real-time data
                </motion.p>
              </motion.div>

              <motion.div variants={stagger} className="grid grid-cols-1 gap-6">
                {[
                  { icon: LineChart, title: "Professional Charts", desc: "100+ technical indicators, Level 2 data, and institutional-grade charting that matches your analysis." },
                  { icon: ShieldCheck, title: "Regulated & Secure", desc: "FINRA/SIPC member. Your assets are protected and your data is safe." },
                  { icon: Smartphone, title: "Trade Anywhere", desc: "Seamlessly switch between desktop and mobile — your positions, your analysis, always in sync." },
                  { icon: Zap, title: "Commission-Free", desc: "Zero commissions on US stocks, ETFs, and options. Keep more of what FractLab helps you earn." },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeIn}
                    className="flex items-start gap-4 p-5 border border-border/50 hover:border-[#FF6C00]/40 transition-colors group"
                  >
                    <item.icon className="w-6 h-6 text-[#FF6C00] mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-background">
              Join the Vanguard.
            </h2>
            <p className="text-xl text-background/80 mb-12 font-medium">
              Follow the analysis on TradingView. Execute it on moomoo.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="https://www.moomoo.com/" 
                target="_blank" 
                rel="noreferrer"
                className="bg-[#FF6C00] text-white px-10 py-5 text-lg font-bold hover:bg-[#e55c00] transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
              >
                Trade on moomoo <ExternalLink className="w-4 h-4" />
              </a>
              <a 
                href="https://tradingview.com/u/fract" 
                target="_blank" 
                rel="noreferrer"
                className="bg-background text-foreground px-10 py-5 text-lg font-bold hover:bg-background/90 transition-colors w-full sm:w-auto"
              >
                Follow on TradingView
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50 bg-background text-center">
        <div className="container mx-auto px-6">
          <div className="text-2xl font-bold tracking-tighter mb-6">FractLab.</div>
          <div className="flex items-center justify-center gap-6 mb-8">
            <a href="https://tradingview.com/u/fract" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors">TradingView</a>
            <a href="https://fractlab.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors">FractLab.com</a>
            <a href="https://www.moomoo.com/" target="_blank" rel="noreferrer" className="text-[#FF6C00] hover:text-[#FF6C00]/80 transition-colors font-semibold">moomoo</a>
          </div>
          <p className="text-sm text-muted-foreground font-mono">
            &copy; {new Date().getFullYear()} FractLab. Market analysis, not financial advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
