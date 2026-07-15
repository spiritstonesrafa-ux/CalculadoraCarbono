import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Calculator } from './components/Calculator';
import { Results } from './components/Results';
import { About, History, HowItWorks } from './components/ContentSections';
import { useHistory } from './hooks/useHistory';
import { calculateTrip } from './utils/calculations';
import type { TripInput, TripResult } from './types';

export default function App() {
  const [dark, setDark] = useState(
    () => typeof window !== 'undefined' && localStorage.getItem('ecotrip-theme') === 'dark',
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TripResult | null>(null);
  const history = useHistory();

  useEffect(() => {
    document.title = 'EcoTrip';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('ecotrip-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const calculate = (input: TripInput) => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      const nextResult = calculateTrip(input);
      setResult(nextResult);
      history.save(nextResult);
      setLoading(false);
      setTimeout(() => document.querySelector('#resultado')?.scrollIntoView({ behavior: 'smooth' }), 50);
    }, 650);
  };

  const select = (transport: string) => {
    document.querySelector('#calculadora')?.scrollIntoView({ behavior: 'smooth' });
    alert(`Selecione “${transport}” no formulário para recalcular.`);
  };

  return (
    <>
      <Header dark={dark} toggle={() => setDark(!dark)} />
      <main>
        <Hero />
        <Calculator onCalculate={calculate} loading={loading} />
        {result && <Results result={result} onSelect={select} />}
        <HowItWorks />
        <History
          items={history.items}
          onRemove={history.remove}
          onClear={history.clear}
          onOpen={(item) => {
            setResult(item);
            setTimeout(() => document.querySelector('#resultado')?.scrollIntoView({ behavior: 'smooth' }), 20);
          }}
        />
        <About />
      </main>
      <footer>
        <div className="wrap">
          <a className="brand" href="#top"><span><Leaf size={18} /></span>EcoTrip</a>
          <p>Feito para inspirar viagens mais conscientes.</p>
          <small>© 2026 EcoTrip · MIT · React + TypeScript</small>
        </div>
      </footer>
    </>
  );
}
