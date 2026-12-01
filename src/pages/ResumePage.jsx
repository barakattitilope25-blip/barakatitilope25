import Footer from '../components/Footer'

const ResumePage = () => {
  return (
    <>
      <div className="min-h-screen bg-dark-900 pt-24 xs:pt-28 sm:pt-32 pb-16 xs:pb-20 h-sm:pt-20 h-sm:pb-12 px-2 xs:px-3 md:px-4">
        <div className="max-w-[95%] xl:max-w-[90%] mx-auto">
          {/* Header */}
          <div className="flex justify-end gap-2 xs:gap-3 mb-3 xs:mb-4">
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

          {/* PDF Viewer - Using iframe for better scroll control */}
          <div className="bg-dark-800 rounded-xl xs:rounded-2xl overflow-hidden border border-white/10">
            <iframe
              src="/cv/Barakat_Olorunlogbon_Resume.pdf#toolbar=0&navpanes=0&scrollbar=1"
              className="w-full h-[calc(100vh-140px)] xs:h-[calc(100vh-160px)] md:h-[calc(100vh-180px)] h-sm:h-[calc(100vh-120px)] min-h-[600px] xs:min-h-[700px] md:min-h-[800px]"
              title="Resume PDF"
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ResumePage;
