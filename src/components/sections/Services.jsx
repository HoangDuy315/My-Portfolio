import React from 'react'
import { services } from '../../data/services'
import * as Icons from 'lucide-react'
import { Database } from 'lucide-react'
import FadeIn from '../../components/animations/Fadein'

// import FadeIn from '../animations/FadeIn'

const Services = () => {
  return (
    <section id='services' className='relative py-5 bg-black overflow-hidden'>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FD5108]/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FD5108]/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FD5108]/10 opacity-20 rounded-full blur-3xl" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), 
                            linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FD5108]/10 border border-[#FD5108]/30 rounded-full mb-6">
              <Database className='w-4 h-4 text-[#FD5108]' />
              <span className='text-sm text-[#FD5108] font-medium tracking-wider uppercase'>What I offer</span>
            </div>
            <h2 className='text-4xl lg:text-5xl font-normal text-white mb-4 max-w-2xl mx-auto'>
              Data Solutions That Drive Business Growth
            </h2>
            <p className='text-lg text-white/60 max-w-xl mx-auto'>
              End-to-end data services to transform your raw data into valuable business insights.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {services.slice(0, 2).map((service, index) => {
            const IconComponent = Icons[service.icon] || Icons.Code2;
            return (
              <FadeIn key={service.id} delay={100 + index * 100}>
                <div className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-[#FD5108]/30 transition-all duration-300 h-full min-h-[280px] flex flex-col">
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-[#FD5108]/20 border border-[#FD5108]/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8 text-[#FD5108]" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className='text-2xl font-semibold text-white mb-3 group-hover:text-[#FD5108] transition-colors duration-300'>
                      {service.title}
                    </h3>
                    <p className='text-white/60 leading-relaxed'>
                      {service.description}
                    </p>
                  </div>

                  <div className='absolute inset-0 bg-linear-to-br from-[#FD5108]/0 to-[#FD5108]/0 group-hover:from-[#FD5108]/5 group-hover:to-[#FD5108]/5 rounded-3xl transition-all duration-300 pointer-events-none' />
                </div>
              </FadeIn>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.slice(2).map((service, index) => {
            const IconComponent = Icons[service.icon] || Icons.Code2;
            return (
              <FadeIn key={service.id} delay={300 + index * 100}>
                <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#FD5108]/30 transition-all duration-300 h-full">
                  <div className="mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FD5108]/20 border border-[#FD5108]/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-[#FD5108]" />
                    </div>
                  </div>

                  <div>
                    <h3 className='text-lg font-semibold text-white mb-2 group-hover:text-[#FD5108] transition-colors duration-300'>
                      {service.title}
                    </h3>
                    <p className='text-sm text-white/60 leading-relaxed line-clamp-3'>
                      {service.description}
                    </p>
                  </div>

                  <div className="absolute inset-0 bg-linear-to-br from-[#FD5108]/0 to-[#FD5108]/0 group-hover:from-[#FD5108]/5 group-hover:to-[#FD5108]/5 rounded-2xl transition-all duration-300 pointer-events-none" />
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services