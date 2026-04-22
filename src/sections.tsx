import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, useVelocity, useAnimationFrame } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MagneticButton, TextReveal } from './components';

// --- Ndihmës për Marquee Dinamik ---
function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

function MarqueeRow({ children, baseVelocity = 100 }: { children: React.ReactNode, baseVelocity: number }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 500], [0, 3], { clamp: false });
  const directionFactor = useRef<number>(1);

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    if (velocityFactor.get() < 0) directionFactor.current = -1;
    else if (velocityFactor.get() > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <div className="flex overflow-hidden whitespace-nowrap flex-nowrap w-full group">
      <motion.div className="flex whitespace-nowrap flex-nowrap items-center gap-6 md:gap-10 px-4" style={{ x }}>
        <div className="flex items-center gap-6 md:gap-10 shrink-0">{children}</div>
        <div className="flex items-center gap-6 md:gap-10 shrink-0">{children}</div>
        <div className="flex items-center gap-6 md:gap-10 shrink-0">{children}</div>
        <div className="flex items-center gap-6 md:gap-10 shrink-0">{children}</div>
      </motion.div>
    </div>
  );
}
// -----------------------------------

export function Nav() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 100], [24, 16]);
  
  return (
    <motion.nav 
      style={{ y }} 
      className="fixed top-0 left-1/2 -translate-x-1/2 z-50 bg-[#e8e4db]/85 backdrop-blur-2xl px-1 py-1 rounded-full flex gap-1 md:gap-1.5 border border-white/50 shadow-[0_15px_40px_rgba(0,0,0,0.06)] transition-all duration-300 w-[90%] md:w-auto max-w-[650px] justify-between md:justify-center"
    >
      <a href="#" className="px-4 md:px-6 py-2 bg-[#2c2c2a] text-[#f4f2ec] rounded-full text-[0.6rem] md:text-[0.65rem] uppercase tracking-widest font-light hover:scale-105 transition-transform flex-shrink-0 text-center shadow-md">
        Koleksionet
      </a>
      <a href="#" className="hidden md:block px-5 py-2 text-[#2c2c2a] hover:bg-white/70 rounded-full text-[0.65rem] uppercase tracking-widest font-light transition-colors">
        Revista
      </a>
      <a href="#" className="hidden sm:block px-5 py-2 text-[#2c2c2a] hover:bg-white/70 rounded-full text-[0.65rem] uppercase tracking-widest font-light transition-colors">
        Materialet
      </a>
      <a href="#" className="px-4 md:px-6 py-2 text-[#2c2c2a] hover:bg-white/70 rounded-full text-[0.6rem] md:text-[0.65rem] uppercase tracking-widest font-light transition-colors text-center">
        Kontakt
      </a>
    </motion.nav>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax i lehtë për imazhet brenda kornizave
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 30, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 30, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(((e.clientX / innerWidth) - 0.5) * 25);
      mouseY.set(((e.clientY / innerHeight) - 0.5) * 25);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useGSAP(() => {
    const tl = gsap.timeline();

    // Animojmë Tekstet Majtas
    tl.fromTo('.hero-typo', 
      { opacity: 0, y: 30, skewY: 2 },
      { opacity: 1, y: 0, skewY: 0, duration: 1.2, stagger: 0.15, ease: "power4.out", delay: 0.2 }
    );

    // Animojmë Kornizat (Frames) me një zbulim elegant
    tl.fromTo('.hero-frame', 
      { opacity: 0, scale: 0.9, y: 40 },
      { opacity: 1, scale: 1, y: 0, duration: 1.5, stagger: 0.2, ease: "expo.out" },
      "-=1"
    );
  }, { scope: heroRef });

  return (
    <section className="min-h-screen bg-[#f4f2ec] pt-24 pb-20 px-5 md:px-10 overflow-hidden flex flex-col items-center justify-center" ref={heroRef}>
      
      {/* ================= Titulli në Krye (Centered) ================= */}
      <div className="w-full max-w-[1600px] mx-auto mb-12 md:mb-16 text-center">
        <div className="hero-typo flex items-center justify-center gap-4 mb-4">
          <span className="w-8 h-px bg-[#8a9a86]" />
          <span className="font-light text-[0.6rem] tracking-[0.4em] uppercase text-[#8a9a86]">Mjeshtëri në Kuzhinë</span>
          <span className="w-8 h-px bg-[#8a9a86]" />
        </div>
        <h1 className="hero-typo font-serif text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-[#2c2c2a] tracking-tight">
          Zenith Living <em className="italic text-[#8a9a86] font-light"></em>
        </h1>
      </div>

      <div className="max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* ================= Pjesa e Majtë: Përshkrimi dhe Elementet ================= */}
        <div className="lg:col-span-5 flex flex-col gap-8 relative z-20 order-2 lg:order-1">
          
          <div className="flex flex-col">
            <p className="hero-typo font-light text-[0.95rem] md:text-[1.1rem] leading-[1.8] text-[#2c2c2a]/70 max-w-md mb-10 mx-auto lg:mx-0 text-center lg:text-left">
              Curated collections for those who appreciate the finer things. Zenith Living. 
            </p>
            
            <div className="hero-typo flex items-center justify-center lg:justify-start gap-6">
              <MagneticButton className="font-light text-[0.7rem] tracking-[0.2em] uppercase text-white bg-[#8a9a86] px-10 py-4.5 rounded-full shadow-lg shadow-[#8a9a86]/20 hover:bg-[#2c2c2a] transition-colors duration-500">
                Zbulo Koleksionin
              </MagneticButton>
              <a href="#" className="font-serif italic text-lg text-[#2c2c2a] border-b border-[#2c2c2a]/20 hover:border-[#2c2c2a] transition-colors">
                Shiko Projektet
              </a>
            </div>
          </div>

          {/* Element Dizajni: Bllok Ngjyrë */}
          <div className="hero-frame mt-8 lg:mt-12 bg-[#e6dfd3] p-8 rounded-[2rem] border border-white/50 shadow-sm max-w-[350px] relative overflow-hidden group mx-auto lg:mx-0">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/30 blur-[40px] rounded-full" />
            <div className="font-serif text-[2.5rem] text-[#2c2c2a] leading-none mb-2 group-hover:scale-105 transition-transform origin-left">100x</div>
            <div className="font-light text-[0.75rem] tracking-[0.2em] uppercase text-[#2c2c2a]/60 mb-6">Më e Detajuar</div>
            <div className="w-full h-px bg-[#2c2c2a]/10 mb-6" />
            <div className="flex gap-4 text-[#8a9a86] text-xl">
              <span>🌿</span> <span>✨</span> <span>🛋️</span>
            </div>
          </div>

        </div>

        {/* ================= Pjesa e Djathtë: Kornizat Mbretërore (VETËM 3 IMAZHE) ================= */}
        <div className="lg:col-span-7 relative h-[70vh] lg:h-[85vh] w-full order-1 lg:order-2">
          
          {/* Korniza 1: Imazhi Kryesor (Më i madhi, djathtas) */}
          <div className="hero-frame absolute top-0 right-0 w-full lg:w-[75%] h-[75%] bg-white p-4 md:p-5 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-[#d3c5b4]/30 z-10">
            <div className="w-full h-full rounded-[2rem] overflow-hidden relative border border-black/5 bg-[#f4f2ec]">
               <motion.img 
                  style={{ x: springX, y: springY, scale: 1.05 }}
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop" 
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.95]" 
                  alt="Sallon Kryesor" 
               />
               <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-2 rounded-full border border-white shadow-sm flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-[#8a9a86] animate-pulse" />
                 <span className="font-light text-[0.65rem] tracking-widest uppercase text-[#2c2c2a]">Design Award 2026</span>
               </div>
            </div>
          </div>

          {/* Korniza 2: Imazhi i Theksit (Formë e rrumbullakët, mbivendoset majtas) */}
          <div className="hero-frame absolute top-[45%] lg:top-[25%] left-0 lg:left-[5%] w-[55%] md:w-[40%] lg:w-[45%] aspect-square bg-[#e6dfd3] p-3 lg:p-4 rounded-full shadow-[0_30px_60px_rgba(0,0,0,0.1)] border border-white z-20">
            <div className="w-full h-full rounded-full overflow-hidden relative border border-black/5">
               <motion.img 
                  style={{ x: useTransform(springX, v => -v), y: useTransform(springY, v => -v), scale: 1.1 }}
                  src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=600&auto=format&fit=crop" 
                  className="absolute inset-0 w-full h-full object-cover" 
                  alt="Detaj Dekor" 
               />
               {/* Hover Overlay për Kornizën 2 */}
               <div className="absolute inset-0 bg-[#8a9a86]/30 mix-blend-multiply opacity-0 hover:opacity-100 transition-opacity duration-500 cursor-none" />
            </div>
          </div>

          {/* Korniza 3: Imazhi i Vogël Detajesh (Poshtë djathtas) */}
          <div className="hero-frame absolute bottom-0 right-[5%] lg:right-[15%] w-[60%] lg:w-[50%] h-[35%] lg:h-[30%] bg-[#faf9f6] p-3 md:p-4 rounded-[2rem] shadow-xl border border-[#d3c5b4]/40 z-30 flex gap-4 items-center">
            <div className="w-full h-full rounded-[1.2rem] overflow-hidden relative border border-black/5 bg-[#e6dfd3]">
               <motion.img 
                  style={{ x: useTransform(springX, v => v*0.5), y: useTransform(springY, v => v*0.5), scale: 1.1 }}
                  src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=600&auto=format&fit=crop" 
                  className="absolute inset-0 w-full h-full object-cover saturate-50" 
                  alt="Detaj Materiali" 
               />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

// Komponenti Marquee lëvizës i ndërtuar më parë
export function Marquee() {
  return (
    <section className="bg-white py-12 md:py-20 relative overflow-hidden flex flex-col gap-6 md:gap-8 border-t border-[#e6dfd3]/50">
      <div className="rotate-[-2deg] scale-[1.05] flex flex-col gap-6 md:gap-8 relative z-10">
         <MarqueeRow baseVelocity={-1.5}>
            <div className="bg-[#f0ebe1] px-8 py-4 rounded-[2rem] border border-black/5 shadow-sm">
              <span className="text-[#2c2c2a] font-serif italic text-3xl">Dru Rrapi Masiv</span>
            </div>
            <div className="w-24 h-16 rounded-[2rem] overflow-hidden shrink-0 border border-black/5 shadow-md group cursor-none">
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-[1.5s]" alt="Dru" referrerPolicy="no-referrer" />
            </div>
            <div className="bg-white border border-[#2c2c2a]/10 px-8 py-4 rounded-[2rem] shadow-sm">
              <span className="text-[#8a9a86] font-light uppercase tracking-[0.2em] text-xl">Pëlhura Bouclé</span>
            </div>
         </MarqueeRow>
      </div>
    </section>
  );
}

export function Philosophy() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-[#f4f2ec] px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
         <motion.div style={{ opacity }}>
            <span className="text-[#8a9a86] uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">Filozofia Jonë</span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#2c2c2a] leading-[1.1] mb-8">
              Inovacion në <br/> <span className="italic">çdo detaj.</span>
            </h2>
            <div className="space-y-6 text-[#2c2c2a]/70 font-light text-lg leading-relaxed max-w-xl">
              <p>
                Zenith Living është partneri juaj i besuar për pajisje kuzhine cilësore. Ne ofrojmë produkte që lehtësojnë jetën tuaj dhe frymëzojnë kreativitetin kulinar në çdo shtëpi.
              </p>
              <p>
                Me një teknologji të avancuar dhe dizajn elegant, pajisjet tona janë të krijuara për të zgjatur dhe për të ofruar rezultate profesionale për çdo amvise dhe shef kuzhine.
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-8">
               <div className="flex -space-x-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-[#f4f2ec] overflow-hidden">
                       <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Craftsman" referrerPolicy="no-referrer" />
                    </div>
                  ))}
               </div>
               <div className="text-sm font-light text-[#2c2c2a]/60">
                 <span className="font-semibold text-[#2c2c2a]">50+ Artizanë</span> <br/> punojnë me dorë çdo ditë
               </div>
            </div>
         </motion.div>

         <motion.div style={{ y: y1 }} className="relative h-[500px] md:h-[700px]">
            <div className="absolute top-0 right-0 w-[85%] h-[85%] rounded-[3rem] overflow-hidden shadow-2xl skew-y-1">
               <img src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detail" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute bottom-10 left-0 w-[50%] h-[40%] bg-white/40 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/60 shadow-xl hidden md:block">
               <TextReveal text="Cilësia nuk është një akt, është një zakon." className="text-[#2c2c2a] text-lg font-serif" />
            </div>
         </motion.div>
      </div>
    </section>
  );
}

