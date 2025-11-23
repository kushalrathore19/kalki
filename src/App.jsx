import React, { useEffect, useRef, useState, useMemo } from 'react';
import { ArrowRight, Cpu, PenTool, TrendingUp, Brain, Zap, ChevronDown, MousePointer2, Atom, Globe, Terminal, Loader2, Activity, Flame } from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHeroActive, setIsHeroActive] = useState(false); 

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 font-sans selection:bg-[#d4af37] selection:text-black overflow-x-hidden">
      {/* GLOBAL STYLES & FONTS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        body { font-family: 'Manrope', sans-serif; margin: 0; padding: 0; }
        h1, h2, h3, .font-display { font-family: 'Space Grotesk', sans-serif; }
        
        .glass-panel {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .text-gold { color: #d4af37; }
        .bg-gold { background-color: #d4af37; }
        .border-gold { border-color: #d4af37; }
        
        .magnetic-btn { transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        .magnetic-btn:hover { transform: scale(1.05); }

        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; transform: translateY(20px); }
        @keyframes fadeInUp { to { opacity: 1; transform: translateY(0); } }

        .custom-cursor-area { cursor: none; }
        /* Hide scrollbar for cleaner look */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { bg: #000; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #d4af37; }
      `}</style>

      {/* BACKGROUND PHYSICS ENGINE */}
      <BackgroundEngine mousePos={mousePos} />
      
      {/* CUSTOM CURSOR & HUD */}
      <CustomCursorHUD mousePos={mousePos} visible={isHeroActive} />

      {/* NAVIGATION */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
            {/* Small Logo for Nav when Scrolled */}
          <div className={`font-display font-bold text-xl tracking-widest text-gold transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}>
            KALKI
          </div>
          
          <a href="https://forms.gle/pxXJSrjbu4QQinQj6" target="_blank" rel="noopener noreferrer" 
             className="hidden md:flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 hover:border-gold/50 rounded-full transition-all duration-300 group hover:bg-gold/10">
            <span className="text-sm font-medium tracking-wide group-hover:text-gold transition-colors">INITIATE SEQUENCE</span>
            <ArrowRight size={14} className="text-gray-400 group-hover:text-gold group-hover:translate-x-1 transition-all" />
          </a>
        </div>
      </nav>

      {/* HERO SECTION - RESTRUCTURED */}
      <section 
        className="relative z-10 min-h-screen flex flex-col justify-center items-center px-4 text-center overflow-hidden custom-cursor-area"
        onMouseEnter={() => setIsHeroActive(true)}
        onMouseLeave={() => setIsHeroActive(false)}
      >
        <div className="absolute inset-0 pointer-events-none z-0">
            <HeroGeometryEngine mousePos={mousePos} />
        </div>
        <HeroHUD />
        
        <div className="relative z-10 w-full flex flex-col items-center">
            <div className="mb-8 opacity-0 animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
                <span className="px-3 py-1 border border-gold/30 rounded-full text-[10px] tracking-[0.3em] text-gold uppercase bg-gold/5 backdrop-blur-md">
                    The Founding Crew
                </span>
            </div>
            
            {/* MAIN TITLE: HIGH FIDELITY SOOTHING DRAGON ENGINE */}
            {/* Increased height to allow dragon expansion */}
            <div className="w-full h-[300px] md:h-[450px] relative flex items-center justify-center mb-4 opacity-0 animate-fade-in-up" style={{animationDelay: '0.4s', animationFillMode: 'forwards'}}>
               <DragonMorphEngine />
            </div>
            
            <p className="max-w-xl mx-auto text-lg md:text-xl text-gray-400 mb-12 leading-relaxed font-light opacity-0 animate-fade-in-up" style={{animationDelay: '0.6s', animationFillMode: 'forwards'}}>
            The global nexus for the <span className="text-white font-medium">Curious</span> & <span className="text-white font-medium">Dedicated</span>. 
            <br className="hidden md:block" />Constructing the architecture of the future.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-6 items-center opacity-0 animate-fade-in-up" style={{animationDelay: '0.8s', animationFillMode: 'forwards'}}>
            <MagneticButton href="https://forms.gle/pxXJSrjbu4QQinQj6">
                <span className="relative z-10 flex items-center gap-2 text-black font-bold tracking-wider text-sm">
                JOIN THE PROTOCOL <Zap size={16} fill="currentColor" />
                </span>
            </MagneticButton>
            <button onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})} 
                    className="group flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors duration-300 tracking-widest uppercase pointer-events-auto">
                <span>Explore Philosophy</span>
                <ChevronDown size={14} className="group-hover:translate-y-1 transition-transform" />
            </button>
            </div>
        </div>
      </section>

      {/* MATH ENTITY SECTION */}
      <section className="relative z-10 py-32 bg-gradient-to-b from-black via-zinc-900/20 to-black overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">Pure Mathematics.</span><br />
              <span className="text-gold">Zero Artifacts.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
              Just as we construct 3D entities using rotation matrices and perspective projection—building complexity from simple axioms—we build our team.
              <br/><br/>
              <span className="pl-4 border-l border-gold/50 italic text-white/80 block">
                "We don't look for experts. We look for the axioms of curiosity."
              </span>
            </p>
            <div className="grid grid-cols-2 gap-4">
              <StatCard label="AXIOM 01" value="Dedication" />
              <StatCard label="AXIOM 02" value="Curiosity" />
            </div>
          </div>
          <div className="order-1 lg:order-2 h-[400px] w-full relative flex items-center justify-center glass-panel rounded-2xl overflow-hidden shadow-2xl shadow-gold/5">
             <div className="absolute top-4 left-4 text-[10px] font-mono text-gold/50 flex flex-col gap-1">
                <span>ROTATION_MATRIX_X</span>
                <span>PROJECTION_PERSPECTIVE</span>
                <span>RENDER_ENGINE: NATIVE_CANVAS</span>
             </div>
             <MathObjectCanvas />
          </div>
        </div>
      </section>

      {/* CHAOS THEORY SECTION */}
      <section className="relative z-10 py-24 bg-black overflow-hidden">
         <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div className="h-[500px] w-full relative glass-panel rounded-2xl border-gold/10 overflow-hidden">
                <div className="absolute top-4 right-4 text-[10px] font-mono text-gold/50 text-right">
                    <span>LORENZ_ATTRACTOR</span><br/>
                    <span>CHAOS_THEORY_VISUALIZER</span>
                </div>
                <ChaosEngine />
            </div>
            <div>
                 <div className="inline-flex items-center gap-2 text-gold text-xs tracking-widest uppercase mb-4">
                    <Activity size={14} /> Chaos into Order
                 </div>
                 <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    <span className="text-white">Pattern Recognition</span> in Complex Systems.
                 </h2>
                 <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                    Startups are chaotic systems. Like the Lorenz Attractor, they appear random, but follow a hidden deterministic set of rules. We need minds that can see the pattern.
                 </p>
                 <p className="text-gray-500 text-sm font-mono border-l-2 border-gold/30 pl-4 py-2">
                    dx/dt = σ(y - x)<br/>
                    dy/dt = x(ρ - z) - y<br/>
                    dz/dt = xy - βz
                 </p>
            </div>
         </div>
      </section>

      {/* NEURAL UPLINK SECTION */}
      <section className="relative z-10 py-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
             <div className="inline-flex items-center justify-center p-2 mb-4 bg-gold/10 rounded-full border border-gold/20">
                <Terminal size={16} className="text-gold mr-2" />
                <span className="text-gold text-xs tracking-widest uppercase">Kalki Neural Interface</span>
             </div>
             <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Validate Your Architecture</h2>
             <p className="text-gray-500">Input your project idea or query. The System will analyze feasibility and required roles.</p>
          </div>
          <NeuralUplink />
        </div>
      </section>

      {/* ROLES GRID */}
      <section className="relative z-10 py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
            <FluxGridEngine mousePos={mousePos} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-display">System Architecture</h2>
            <p className="text-gray-500 max-w-lg mx-auto">Identifying core components required for the <span className="text-gold">Kalki Mainframe</span>.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <RoleCard icon={<Cpu />} title="Tech & Dev" desc="Constructing scalable infrastructure. Frontend, Backend, AI Neural Networks." />
            <RoleCard icon={<PenTool />} title="Design & UX" desc="Architecting intuitive user experiences and visual systems." />
            <RoleCard icon={<TrendingUp />} title="Finance & Strategy" desc="Algorithmizing growth and ensuring resource optimization." />
            <RoleCard icon={<Brain />} title="Research & Insights" desc="Deciphering human psychology and market patterns." />
            <RoleCard icon={<Globe />} title="Content Creation" desc="Broadcasting the narrative to the global network." />
            <a href="https://forms.gle/pxXJSrjbu4QQinQj6" target="_blank" rel="noopener noreferrer"
               className="group relative bg-gold/10 border border-gold/30 rounded-xl p-8 flex flex-col justify-center items-center text-center cursor-pointer overflow-hidden transition-all duration-500 hover:bg-gold hover:text-black">
              <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              <div className="relative z-10">
                <MousePointer2 className="mx-auto mb-4 group-hover:scale-125 transition-transform duration-300" size={32} />
                <h3 className="text-2xl font-bold mb-2">Initialize Application</h3>
                <p className="opacity-60 group-hover:opacity-100">Click to join the sequence.</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER & SIGNATURE */}
      <footer className="relative z-10 py-24 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-12">
          
          {/* MATHEMATICAL SIGNATURE ENGINE */}
          <div className="w-full h-[150px] relative overflow-hidden flex items-center justify-center">
            <SignatureEngine />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center w-full pt-8 border-t border-white/10">
              <div className="text-gold font-display font-bold text-xl tracking-widest">KALKI</div>
              <div className="flex items-center gap-8">
                <FooterLink href="https://www.instagram.com/team.kalki.official/">INSTAGRAM</FooterLink>
                <FooterLink href="https://www.linkedin.com/in/kushal-rathore-76a769369/">LINKEDIN</FooterLink>
                <FooterLink href="https://wa.me/917355529396">WHATSAPP</FooterLink>
              </div>
              <p className="text-gray-600 text-xs font-mono">SYSTEM_VERSION_3.0 // 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// -----------------------------------------------------------------------------
