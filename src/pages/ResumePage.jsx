import Footer from '../components/Footer'

const ResumePage = () => {
  return (
    <>
      <div className="min-h-screen bg-black pt-20 xs:pt-24 sm:pt-28 h-sm:pt-18">
        <div className="w-full max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="flex justify-end gap-2 xs:gap-3 mb-6">
            <a 
              href="/cv/Barakat_Olorunlogbon_Resume.pdf" 
              download
              className="px-3 xs:px-4 md:px-6 py-2 xs:py-2 md:py-3 text-xs xs:text-sm md:text-base bg-primary rounded-xl text-white font-medium hover:bg-primary/90 transition-all duration-300 flex items-center gap-1.5 xs:gap-2"
            >
              <svg className="w-3 h-3 xs:w-4 xs:h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span className="hidden xs:inline">Download PDF</span>
              <span className="xs:hidden">Download</span>
            </a>
          </div>

          {/* PDF Display - Opens in new tab on click, no internal scrolling */}
          <a 
            href="/cv/Barakat_Olorunlogbon_Resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-white rounded-lg overflow-hidden shadow-2xl hover:shadow-primary/20 transition-shadow duration-300 mb-8"
          >
            <div className="relative w-full" style={{ paddingBottom: '141.4%' }}>
              <iframe
                src="/cv/Barakat_Olorunlogbon_Resume.pdf#view=FitH&toolbar=0&navpanes=0&scrollbar=0"
                className="absolute inset-0 w-full h-full pointer-events-none"
                title="Resume Preview"
                scrolling="no"
              />
            </div>
          </a>

          <div className="text-center text-gray-400 text-sm mb-8">
            <p>Click on the resume to view full PDF in a new tab</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ResumePage;