export function Spotlight1() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.3, 0.5], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0.3, 0.5], [5, 0]);

  return (
    <section className="py-20 bg-white">
      <div className="px-4 md:px-10">
        <motion.div 
          style={{ scale, rotate }}
          className="w-full h-[60vh] md:h-[85vh] rounded-[4rem] overflow-hidden relative group cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1600&auto=format&fit=crop" 
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
            alt="Interior"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-10 md:p-20">
             <div className="max-w-2xl">
                <span className="text-white/70 uppercase tracking-widest text-xs mb-4 block">Koleksioni 2026</span>
                <h2 className="text-4xl md:text-7xl font-serif text-white mb-8">Eleganca e Qetë.</h2>
                <MagneticButton className="bg-white text-[#2c2c2a] px-10 py-5 rounded-full font-medium transition-all hover:bg-[#8a9a86] hover:text-white">
                  Shiko Koleksionin
                </MagneticButton>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Spotlight2() {
  return (
    <section className="py-24 bg-[#f4f2ec] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-16 items-center">
           <div className="flex-1 order-2 md:order-1">
              <div className="grid grid-cols-2 gap-6">
                 <div className="h-[300px] md:h-[400px] pt-12">
                   <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover rounded-[2.5rem] shadow-lg" alt="Chair" referrerPolicy="no-referrer" />
                 </div>
                 <div className="h-[300px] md:h-[400px]">
                   <img src="https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover rounded-[2.5rem] shadow-lg" alt="Vase" referrerPolicy="no-referrer" />
                 </div>
              </div>
           </div>
           
           <div className="flex-1 order-1 md:order-2">
              <h2 className="text-4xl md:text-6xl font-serif text-[#2c2c2a] mb-10 leading-tight">
                Detaje që rrëfejnë <br/> <span className="italic text-[#8a9a86]">tregime.</span>
              </h2>
              <div className="space-y-8">
                 {[
                   { t: "Tekstura Organike", d: "Çdo zgjedhje pëlhure kalon nëpër teste rigoroze të prekjes dhe kohës." },
                   { t: "Mjeshtëri Lokale", d: "Përkrahim prodhimin e qëndrueshëm dhe artizanal të zonës." },
                 ].map((item, idx) => (
                   <div key={idx} className="flex gap-6 group">
                      <div className="text-[#8a9a86] font-serif italic text-2xl">0{idx+1}</div>
                      <div>
                         <h4 className="text-xl font-medium text-[#2c2c2a] mb-2">{item.t}</h4>
                         <p className="text-[#2c2c2a]/60 font-light">{item.d}</p>
                      </div>
                   </div>
                 ))}
                 
                 <div className="pt-8">
                   <button className="flex items-center gap-4 group">
                      <div className="w-14 h-14 rounded-full border border-[#2c2c2a]/20 flex items-center justify-center group-hover:bg-[#2c2c2a] group-hover:text-white transition-all">
                         →
                      </div>
                      <span className="font-medium tracking-widest uppercase text-xs">Zbulo më shumë</span>
                   </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
