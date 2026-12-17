import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { Jobs } from '@/components/Jobs';
import { PlaybackBar } from '@/components/PlaybackBar';
import { Reel } from '@/components/Reel';
import { Skills } from '@/components/Skills';
import { Work } from '@/components/Work';
import { work } from '@/data/portfolio';

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Reel />
        <About />
        <Jobs />
        <Skills />
        {work.map((section) => (
          <Work key={section.name} {...section} />
        ))}
        <Contact />
      </main>
      <PlaybackBar />
    </>
  );
}
