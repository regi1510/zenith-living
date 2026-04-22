import React, { useEffect, useState, useRef, ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, animate, useInView, useScroll } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function FloatingUrgencyWidget() {
  return (
    <motion.div 
      initial={{ y: 250, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.5, duration: 1.2, type: "spring", bounce: 0.4 }}
      className="fixed bottom-10 right-10 z-[100] flex flex-col items-end pointer-events-none"
    >
      <div className="bg-[#d3c5b4] text-[#2c2c2a] px-8 py-5 rounded-[2rem] shadow-2xl backdrop-blur-md flex items-center gap-5 pointer-events-auto border border-white/50 group hover-trigger cursor-none hover:bg-white hover:scale-105 transition-all duration-500">
        <span className="relative flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2c2c2a] opacity-30"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#2c2c2a]"></span>
        </span>
        <div className="flex flex-col">
          <span className="font-serif italic font-medium text-[1.2rem] leading-none">Për Projektet e Reja</span>
          <span className="font-light text-[0.7rem] tracking-[0.15em] uppercase opacity-70 mt-1.5">-15% Për 72 Orë</span>
        </div>
        <div className="ml-4 pl-5 border-l border-[#2c2c2a]/10 flex flex-col justify-center">
          <span className="font-light text-[0.6rem] uppercase tracking-widest text-[#2c2c2a]/60 mb-1">Kodi</span>
          <span className="font-bold text-[0.85rem] uppercase tracking-[0.2em] bg-[#2c2c2a] text-white px-3 py-1.5 rounded-full">KENWOOD15</span>
        </div>
      </div>
    </motion.div>
  );
}

export function NotificationToast() {
  const [show, setShow] = useState(false);
  const cities = ["Tiranë", "Prishtinë", "Shkup", "Durrës", "Gjakovë", "Vlorë"];
  const [city, setCity] = useState("Tiranë");
  const [time, setTime] = useState("5");

  useEffect(() => {
    const initTimer = setTimeout(() => {
      setShow(true);
      setTimeout(() => setShow(false), 7000);
    }, 6000);

    const timer = setInterval(() => {
      setCity(cities[Math.floor(Math.random() * cities.length)]);
      setTime(Math.floor(Math.random() * 20 + 2).toString());
      setShow(true);
      setTimeout(() => setShow(false), 6000);
    }, 30000);
    return () => {
      clearInterval(timer);
      clearTimeout(initTimer);
    };
  }, []);

  return (
    <motion.div 
      initial={{ x: -500, opacity: 0 }}
      animate={{ x: show ? 0 : -500, opacity: show ? 1 : 0 }}
      transition={{ duration: 1.2, type: "spring", bounce: 0.25 }}
      className="fixed bottom-10 left-10 z-[100] bg-white/90 border border-black/5 backdrop-blur-2xl p-6 px-8 rounded-[2.5rem] shadow-2xl flex items-center gap-6 pointer-events-none"
    >
      <div className="w-16 h-16 rounded-full bg-[url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=100&auto=format&fit=crop')] bg-cover shrink-0 border border-black/5" />
      <div className="flex flex-col">
        <span className="font-light text-[0.8rem] text-[#2c2c2a]/60">Sapo porositi në <b className="font-medium text-[#2c2c2a]">{city}</b></span>
        <span className="font-serif italic text-[1.1rem] text-[#2c2c2a]">Koleksioni i Ri 'Lumi' <span className="font-sans text-[0.7rem] text-[#8a9a86] not-italic ml-2">— Para {time} min</span></span>
      </div>
    </motion.div>
  );
}

export function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 150, damping: 20, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 150, damping: 20, mass: 0.5 });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, .hover-trigger')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-[#8a9a86] rounded-full pointer-events-none z-[99999]"
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: 1
        }}
      />
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-[#8a9a86]/30 rounded-full pointer-events-none z-[99998]"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          scale: isHovering ? 1.8 : 1,
          borderColor: isHovering ? 'rgba(138,154,134,0.6)' : 'rgba(138,154,134,0.3)',
        }}
      />
    </>
  );
}

export function MagneticButton({ children, className, onClick }: { children: ReactNode, className?: string, onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.2);
    y.set((e.clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      className={`hover-trigger ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function TextReveal({ text, className }: { text: string, className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(' ');

  useGSAP(() => {
    const chars = containerRef.current?.querySelectorAll('.reveal-word');
    if (!chars) return;

    gsap.fromTo(chars, 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        stagger: 0.05, 
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
          toggleActions: "play none none none"
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={`flex flex-wrap ${className}`}>
      {words.map((word, index) => (
        <span key={index} className="reveal-word mr-[0.25em] inline-block opacity-0">
          {word}
        </span>
      ))}
    </div>
  );
}

export function NumberCounter({ value, suffix = '', className }: { value: number, suffix?: string, className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest) + suffix);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, value, count]);

  return <motion.span ref={ref} className={className}>{rounded}</motion.span>;
}

export function ParallaxImage({ src, alt, className }: { src: string, alt: string, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    gsap.fromTo(imgRef.current, 
      { y: "-10%" },
      {
        y: "10%",
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  }, { scope: ref });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <img ref={imgRef} src={src} alt={alt} className="w-full h-full object-cover scale-110" />
    </div>
  );
}

export function Accordion({ title, children }: { title: string, children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 py-8 hover-trigger cursor-none group" onClick={() => setIsOpen(!isOpen)}>
      <div className="flex justify-between items-center transition-colors">
        <h4 className="font-serif italic text-2xl text-white group-hover:text-[#d3c5b4]">{title}</h4>
        <motion.div animate={{ rotate: isOpen ? 45 : 0 }} className="text-[#8a9a86] text-3xl">+</motion.div>
      </div>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="pt-6 text-white/50 font-light text-[1rem] leading-relaxed max-w-2xl">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    
    const handleResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', handleResize);
    
    const PC = ['rgba(138,154,134,','rgba(211,197,180,','rgba(227,215,200,','rgba(250,249,246,'];
    class P {
      x: number; y: number; sz: number; vx: number; vy: number; life: number; max: number; c: string;
      constructor() {
        this.x = Math.random() * W;
        this.y = H + 10;
        this.sz = Math.random() * 2 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = -(Math.random() * 0.6 + 0.2);
        this.life = 0;
        this.max = Math.random() * 400 + 200;
        this.c = PC[Math.floor(Math.random() * 4)];
      }
      tick(mx: number) {
        this.x += this.vx + (mx - W / 2) * 0.00002;
        this.y += this.vy;
        this.life++;
        if (this.life > this.max || this.y < -20) {
          this.x = Math.random() * W;
          this.y = H + 10;
          this.life = 0;
        }
      }
      draw() {
        const a = Math.sin((this.life / this.max) * Math.PI) * 0.4;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.sz, 0, Math.PI * 2);
        ctx!.fillStyle = this.c + a + ')';
        ctx!.fill();
      }
    }
    
    const parts: P[] = Array.from({ length: 120 }, () => {
      const p = new P();
      p.life = Math.random() * p.max;
      return p;
    });
    
    let mx = W / 2;
    const handleMouseMove = (e: MouseEvent) => { mx = e.clientX; };
    window.addEventListener('mousemove', handleMouseMove);
    
    let animationFrameId: number;
    const render = () => {
      ctx!.clearRect(0, 0, W, H);
      parts.forEach(p => { p.tick(mx); p.draw(); });
      animationFrameId = requestAnimationFrame(render);
    };
    render();
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-40" />;
}
