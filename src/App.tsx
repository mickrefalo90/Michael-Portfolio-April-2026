import { motion, useScroll, useTransform, AnimatePresence, useSpring } from "motion/react";
import { 
  Mail, 
  Linkedin, 
  Phone, 
  ArrowUpRight, 
  Zap, 
  Layers, 
  Target, 
  Users, 
  X,
  ArrowRight
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

// --- Helper Components ---

const PROJECTS = [
  {
    id: 1,
    title: "The Wiggles",
    subtitle: "Wiggle Up, Giddy Up!",
    category: "Album Cover & Promotion",
    description: "Country album cover design for The Wiggles' 2025 release. Bridging iconic childhood branding with a fresh country aesthetic.",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/3182da222687219.67eb3e41ca4de.jpg",
    link: "https://www.behance.net/gallery/222687219/The-Wiggles-Wiggle-Up-Giddy-Up-Album-Cover",
    tools: ["Adobe Creative Cloud", "Retouching & Manipulation", "Photography", "Art Direction"]
  },
  {
    id: 2,
    title: "Toys'R'Us (Babies'R'Us)",
    subtitle: "Big Sale for Little Ones",
    category: "Retail Campaign",
    description: "Comprehensive retail campaign for Babies'R'Us. A high-impact visual strategy for one of the world's most iconic baby retailers.",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/4ff86366899147.5b270a49bb1e9.jpg",
    link: "https://www.behance.net/gallery/66899147/Big-Sale-for-Little-Ones-2018",
    tools: ["Adobe Creative Suite", "Visual Strategic Planning", "Print & Displays", "Retail Marketing"]
  },
  {
    id: 3,
    title: "iiNet Business",
    subtitle: "Help Hub Digital Platform",
    category: "Digital Campaign",
    description: "Digital help platform for iiNet Business customers. Streamlining complex technical support into an intuitive user experience.",
    image: "https://www.iinet.net.au/sites/iinet/files/2022-03/ii_fb_1200x630px_0.jpg",
    link: "https://www.behance.net/gallery/141959907/iiNet-Business-Help-Hub",
    tools: ["Campaign Management", "Photoshop", "Google Web Designer", "Information Architecture"]
  },
  {
    id: 4,
    title: "Goodman Fielder",
    subtitle: "Best Bacon Buttys NZ",
    category: "FMCG and UGC Campaign",
    description: "FMCG campaign for Goodman Fielder NZ. Creative strategy for a nationwide culinary competition.",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/08216f116625205.69d3156d3c84c.png",
    link: "https://www.behance.net/gallery/116625205/Best-Bacon-Buttys-NZ-Goodman-Fielder-NZ-Proposal",
    tools: ["Adobe Creative Cloud", "Photography Direction", "Strategic Planning", "FMCG Marketing"]
  },
  {
    id: 5,
    title: "TN'B Records",
    subtitle: "Brand Identity System",
    category: "Logo & Branding",
    description: "Complete brand identity for an independent music label. Bold, rhythmic, and timeless visual language.",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/22eee4114320409.6038d496f083a.jpg",
    link: "https://www.behance.net/gallery/114320409/TNB-Records-Logo-and-Branding",
    tools: ["Adobe Illustrator", "Brand Identity", "Typography", "Logo Design"]
  },
  {
    id: 6,
    title: "Unilever",
    subtitle: "Sustainability Initiative",
    category: "FMCG Cmapiagn",
    description: "Sustainable FMCG product display and promotion for Unilever brands' Sustainability Initiatives. Merging environmental responsibility with premium retail appeal.",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/3b382e116623733.60658d204f37c.png",
    link: "https://www.behance.net/gallery/116623733/Sustainability-HBPC-Unilever-Coles-2021",
    tools: ["Adobe Illustrator", "Packaging Design", "Sustainability Strategy", "FMCG"]
  }
];

export default function App() {
  const [activeWorkIndex, setActiveWorkIndex] = useState<number>(0);
  const [dragProgress, setDragProgress] = useState<number | null>(null);
  const [isRatesOpen, setIsRatesOpen] = useState(false);
  const containerRef = useRef(null);
  const workAccordionRef = useRef<HTMLDivElement>(null);
  const workTabRefs = useRef<(HTMLDivElement | null)[]>([]);
  const workLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const isDraggingScrollbarRef = useRef(false);
  const isDraggingAccordionRef = useRef(false);
  const suppressAccordionClickRef = useRef(false);
  const accordionDragStartRef = useRef<{
    startX: number;
    startY: number;
    startScrollLeft: number;
    pointerId: number;
  } | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticScrollTimerRef = useRef<number | null>(null);

  const scrollToWorkTab = (index: number) => {
    const container = workAccordionRef.current;
    if (!container || window.innerWidth >= 1024) return;
    const isSm = window.innerWidth >= 640;
    const collapsedW = isSm ? 84 : 68;
    const gap = 0;
    const activeW = isSm ? 440 : window.innerWidth * 0.78;
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const targetLeft = Math.min(
      maxScroll,
      Math.max(0, index * (collapsedW + gap) - (container.clientWidth - activeW) / 2)
    );

    isProgrammaticScrollRef.current = true;
    if (programmaticScrollTimerRef.current) {
      window.clearTimeout(programmaticScrollTimerRef.current);
    }
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
    programmaticScrollTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 650);
  };

  const handleSelectWorkTab = (index: number) => {
    setActiveWorkIndex(index);
    scrollToWorkTab(index);
  };

  const updateWorkFromScrollbarClientX = (clientX: number) => {
    const track = scrollbarTrackRef.current;
    if (!track) return 0;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    setDragProgress(ratio);
    const nextIndex = Math.round(ratio * (PROJECTS.length - 1));
    setActiveWorkIndex(nextIndex);

    const container = workAccordionRef.current;
    if (container && window.innerWidth < 1024) {
      const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
      container.scrollLeft = ratio * maxScroll;
    }
    return nextIndex;
  };

  // Prevent scroll when rates lightbox is open
  useEffect(() => {
    if (isRatesOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isRatesOpen]);
  
  return (
    <div ref={containerRef} className="relative min-h-screen font-sans bg-[#fdfcfb] overflow-x-hidden">
      {/* Hidden SEO Section for Search Engines, ATS, and LLMs */}
      <section className="sr-only">
        <h1>Michael Refalo - Freelance Creative Manager & Graphic Designer in Sydney</h1>
        <p>
          Michael Refalo is a highly experienced Creative Leader and Art Director based in Sydney, Australia, with over 15 years of expertise in Brand Strategy, Visual Communications, and Creative Execution.
        </p>
        <h2>Key Expertise & Services</h2>
        <ul>
          <li>Graphic Design & Visual Identity Systems</li>
          <li>Creative Direction & Team Leadership</li>
          <li>Brand Strategy & Development</li>
          <li>Retail Marketing & FMCG Campaigns</li>
          <li>Digital Strategy & UX Direction</li>
          <li>Logo Design & Typography</li>
          <li>Retouching & High-End Image Manipulation</li>
          <li>Campaign Management for Global Brands</li>
        </ul>
        <h2>Experience with Top Brands</h2>
        <p>
          Throughout his career, Michael has collaborated with iconic brands including The Wiggles, Toys'R'Us (Babies'R'Us), iiNet, TPG Telecom, Goodman Fielder, Unilever, and more.
        </p>
        <h2>Portfolio Summary</h2>
        <article>
          <h3>The Wiggles - Album Cover & Promotion</h3>
          <p>Creative direction and design for 'Wiggle Up, Giddy Up!' album using Adobe Creative Cloud and photography direction.</p>
        </article>
        <article>
          <h3>Toys'R'Us - Retail Campaigns</h3>
          <p>Visual strategic planning and print display management for global retail marketing campaigns.</p>
        </article>
        <article>
          <h3>iiNet Business - Digital Help Hub</h3>
          <p>Streamlining technical support via intuitive UX design and information architecture.</p>
        </article>
        <h2>Contact Details</h2>
        <p>Email: m2.refalo.mr@gmail.com</p>
        <p>Phone: +61 409 230 959</p>
        <p>Location: Sydney, NSW, Australia</p>
        <p>Skills: Adobe Photoshop, Illustrator, InDesign, Creative Strategy, Art Direction, Mentorship, Problem Solving.</p>
      </section>

      {/* Noise Texture Overlay */}
      <div className="noise" />
      
      {/* Background Element */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-screen pointer-events-none z-0 opacity-100 mix-blend-multiply">
        <img 
          src="https://raw.githubusercontent.com/mickrefalo90/MichaelRefalo-Portfolio/refs/heads/main/Michael%20Refalo-Right.jpg" 
          alt="Michael Refalo - Creative Leader and Art Director" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain object-right-top"
        />
      </div>
      
      {/* Floating Buttons Group */}
      <div className="fixed top-8 right-8 z-[60] flex flex-col gap-3 items-end">
        <motion.a
          href="#contact"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white text-zinc-900 border border-zinc-200 px-6 md:px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-xs shadow-lg hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all duration-300"
        >
          Contact
        </motion.a>
        <motion.button
          onClick={() => setIsRatesOpen(true)}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white text-brand-accent border border-brand-accent px-6 md:px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-xs shadow-lg hover:bg-brand-accent hover:text-white transition-all duration-300"
        >
          Rates
        </motion.button>
      </div>
 
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-32 relative">
        <div className="max-w-6xl">
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(4.125rem,17vw,6.5rem)] md:text-[clamp(2.75rem,10.8vw,13rem)] font-display leading-[0.84] tracking-wider uppercase"
            >
              Michael
            </motion.h1>
          </div>
          <div className="relative">
            <div className="overflow-hidden mb-3 md:mb-4">
              <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(4.125rem,17vw,6.5rem)] md:text-[clamp(2.75rem,10.8vw,13rem)] font-display leading-[0.84] tracking-wider uppercase text-brand-accent"
              >
                Refalo
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2 }}
            className="text-sm font-bold uppercase tracking-[0.3em] text-zinc-400 mt-4"
          >
            SENIOR GRAPHIC DESIGNER, MANAGER &amp; LEADER
          </motion.div>
 
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.4, duration: 1.5 }}
            className="flex flex-wrap gap-8 mb-16 mt-12 md:mt-20"
          >
            {[
              { icon: <Zap size={18} />, title: "Creative Direction" },
              { icon: <Target size={18} />, title: "Brand Strategy" },
              { icon: <Users size={18} />, title: "Team Leadership" }
            ].map((skill, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="text-brand-accent">{skill.icon}</div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 whitespace-nowrap">{skill.title}</span>
              </div>
            ))}
          </motion.div>
 
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end"
          >
            <p className="text-xl md:text-2xl text-zinc-600 leading-relaxed max-w-xl">
              15+ years of creating experiences while directing creative teams. Bringing interactive and engaging executions to life while delivering impactful brand activations and end-to-end marketing campaigns.
            </p>
          </motion.div>
        </div>
      </section>
 
      {/* About Section */}
      <section id="about" className="min-h-screen py-32 px-6 md:px-12 lg:px-24 bg-zinc-950 text-white relative flex items-center justify-center">
        <div className="max-w-4xl mx-auto w-full">
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-row items-center gap-6 md:gap-12"
            >
              <div className="w-24 h-24 md:w-48 md:h-48 rounded-full overflow-hidden border-2 border-brand-accent shrink-0">
                <img 
                  src="https://media.licdn.com/dms/image/v2/C5603AQFc3qOsauE_4A/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1530834090805?e=2147483647&v=beta&t=DliVNTbaoaLvCZ97QUHXkC34Y113mYergRT182lQp88" 
                  alt="Michael Refalo - Freelance Creative Manager Sydney" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-5xl md:text-9xl font-display tracking-wider uppercase leading-[0.8]">Meet <br /> Michael</h2>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.3 }}
              className="space-y-8 text-zinc-400 text-lg md:text-xl leading-relaxed"
            >
              <p>
                With over 15 years of experience in brand strategy and creative design, Michael Refalo specialises in turning complex concepts into engaging visuals that are not only effective but also fun! He has had the opportunity to lead creative projects and teams across various industries, including work with notable brands like The Wiggles, TPG Telecom and Toys'R'Us.
              </p>
              <p>
                Michael takes a balanced approach in day-to-day creation. Ensuring that with every creative execution, he delivers effective solutions that impress the client and resonate with audiences.
              </p>
              <p>
                Beyond his creative work, he is a dedicated mentor and collaborative problem-solver who values guiding teams, pushing their creative boundaries and exploring thoughtful, innovative approaches for every presented challenge.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="pt-8 flex justify-center md:justify-start"
            >
              <a 
                href="https://drive.google.com/file/d/1YY-ghTTgm-82TgV88nycvhP6t-6IzyV1/view?usp=sharing" 
                target="_blank"
                className="group flex items-center gap-4 px-8 py-4 border-2 border-brand-accent rounded-full text-white font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-accent transition-all duration-300"
              >
                View Full CV <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>
 
      {/* Work Section - Expanding Accordion Tab Gallery */}
      <section id="work" className="py-32 px-6 md:px-12 lg:px-24 relative min-h-screen flex flex-col justify-center">
        <div className="mb-12">
          <h2 className="text-5xl md:text-7xl font-display uppercase tracking-widest leading-none">
            Selected <span className="text-brand-accent">Work</span>
          </h2>
        </div>

        {/* Horizontal Accordion Gallery */}
        <motion.div
          ref={workAccordionRef}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          onPointerDown={(e) => {
            if (window.innerWidth >= 1024) return;
            const container = workAccordionRef.current;
            if (!container) return;
            isDraggingAccordionRef.current = false;
            suppressAccordionClickRef.current = false;
            accordionDragStartRef.current = {
              startX: e.clientX,
              startY: e.clientY,
              startScrollLeft: container.scrollLeft,
              pointerId: e.pointerId,
            };
          }}
          onPointerMove={(e) => {
            const drag = accordionDragStartRef.current;
            const container = workAccordionRef.current;
            if (!drag || !container || window.innerWidth >= 1024) return;

            const dx = e.clientX - drag.startX;
            const dy = e.clientY - drag.startY;

            if (!isDraggingAccordionRef.current) {
              if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
                accordionDragStartRef.current = null;
                return;
              }
              if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
                isDraggingAccordionRef.current = true;
                suppressAccordionClickRef.current = true;
                try {
                  container.setPointerCapture(drag.pointerId);
                } catch {
                  // Ignore if pointer capture is unavailable
                }
              } else {
                return;
              }
            }

            const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
            const nextScrollLeft = Math.min(
              maxScroll,
              Math.max(0, drag.startScrollLeft - dx * 1.2)
            );
            container.scrollLeft = nextScrollLeft;

            if (maxScroll > 0) {
              const ratio = Math.min(1, Math.max(0, nextScrollLeft / maxScroll));
              setDragProgress(ratio);
              const nextIndex = Math.round(ratio * (PROJECTS.length - 1));
              setActiveWorkIndex(nextIndex);
            }
          }}
          onPointerUp={() => {
            const container = workAccordionRef.current;
            const wasDragging = isDraggingAccordionRef.current;
            const pointerId = accordionDragStartRef.current?.pointerId;

            accordionDragStartRef.current = null;
            isDraggingAccordionRef.current = false;

            if (wasDragging && container) {
              if (pointerId !== undefined) {
                try {
                  if (container.hasPointerCapture(pointerId)) {
                    container.releasePointerCapture(pointerId);
                  }
                } catch {
                  // Ignore
                }
              }
              const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
              const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, container.scrollLeft / maxScroll)) : 0;
              const finalIndex = Math.round(ratio * (PROJECTS.length - 1));
              setDragProgress(null);
              setActiveWorkIndex(finalIndex);
              scrollToWorkTab(finalIndex);
              window.setTimeout(() => {
                suppressAccordionClickRef.current = false;
              }, 80);
            }
          }}
          onPointerCancel={() => {
            accordionDragStartRef.current = null;
            isDraggingAccordionRef.current = false;
            setDragProgress(null);
            suppressAccordionClickRef.current = false;
          }}
          onScroll={() => {
            if (
              isDraggingScrollbarRef.current ||
              isDraggingAccordionRef.current ||
              isProgrammaticScrollRef.current ||
              window.innerWidth >= 1024
            ) {
              return;
            }
            const container = workAccordionRef.current;
            if (!container) return;
            const maxScroll = container.scrollWidth - container.clientWidth;
            if (maxScroll <= 0) return;
            const ratio = Math.min(1, Math.max(0, container.scrollLeft / maxScroll));
            const nextIndex = Math.round(ratio * (PROJECTS.length - 1));
            if (nextIndex !== activeWorkIndex) {
              setActiveWorkIndex(nextIndex);
            }
          }}
          className="flex flex-row gap-0 h-[460px] md:h-[560px] lg:h-[620px] w-full overflow-x-auto lg:overflow-hidden no-scrollbar pb-2 lg:pb-0 touch-pan-y lg:touch-auto"
        >
          {PROJECTS.map((project, i) => {
            const isActive = activeWorkIndex === i;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  workTabRefs.current[i] = el;
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => {
                  if (window.innerWidth >= 1024 && window.matchMedia("(hover: hover)").matches) {
                    setActiveWorkIndex(i);
                  }
                }}
                onFocus={() => setActiveWorkIndex(i)}
                onClick={() => {
                  if (suppressAccordionClickRef.current) return;
                  if (!isActive) {
                    handleSelectWorkTab(i);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (!isActive) {
                      handleSelectWorkTab(i);
                    } else {
                      workLinkRefs.current[i]?.click();
                    }
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    const next = (i + 1) % PROJECTS.length;
                    handleSelectWorkTab(next);
                    workTabRefs.current[next]?.focus();
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    const prev = (i - 1 + PROJECTS.length) % PROJECTS.length;
                    handleSelectWorkTab(prev);
                    workTabRefs.current[prev]?.focus();
                  }
                }}
                className={`group relative overflow-hidden rounded-none border-r border-white/15 last:border-r-0 bg-zinc-900 cursor-pointer select-none transition-[flex-grow,flex-basis,min-width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  isActive
                    ? "flex-[5] min-w-[78vw] sm:min-w-[440px] lg:min-w-0"
                    : "flex-[0.85] min-w-[68px] sm:min-w-[84px] lg:min-w-0"
                }`}
              >
                {/* Project Image */}
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.category} portfolio work by Michael Refalo`}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "brightness-90 saturate-100"
                      : "brightness-50 saturate-50 lg:group-hover:brightness-75"
                  }`}
                />

                {/* Contrast Scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-black/95 via-black/45 to-black/20"
                      : "bg-gradient-to-t from-black/90 via-black/40 to-black/30"
                  }`}
                />

                {/* Top Category Strip */}
                <div className="absolute top-0 left-0 right-0 p-6 md:p-10 flex items-center justify-start z-10">
                  <span
                    className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-brand-accent whitespace-nowrap transition-all duration-500 ${
                      isActive ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Collapsed Vertical Title Spine */}
                <div
                  className={`absolute inset-x-0 bottom-6 flex justify-center items-end z-10 pointer-events-none transition-all duration-300 ${
                    isActive ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                  }`}
                >
                  <span className="[writing-mode:vertical-rl] rotate-180 font-display text-2xl md:text-3xl tracking-wider uppercase text-white/90 whitespace-nowrap">
                    {project.title}
                  </span>
                </div>

                {/* Expanded Project Details */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-6 md:p-10 z-10 transition-all duration-500 ${
                    isActive
                      ? "opacity-100 translate-y-0 delay-100"
                      : "opacity-0 translate-y-6 pointer-events-none"
                  }`}
                >
                  <div className="max-w-xl space-y-3">
                    <p className="text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                      {project.subtitle}
                    </p>
                    <h3 className="text-3xl md:text-5xl lg:text-6xl font-display text-white uppercase tracking-wider leading-[0.92]">
                      {project.title}
                    </h3>
                    <p className="text-white/85 text-xs md:text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    <div className="hidden sm:flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-white/60 font-medium pt-1">
                      {project.tools.map((tool, tIdx) => (
                        <span key={tool} className="inline-flex items-center gap-2">
                          <span>{tool}</span>
                          {tIdx < project.tools.length - 1 && (
                            <span aria-hidden="true" className="text-brand-accent">·</span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3">
                      <a
                        ref={(el) => {
                          workLinkRefs.current[i] = el;
                        }}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (suppressAccordionClickRef.current) {
                            e.preventDefault();
                          }
                        }}
                        className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-white text-zinc-900 rounded-none font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] hover:bg-brand-accent hover:text-white transition-colors duration-200 whitespace-nowrap"
                      >
                        View Project <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Mobile Touch Circle Scroll Bar */}
        <div className="lg:hidden mt-5 px-2">
          <div
            ref={scrollbarTrackRef}
            role="slider"
            tabIndex={0}
            aria-label="Scroll through selected projects"
            aria-valuemin={1}
            aria-valuemax={PROJECTS.length}
            aria-valuenow={activeWorkIndex + 1}
            onPointerDown={(e) => {
              isDraggingScrollbarRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updateWorkFromScrollbarClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDraggingScrollbarRef.current) return;
              updateWorkFromScrollbarClientX(e.clientX);
            }}
            onPointerUp={(e) => {
              if (!isDraggingScrollbarRef.current) return;
              isDraggingScrollbarRef.current = false;
              const finalIndex = updateWorkFromScrollbarClientX(e.clientX);
              setDragProgress(null);
              scrollToWorkTab(finalIndex);
            }}
            onPointerCancel={() => {
              isDraggingScrollbarRef.current = false;
              setDragProgress(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                handleSelectWorkTab((activeWorkIndex + 1) % PROJECTS.length);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                handleSelectWorkTab((activeWorkIndex - 1 + PROJECTS.length) % PROJECTS.length);
              }
            }}
            className="relative h-11 w-full flex items-center cursor-pointer touch-none select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-full"
          >
            {/* Track */}
            <div className="relative w-full h-[3px] bg-zinc-200 rounded-full">
              {/* Active Fill */}
              <div
                className={`absolute left-0 top-0 h-full bg-brand-accent/40 rounded-full ${
                  dragProgress === null ? "transition-all duration-300 ease-out" : ""
                }`}
                style={{
                  width: `${
                    (dragProgress !== null
                      ? dragProgress
                      : activeWorkIndex / (PROJECTS.length - 1)) * 100
                  }%`,
                }}
              />

              {/* Station Markers */}
              {PROJECTS.map((project, i) => {
                const pct = (i / (PROJECTS.length - 1)) * 100;
                const isVisitedOrActive = i <= activeWorkIndex;
                return (
                  <span
                    key={project.id}
                    aria-hidden="true"
                    style={{ left: `${pct}%` }}
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-colors duration-200 ${
                      isVisitedOrActive ? "bg-brand-accent/50" : "bg-zinc-300"
                    }`}
                  />
                );
              })}

              {/* Circle Thumb */}
              <div
                style={{
                  left: `${
                    (dragProgress !== null
                      ? dragProgress
                      : activeWorkIndex / (PROJECTS.length - 1)) * 100
                  }%`,
                }}
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-brand-accent border-[3px] border-white shadow-[0_2px_10px_rgba(0,177,55,0.4)] ${
                  dragProgress === null ? "transition-all duration-300 ease-out" : "scale-110"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Portfolio Buttons */}
        <div className="flex flex-row items-center justify-center gap-4 mt-20 px-6">
          {/* Behance Button */}
          <a 
            href="https://www.behance.net/michaelrefalo1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 px-4 md:px-8 py-4 bg-[#00B137] outline outline-2 outline-[#00B137] -outline-offset-2 rounded-lg transition-all duration-400 hover:bg-white"
          >
            <svg 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="w-5 h-5 text-white group-hover:text-[#00B137] transition-colors duration-400"
            >
              <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
            </svg>
            <span className="text-white font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] group-hover:text-[#00B137] transition-colors duration-400 whitespace-nowrap">
              View Behance
            </span>
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-white border-y border-zinc-100 relative">
        <div className="max-w-4xl mx-auto text-center space-y-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-8xl font-display tracking-wider uppercase leading-none"
          >
            Contact <span className="text-brand-accent">Michael</span>
          </motion.h2>
          
          <div className="flex flex-row flex-wrap justify-center items-center gap-8 md:gap-24">
            <a href="mailto:m2.refalo.mr@gmail.com" className="group flex flex-col items-center gap-4 transition-transform hover:scale-105">
              <div className="text-brand-accent">
                <Mail size={48} className="md:w-16 md:h-16" />
              </div>
              <p className="font-bold uppercase tracking-widest text-base md:text-xl">Email</p>
            </a>
            <a href="tel:+61409230959" className="group flex flex-col items-center gap-4 transition-transform hover:scale-105">
              <div className="text-brand-accent">
                <Phone size={48} className="md:w-16 md:h-16" />
              </div>
              <p className="font-bold uppercase tracking-widest text-base md:text-xl">Phone</p>
            </a>
            <a href="https://www.linkedin.com/in/michael-refalo" target="_blank" className="group flex flex-col items-center gap-4 transition-transform hover:scale-105">
              <div className="text-brand-accent">
                <Linkedin size={48} className="md:w-16 md:h-16" />
              </div>
              <p className="font-bold uppercase tracking-widest text-base md:text-xl">LinkedIn</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 border-t border-zinc-100 flex flex-col md:flex-row items-center justify-between gap-8 text-zinc-400 text-xs font-bold uppercase tracking-[0.2em]">
        <p>© 2027 <span className="text-brand-accent">Michael Refalo</span></p>
        <div className="flex items-center gap-8">
          <a href="https://www.behance.net/michaelrefalo1" target="_blank" className="hover:text-brand-accent transition-colors">Behance</a>
          <a href="https://www.linkedin.com/in/michael-refalo" target="_blank" className="hover:text-brand-accent transition-colors">LinkedIn</a>
        </div>
        <p>Sydney, Australia</p>
      </footer>

      {/* Rates Lightbox */}
      <AnimatePresence>
        {isRatesOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-12 bg-black/80 backdrop-blur-xl"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsRatesOpen(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl max-h-[85vh] bg-white rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-zinc-100 my-8 md:my-16"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 md:px-8 md:py-6 border-b border-zinc-100 bg-white sticky top-0 z-10">
                <h2 className="text-xl md:text-4xl font-display uppercase tracking-widest text-zinc-900">Rate Card</h2>
                <button 
                  onClick={() => setIsRatesOpen(false)}
                  className="p-1.5 md:p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-400 hover:text-zinc-900"
                >
                  <X size={20} className="md:w-6 md:h-6" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 md:p-12 space-y-6 md:space-y-10">
                <div className="space-y-2 md:space-y-4">
                  <p className="text-zinc-600 leading-relaxed text-sm md:text-lg">
                    Michael is available for freelance and contract services. If you have a project in mind that's out of the below scope, feel free to email him here.{" "}
                    <a href="mailto:m2.refalo.mr@gmail.com" className="text-brand-accent font-bold hover:underline">
                      Email Michael.
                    </a>
                  </p>
                </div>

                <div className="space-y-3 md:space-y-4">
                  <div className="grid grid-cols-1 gap-2 md:gap-4">
                    {[
                      { label: "Ad hoc Design Services", price: "$120AUD* /hour" },
                      { label: "Logo Development", price: "$550*", note: "(with 2 revisions)" },
                      { label: "Branding and Strategy Pack", price: "$1,200*", note: "(with consult and 2 revisions)" },
                      { label: "Branding Pack add-on", price: "$500*", note: "(Animated Logo, Templates, Social Support)" }
                    ].map((item, i) => (
                      <div key={i} className="flex flex-col md:flex-row items-center justify-between p-3 md:p-6 bg-zinc-50 rounded-xl gap-1 md:gap-2 text-center md:text-left">
                        <div>
                          <p className="font-bold uppercase tracking-widest text-zinc-900 text-[10px] md:text-sm">{item.label}</p>
                          {item.note && <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-zinc-500 mt-0.5 md:mt-1">{item.note}</p>}
                        </div>
                        <p className="text-brand-accent font-display text-base md:text-xl">{item.price}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-[9px] md:text-[10px] text-zinc-400 uppercase tracking-widest text-right pr-2">
                    * EX GST
                  </p>
                </div>

                <div className="space-y-4 md:space-y-8">
                  <p className="text-zinc-500 font-medium leading-tight md:leading-relaxed italic text-center px-4 text-[10px] md:text-base">
                    Ongoing Creative Services are available, please contact Michael to discuss your needs and negotiate customised plan.
                  </p>

                  <div className="pt-2 md:pt-4 flex justify-center">
                    <a 
                      href="#contact" 
                      onClick={() => setIsRatesOpen(false)}
                      className="group flex items-center gap-2 md:gap-3 px-6 py-3 md:px-10 md:py-4 bg-zinc-900 text-white rounded-full font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs hover:bg-brand-accent transition-all duration-300"
                    >
                      Contact Michael <ArrowRight size={14} className="md:w-4 md:h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