// UPDATED: HIGH-FIDELITY DRAGON MORPH ENGINE (SOOTHING & REALISTIC)
// -----------------------------------------------------------------------------
const DragonMorphEngine = () => {
    const canvasRef = useRef(null);
    const particlesRef = useRef([]);
    const sparksRef = useRef([]);
    const requestRef = useRef();
    
    // Track hover state internally for canvas interaction
    const isHoveringRef = useRef(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { alpha: false });
        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = canvas.offsetHeight;
        
        // High DPI Support
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        
        let time = 0;
        
        // --- 1. GEOMETRY GENERATION ---
        
        // A. Text Points
        const generateTextPoints = () => {
            const offCanvas = document.createElement('canvas');
            offCanvas.width = width;
            offCanvas.height = height;
            const offCtx = offCanvas.getContext('2d');
            
            // Large, Bold Text
            const fontSize = Math.min(width * 0.25, 200); 
            offCtx.font = `800 ${fontSize}px "Space Grotesk"`;
            offCtx.fillStyle = 'white';
            offCtx.textAlign = 'center';
            offCtx.textBaseline = 'middle';
            offCtx.fillText('KALKI', width / 2, height / 2);
            
            const p = [];
            const data = offCtx.getImageData(0, 0, width, height).data;
            const step = width < 800 ? 5 : 4; 
            
            for (let y = 0; y < height; y += step) {
                for (let x = 0; x < width; x += step) {
                    if (data[(y * width + x) * 4 + 3] > 128) {
                        p.push({ x, y });
                    }
                }
            }
            return p;
        };

        // B. Fractal Dragon Points
        const generateDragonPoints = () => {
            let points = [{x: width * 0.25, y: height * 0.6}, {x: width * 0.75, y: height * 0.6}];
            const iterations = 14; 
            
            for(let i=0; i<iterations; i++) {
                const next = [];
                for(let j=0; j<points.length-1; j++) {
                    const p1 = points[j];
                    const p2 = points[j+1];
                    const dx = p2.x - p1.x;
                    const dy = p2.y - p1.y;
                    
                    const midX = (p1.x + p2.x)/2 + (dy/2) * -1; 
                    const midY = (p1.y + p2.y)/2 + (dx/2);
                    
                    next.push(p1);
                    next.push({x: midX, y: midY});
                }
                next.push(points[points.length-1]);
                points = next;
            }
            return points;
        };
        
        const init = () => {
             const textPoints = generateTextPoints();
             const dragonBasePoints = generateDragonPoints();
             
             // Initialize Particles
             particlesRef.current = [];
             const numParticles = textPoints.length;

             for(let i=0; i<numParticles; i++) {
                const tPt = textPoints[i];
                const dPt = dragonBasePoints[Math.floor((i / numParticles) * dragonBasePoints.length)]; 
                
                particlesRef.current.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: 0, vy: 0,
                    
                    tx: tPt.x, ty: tPt.y,
                    dx: dPt ? dPt.x : tPt.x, dy: dPt ? dPt.y : tPt.y,
                    
                    size: Math.random() * 2 + 0.5,
                    friction: 0.90 + Math.random() * 0.05, // Slightly heavier friction for slower movement
                    phase: Math.random() * Math.PI * 2,
                    colorVar: Math.random() * 30
                });
            }
        };

        init();

        const handleMouseEnter = () => { isHoveringRef.current = true; };
        const handleMouseLeave = () => { isHoveringRef.current = false; };
        // Attach to parent div for better hit area
        canvas.parentNode.addEventListener('mouseenter', handleMouseEnter);
        canvas.parentNode.addEventListener('mouseleave', handleMouseLeave);
        canvas.parentNode.addEventListener('touchstart', handleMouseEnter);
        canvas.parentNode.addEventListener('touchend', handleMouseLeave);

        const animate = () => {
            // Trail effect (Dark background)
            ctx.fillStyle = 'rgba(5, 5, 8, 0.2)'; 
            ctx.fillRect(0, 0, width, height);
            
            ctx.globalCompositeOperation = 'lighter'; // Additive blending for fire look
            
            // SLOW DOWN: Reduced time step for soothing effect
            time += 0.005; 

            const isDragon = isHoveringRef.current;

            particlesRef.current.forEach(p => {
                let targetX, targetY;
                
                if (isDragon) {
                    // Slow, breathing undulation
                    const breathe = Math.sin(time + p.phase) * 3; // Reduced amplitude
                    targetX = p.dx + breathe;
                    targetY = p.dy + breathe;
                    
                    // Slow, liquid noise
                    const noise = Math.sin(p.y * 0.02 + time) * 2;
                    targetX += noise;
                } else {
                    targetX = p.tx;
                    targetY = p.ty;
                }

                const dx = targetX - p.x;
                const dy = targetY - p.y;
                
                // SLOW DOWN: Reduced force
                const force = isDragon ? 0.002 : 0.02; 
                
                p.vx += dx * force;
                p.vy += dy * force;
                
                // Slow, ambient fluid motion
                const angle = time + (p.y * 0.002) + (p.x * 0.002);
                const noiseForce = isDragon ? 0.03 : 0.0; // Reduced noise force
                p.vx += Math.cos(angle) * noiseForce;
                p.vy += Math.sin(angle) * noiseForce;

                p.vx *= p.friction;
                p.vy *= p.friction;
                
                p.x += p.vx;
                p.y += p.vy;

                // Dynamic Coloring
                const speed = Math.abs(p.vx) + Math.abs(p.vy);
                let hue, light;
                
                if (isDragon) {
                    hue = 30 + p.colorVar - speed * 4; 
                    light = 50 + speed * 10;
                    if (hue < 0) hue = 0;
                } else {
                    hue = 45; // Gold
                    light = 60;
                }
                
                ctx.fillStyle = `hsl(${hue}, 100%, ${light}%)`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                
                // Sparks (Embers) - Reduced probability
                if (isDragon && Math.random() < 0.0005) {
                    sparksRef.current.push({
                        x: p.x, y: p.y, vx: (Math.random()-0.5) * 0.5, vy: -(Math.random()) * 0.5, life: 1
                    });
                }
            });

            // Update Sparks
            for(let i = sparksRef.current.length - 1; i >= 0; i--) {
                const s = sparksRef.current[i];
                s.x += s.vx;
                s.y += s.vy;
                s.vy -= 0.005; // Slower gravity
                s.life -= 0.01; // Slower fade
                
                if(s.life <= 0) {
                    sparksRef.current.splice(i, 1);
                } else {
                    ctx.fillStyle = `rgba(255, 200, 100, ${s.life})`;
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, 1, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            
            ctx.globalCompositeOperation = 'source-over';
            requestRef.current = requestAnimationFrame(animate);
        };
        animate();

        const handleResize = () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.scale(dpr, dpr);
            init(); 
        };
        window.addEventListener('resize', handleResize);
        
        return () => {
            window.removeEventListener('resize', handleResize);
            canvas.parentNode.removeEventListener('mouseenter', handleMouseEnter);
            canvas.parentNode.removeEventListener('mouseleave', handleMouseLeave);
            canvas.parentNode.removeEventListener('touchstart', handleMouseEnter);
            canvas.parentNode.removeEventListener('touchend', handleMouseLeave);
            cancelAnimationFrame(requestRef.current);
        };
    }, []);

    return (
        <canvas ref={canvasRef} className="w-full h-full cursor-pointer transition-all duration-500" />
    );
};

