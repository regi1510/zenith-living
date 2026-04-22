import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useAnimationFrame, useMotionValue } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton, TextReveal, Accordion } from './components';

gsap.registerPlugin(ScrollTrigger);

// Komponenti i përmirësuar për Marquee Vertikale (Shpejtësi Super e Ngadaltë)
function VerticalMarquee({ children, speed = 1 }: { children: React.ReactNode, speed?: number }) {
  const baseY = useMotionValue(-50);
  
  useAnimationFrame((t, delta) => {
    // Këtu ndodhi magjia: pjesëtuam me 1000 në vend të 20 për ta kthyer në sekonda 
    // dhe shtuam një faktor shumë të vogël (1.5) për lëvizje "të lëngshme" e të ngadaltë
    let moveBy = speed * (delta / 1000) * 1.5; 
    let newY = baseY.get() + moveBy;
    
    // Kur arrin në 0%, kthehu tek -50% për loop të padukshëm
    if (newY >= 0) newY = -50; 
    
    baseY.set(newY);
  });

  return (
    <div className="flex flex-col h-full overflow-hidden w-full relative">
      <motion.div className="flex flex-col gap-4 md:gap-6 w-full" style={{ y: useTransform(baseY, v => `${v}%`) }}>
        {children}
        {children}
      </motion.div>
    </div>
  );
}

