import Footer from '../components/Footer'

const ResumePage = () => {
  return (
    <>
      <div className="min-h-screen bg-black pt-20 xs:pt-24 sm:pt-28 h-sm:pt-18 pb-6 xs:pb-8">
        <div className="w-full max-w-5xl mx-auto px-2 xs:px-3">
          {/* Header */}
          <div className="flex justify-end gap-2 mb-2 xs:mb-3">
            <a 
              href="/cv/Barakat_Olorunlogbon_Resume.pdf" 
              download
              className="px-3 xs:px-4 md:px-5 py-1.5 xs:py-2 text-xs xs:text-sm md:text-base bg-primary rounded-lg xs:rounded-xl text-white font-medium hover:bg-primary/90 transition-all duration-300 flex items-center gap-1.5"
            >
              <svg className="w-3 h-3 xs:w-4 xs:h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span className="hidden xs:inline">Download PDF</span>
              <span className="xs:hidden">Download</span>
            </a>
          </div>

          {/* PDF Display - Full height, scrolls with page */}
          <div className="w-full bg-white rounded-md xs:rounded-lg overflow-hidden shadow-2xl mb-4 xs:mb-6">
            <object
              data="/cv/Barakat_Olorunlogbon_Resume.pdf#view=FitH&toolbar=0"
              type="application/pdf"
              className="w-full h-[calc(100vh-120px)] xs:h-[calc(100vh-140px)] md:h-[1100px]"
              style={{ minHeight: '500px' }}
            >
              <embed
                src="/cv/Barakat_Olorunlogbon_Resume.pdf#view=FitH&toolbar=0"
                type="application/pdf"
                className="w-full h-full"
              />
            </object>
          </div>
        </div>
      </div>
      <div className="[&_footer]:py-6 [&_footer]:xs:py-8 [&_footer]:md:py-12">
        <Footer />
      </div>
    </>
  );
};

export default ResumePage;
