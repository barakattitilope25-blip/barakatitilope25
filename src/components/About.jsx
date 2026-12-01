import { useEffect, useRef, useState } from 'react';

const About = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how much the section is in view (0 to 1)
      // Starts at 0 (card hidden below), increases to 1 (card slides up)
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / windowHeight * 1.5));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Preload image
  useEffect(() => {
    const img = new Image();
    img.src = '/passport.jpeg';
    img.onload = () => setImageLoaded(true);
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-16 xs:py-20 md:py-24 lg:py-32 h-sm:py-12 px-4 xs:px-6 bg-dark-900 min-h-screen">
      {/* Much narrower container - more minimal */}
      <div className="max-w-3xl mx-auto">
        {/* Photo with container */}
        <div className="relative" style={{ marginBottom: '400px xs:600px md:800px' }}>
          {/* Photo container - NO BLUE, only shows photo when loaded */}
          <div className="relative rounded-[1.5rem] xs:rounded-[2rem] md:rounded-[2.5rem] overflow-hidden aspect-[3/4] bg-dark-800">
            {/* Loading skeleton - dark background while loading */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-br from-dark-800 via-dark-900 to-dark-800 animate-pulse" />
            )}
            
            {/* Image - hidden until loaded */}
            <img 
              src="/passport.jpeg" 
              alt="Barakat Titilope" 
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              loading="eager"
            />
          </div>

          {/* Dark Card - STARTS BELOW (hidden), SLIDES UP on scroll to overlap image */}
          <div 
            className="absolute left-0 right-0 bg-[#0f0f10] rounded-[1.25rem] xs:rounded-[1.5rem] md:rounded-[2rem] p-5 xs:p-6 md:p-10 lg:p-14 shadow-2xl border border-white/5"
            style={{
              // Starts way below (out of view), slides up as you scroll
              top: `calc(100% + ${100 - (scrollProgress * 150)}px)`,
              opacity: Math.max(0, scrollProgress),
              transition: 'opacity 0.3s ease-out'
            }}
          >
            {/* About Label and Heading */}
            <p className="text-[10px] xs:text-xs uppercase tracking-widest text-primary mb-3 xs:mb-4 md:mb-6">ABOUT</p>
            
            <h2 className="text-[1.5rem] xs:text-[1.75rem] md:text-[2.5rem] font-bold text-white leading-[1.15] mb-5 xs:mb-6 md:mb-8">
              Five years of creating visual stories through motion graphics.
            </h2>

            {/* About Paragraphs */}
            <div className="space-y-3 xs:space-y-4 md:space-y-5 text-xs xs:text-sm md:text-base lg:text-lg text-gray-400 leading-relaxed mb-10 xs:mb-12 md:mb-16">
              <p>
                Since 2019 I've worked on video projects for brands, startups, and creators across multiple industries. 
                Most projects start with raw footage and a vision that needs to come to life through editing and motion design.
              </p>

              <p>
                I handle the complete workflow: editing timelines, creating motion graphics, color grading, 
                and delivering the final product. Because one person does it all, the creative vision stays 
                consistent from rough cut to final export.
              </p>
            </div>

            {/* Where I've worked */}
            <div className="space-y-6 xs:space-y-8 md:space-y-12 mb-10 xs:mb-12 md:mb-16">
              <h3 className="text-xs xs:text-sm font-normal text-white">Where I've worked</h3>
              
              {/* Job 1 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 xs:gap-3 md:gap-4">
                <div className="text-gray-500 text-[11px] xs:text-xs md:text-sm">
                  2024 – Present
                </div>
                <div className="md:col-span-2">
                  <h4 className="text-white font-medium mb-1 text-xs xs:text-sm">Creative Designer</h4>
                  <p className="text-gray-500 mb-1.5 xs:mb-2 md:mb-3 text-[10px] xs:text-xs">Xtreme Cre8tivity</p>
                  <p className="text-gray-400 text-[11px] xs:text-xs md:text-sm leading-relaxed">
                    Motion graphics, video editing, visual design and creative campaign production.
                  </p>
                </div>
              </div>

              {/* Job 2 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 xs:gap-3 md:gap-4">
                <div className="text-gray-500 text-[11px] xs:text-xs md:text-sm">
                  2019 – 2024
                </div>
                <div className="md:col-span-2">
                  <h4 className="text-white font-medium mb-1 text-xs xs:text-sm">Lead Researcher</h4>
                  <p className="text-gray-500 mb-1.5 xs:mb-2 md:mb-3 text-[10px] xs:text-xs">Shekinah Travel Agency</p>
                  <p className="text-gray-400 text-[11px] xs:text-xs md:text-sm leading-relaxed">
                    Research, content creation, student guidance, partnership development and business initiatives.
                  </p>
                </div>
              </div>

              {/* Job 3 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 xs:gap-3 md:gap-4">
                <div className="text-gray-500 text-[11px] xs:text-xs md:text-sm">
                  2018 – 2019
                </div>
                <div className="md:col-span-2">
                  <h4 className="text-white font-medium mb-1 text-xs xs:text-sm">Broadcasting Intern</h4>
                  <p className="text-gray-500 mb-1.5 xs:mb-2 md:mb-3 text-[10px] xs:text-xs">Federal Radio Corporation of Nigeria</p>
                  <p className="text-gray-400 text-[11px] xs:text-xs md:text-sm leading-relaxed">
                    Broadcasting internship, media production and content creation support.
                  </p>
                </div>
              </div>
            </div>

            {/* Tools Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-1.5 xs:gap-y-2 gap-x-3 xs:gap-x-4 text-gray-400 text-[11px] xs:text-xs md:text-sm">
              <div>Cinema 4D</div>
              <div>After Effects</div>
              <div>Illustrator</div>
              <div>CorelDRAW</div>
              <div>Premiere Pro</div>
              <div>Photoshop</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
