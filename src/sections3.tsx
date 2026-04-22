import React, { useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal, MagneticButton } from './components';

gsap.registerPlugin(ScrollTrigger);

export function ImmersiveExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=150%",
        scrub: 1,
        pin: true
      }
    });

    tl.to(".immersive-bg", { scale: 1.15, filter: "brightness(0.8)", duration: 1 })
      .fromTo(".immersive-text-1", { opacity: 0, y: 80, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.5 }, "-=0.5")
      .to(".immersive-text-1", { opacity: 0, y: -60, duration: 0.5 })
      .fromTo(".immersive-text-2", { opacity: 0, y: 60, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.5 }, "-=0.2");
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative h-screen bg-[#2c2c2a] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 immersive-bg">
        <img 
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2560&auto=format&fit=crop" 
          alt="KENWOOD Sallon Imersiv"
          className="w-full h-full object-cover saturate-[1.1] brightness-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2c2c2a]/40 via-transparent to-[#2c2c2a]/60" />
      </div>
      
      <div className="relative z-10 text-center px-4">
        <div className="immersive-text-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl">
          <h2 className="font-serif text-[clamp(2.5rem,8vw,7rem)] leading-[1] text-white mb-6">
            Dizajni i <br/><em className="italic text-[#d3c5b4]">Përjetshëm</em>
          </h2>
          <p className="font-light text-[0.7rem] md:text-[0.9rem] tracking-[0.4em] uppercase text-white/70">Një trashëgimi në çdo detaj</p>
        </div>
        
        <div className="immersive-text-2 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full opacity-0 pointer-events-none max-w-5xl">
          <h2 className="font-serif text-[clamp(2.2rem,6vw,5.5rem)] leading-[1.1] text-white mb-10">
            Hapësira që <br /><em className="italic text-[#8a9a86]">Frymon Harmoni</em>
          </h2>
          <MagneticButton className="mx-auto block font-light text-[0.65rem] md:text-[0.75rem] tracking-[0.25em] uppercase text-[#2c2c2a] bg-white px-10 py-5 rounded-full hover:bg-[#8a9a86] hover:text-white transition-all duration-500 pointer-events-auto border-none shadow-2xl">
            Shih Koleksionin
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

export function Comparison() {
  const tableRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".compare-item", {
      y: 30, opacity: 0, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: tableRef.current, start: "top 70%" }
    });

    gsap.from(".compare-highlight", {
      y: 50, opacity: 0, duration: 1, ease: "back.out(1.2)",
      scrollTrigger: { trigger: tableRef.current, start: "top 60%" }
    });
  }, { scope: tableRef });

  return (
    <section className="bg-white py-24 md:py-40 px-4 md:px-10 relative overflow-hidden" ref={tableRef}>
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-light text-[0.65rem] tracking-[0.4em] uppercase text-[#8a9a86] mb-5">Dizajni me Vetëdije</motion.p>
          <TextReveal text="Zgjedhja e Ekselencës KENWOOD" className="font-serif text-[clamp(2.5rem,4vw,4.5rem)] leading-[1.05] tracking-[-0.01em] text-[#2c2c2a] justify-center [&>span:last-child]:italic [&>span:last-child]:text-[#d3c5b4]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          
          <div className="p-10 md:p-16 rounded-[2.5rem] md:rounded-[3.5rem] bg-[#f7f5f0] border border-black/5 flex flex-col justify-center">
             <h4 className="font-serif italic text-3xl text-[#2c2c2a]/40 mb-10">Tregu Standard</h4>
             <ul className="space-y-8">
               {[
                 "Materiale artificiale (MDF/Plastikë)",
                 "Llakra kimike që çlirojnë VOC",
                 "Struktura të dobëta afatshkurtra",
                 "Dizajn i stisur e i zhurmshëm",
                 "Prodhimi i shpejtë industrial"
               ].map((val, i) => (
                 <li key={i} className="compare-item flex items-center gap-6 font-light text-[1rem] text-[#2c2c2a]/50">
                   <span className="w-6 h-6 rounded-full border border-black/10 flex items-center justify-center text-xs opacity-40 shrink-0">✕</span>
                   {val}
                 </li>
               ))}
             </ul>
          </div>

          <div className="compare-highlight p-10 md:p-16 rounded-[2.5rem] md:rounded-[3.5rem] bg-[#2c2c2a] text-white flex flex-col justify-center shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#8a9a86]/10 blur-[80px] rounded-full pointer-events-none" />
             <h4 className="font-serif text-[2.5rem] mb-10 relative z-10">
               <em className="italic text-[#d3c5b4]">KENWOOD</em> Standardi
             </h4>
             <ul className="space-y-8 relative z-10">
               {[
                 "Dru Masiv i Certifikuar Lisi & Arre",
                 "Vajra Organikë & Dyll Natyral",
                 "Mjeshtëri e Punës me Dorë (1-në-1)",
                 "Dizajn Minimalist Japandi",
                 "Jetëgjatësi e Trashëguar (10+ vite)"
               ].map((val, i) => (
                 <li key={i} className="flex items-center gap-6 font-light text-[1.1rem]">
                   <span className="w-8 h-8 rounded-full bg-[#8a9a86] flex items-center justify-center text-white text-sm shrink-0">✓</span>
                   <span className="font-serif italic">{val}</span>
                 </li>
               ))}
             </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export function Journal() {
  const posts = [
    { 
      cat: "Filozofi", 
      title: "Arti i 'Slow Living' në shtëpinë tuaj", 
      desc: "Si ndikon ambienti i shtëpisë në mirëqenien tonë mendore dhe shpirtërore.", 
      img: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?q=80&w=1200&auto=format&fit=crop",
      isLarge: true
    },
    { 
      cat: "Trende", 
      title: "Pse Japandi është stili i vitit 2026", 
      desc: "Shkrirja perfekte e elegancës Japoneze me funksionalitetin Nordik.",
      img: "https://images.unsplash.com/photo-1596205252874-9831ce8ab98e?q=80&w=800&auto=format&fit=crop",
      isLarge: false
    },
    { 
      cat: "Mjeshtëria", 
      title: "Sekreti i bashkimeve të drurit", 
      desc: "Tehnika tradicionale që i bëjnë mobiliet tona t'i rezistojnë kohës.",
      img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop",
      isLarge: false
    }
  ];

  return (
    <section className="bg-[#faf9f6] text-[#2c2c2a] py-24 md:py-40 px-4 md:px-10 relative">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-10 border-b border-black/5 pb-16">
          <div className="max-w-2xl">
            <motion.p initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="font-light text-[0.65rem] tracking-[0.4em] uppercase text-[#8a9a86] mb-6">KENWOOD Journal</motion.p>
            <TextReveal text="Mendime mbi Jetën dhe Dizajnin" className="font-serif text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] tracking-[-0.01em] [&>span:last-child]:italic [&>span:last-child]:text-[#d3c5b4]" />
          </div>
          <MagneticButton className="font-light text-[0.7rem] tracking-[0.2em] uppercase border border-black/10 px-12 py-5 rounded-full hover:bg-[#2c2c2a] hover:text-white transition-all duration-500">
            Shih të Gjitha
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
          {posts.map((post, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 50 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: i * 0.15, duration: 1 }}
              className={`group flex flex-col ${post.isLarge ? 'lg:col-span-8' : 'lg:col-span-4'}`}
            >
              <div className="relative overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] mb-8 h-[350px] md:h-[500px]">
                <img src={post.img} alt={post.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" />
                <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="font-light text-[0.6rem] tracking-[0.2em] uppercase">{post.cat}</span>
                </div>
              </div>
              <h3 className="font-serif text-3xl md:text-4xl text-[#2c2c2a] group-hover:text-[#8a9a86] transition-colors mb-4">{post.title}</h3>
              <p className="font-light text-[0.95rem] leading-[1.8] text-[#2c2c2a]/60 mb-8 max-w-xl">{post.desc}</p>
              <div className="flex items-center gap-4 text-[#2c2c2a]/40 group-hover:text-[#2c2c2a] transition-colors duration-300">
                <span className="w-10 h-px bg-black/10 group-hover:w-16 group-hover:bg-[#8a9a86] transition-all duration-500" />
                <span className="font-light text-[0.65rem] tracking-[0.2em] uppercase">Lexo më shumë</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ImageParallaxShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    const images = gsap.utils.toArray('.para-element');
    images.forEach((img: any) => {
      const speed = img.dataset.speed || 1;
      gsap.to(img, {
        yPercent: -30 * (speed as number),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-24 md:py-40 bg-white relative overflow-hidden min-h-[160vh] flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(138,154,134,0.05)_0%,transparent_100%)]" />
      
      {/* Element 1 */}
      <div className="para-element absolute w-[30vh] md:w-[45vh] top-[5%] left-[10%] z-20 group" data-speed="1.5">
        <div className="relative rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl border border-black/5 h-[40vh] md:h-[55vh]">
           <img src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detaj 1" />
        </div>
      </div>
      
      {/* Element 2 */}
      <div className="para-element absolute w-[25vh] md:w-[35vh] top-[20%] right-[5%] z-10 group" data-speed="0.8">
        <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl border border-black/5 h-[35vh] md:h-[45vh]">
           <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detaj 2" />
        </div>
      </div>

      {/* Element 3 */}
      <div className="para-element absolute w-[20vh] md:w-[30vh] bottom-[10%] left-[5%] z-30 group" data-speed="2.1">
        <div className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border border-black/5 h-[30vh] md:h-[35vh]">
           <img src="https://images.unsplash.com/photo-1596205252874-9831ce8ab98e?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover saturate-150" alt="Detaj 3" />
        </div>
      </div>

      {/* Element 4 */}
      <div className="para-element absolute w-[35vh] md:w-[50vh] bottom-[5%] right-[10%] z-20 group" data-speed="1.3">
        <div className="relative rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl border border-black/5 h-[45vh] md:h-[60vh]">
           <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detaj 4" />
        </div>
      </div>

      <div className="relative z-10 text-center pointer-events-none px-4">
         <h2 className="font-serif text-[clamp(4.5rem,15vw,12rem)] leading-[0.85] tracking-[-0.03em] text-[#2c2c2a]">
           Arti në <br/>
           <em className="italic text-[#8a9a86] opacity-80">Lëvizje</em>
         </h2>
      </div>
    </section>
  );
}
