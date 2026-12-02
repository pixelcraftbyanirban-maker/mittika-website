import React from 'react';
import { BrandLogo } from './components/04-content/BrandLogo';

const experiences = [
  {
    number: '01',
    eyebrow: 'AN IMMERSIVE STORY',
    title: 'Cinematic Experience',
    description:
      'Step through the indigo door. Follow the thread from hand to textile, from textile to form, and into the collection.',
    action: 'Begin the Journey',
    href: '/cinematic',
    image: '/assets/architecture/entrance-sanctuary.png',
    imageAlt: '',
    imagePosition: 'object-center',
    className: 'experience-panel-cinematic',
  },
  {
    number: '02',
    eyebrow: 'THE MITTKĀ WEBSITE',
    title: 'Classic Experience',
    description:
      'Explore the collection, discover the craft behind each piece, and move through the original MITTKĀ website.',
    action: 'Explore the Website',
    href: '/classic',
    image: '/assets/models/indigo-woven-dress.png',
    imageAlt: '',
    imagePosition: 'object-center',
    className: 'experience-panel-classic',
  },
];

export const ExperienceSelectionScreen: React.FC = () => (
  <div className="min-h-[100dvh] bg-[#E3DDD5] text-[#2C241E]">
    <a
      href="#experience-choices"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#FAFAFA] focus:px-4 focus:py-3 focus:text-[#2C241E] focus:outline focus:outline-2 focus:outline-[#993333]"
    >
      Skip to experience choices
    </a>

    <header className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-5 sm:px-8 sm:py-7 lg:px-12">
      <BrandLogo className="h-8 w-auto sm:h-10" />
      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#2C241E]/70 sm:text-[10px] sm:tracking-[0.24em]">
        MODERN DRESSES · TRADITIONAL THREAD
      </span>
    </header>

    <main id="experience-choices" className="mx-auto w-full max-w-[1600px] px-5 pb-10 sm:px-8 sm:pb-14 lg:px-12 lg:pb-16">
      <section aria-labelledby="selection-title" className="pb-7 pt-5 sm:pb-10 sm:pt-8 lg:pb-12">
        <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#993333] sm:mb-4 sm:text-xs">
          TWO WAYS INTO MITTKĀ
        </p>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(220px,0.48fr)] lg:items-end lg:gap-12">
          <h1 id="selection-title" className="max-w-4xl font-serif text-4xl font-medium leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl xl:text-[88px]">
            Tradition, <em className="font-normal text-[#993333]">entered</em> your way.
          </h1>
          <p className="max-w-md text-sm leading-6 text-[#2C241E]/80 sm:text-base sm:leading-7 lg:justify-self-end">
            Modern-day dresses made with traditional thread. Choose a cinematic passage through the craft, or explore the website directly.
          </p>
        </div>
      </section>

      <section aria-label="Choose your MITTKĀ experience" className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-6">
        {experiences.map((experience) => (
          <a
            key={experience.href}
            href={experience.href}
            className={`experience-panel group relative isolate flex min-h-[420px] overflow-hidden border border-[#2C241E]/15 bg-[#CAB29A] sm:min-h-[500px] lg:min-h-[min(62vh,700px)] ${experience.className}`}
            aria-label={`${experience.title}: ${experience.action}`}
          >
            <img
              src={experience.image}
              alt={experience.imageAlt}
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className={`absolute inset-0 -z-20 h-full w-full object-cover ${experience.imagePosition} transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.035]`}
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1C2A39]/90 via-[#1C2A39]/22 to-[#1C2A39]/5 transition-opacity duration-500 group-hover:from-[#1C2A39]/95 motion-reduce:transition-none" />
            <div className="flex w-full flex-col justify-between p-5 text-[#FAFAFA] sm:p-7 lg:p-8 xl:p-10">
              <div className="flex items-center justify-between gap-3">
                <span className="bg-[#1C2A39]/90 px-2.5 py-2 font-mono text-[10px] font-bold tracking-[0.2em] text-[#FAFAFA] sm:px-3 sm:text-xs">
                  {experience.eyebrow}
                </span>
                <span className="bg-[#1C2A39]/90 px-2.5 py-2 font-mono text-xs text-[#FAFAFA]" aria-hidden="true">{experience.number} / 02</span>
              </div>
              <div className="max-w-xl">
                <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                  {experience.title}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-6 text-[#FAFAFA]/90 sm:mt-4 sm:text-base sm:leading-7">
                  {experience.description}
                </p>
                <span className="mt-6 inline-flex min-h-12 items-center gap-6 border border-[#FAFAFA]/80 bg-[#FAFAFA] px-5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#2C241E] transition-colors group-hover:border-[#993333] group-hover:bg-[#993333] group-hover:text-[#FAFAFA] motion-reduce:transition-none sm:mt-8 sm:px-6 sm:text-xs">
                  {experience.action}
                  <span aria-hidden="true" className="text-base transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                </span>
              </div>
            </div>
          </a>
        ))}
      </section>

      <footer className="flex flex-col gap-2 border-t border-[#2C241E]/20 pt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#2C241E]/70 sm:text-[10px]">
          MADE IN TRADITION · WORN INTO TOMORROW
        </p>
        <p className="text-xs text-[#2C241E]/65">MITTKĀ · Modern dresses, traditional thread</p>
      </footer>
    </main>
  </div>
);