// -----------------------------------------------------------------------------
// SIGNATURE ENGINE: SINE WAVE TEXT REVEAL
// -----------------------------------------------------------------------------
const SignatureEngine = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = canvas.offsetHeight;
        
        // High DPI
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);

        let particles = [];
        let time = 0;

        const init = () => {
            // Draw "KUSHAL RATHORE"
            const offCanvas = document.createElement('canvas');
            offCanvas.width = width;
            offCanvas.height = height;
            const offCtx = offCanvas.getContext('2d');

            offCtx.font = '700 32px "Space Grotesk"'; // Font size
            offCtx.fillStyle = 'white';
            offCtx.textAlign = 'center';
            offCtx.textBaseline = 'middle';
            offCtx.fillText('CREATED BY KUSHAL RATHORE', width / 2, height / 2);

            const data = offCtx.getImageData(0, 0, width, height).data;
            particles = [];
            const step = 2;

            for(let y=0; y<height; y+=step) {
                for(let x=0; x<width; x+=step) {
                    const idx = (y*width + x)*4;
                    if(data[idx+3] > 128) {
                        particles.push({
                            x: x, 
                            y: y,
                            originX: x,
                            originY: y,
                            phase: x * 0.05 // Phase shift based on x position
                        });
                    }
                }
            }
        };

        init();

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            
            // Draw small label above
            ctx.fillStyle = '#444';
            ctx.font = '10px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('ARCHITECT_SIGNATURE_VERIFICATION', width/2, height/2 - 30);

            time += 0.03;

            ctx.fillStyle = '#d4af37';
            
            particles.forEach(p => {
                // Sine wave math
                // We disturb the Y position based on a sine wave that moves over time
                const wave = Math.sin(p.x * 0.02 + time) * Math.cos(time * 0.5) * 10;
                
                // Add a "scanline" effect check
                // If the wave is close to 0, particle is tight, else loose
                
                const currentY = p.originY + wave;
                
                ctx.beginPath();
                // If it's the "K" or "R", maybe make it gold, else grey? 
                // Let's keep it uniform gradient.
                
                // Opacity based on wave
                const alpha = 0.3 + Math.abs(Math.cos(p.x * 0.02 + time)) * 0.7;
                ctx.fillStyle = `rgba(212, 175, 55, ${alpha})`;
                
                ctx.fillRect(p.x, currentY, 1.5, 1.5);
            });

            requestAnimationFrame(animate);
        };
        
        animate();

        const handleResize = () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.scale(dpr, dpr);
            init();
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return <canvas ref={canvasRef} className="w-full h-full opacity-80" />;
}

