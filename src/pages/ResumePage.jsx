const ResumePage = () => {
  return (
    <div className="min-h-screen bg-dark-900 pt-32 pb-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header with Download & Print buttons */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs md:text-sm">
            <span className="text-primary font-mono">FRAME 00 — RESUME</span>
            <span className="text-white/40">UPDATED OCT 2026</span>
            <span className="text-white/40">A4</span>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={() => window.print()}
              className="px-4 md:px-6 py-2 md:py-3 text-sm md:text-base bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl text-white hover:bg-white/10 transition-all duration-300"
            >
              Print
            </button>
            <a 
              href="/cv/Barakat_Olorunlogbon_Resume.pdf" 
              download
              className="px-4 md:px-6 py-2 md:py-3 text-sm md:text-base bg-primary rounded-xl text-white font-medium hover:bg-primary/90 transition-all duration-300 flex items-center gap-2"
            >
              Download PDF
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* PDF Viewer - Hidden on mobile, show download link instead */}
        <div className="hidden md:block bg-white rounded-2xl shadow-2xl overflow-hidden">
          <iframe
            src="/cv/Barakat_Olorunlogbon_Resume.pdf"
            className="w-full h-[calc(100vh-200px)] min-h-[800px]"
            title="Resume PDF"
          />
        </div>

        {/* Mobile: Show direct download card instead of broken iframe */}
        <div className="md:hidden bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
          <div className="mb-6">
            <svg className="w-16 h-16 mx-auto text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <h3 className="text-xl text-white font-semibold mb-2">Resume PDF</h3>
            <p className="text-gray-400 text-sm">Barakat_Olorunlogbon_Resume.pdf</p>
          </div>
          
          <a 
            href="/cv/Barakat_Olorunlogbon_Resume.pdf" 
            download
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary rounded-xl text-white font-medium hover:bg-primary/90 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Resume
          </a>
          
          <p className="text-gray-500 text-xs mt-4">Tap to download and view in your PDF reader</p>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;