export function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const sections = gsap.utils.toArray('.gallery-item');
    
    // Horizontal Scroll i lëngshëm
    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        snap: 1 / (sections.length - 1),
        end: () => "+=" + scrollRef.current?.offsetWidth
      }
    });

    // Animacioni i hyrjes së titullit
    gsap.fromTo('.gallery-title-part', 
      { opacity: 0, y: 50, rotateX: -30 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1.5, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: containerRef.current, start: 'top 60%' } }
    );
  }, { scope: containerRef });

  const images = [
    { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop", title: "Salloni Sage" },
    { src: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?q=80&w=1200&auto=format&fit=crop", title: "Dritë Natyrale" },
    { src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop", title: "Format Organike" },
    { src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop", title: "Pëlhura Bouclé" },
  ];

  return (
    <section ref={containerRef} className="relative h-screen bg-[#f4f2ec] overflow-hidden flex items-center border-t border-[#2c2c2a]/5">
      <div className="absolute top-12 md:top-32 left-6 md:left-16 z-20 mix-blend-difference text-[#f4f2ec]">
        <p className="gallery-title-part text-[0.65rem] tracking-[0.4em] uppercase mb-4 opacity-70">Ekspozita</p>
        <h2 className="font-serif text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-tight text-white">
          <span className="gallery-title-part block">Kurimi i</span>
          <span className="gallery-title-part block italic text-[#8a9a86] drop-shadow-lg">Hapësirës.</span>
        </h2>
      </div>
      
      {/* Sfondi Ambient Glow që ndryshon */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(138,154,134,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div ref={scrollRef} className="flex h-full w-[400vw] items-center px-6 md:px-[20vw]">
        {images.map((img, i) => (
          <div key={i} className="gallery-item w-[85vw] md:w-[60vw] h-[60vh] md:h-[75vh] shrink-0 relative px-4 md:px-10 group perspective-[1000px]">
            {/* Ambient Shadow prapa imazhit */}
            <div className="absolute inset-10 bg-black/20 blur-[50px] rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />
            
            <div className="w-full h-full relative overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] border border-[#2c2c2a]/10 bg-white shadow-2xl transition-transform duration-[1.5s] group-hover:rotateY-6 transform-gpu">
              <img src={img.src} alt={img.title} className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-[2s] ease-[cubic-bezier(0.2,0.8,0.2,1)]" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2c2c2a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="absolute bottom-10 left-10 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                <span className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full text-[#2c2c2a] font-serif italic text-lg shadow-lg border border-white">
                  {img.title}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Craft() {
  const steps = [
    { num: "01", title: "Përzgjedhja e Drurit", desc: "Zgjedhim vetëm drurë rrapi dhe arre me tharje natyrale 2-vjeçare, për të parandaluar çdo deformim të ardhshëm.", img: "https://images.unsplash.com/photo-1611078813455-b062bd66b442?q=80&w=800&auto=format&fit=crop" },
    { num: "02", title: "Skulpturimi", desc: "Çdo lakim gdhendet me dorë për të krijuar tranzicione të buta, pa kënde të mprehta, në harmoni me dritën.", img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop" },
    { num: "03", title: "Tapiceria", desc: "Përdorim pëlhura italiane bouclé dhe shkumë me densitet të lartë që ruan formën e saj për dekada.", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <section className="bg-[#2c2c2a] text-[#f4f2ec] py-24 md:py-40 px-6 md:px-16 relative overflow-hidden" id="craft">
      <div className="absolute top-0 right-0 w-[80vw] h-[80vw] bg-[radial-gradient(circle,rgba(138,154,134,0.15)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto mb-20 relative z-10 text-center">
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-light text-[0.65rem] tracking-[0.4em] uppercase text-[#e6dfd3] mb-4">Arti i Krijimit</motion.p>
        <TextReveal text="Mjeshtëri e Pandikuar nga Koha" className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-tight justify-center [&>span:nth-child(2)]:italic [&>span:nth-child(2)]:text-[#8a9a86]" />
      </div>

      <div className="max-w-6xl mx-auto flex flex-col gap-20 md:gap-32 relative z-10">
        {steps.map((step, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-10 md:gap-20 group`}
          >
            {/* Imazhi me Cinematic Reveal */}
            <div className="w-full md:w-1/2 relative">
               <div className="absolute inset-0 bg-[#8a9a86]/20 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />
               <div className="relative overflow-hidden rounded-[2.5rem] aspect-[4/5] md:aspect-square border border-white/10 bg-[#1a1a19]">
                 <img src={step.img} alt={step.title} className="absolute inset-0 w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2s] ease-[cubic-bezier(0.2,0.8,0.2,1)]" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
               </div>
               {/* Numri Fluturues */}
               <div className={`absolute top-10 ${i % 2 === 0 ? '-left-10' : '-right-10'} font-serif italic text-[8rem] leading-none text-[#f4f2ec]/10 hidden md:block drop-shadow-2xl group-hover:text-[#f4f2ec]/20 transition-colors duration-700`}>
                 {step.num}
               </div>
            </div>

            {/* Teksti */}
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <div className="font-light text-[0.7rem] tracking-[0.3em] uppercase text-[#8a9a86] mb-4">Faza — {step.num}</div>
              <h3 className="font-serif text-[2.2rem] md:text-[3rem] text-[#f4f2ec] mb-6 leading-[1.1] group-hover:text-[#e6dfd3] transition-colors">{step.title}</h3>
              <p className="font-light text-[0.95rem] md:text-[1.1rem] leading-[1.8] text-[#f4f2ec]/60 max-w-md">{step.desc}</p>
              
              <div className="mt-8 overflow-hidden">
                <span className="inline-block border-b border-[#8a9a86]/50 pb-1 text-[0.65rem] tracking-[0.2em] uppercase text-[#f4f2ec] hover:border-[#f4f2ec] transition-colors cursor-none">
                  Shiko Procesin <span className="inline-block group-hover:translate-x-2 transition-transform duration-300">→</span>
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Materials() {
  const mats = [
    { title: "Dru Rrapi Evropian", desc: "Zgjedhur për densitetin dhe damarët e tij unikë. Çdo prerje është një vepër arti natyrale.", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600&auto=format&fit=crop" },
    { title: "Lëkurë Aniline", desc: "E trajtuar me vajra natyralë, merr jetë dhe patinë ndër vite. Frymëmarrje perfekte.", img: "https://images.unsplash.com/photo-1596205252874-9831ce8ab98e?q=80&w=600&auto=format&fit=crop" },
    { title: "Mermer Calacatta", desc: "Gur natyral i nxjerrë nga guroret italiane, me një bazë të bardhë të ngrohtë dhe vena të arta.", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop" },
  ];

  return (
    <section className="bg-[#f4f2ec] py-24 md:py-40 px-6 md:px-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8">
          <div>
            <motion.p initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="font-light text-[0.65rem] tracking-[0.4em] uppercase text-[#8a9a86] mb-4">Paleta Natyrale</motion.p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] text-[#2c2c2a]">
              Burimi i <em className="italic text-[#d3c5b4]">Taktilitetit.</em>
            </h2>
          </div>
          <MagneticButton className="font-light text-[0.65rem] tracking-[0.2em] uppercase text-[#2c2c2a] border border-[#2c2c2a]/20 px-8 py-3.5 rounded-full hover:bg-[#2c2c2a] hover:text-white transition-all">
            Shiko Katalogun
          </MagneticButton>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {mats.map((mat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[2.5rem] bg-white border border-black/5 shadow-sm hover:shadow-2xl transition-shadow duration-700"
            >
              <div className="h-[40vh] md:h-[45vh] w-full overflow-hidden relative">
                <img src={mat.img} alt={mat.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" referrerPolicy="no-referrer" />
                {/* Overlay i butë i bardhë nga poshtë */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent opacity-80" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 pt-0">
                <h4 className="font-serif text-2xl text-[#2c2c2a] mb-3">{mat.title}</h4>
                <p className="font-light text-[0.85rem] leading-[1.7] text-[#2c2c2a]/60 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {mat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const reviews = [
    { text: "Mund të gjeni çmime të shkëlqyera dhe një përvojë të mrekullueshme klienti. Ishte mahnitëse!", author: "Xhesilda Zeneli", loc: "Local Guide", rating: 5 },
    { text: "Pajisje kuzhine shumë cilësore. Roboti i kuzhinës është bërë i domosdoshëm për ne.", author: "Creative Max", loc: "Tiranë, , rating: 5 },
    { text: "Zenith perfectly balances luxury and comfort. Outstanding quality. Zenith Living. Shumë të kënaqur me blerjen.", author: "Chloe Bennett", loc: "Tiranë, , rating: 5 },
    { text: "Zgjidhja më e mirë për këdo që kërkon pajisje profesionale për kuzhinën e tij.", author: "Fabian Duka", loc: "Local Guide", rating: 5 },
  ];

  const col1 = [...reviews.slice(0, 2), ...reviews.slice(0, 2)];
  const col2 = [...reviews.slice(2, 4), ...reviews.slice(2, 4)];

  const ReviewCard = ({ t }: { t: any, key?: string | number }) => (
    <div className="bg-white/80 backdrop-blur-xl border border-[#2c2c2a]/10 p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-all duration-500 shrink-0 group">
      <div className="text-[#8a9a86] text-sm mb-6 flex gap-1">
        {[...Array(t.rating)].map((_, i) => <span key={i}>★</span>)}
      </div>
      <p className="font-serif italic text-[1.1rem] md:text-[1.3rem] leading-[1.6] text-[#2c2c2a] mb-10 group-hover:text-[#8a9a86] transition-colors">"{t.text}"</p>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-[#f4f2ec] border border-black/5 flex items-center justify-center font-serif text-[#2c2c2a]">
          {t.author.charAt(0)}
        </div>
        <div>
          <div className="font-medium text-[#2c2c2a] text-[0.9rem]">{t.author}</div>
          <div className="font-light text-[0.65rem] tracking-[0.2em] uppercase text-[#2c2c2a]/40">{t.loc}</div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="bg-[#e6dfd3] py-24 md:py-40 px-6 md:px-16 relative overflow-hidden h-auto md:h-[100vh] flex flex-col md:flex-row items-center gap-12 md:gap-20 border-t border-[#2c2c2a]/5">
      {/* Sfondi me Dritë të ngrohtë */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,255,255,0.4)_0%,transparent_70%)] pointer-events-none" />

      {/* Pjesa e Tekstit */}
      <div className="w-full md:w-[40%] relative z-10 text-center md:text-left flex-shrink-0 pt-10 md:pt-0 px-4">
        <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-light text-[0.65rem] tracking-[0.4em] uppercase text-[#8a9a86] mb-4">Përvojat</motion.p>
        <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-[#2c2c2a] mb-6">
          Fjalët e <br className="hidden md:block"/><em className="italic text-[#8a9a86]">Klientëve Tanë.</em>
        </h2>
        <p className="font-light text-[0.85rem] md:text-[0.95rem] text-[#2c2c2a]/60 max-w-sm mx-auto md:mx-0 leading-[1.7] mb-8">
          Elevate Your Everyday Zenith Living 
        </p>
      </div>

      {/* Rrjedha nga Lart - Poshtë */}
      <div className="w-full md:w-[60%] h-[60vh] md:h-[80vh] overflow-hidden relative" style={{ maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 h-[200%] transform -rotate-2 scale-105">
          {/* Të dyja kolonat shkojnë poshtë, por me shpejtësi pak të ndryshme */}
          <VerticalMarquee speed={0.6}>
            {col1.map((t, i) => <ReviewCard key={`c1-${i}`} t={t} />)}
          </VerticalMarquee>
          
          <div className="hidden sm:block">
            <VerticalMarquee speed={0.9}>
              {col2.map((t, i) => <ReviewCard key={`c2-${i}`} t={t} />)}
            </VerticalMarquee>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <section className="bg-[#2c2c2a] py-24 md:py-32 px-4 md:px-10 relative overflow-hidden text-center border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-[radial-gradient(circle,rgba(138,154,134,0.15)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <p className="font-light text-[0.6rem] md:text-[0.65rem] tracking-[0.4em] uppercase text-[#8a9a86] mb-4">Zenith Living Revista</p>
          <h2 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.05] text-[#f4f2ec] mb-6">
            Frymëzim për <em className="italic text-[#e6dfd3]">Shtëpinë.</em>
          </h2>
          <p className="font-light text-[0.85rem] md:text-[0.95rem] leading-[1.7] text-[#f4f2ec]/50 mb-10 max-w-lg mx-auto">
            Abonohuni për të marrë këshilla dizajni, dhe ftesa ekskluzive në eventet tona të prezantimit të koleksioneve të reja.
          </p>
          
          <div className="flex flex-col sm:flex-row max-w-md mx-auto bg-white/5 border border-white/10 rounded-[1.5rem] md:rounded-full overflow-hidden backdrop-blur-md focus-within:border-white/40 transition-colors p-1.5 gap-2 sm:gap-0">
            <input type="email" placeholder="Adresa juaj e emailit" className="flex-1 bg-transparent border-none outline-none p-3 md:p-4 px-6 text-[#f4f2ec] font-light text-[0.85rem] placeholder:text-white/30 text-center sm:text-left" />
            <button className="bg-[#f4f2ec] text-[#2c2c2a] border-none py-3 md:py-4 px-8 rounded-full md:rounded-full font-light text-[0.65rem] tracking-[0.15em] uppercase hover:bg-[#8a9a86] hover:text-white transition-colors">
              Abonohu
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Safety() {
  const features = [
    { title: "Materiale Bio", desc: "Vetëm vajra natyralë dhe dyllë blete, 100% të sigurt për shtëpinë tuaj.", icon: "🍃" },
    { title: "Ergonomi", desc: "Dizajnuar me saktësi mjekësore për të mbështetur trupin në çdo pozicion.", icon: "📐" },
    { title: "Qëndrueshmëri", desc: "Struktura që u rezistojnë dekadave, jo vetëm sezoneve.", icon: "🏗️" },
    { title: "Eko-Paketim", desc: "Paketim plotësisht i riciklueshëm, pa mbetje plastike.", icon: "📦" }
  ];

  return (
    <section className="bg-[#fcfbf9] py-24 md:py-40 px-6 md:px-16 relative overflow-hidden" id="safety">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(211,197,180,0.1)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1.2 }}>
           <p className="font-light text-[0.65rem] tracking-[0.4em] uppercase text-[#8a9a86] mb-6">Siguria dhe Cilësia</p>
           <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] text-[#2c2c2a] mb-8">
             Hapësira Ku <br/><em className="italic text-[#d3c5b4]">Të Ndiheni Mirë.</em>
           </h2>
           <p className="font-light text-[1.1rem] leading-[1.8] text-[#2c2c2a]/60 mb-12 max-w-lg">
             Ne nuk ndërtojmë thjesht mobilie; ne krijojmë mjedise që respektojnë shëndetin tuaj dhe të planetit. Çdo detaj është i certifikuar për siguri maksimale.
           </p>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             {features.map((f, i) => (
               <div key={i} className="p-8 bg-white rounded-[2rem] border border-[#2c2c2a]/5 shadow-[0_10px_30px_rgba(0,0,0,0.02)] group hover:shadow-xl transition-all duration-500">
                 <div className="text-3xl mb-4 group-hover:scale-110 transition-transform origin-left">{f.icon}</div>
                 <h4 className="font-serif text-xl text-[#2c2c2a] mb-2">{f.title}</h4>
                 <p className="font-light text-[0.8rem] text-[#2c2c2a]/50 leading-relaxed">{f.desc}</p>
               </div>
             ))}
           </div>
        </motion.div>

        <div className="relative group">
           <div className="absolute inset-0 bg-[#8a9a86]/10 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
           <div className="relative rounded-[3rem] overflow-hidden aspect-[4/5] shadow-2xl border border-white">
             <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" alt="Safety Detail" referrerPolicy="no-referrer" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#2c2c2a]/40 to-transparent" />
             <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/20 backdrop-blur-2xl rounded-[2rem] border border-white/30 text-white">
                <span className="font-serif italic text-2xl">Mjeshtëri pa kompromis.</span>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}

// Komponentët që fshijmë/lëmë bosh ashtu siç i the
export function SizeGuide() { return null; }
export function FAQ() { return null; }
export function Footer() { return null; }
