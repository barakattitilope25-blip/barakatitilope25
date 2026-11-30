const ResumePage = () => {
  return (
    <div className="min-h-screen bg-dark-900 pt-32 pb-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs md:text-sm">
            <span className="text-primary font-mono">FRAME 00 — RESUME</span>
            <span className="text-white/40">UPDATED OCT 2026</span>
            <span className="text-white/40">A4</span>
          </div>
          
          <div className="flex gap-3">
            <a 
              href="/cv/Barakat_Olorunlogbon_Resume.pdf" 
              download
              className="px-4 md:px-6 py-2 md:py-3 text-sm md:text-base bg-primary rounded-xl text-white font-medium hover:bg-primary/90 transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF
            </a>
          </div>
        </div>

        {/* PDF Viewer - Using object tag for better compatibility */}
        <div className="bg-dark-800 rounded-2xl overflow-hidden border border-white/10">
          <object
            data="/cv/Barakat_Olorunlogbon_Resume.pdf#toolbar=1&navpanes=0&scrollbar=1"
            type="application/pdf"
            className="w-full h-[calc(100vh-200px)] min-h-[600px]"
          >
            {/* Fallback for browsers that don't support object tag */}
            <div className="bg-white/5 backdrop-blur-xl p-8 md:p-12 text-center h-[600px] flex flex-col items-center justify-center">
              <svg className="w-20 h-20 md:w-24 md:h-24 mx-auto text-primary mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-2xl md:text-3xl text-white font-semibold mb-3">Resume / CV</h3>
              <p className="text-gray-400 text-sm md:text-base mb-6">Your browser cannot display the PDF</p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="/cv/Barakat_Olorunlogbon_Resume.pdf" 
                  download
                  className="inline-flex items-center gap-3 px-8 py-4 bg-primary rounded-xl text-white font-medium hover:bg-primary/90 transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download PDF
                </a>
                
                <a 
                  href="/cv/Barakat_Olorunlogbon_Resume.pdf" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl text-white font-medium hover:bg-white/20 transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Open in New Tab
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;