// -----------------------------------------------------------------------------
// EXISTING COMPONENTS (UNCHANGED LOGIC, JUST PRESERVED)
// -----------------------------------------------------------------------------

const CustomCursorHUD = ({ mousePos, visible }) => {
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
    useEffect(() => {
        let animationFrameId;
        const animate = () => {
            setCursorPos(prev => ({
                x: prev.x + (mousePos.x - prev.x) * 0.15, 
                y: prev.y + (mousePos.y - prev.y) * 0.15
            }));
            animationFrameId = requestAnimationFrame(animate);
        };
        animate();
        return () => cancelAnimationFrame(animationFrameId);
    }, [mousePos]);
    return (
        <div className={`fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] overflow-hidden hidden md:block transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>
            <div style={{ transform: `translate(${cursorPos.x}px, ${cursorPos.y}px)` }} className="absolute w-8 h-8 -ml-4 -mt-4 border border-gold/50 rounded-full flex items-center justify-center transition-transform duration-75">
                <div className="w-1 h-1 bg-gold rounded-full" />
            </div>
            <div style={{ transform: `translate(${cursorPos.x + 20}px, ${cursorPos.y + 20}px)` }} className="absolute text-[10px] font-mono text-gold/70">
                X:{Math.round(mousePos.x)}_Y:{Math.round(mousePos.y)}
            </div>
        </div>
    );
};

const HeroHUD = () => {
    return (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute top-32 left-10 w-8 h-8 border-t-2 border-l-2 border-gold/30"></div>
            <div className="absolute top-32 right-10 w-8 h-8 border-t-2 border-r-2 border-gold/30"></div>
            <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-gold/30"></div>
            <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-gold/30"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/5 to-transparent h-[20%] w-full animate-scan" />
            <style>{`
                @keyframes scan { 0% { transform: translateY(-100%); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateY(500%); opacity: 0; } }
                .animate-scan { animation: scan 8s linear infinite; }
            `}</style>
        </div>
    );
}

const HeroGeometryEngine = ({ mousePos }) => {
    const canvasRef = useRef(null);
    useEffect(() => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      let w = window.innerWidth; let h = window.innerHeight;
      canvas.width = w; canvas.height = h;
      let time = 0; let currentRotX = 0; let currentRotY = 0;
  
      const tesseractVertices = [];
      for(let i=0; i<16; i++) {
        tesseractVertices.push({ x: (i & 1)?1:-1, y: (i & 2)?1:-1, z: (i & 4)?1:-1, w: (i & 8)?1:-1 });
      }
      const tesseractEdges = [];
      for(let i=0; i<16; i++) {
          for(let j=i+1; j<16; j++) {
              const diff = i ^ j;
              if (diff && (diff & (diff - 1)) === 0) tesseractEdges.push([i, j]);
          }
      }

      const drawTesseract = (cx, cy, size, rotX, rotY) => {
          ctx.strokeStyle = `rgba(100, 100, 100, 0.4)`; ctx.lineWidth = 1;
          const projected3D = tesseractVertices.map(v => {
              let z = v.z * Math.cos(time * 0.5) - v.w * Math.sin(time * 0.5);
              let w = v.z * Math.sin(time * 0.5) + v.w * Math.cos(time * 0.5);
              let x = v.x * Math.cos(time * 0.3) - w * Math.sin(time * 0.3);
              w = v.x * Math.sin(time * 0.3) + w * Math.cos(time * 0.3);
              let y = v.y;
              const scale = 1 / (3 - w); 
              return { x: x * scale, y: y * scale, z: z * scale };
          });
          const projected2D = projected3D.map(v => {
               let x = v.x * Math.cos(rotY) - v.z * Math.sin(rotY);
               let z = v.x * Math.sin(rotY) + v.z * Math.cos(rotY);
               let y = v.y * Math.cos(rotX) - z * Math.sin(rotX);
               z = v.y * Math.sin(rotX) + z * Math.cos(rotX);
               const scale = size * 300 / (300 + z * 100);
               return { x: cx + x * scale, y: cy + y * scale };
          });
          ctx.beginPath();
          tesseractEdges.forEach(edge => {
              const p1 = projected2D[edge[0]]; const p2 = projected2D[edge[1]];
              ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
          });
          ctx.stroke();
      };
  
      const drawIcosahedron = (cx, cy, size, rotX, rotY) => {
           ctx.strokeStyle = `rgba(212, 175, 55, 0.4)`; ctx.lineWidth = 1.5;
           ctx.beginPath(); ctx.ellipse(cx, cy, size, size * Math.abs(Math.cos(rotX)), rotY, 0, Math.PI * 2); ctx.stroke();
           ctx.beginPath(); ctx.ellipse(cx, cy, size * 0.8, size * 0.8 * Math.abs(Math.cos(rotY)), rotX, 0, Math.PI * 2); ctx.stroke();
           ctx.fillStyle = `rgba(212, 175, 55, 0.1)`; ctx.beginPath(); ctx.arc(cx, cy, size * 0.3, 0, Math.PI * 2); ctx.fill();
      };
  
      const animate = () => {
        ctx.clearRect(0, 0, w, h); time += 0.01;
        const mx = (mousePos.x / w) * 2 - 1; const my = (mousePos.y / h) * 2 - 1;
        currentRotX += (my * 2 - currentRotX) * 0.05; currentRotY += (mx * 2 - currentRotY) * 0.05;
  
        if(w > 768) {
            drawTesseract(w * 0.15, h/2, 150, currentRotX * 0.5, currentRotY * 0.5);
            drawIcosahedron(w * 0.85, h/2 + Math.cos(time) * 20, 70, time * 0.5 + currentRotX, time * 0.3 + currentRotY);
        }
        requestAnimationFrame(animate);
      };
      animate();
      const handleResize = () => { w = window.innerWidth; h = window.innerHeight; canvas.width = w; canvas.height = h; };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, [mousePos]);
    return <canvas ref={canvasRef} className="w-full h-full" />;
};

const NeuralUplink = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const apiKey = ""; 

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true); setResponse(null);
    const systemPrompt = `You are 'Kalki Core', the AI architect. Tone: Futuristic, Intellectual. Analyze input. If idea: Give feasibility score, required roles.`;
    try { const result = await callGeminiAPI(input, systemPrompt, apiKey); setResponse(result); } 
    catch (error) { setResponse("SYSTEM ERROR: Neural Link unstable."); } 
    finally { setLoading(false); }
  };

  const callGeminiAPI = async (userQuery, systemInstruction, key) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${key}`;
    const payload = { contents: [{ parts: [{ text: userQuery }] }], systemInstruction: { parts: [{ text: systemInstruction }] } };
    const maxRetries = 3; let attempt = 0;
    while (attempt < maxRetries) {
      try {
        const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) throw new Error(`API Error`);
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || "No data received.";
      } catch (e) { attempt++; await new Promise(r => setTimeout(r, 1000 * Math.pow(2, attempt))); }
    }
    throw new Error("Failed to connect.");
  };

  return (
    <div className="glass-panel rounded-xl border border-gold/20 overflow-hidden relative shadow-2xl shadow-gold/5 max-w-3xl mx-auto">
      <div className="bg-black/40 border-b border-white/5 p-3 flex items-center justify-between">
         <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500/50"></div><div className="w-3 h-3 rounded-full bg-yellow-500/50"></div><div className="w-3 h-3 rounded-full bg-green-500/50"></div></div>
         <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">uplink_active</div>
      </div>
      <div className="p-6 font-mono text-sm">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter project parameters..." className="w-full bg-black/30 border border-white/10 rounded-md p-4 text-white focus:outline-none focus:border-gold/50 transition-colors resize-none h-24 mb-4 placeholder:text-gray-700" />
        <div className="flex justify-end">
           <button onClick={handleAnalyze} disabled={loading || !input} className="px-6 py-2 bg-gold/10 hover:bg-gold/20 border border-gold/30 rounded text-gold text-xs uppercase tracking-widest flex items-center gap-2">
             {loading ? <Loader2 className="animate-spin" size={14} /> : <Zap size={14} fill="currentColor" />}
             {loading ? 'PROCESSING...' : 'RUN ANALYTICS ✨'}
           </button>
        </div>
        {(response || loading) && (<div className="mt-6 border-t border-white/10 pt-4 animate-fade-in-up"><div className="text-xs text-gray-600 mb-2 uppercase">System Output:</div><div className="text-green-400/90 leading-relaxed whitespace-pre-wrap">{loading ? <span className="animate-pulse">Analyzing...</span> : response}</div></div>)}
      </div>
    </div>
  );
};

