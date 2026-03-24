import React, { useState, useRef } from 'react'
import { ChevronLeft, ChevronRight, Award, ExternalLink } from 'lucide-react'
import { certifications, certificationStats } from '../../data/certifications'
import FadeIn from '../../components/animations/Fadein'

// import FadeIn from '../animations/FadeIn'

const Certifications = () => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const scrollToIndex = (index) => {
    setCurrentIndex(index);
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth'
      });
    }
  };

  const nextCertification = () => {
    const newIndex = (currentIndex + 1) % certifications.length;
    scrollToIndex(newIndex);
  };

  const prevCertification = () => {
    const newIndex = (currentIndex - 1 + certifications.length) % certifications.length;
    scrollToIndex(newIndex);
  };

  return (
    <section id='certifications' className='relative py-16 sm:py-20 bg-black overflow-hidden'>
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FD5108]/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FD5108]/10 border border-[#FD5108]/30 rounded-full mb-6">
              <Award className='w-4 h-4 text-[#FD5108]' />
              <span className='text-sm text-[#FD5108] font-medium'>Certifications</span>
            </div>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-normal text-white mb-4'>
              Professional Certifications
            </h2>
            <p className='text-base sm:text-lg text-white/60 max-w-2xl mx-auto'>
              Industry-recognized certifications demonstrating expertise in cloud technologies and IT service management.
            </p>
          </div>
        </FadeIn>

        {/* Certification Carousel */}
        <FadeIn delay={100}>
          <div className="relative">
            <div
              ref={scrollContainerRef}
              className='overflow-hidden'
              style={{ scrollSnapType: 'x mandatory' }}
            >
              <div className="flex transition-transform duration-500">
                {certifications.map((cert, index) => (
                  <div
                    key={cert.id}
                    className='w-full flex-shrink-0 px-4'
                    style={{ scrollSnapAlign: 'start' }}
                  >
                    <div className="max-w-5xl mx-auto">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">

                        {/* Image section */}
                        <div className="relative">
                          <div className="relative aspect-[4/3] w-full max-w-md mx-auto overflow-hidden rounded-xl">
                            <img
                              src={cert.image}
                              alt={cert.name}
                              className='w-full h-full object-contain bg-gray-900'
                            />

                            {/* Stat badge overlay */}
                            <div className="absolute top-4 right-4">
                              <div className="bg-black/80 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                                <div className="text-center">
                                  <div className="text-xl sm:text-2xl font-bold text-[#FD5108]">
                                    {certificationStats[index]?.value}
                                  </div>
                                  <div className="text-xs text-white/70">
                                    {certificationStats[index]?.label}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Content section */}
                        <div className="space-y-6">
                          {/* Certificate Name */}
                          <div>
                            <span className="text-[#FD5108] text-sm font-medium">{cert.issuer}</span>
                            <h3 className='text-xl sm:text-2xl font-semibold text-white mt-1'>
                              {cert.name}
                            </h3>
                          </div>

                          {/* Certificate Details */}
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between border-b border-white/10 pb-2">
                              <span className="text-white/60">Credential ID</span>
                              <span className="text-white font-mono">{cert.credentialId}</span>
                            </div>
                            {cert.certificationNumber && (
                              <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-white/60">Certification Number</span>
                                <span className="text-white font-mono">{cert.certificationNumber}</span>
                              </div>
                            )}
                            {cert.candidateNumber && (
                              <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-white/60">Candidate Number</span>
                                <span className="text-white font-mono">{cert.candidateNumber}</span>
                              </div>
                            )}
                            <div className="flex justify-between border-b border-white/10 pb-2">
                              <span className="text-white/60">Earned Date</span>
                              <span className="text-white">{cert.earnedDate}</span>
                            </div>
                            {cert.renewBy && (
                              <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-white/60">Renew By</span>
                                <span className="text-white">{cert.renewBy}</span>
                              </div>
                            )}
                          </div>

                          {/* Verify Button */}
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#FD5108]/20 border border-[#FD5108]/30 rounded-full text-[#FD5108] hover:bg-[#FD5108]/30 transition-colors"
                          >
                            <span>Verify Credential</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {certifications.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToIndex(index)}
                  className={`transition-all duration-300 rounded-full ${index === currentIndex ? 'bg-[#FD5108] w-6 h-2' : 'bg-white/30 w-2 h-2 hover:bg-white/50'}`}
                  aria-label={`Go to certification ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevCertification}
              className='absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:translate-x-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 z-10'
              aria-label='Previous certification'
            >
              <ChevronLeft className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
            </button>

            <button
              onClick={nextCertification}
              className='absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 z-10'
              aria-label='Next certification'
            >
              <ChevronRight className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export default Certifications