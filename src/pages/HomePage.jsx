import { useRef } from 'react';
import useRise from '../hooks/useRise.js';
import LinkBar from '../components/LinkBar.jsx';
import Hero from '../components/Hero.jsx';
import Experience from '../components/Experience.jsx';
import CaseIndex from '../components/CaseIndex.jsx';
import CaseFile from '../components/CaseFile.jsx';
import Resumes from '../components/Resumes.jsx';
import AdsCard from '../components/AdsCard.jsx';
import ModsRow from '../components/ModsRow.jsx';
import Footer from '../components/Footer.jsx';
import { CASES } from '../data/cases.js';

export default function HomePage() {
  const root = useRef(null);
  useRise(root);
  return (
    <div className="wrap" ref={root}>
      <LinkBar />
      <main>
        <Hero />
        <Experience />
        <CaseIndex />
        {CASES.map(c => <CaseFile key={c.id} c={c} />)}
        <Resumes />
        <AdsCard />
        <ModsRow />
      </main>
      <Footer />
    </div>
  );
}