const MagneticButton = ({ children, href }) => {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="magnetic-btn relative px-8 py-4 bg-gold rounded-sm overflow-hidden group inline-block">
       <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out mix-blend-overlay" />
       {children}
    </a>
  );
};

const StatCard = ({ label, value }) => (
  <div className="p-4 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm">
    <div className="text-xs text-gray-500 font-mono mb-1">{label}</div>
    <div className="text-xl font-bold text-white">{value}</div>
  </div>
);

const RoleCard = ({ icon, title, desc }) => (
  <div className="group relative p-8 bg-[#0a0a0a] border border-white/5 rounded-xl transition-all duration-500 hover:border-gold/30 hover:bg-white/[0.02]">
    <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 mb-6 border border-white/5 group-hover:border-gold/50 group-hover:text-gold transition-all duration-500">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-3 font-display tracking-wide">{title}</h3>
    <p className="text-gray-500 font-light group-hover:text-gray-400 transition-colors">{desc}</p>
  </div>
);

const FooterLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[10px] tracking-[0.2em] text-gray-500 hover:text-gold transition-colors uppercase">
    {children}
  </a>
);

const BackgroundEngine = ({ mousePos }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth; let height = window.innerHeight;
    canvas.width = width; canvas.height = height;
    const particles = Array.from({ length: width < 768 ? 30 : 60 }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, size: Math.random() * 1.5 }));
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1; if (p.y < 0 || p.y > height) p.vy *= -1;
        const dx = mousePos.x - p.x; const dy = mousePos.y - p.y; const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 300) { p.x += dx * 0.005; p.y += dy * 0.005; }
        ctx.fillStyle = '#d4af37'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.globalAlpha = 0.4; ctx.fill();
        particles.slice(i + 1).forEach(p2 => {
          const dx2 = p.x - p2.x; const dy2 = p.y - p2.y; const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          if (dist2 < 150) { ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 0.2; ctx.globalAlpha = 1 - dist2 / 150; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y); ctx.stroke(); }
        });
      });
      requestAnimationFrame(animate);
    };
    animate();
    const handleResize = () => { width = window.innerWidth; height = window.innerHeight; canvas.width = width; canvas.height = height; };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mousePos]);
  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-40 z-0" />;
};

