import { ChevronDown, Star } from "lucide-react"
import { useState } from "react"
import { IoAnalytics } from "react-icons/io5";
import { SiReact, SiNextdotjs, SiTailwindcss, SiPython, SiAlteryx, SiNodedotjs, SiMongodb, SiMysql, SiStreamlit } from 'react-icons/si'
import { PERSONAL_INFO, STATS } from "../../utils/constants"
import { scrollToSection } from "../../hooks/useScrollSpy"
// import FadeIn from "../animations/FadeIn"
import FadeIn from '../../components/animations/Fadein'
import RadialGradientBackground from '../backgrounds/RadialGradientBackground'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
      <RadialGradientBackground variant="hero" />

      {/* Contain Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - content*/}
          <div className="text-left">
            <FadeIn delay={0}>
              <div className="relative inline-flex items-center gap-2.5 p-[2px] rounded-full overflow-hidden group">
                {/* Animated border */}
                <div className="absolute inset-0 bg-[conic-gradient(from_0deg,#FD5108,transparent,#FD5108)] animate-spin-slow"></div>
                {/* Content */}
                <div className="relative flex items-center gap-2.5 px-[18px] py-[11px] bg-black rounded-full">
                  <Star className="w-4 h-4 text-white fill-white" />
                  <span className="text-xs md:text-sm text-white tracking-[1.2px]">
                    {PERSONAL_INFO.title} | Based in {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-4 leading-tight">
                Nguyen Hoang Duy
              </h1>

            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-lg text-white/70 max-w-[550px] mb-8">As a passionate and dedicated data professional, I aim to leverage my skills in Data Analysis, Data Engineering,
                and Analytics Engineering to transform raw data into meaningful insights and reliable data products. I have
                strong enthusiasm for technology, data processing, and problem-solving, with hands-on experience in building
                data pipelines, transforming data, and developing analytical solutions. I am eager to contribute to a collaborative team where I can continue learning from experienced professionals while helping improve data workflows, analytics capabilities, and data-driven decision-making within the organization.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <button onClick={() => scrollToSection('contact')} className="inline-flex items-center gap-0 mb-12 group">
                <div className="relative z-10 bg-white text-[#212121] rounded-[17px] px-[26px] py-[13px] text-base font-medium border border-white">
                  Get in Touch
                </div>
              </button>
            </FadeIn>

            <FadeIn delay={400}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-full">
                {STATS.map((stat, index) => (
                  <div key={index} className="text-left border-r border-white/50 pr-10 last:border-r-0">
                    <div className="text-2xl font-normal text-[#  ] mb-[8px] font-mono">
                      {stat.value}
                    </div>
                    <p className="text-sm text-white leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Image*/}
          <FadeIn delay={200}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl aspect-4/5 max-w-[500px] ml-auto group">
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="absolute inset-[2px] bg-linear-to-r from-[#FD5108]/20 via-[#FD5108]/10 to-[#FD5108] animate-spin-slow rounded-2xl"></div>
                </div>

                {/* Image Container */}
                <div className="relative rounded-2xl overflow-hidden m-[1px] h-[calc(100%-2px)]">
                  <img src="/duy.png" alt="Analytics" className="w-full h-full object-cover" />
                </div>

                {/* Technologies Logos */}
                <div className="absolute bottom-6 left-6 z-20">
                  <FadeIn delay={500}>
                    <div className="flex items-center gap-4 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3">
                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <IoAnalytics className="w-full h-full text-[#FD5108]" />
                      </div>

                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiAlteryx className="w-full h-full text-[#FD5108]" />
                      </div>

                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiPython className="w-full h-full text-[#FD5108]" />
                      </div>

                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiMysql className="w-full h-full text-[#FD5108]" />
                      </div>

                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiStreamlit className="w-full h-full text-[#FD5108]" />
                      </div>
                    </div>
                  </FadeIn>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-50">
        <ChevronDown className="w-8 h-8 text-[#FD5108]" />
      </button>
    </section>
  )
}

export default Hero