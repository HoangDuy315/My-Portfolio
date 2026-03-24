import React from 'react'
import { skills } from '../../data/skills'
import * as Icons from 'lucide-react'
import FadeIn from '../../components/animations/Fadein'

// import FadeIn from '../animations/FadeIn'

const Skills = () => {

  // Categorize skills
  const skillCategories = {
    'Business Intelligence & BI as Code': [
      skills.find(s => s.name === 'PowerBI'),
      skills.find(s => s.name === 'Looker Studio'),
      skills.find(s => s.name === 'Streamlit'),
    ].filter(Boolean),
    'Programming & Query Languages': [
      skills.find(s => s.name === 'SQL'),
      skills.find(s => s.name === 'Python'),
    ].filter(Boolean),
    'Data Warehousing': [
      skills.find(s => s.name === 'Snowflake'),
      skills.find(s => s.name === 'Databricks'),
      skills.find(s => s.name === 'Microsoft Fabric Warehouse & Lakehouse'),
    ].filter(Boolean),
    'Data Processing & Transformation': [
      skills.find(s => s.name === 'PySpark (Fabric Notebook)'),
      skills.find(s => s.name === 'Apache Spark'),
      skills.find(s => s.name === 'Dataflow Gen2'),
      skills.find(s => s.name === 'Alteryx'),
    ].filter(Boolean),
    'Orchestration': [
      skills.find(s => s.name === 'Fabric Pipeline Scheduling'),
      skills.find(s => s.name === 'Apache Airflow'),
    ].filter(Boolean),
    'Devops & Infrastructure': [
      skills.find(s => s.name === 'Docker'),
      skills.find(s => s.name === 'Kubernetes'),
      skills.find(s => s.name === 'Git'),
      skills.find(s => s.name === 'Github'),
    ].filter(Boolean),
    'Cloud Platform': [
      skills.find(s => s.name === 'Microsoft Azure'),
    ].filter(Boolean),
  };

  // Get proficiency percentage
  const getProficiencyLevel = (level) => {
    const levels = {
      'Expert': 95,
      'Advanced': 80,
      'Intermediate': 65,
    };
    return levels[level] || 50;
  };

  // Get level color
  const getLevelColor = (level) => {
    const colors = {
      'Expert': 'text-[#FD5108] bg-[#FD5108]/20 border-[#FD5108]/30',
      'Advanced': 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30',
      'Intermediate': 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
    };
    return colors[level] || 'text-gray-400 bg-gray-500/20 border-gray-500/30'
  }

  return <section id='skills' className='relative py-20 pb-8 bg-black overflow-hidden'>
    {/* Animated Background Gradient */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#FD5108]/10 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#FD5108]/10 rounded-full blur-3xl opacity-50" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn delay={100}>
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FD5108]/10 border border-[#FD5108]/30 rounded-full mb-6">
            <Icons.Sparkles className='w-4 h-4 text-[#FD5108]' />
            <span className='text-sm font-medium text-[#FD5108]'>My Expertise</span>
          </div>
          <h2 className='text-4xl lg:text-5xl font-normal text-white mb-4'>Skills & Technologies</h2>
          <p className='text-lg text-white/60 max-w-2xl mx-auto'>
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </div>
      </FadeIn>

      {/* Skill Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {Object.entries(skillCategories).map(([category, categorySkills], categoryIndex) => (
          <FadeIn key={category} delay={categoryIndex * 100}>
            <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#FD5108]/30 transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="w-1 h-8 bg-linear-to-b from-[#FD5108]/30 to-[#FD5108]/10 rounded-full"></div>
                <h3 className='text-xl font-medium text-white'>{category}</h3>
              </div>

              {/* Skill list */}
              <div className="space-y-5">
                {categorySkills.map((skill, skillIndex) => {
                  const IconComponent = Icons[skill.icon] || Icons.Code2
                  const proficiency = getProficiencyLevel(skill.level)

                  return (
                    <div key={skill.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-white/5 rounded-lg">
                            <IconComponent className="w-4 h-4 text-[#FD5108]" />
                          </div>

                          <div>
                            <div className="text-sm font-medium text-white">
                              {skill.name}
                            </div>
                            <div className="text-xs text-white/50">
                              {skill.experience}
                            </div>
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full border ${getLevelColor(skill.level)}`}>
                          {skill.level}
                        </span>
                      </div>

                      <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="absolute top-0 left-0 h-full bg-linear-to-r from-[#FD5108]/10 to-[#FD5108]/80 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${proficiency}%` }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-linear-to-br from-[#FD5108]/0 to-[#FD5108]/5 group-hover:from-[#FD5108]/5 group-hover:to-[#FD5108]/5 rounded-2xl transition-all duration-300 pointer-events-none"></div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
}

export default Skills