const MathObjectCanvas = () => {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let w = canvas.width = canvas.parentElement.offsetWidth;
        let h = canvas.height = canvas.parentElement.offsetHeight;
        const points = []; const r = 100; const lines = 40; const steps = 30;
        for(let i=0; i<lines; i++) {
            const lat = (i / lines) * Math.PI;
            for(let j=0; j<steps; j++) {
                const lon = (j / steps) * Math.PI * 2;
                points.push({ x: r * Math.sin(lat) * Math.cos(lon), y: r * Math.sin(lat) * Math.sin(lon), z: r * Math.cos(lat) });
            }
        }
        let angleX = 0; let angleY = 0;
        const animate = () => {
            ctx.clearRect(0, 0, w, h); ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 0.8;
            const cx = w/2; const cy = h/2; angleX += 0.005; angleY += 0.008;
            const rotate = (p) => {
                let x = p.x * Math.cos(angleY) - p.z * Math.sin(angleY); let z = p.x * Math.sin(angleY) + p.z * Math.cos(angleY); let y = p.y;
                let y2 = y * Math.cos(angleX) - z * Math.sin(angleX); let z2 = y * Math.sin(angleX) + z * Math.cos(angleX); return { x, y: y2, z: z2 };
            };
            points.forEach(p => {
                const pr = rotate(p); const scale = 300 / (300 + pr.z); const x2d = pr.x * scale + cx; const y2d = pr.y * scale + cy;
                ctx.fillStyle = `rgba(212, 175, 55, ${scale})`; ctx.fillRect(x2d, y2d, 1.5 * scale, 1.5 * scale);
            });
            requestAnimationFrame(animate);
        };
        animate();
    }, []);
    return <canvas ref={canvasRef} className="w-full h-full" />;
};

