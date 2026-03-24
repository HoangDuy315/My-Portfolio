import React, { useState } from "react"
import { Download, Database, Sparkles, BarChart3, Workflow, Zap } from 'lucide-react'
import { SiMongodb, SiMysql, SiPostgresql, SiDatabricks, SiStreamlit, SiAlteryx, SiPython, SiSnowflake, SiLooker, SiApacheairflow } from 'react-icons/si'
import { DiSpark } from 'react-icons/di'
import { IoAnalytics } from 'react-icons/io5'
import { TbSql } from "react-icons/tb";
import { FaGitAlt } from "react-icons/fa";
import { VscAzure } from 'react-icons/vsc'
import { PERSONAL_INFO, ABOUT_STATS } from '../../utils/constants'
import FadeIn from '../../components/animations/Fadein'
// import FadeIn from "../animations/FadeIn"
import RadialGradientBackground from '../backgrounds/RadialGradientBackground'

const About = () => {

  //skills
  const skills = [
    { name: 'PowerBI', icon: IoAnalytics, color: '#61DAFB' },
    { name: 'SQL', icon: SiMysql, color: '#61DAFB' },
    { name: 'Python', icon: SiPython, color: '#000000' },
    { name: 'PySpark', icon: DiSpark, color: '#3178c6' },
    { name: 'Alteryx', icon: SiAlteryx, color: '#06b6d6' },
    { name: 'SnowFlake', icon: SiSnowflake, color: '#339933' },
    { name: 'Streamlit', icon: SiStreamlit, color: '#339933' },
    { name: 'Apache Airflow', icon: SiApacheairflow, color: '#339933' },
    { name: 'Looker Studio', icon: SiLooker, color: '#339933' },
    { name: 'Databricks', icon: SiDatabricks, color: '#339933' },
    { name: 'Git & Github', icon: FaGitAlt, color: '#339933' },
    { name: 'Azure', icon: VscAzure, color: '#47a248' },
  ]

  return (
    <section id="about" className="relative py-0 pb-8 bg-black overflow-hidden">
      <RadialGradientBackground variant="about" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-8">
              <FadeIn delay={60}>
                <div className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-[#FD5108]/30 bg-[#FD5108]/10 rounded-full w-fit">
                  <Database className="w-4 h-4 text-[#FD5108]" />
                  <span className="text-sm text-[#FD5108] font-medium">
                    Data Analytics
                  </span>
                  <Sparkles className="w-4 h-4 text-[#FD5108]" />
                </div>
              </FadeIn>

              <FadeIn delay={100}>
                <h2 className="text-4xl lg:text-5xl font-normal text-white leading-tight">
                  Transforming Raw Data Into Actionable Insights
                </h2>
              </FadeIn>

              <FadeIn delay={200}>
                <div className="flex flex-col gap-4">
                  {PERSONAL_INFO.bio.map((paragraph, index) => (
                    <p key={index} className="text-base text-white/70 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={300}>
                <div className="grid grid-cols-3 gap-8">
                  {ABOUT_STATS.map((stat, index) => (
                    <div key={index} className="relative">
                      <div className="absolute -left-4 top-0 w-1 h-full bg-linear-to-b from-[#FD5108] via-[#FD5108]/50 to-[#FD5108]/20 rounded-full"></div>
                      <div className="text-3xl font-normal text-white mb-2 font-mono">
                        {stat.value}
                      </div>
                      <p className="text-sm text-white/60 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={400}>
                <button onClick={() => window.open(PERSONAL_INFO.resume, '_blank')}
                  className="inline-flex items-center bg-white gap-3 hover:bg-white/90 text-black rounded-full px-8 py-4 text-base font-medium transition-all duration-300 w-fit group"
                >
                  <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300" />
                  Download Resume
                </button>
              </FadeIn>
            </div>
          </div>

          {/* Right Column */}
          <FadeIn delay={200}>
            <div className="grid grid-cols-2 gap-4">
              {/* Expertise Card */}
              <div className="col-span-2 relative group">
                <div className="absolute inset-0 bg-linear-to-br from-[#FD5108]/10 to-[#FD5108]/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border-white/10 rounded-2xl p-6 hover:border-[#FD5108]/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#FD5108]/10 rounded-xl">
                      <BarChart3 className="w-6 h-6 text-[#FD5108]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">Data Expertise</h3>
                      <p className="text-sm text-white/70 leading-relaxed">
                        Specialized in building end-to-end data pipelines, creating insightful dashboards, and developing analytics solutions that drive business decisions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Quality Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-linear-to-br from-[#FD5108]/10 to-[#FD5108]/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#FD5108]/30 transition-all duration-300 h-full">
                  <div className="p-3 bg-[#FD5108]/10 rounded-xl w-fit mb-4">
                    <Database className="w-5 h-5 text-[#FD5108]" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">Data Quality</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Ensuring data accuracy, consistency, and reliability across all pipelines.
                  </p>
                </div>
              </div>

              {/* ETL & Pipeline Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-linear-to-br from-[#FD5108]/10 to-[#FD5108]/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#FD5108]/30 transition-all duration-300 h-full">
                  <div className="p-3 bg-[#FD5108]/10 rounded-xl w-fit mb-4">
                    <Workflow className="w-5 h-5 text-[#FD5108]" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">ETL Pipelines</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Building efficient data workflows for extraction, transformation, and loading.
                  </p>
                </div>
              </div>

              {/* Stats Card */}
              <div className="col-span-2 relative group">
                <div className="absolute inset-0 bg-linear-to-br from-[#FD5108]/10 to-[#FD5108]/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#FD5108]/30 transition-all duration-300">
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-2xl font-bold text-[#FD5108] mb-1">99.9%</div>
                      <div className="text-xs text-white/60">Data Accuracy</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#FD5108] mb-1">50+</div>
                      <div className="text-xs text-white/60">Dashboards Built</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#FD5108] mb-1">10TB+</div>
                      <div className="text-xs text-white/60">Data Processed</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </FadeIn>
        </div>

        {/* Skill Grid Section */}
        <FadeIn delay={500}>
          <div className="flex flex-col items-center gap-8">
            <div className="text-center">
              <h3 className="text-2xl font-normal text-white mb-2">
                Data Stack & Tools
              </h3>
              <p className="text-sm text-white/60">
                Technologies I use to transform data into insights
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full max-w-4xl">
              {skills.map((skill, index) => (
                <div key={index}
                  className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FD5108]/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-105">
                  <skill.icon className="text-3xl text-[#FD5108]" />
                  <div className="text-sm text-white/80 font-medium text-center">
                    {skill.name}
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-linear-to-br from-[#FD5108]/0 to-[#FD5108]/0 group-hover:from-[#FD5108]/10 group-hover:to-[#FD5108]/10 rounded-2xl transition-all duration-300"></div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export default About