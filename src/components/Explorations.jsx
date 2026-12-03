const Explorations = () => {
  // Placeholder explorations - you'll add your own images
  const explorations = [
    { id: 1, image: '/explorations/exploration-1.jpg', title: 'Exploration 1' },
    { id: 2, image: '/explorations/exploration-2.jpg', title: 'Exploration 2' },
    { id: 3, image: '/explorations/exploration-3.jpg', title: 'Exploration 3' },
  ];

  return (
    <section id="explorations" className="pt-28 xs:pt-32 md:pt-36 pb-10 xs:pb-14 md:pb-18 h-sm:pt-20 px-4 xs:px-6 bg-dark-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 xs:mb-10 md:mb-14">
          <h2 className="text-[2rem] xs:text-[2.5rem] sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 xs:mb-4 md:mb-5">
            MADE FOR FUN
          </h2>
          <p className="text-xs xs:text-sm md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            3D renders, illustration and material studies from the evenings between client work.
          </p>
        </div>

        {/* Exploration Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 xs:gap-4 md:gap-6 mb-32 xs:mb-40 md:mb-48">
          {explorations.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[3/4] bg-dark-800 rounded-xl xs:rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-500 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="600"%3E%3Crect fill="%2318181b" width="400" height="600"/%3E%3Ctext fill="%23666" font-family="Arial" font-size="16" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EExploration%3C/text%3E%3C/svg%3E';
                }}
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-3 xs:p-4 md:p-5">
                  <p className="text-white text-sm xs:text-base md:text-lg font-medium">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Explorations;