const FluxGridEngine = ({ mousePos }) => {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = window.innerWidth; let height = window.innerHeight; 
        canvas.width = width; canvas.height = height;
        const gap = 40; const rows = Math.ceil(height / gap); const cols = Math.ceil(width / gap);
        const points = [];
        for(let i=0; i<=cols; i++) { for(let j=0; j<=rows; j++) { points.push({ x: i * gap, y: j * gap, ox: i * gap, oy: j * gap, vx: 0, vy: 0 }); } }
        const animate = () => {
            ctx.clearRect(0,0,width,height);
            const relativeMouseY = mousePos.y - (canvas.getBoundingClientRect().top);
            const relativeMouseX = mousePos.x - (canvas.getBoundingClientRect().left);
            points.forEach(p => {
                const dx = p.x - p.ox; const dy = p.y - p.oy;
                p.vx += -0.1 * dx; p.vy += -0.1 * dy;
                p.vx *= 0.90; p.vy *= 0.90;
                const mdx = relativeMouseX - p.x; const mdy = relativeMouseY - p.y; const dist = Math.sqrt(mdx*mdx + mdy*mdy); const maxDist = 150;
                let force = 0; 
                if(dist < maxDist) {
                    force = (maxDist - dist) / maxDist;
                    const angle = Math.atan2(mdy, mdx);
                    p.vx -= Math.cos(angle) * force * 2; p.vy -= Math.sin(angle) * force * 2;
                }
                p.x += p.vx; p.y += p.vy;
                ctx.fillStyle = '#d4af37';
                if(dist < maxDist) ctx.globalAlpha = force; else ctx.globalAlpha = 0.1;
                ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, Math.PI*2); ctx.fill();
            });
            requestAnimationFrame(animate);
        };
        animate();
        const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        window.addEventListener('resize', handleResize); return () => window.removeEventListener('resize', handleResize);
    }, [mousePos]);
    return <canvas ref={canvasRef} className="w-full h-full opacity-40" />;
};

