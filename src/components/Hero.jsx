import React from "react";
import Icon from "./Icon";
import { CONTACT, CV } from "../data/site";

const base = import.meta.env.BASE_URL;

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden lg:min-h-[min(100svh,58rem)] lg:bg-amber"
    >
      {/* Phone: name and portrait on amber, then the details on white.
          Desktop: one amber field with the portrait at the right edge. */}
      <div className="relative h-[27rem] overflow-hidden bg-amber sm:h-[36rem] lg:static lg:h-0 lg:overflow-visible">
        <picture>
          <source media="(max-width: 1023px)" srcSet={`${base}portrait-small.webp`} />
          <img
            src={`${base}portrait.webp`}
            alt="Raman Oraha, wearing glasses, a navy suit and a tie"
            width="960"
            height="1451"
            fetchPriority="high"
            decoding="async"
            className="portrait-in absolute right-0 top-[8.5rem] h-auto w-[72%] max-w-[20rem] object-cover object-left-top sm:top-44 sm:max-w-[27rem] lg:top-[var(--top)] lg:h-[calc(100%-var(--top))] lg:w-[41vw] lg:max-w-[40rem] lg:[--top:max(5.5rem,calc(min(100svh,58rem)-46rem))]"
          />
        </picture>
      </div>

      <div className="shell relative lg:flex lg:min-h-[min(100svh,58rem)] lg:flex-col lg:justify-center lg:pb-16 lg:pt-28">
        <div className="lg:max-w-[56%]">
          <h1 className="display absolute bottom-[calc(100%+20.5rem)] left-5 whitespace-nowrap text-[min(calc((100vw-2.5rem)/7.2),5.5rem)] sm:bottom-[calc(100%+25.5rem)] sm:left-8 lg:static lg:whitespace-normal lg:text-[clamp(5rem,9.4vw,9.25rem)] lg:leading-[0.9]">
            Raman <span className="lg:block">Oraha</span>
          </h1>

          <div className="py-9 lg:py-0">
            <p className="display text-2xl sm:text-3xl lg:mt-8 lg:text-[2.1rem]">
              Senior Full Stack Developer
            </p>
            <p className="mt-3 max-w-xl text-lg font-medium leading-snug lg:text-xl">
              React, Next.js, React Native/Expo and cloud (AWS, GCP, Azure).
              Based in London, open to remote.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed">
              I&apos;ve spent 7+ years building and shipping websites, web apps
              and cross-platform mobile apps. I&apos;m strongest on the front
              end and comfortable owning the rest of the stack: Node APIs, SQL
              and NoSQL databases and cloud deployment.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#portfolio" className="btn btn-dark">
                See my work
              </a>
              {CV.available ? (
                <a href={CV.href} download={CV.fileName} className="btn btn-line">
                  Download CV
                  <Icon name="download" size={17} />
                </a>
              ) : (
                <a href="#contact" className="btn btn-line">
                  Get in touch
                </a>
              )}
            </div>

            <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 font-medium">
              <span className="w-full sm:w-auto">Open to new roles and projects</span>
              <a className="link" href={`mailto:${CONTACT.email}`}>Email</a>
              <a className="link" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a className="link" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
