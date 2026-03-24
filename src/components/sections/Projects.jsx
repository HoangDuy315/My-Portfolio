import React, { useState, useRef, useEffect } from 'react'
import { projects, categories } from '../../data/projects'
import { Briefcase, Target, Globe, Palette, Zap, ChevronLeft, ChevronRight, BarChart3, Database, Brain, TrendingUp } from 'lucide-react'
import ProjectCard from '../ui/ProjectCard'
import FadeIn from '../../components/animations/Fadein'

// import FadeIn from '../animations/FadeIn'

const Projects = () => {

  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const scrollContainerRef = useRef(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  // Update cards per view based on screen size
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  // Reset carousel when category changes
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentIndex(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollToIndex = (index) => {
    setCurrentIndex(index);
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.offsetWidth / cardsPerView;
      container.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth'
      })
    }
  }

  const maxIndex = Math.max(0, filteredProjects.length - cardsPerView);

  const nextSlide = () => {
    const newIndex = Math.min(currentIndex + 1, maxIndex);
    scrollToIndex(newIndex)
  }

  const prevSlide = () => {
    const newIndex = Math.max(currentIndex - 1, 0);
    scrollToIndex(newIndex)
  }

  // Category icons mapping cho Data
  const categoryIcons = {
    'All': Target,
    'Data Visualization': BarChart3,
    'Data Engineering': Database,
    'Data Science': Brain,
    'Analytics': TrendingUp
  }

  return (
    <section id='projects' className='relative pt-8 pb-16 sm:pt-10 sm:pb-20 sm:py-20 bg-black overflow-hidden'>
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#FD5108]/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#FD5108]/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-64 sm:w-96 h-64 sm:h-96 bg-[#FD5108]/10 opacity-20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn delay={0}>
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FD5108]/10 border border-[#FD5108]/30 rounded-full mb-4 sm:mb-6">
              <Briefcase className='w-4 h-4 text-[#FD5108]' />
              <span className='text-sm text-[#FD5108] font-medium'>My Work</span>
            </div>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-normal text-white mb-3 sm:mb-4'>
              Featured Projects
            </h2>
            <p className='text-base sm:text-lg text-white/60 max-w-2xl mx-auto px-4'>
              Showcasing my best work and achievements
            </p>
          </div>
        </FadeIn>

        {/* Category filter */}
        <FadeIn delay={100}>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-16 px-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`group relative px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 ${activeCategory === category ? 'text-white' : 'text-white/60 hover:text-white'}`}
              >
                <div className={`absolute inset-0 rounded-full transition-all duration-300 ${activeCategory === category ? 'bg-[#FD5108]/10 opacity-100' : 'bg-white/5 border border-white/10 group-hover:bg-white/10'}`} />

                <div className="relative flex items-center gap-1 sm:gap-2">
                  {React.createElement(categoryIcons[category], { className: 'w-3 h-3 sm:w-4 sm:h-4' })}
                  <span className='text-xs sm:text-sm'>{category}</span>
                </div>

                {activeCategory === category && (
                  <div className="absolute inset-0 rounded-full bg-[#FD5108] blur-xl opacity-50 -z-10" />
                )}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Project Carousel */}
        <FadeIn delay={200}>
          <div className="relative">
            {/* Cards Container */}
            <div
              ref={scrollContainerRef}
              className='flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4'
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="w-[85vw] sm:w-[45%] lg:w-[calc(33.333%-16px)] flex-shrink-0 snap-start"
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            {filteredProjects.length > cardsPerView && (
              <>
                <button
                  onClick={prevSlide}
                  disabled={currentIndex === 0}
                  className='hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed z-10'
                  aria-label='Previous Projects'
                >
                  <ChevronLeft className='w-5 h-5 lg:w-6 lg:h-6 text-white' />
                </button>

                <button
                  onClick={nextSlide}
                  disabled={currentIndex >= maxIndex}
                  className='hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed z-10'
                  aria-label='Next Project'
                >
                  <ChevronRight className='w-5 h-5 lg:w-6 lg:h-6 text-white' />
                </button>
              </>
            )}

            {/* Navigation dots */}
            {filteredProjects.length > 1 && (
              <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                {Array.from({ length: Math.max(1, filteredProjects.length - cardsPerView + 1) }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToIndex(index)}
                    className={`transition-all duration-300 rounded-full ${index === currentIndex ? 'bg-[#FD5108] w-6 h-2' : 'bg-white/30 w-2 h-2 hover:bg-white/50'}`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </FadeIn>

      </div>

      {/* CSS để ẩn scrollbar */}
      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}

export default Projects 