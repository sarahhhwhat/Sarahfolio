'use client';

import React, { useEffect, useRef } from 'react';

const projects = [
{
  id: 'aqi-voc',
  type: 'Hardware',
  title: 'AQI & VOC Monitoring and Reduction',
  subtitle: 'DIY ESP32 Air Quality Monitor',
  description:
  'A DIY, ESP32-based air quality monitor, used to test how different materials (activated charcoal, moss, zeolite and others) change indoor VOC, CO2 and particulate levels.',
  tags: ['ESP32', 'VOC', 'CO2', 'Particulates'],
  image: '/assets/projects/aqi-voc.png',
  fit: 'object-contain',
  imageAlt: 'AQI and VOC monitoring setup',
  link: 'https://github.com/sarahhhwhat/AQI-VOC-Monitoring-and-Reduction'
},
{
  id: 'flame',
  type: 'NASA Space Apps',
  title: 'Flame in Free Fall',
  subtitle: 'NASA Combustion Experiments',
  description:
  'Explore NASA combustion experiments, ask questions, and see the data gaps.',
  tags: ['NASA', 'Combustion', 'Data Gaps'],
  image: '/assets/projects/flame-in-freefall.png',
  fit: 'object-cover object-center',
  imageAlt: 'Flame in Free Fall dashboard',
  link: 'https://github.com/sarahhhwhat/Flame-in-Freefall'
},
{
  id: 'wind',
  type: 'Research',
  title: 'Wind Corridor Planner',
  subtitle: 'Mumbai Urban Ventilation & Heat Map',
  description:
  'Ward-level map of Mumbai\u2019s urban ventilation and heat. Combines prevailing wind, built-up density and land surface temperature from satellite data to find where airflow is blocked and where corridors or open space help most.',
  tags: ['Satellite Data', 'Urban Heat', 'Mumbai', 'Mapping'],
  image: '/assets/projects/wind-corridor-planner.png',
  fit: 'object-cover object-[30%_50%]',
  imageAlt: 'Wind Corridor Planner map of Mumbai',
  link: 'https://github.com/sarahhhwhat/wind-corridor-planner'
},
{
  id: 'studphysics',
  type: 'Software',
  title: 'StudPhysics',
  subtitle: 'Personal Physics Study PWA',
  description:
  'A personal physics study PWA.',
  tags: ['PWA', 'Physics'],
  image: '/assets/projects/studphysics.png',
  fit: 'object-cover object-top',
  imageAlt: 'StudPhysics app',
  link: 'https://github.com/sarahhhwhat/studphysics'
}];


export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-hidden').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)';
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-24 px-6 bg-dark-bg scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 reveal-hidden" style={{ opacity: 0, transform: 'translateY(40px)' }}>
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary-foreground/40 font-semibold">02 · Work</span>
          <h2 className="font-display font-900 text-section-title text-primary-foreground mt-2">
            Research &amp; <span className="italic text-primary">Projects.</span>
          </h2>
          <p className="text-[#F3E3C3] text-base mt-3 max-w-xl">
            From ESP32 sensors to NASA data and city-scale maps — here's what I've built.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) =>
          <div
            key={project.id}
            className="reveal-hidden"
            style={{ opacity: 0, transform: 'translateY(40px)' }}>
            <ProjectCard project={project} />
          </div>
          )}
        </div>

        {/* GitHub CTA */}
        <div className="mt-12 text-center reveal-hidden" style={{ opacity: 0, transform: 'translateY(40px)' }}>
          <a
            href="https://github.com/sarahhhwhat"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 glass-dark border border-dark-border px-8 py-4 rounded-full text-primary-foreground text-sm font-semibold uppercase tracking-widest hover:border-primary transition-all magnetic-btn">
            
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            View All on GitHub · @sarahhhwhat
          </a>
        </div>
      </div>
    </section>);

}

function ProjectCard({ project }: {project: typeof projects[0];}) {
  return (
    <div className="group relative rounded-3xl overflow-hidden shadow-editorial card-hover h-full min-h-[280px] flex flex-col bg-dark-surface border border-dark-border">
      {/* Image */}
      <div className="relative h-56 overflow-hidden flex-shrink-0 bg-gradient-to-br from-[#3A1620] via-[#2A0F16] to-[#1A0A0D]">
        {project.image ?
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.image}
          alt={project.imageAlt}
          className={`absolute inset-0 w-full h-full ${project.fit} group-hover:scale-105 transition-transform duration-700`} /> :
        null}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/80 via-transparent to-transparent" />

        {/* Type badge */}
        <div className="absolute top-4 left-4">
          <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#E8B04B] text-[#1A0A0D]">
            {project.type}
          </span>
        </div>

        {/* Link icon */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 right-4 w-8 h-8 glass-dark rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label={`View ${project.title} on GitHub`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" x2="21" y1="14" y2="3" />
          </svg>
        </a>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-display font-700 text-xl leading-tight mb-1 text-[#FAF5EE]">
          {project.title}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-wider mb-3 text-[#E8B04B]">
          {project.subtitle}
        </p>
        <p className="text-sm leading-relaxed mb-4 flex-grow text-[#F3E3C3]">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) =>
          <span
            key={tag}
            className="text-[10px] font-semibold px-2.5 py-1 rounded-full border border-[#E8B04B]/60 text-[#FFD98A]">
              {tag}
            </span>
          )}
        </div>
      </div>
    </div>);

}
