import LinkBar from '../components/LinkBar.jsx';
import Hero from '../components/Hero.jsx';
import CaseIndex from '../components/CaseIndex.jsx';
import CaseFile from '../components/CaseFile.jsx';
import Resumes from '../components/Resumes.jsx';
import ToolCards from '../components/ToolCards.jsx';
import AdsCard from '../components/AdsCard.jsx';
import ModsRow from '../components/ModsRow.jsx';
import Footer from '../components/Footer.jsx';
import { CASES } from '../data/cases.js';

export default function HomePage() {
  return (
    <div className="wrap">
      <LinkBar />
      <main>
        <Hero />
        <CaseIndex />
        {CASES.map(c => <CaseFile key={c.id} c={c} />)}
        <Resumes />
        <ToolCards />
        <AdsCard />
        <ModsRow />
      </main>
      <Footer />
    </div>
  );
}
