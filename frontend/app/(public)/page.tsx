import { Projects } from '@/components/sections/projects';
import { Showreel } from '@/components/sections/showreel';
import { Contact } from '@/components/sections/contact';
import { PhotosSection } from '@/components/common/photo-section';
import { About } from '@/components/sections/about';
// import { Hero } from '@/components/sections/hero';
import { Hero } from '@/components/sections/hero/Hero';
import { Services } from '@/components/sections/services';
// import { CinematicReveal } from '@/components/sections/hero/CinematicReveal';
export const metadata = {
  title: 'Cinematographer | Visual Storyteller',
  description:
    'Premium cinematography services for commercials, music videos, films, and brand content. Crafting emotional visual narratives.',
  openGraph: {
    title: 'Cinematographer | Visual Storyteller',
    description: 'Premium cinematography and visual storytelling services.',
    type: 'website',
  },
};

export default function Home() {
  return (
      <div className="bg-background text-foreground overflow-x-hidden">
        {/* <Hero/> */}
    {/* <CinematicReveal /> */}
        <About />
        <Showreel />
        <Projects />
        <Services /> 
        <PhotosSection/>
        {/* 
        <Clients />
        <Equipment /> 
        <Awards />
        <BTSGallery />
        <Testimonials />
        */}
        <Contact />
      </div>

  );
}
