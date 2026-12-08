import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Speaking from './components/Speaking';
import Certificates from './components/Certificates';
import Showcase from './components/Showcase';
import Contributions from './components/Contributions';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Acknowledgments from './components/Acknowledgments';
import { useLanguage } from './contexts/LanguageContext';
import { translations } from './data/translations';

function App() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Speaking />
        <Projects />
        <Certificates />
        <Showcase />
        <Contributions />
        <Contact />
        <Acknowledgments />
      </main>
      <footer className="border-t border-rule">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8">
          <p className="font-mono text-xs text-ink-mute">{t.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