const ChaosEngine = () => {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let w = canvas.width = canvas.parentElement.offsetWidth;
        let h = canvas.height = canvas.parentElement.offsetHeight;
        let x = 0.1, y = 0, z = 0;
        const sigma = 10; const rho = 28; const beta = 8/3; const dt = 0.01;
        const points = [];
        const animate = () => {
            ctx.fillStyle = 'rgba(0,0,0,0.05)'; ctx.fillRect(0,0,w,h);
            for(let i=0; i<5; i++) {
                const dx = (sigma * (y - x)) * dt; const dy = (x * (rho - z) - y) * dt; const dz = (x * y - beta * z) * dt;
                x += dx; y += dy; z += dz;
                points.push({x, y, z}); if(points.length > 2000) points.shift();
            }
            ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 1; ctx.beginPath();
            const scale = 8; const cx = w/2; const cy = h/2 + 50;
            for(let i = Math.max(0, points.length - 100); i < points.length; i++) {
                const p = points[i]; const angle = Date.now() * 0.0005;
                const rx = p.x * Math.cos(angle) - p.z * Math.sin(angle);
                const px = cx + rx * scale; const py = cy - p.y * scale;
                if (i === Math.max(0, points.length - 100)) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.stroke();
            const head = points[points.length-1];
            if(head) {
                 const angle = Date.now() * 0.0005;
                 const rx = head.x * Math.cos(angle) - head.z * Math.sin(angle);
                 const hx = cx + rx * scale; const hy = cy - head.y * scale;
                 ctx.shadowBlur = 10; ctx.shadowColor = '#d4af37'; ctx.fillStyle = '#fff';
                 ctx.beginPath(); ctx.arc(hx, hy, 3, 0, Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
            }
            requestAnimationFrame(animate);
        };
        animate();
    }, []);
    return <canvas ref={canvasRef} className="w-full h-full" />;
};

export default App;