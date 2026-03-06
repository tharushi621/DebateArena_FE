import { useState } from 'react';
import LoadingScreen from './components/screens/LoadingScreen';
import HomeScreen    from './components/screens/HomeScreen';
import ArenaScreen   from './components/screens/ArenaScreen';

const DEFAULT_CONFIG = {
  topic:      'AI will replace human creativity entirely',
  side:       'proposition',
  difficulty: 'ranked',
};

export default function App() {
  const [screen, setScreen] = useState('loading');
  const [config, setConfig] = useState(null);

  return (
    <>
      {screen === 'loading' && (
        <LoadingScreen onDone={() => setScreen('home')} />
      )}
      {screen === 'home' && (
        <HomeScreen onStart={(cfg) => { setConfig(cfg); setScreen('arena'); }} />
      )}
      {screen === 'arena' && (
        <ArenaScreen config={config ?? DEFAULT_CONFIG} />
      )}
    </>
  );
}