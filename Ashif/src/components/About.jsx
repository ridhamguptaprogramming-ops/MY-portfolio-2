import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Highlighter } from "@/components/ui/highlighter";

export default function About({ scrollContainerRef }) {
  return (
    <section id="about" className="w-full min-h-screen bg-white text-black p-8 sm:p-16 md:p-24 flex items-center justify-center">
      <div className="max-w-4xl text-center">
        <div className="mb-12 flex justify-center">
                    <h2 className="text-5xl font-bold font-pixel underline-wavy-yellow inline-block">
                        <Highlighter action="underline" color="#FFD700">
                            About Me 😊
                        </Highlighter>
                    </h2>
        </div>  
        <ScrollReveal
          scrollContainerRef={scrollContainerRef}
          baseOpacity={0}
          enableBlur={true}
          baseRotation={1.2}
          blurStrength={10}
          containerClassName="my-12"
          textClassName="font-sans text-base sm:text-lg md:text-xl"
        >
         I am a B.Tech Computer Science Engineering student passionate about UI/UX design, frontend development, and backend engineering. I enjoy transforming ideas into intuitive, visually appealing, and user-friendly digital experiences. I have hands-on experience with JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, Python, MongoDB, PostgreSQL, Supabase, and Firebase. My expertise includes responsive web design, interactive interfaces, REST APIs, database management, and full-stack application development. Through projects like Draftly, AURAYAN, and MyBookShow, I combine creativity with technical problem-solving to build meaningful digital products. I am continuously improving my skills in UI/UX design, data structures, algorithms, and system design. My goal is to become a versatile software engineer and UI/UX designer who creates innovative, accessible, and scalable digital solutions that make a real-world impact.
        </ScrollReveal>
      </div>
    </section>
  );
}
