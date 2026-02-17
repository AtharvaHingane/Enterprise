import './App.css';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Dock from './Components/Dock';
import { VscHome, VscArchive, VscAccount, VscSettingsGear } from 'react-icons/vsc';
import LightPillar from './Components/LightPillar';

import Home from './Pages/home';
import About from './Pages/about';
import Services from './Pages/services';
import Contact from './Pages/contact';

function App() {
  const navigate = useNavigate();

  const items = [
    { icon: <VscHome size={18} />, label: 'Home', onClick: () => navigate('/') },
    { icon: <VscArchive size={18} />, label: 'About', onClick: () => navigate('/about') },
    { icon: <VscAccount size={18} />, label: 'Services', onClick: () => navigate('/services') },
    { icon: <VscSettingsGear size={18} />, label: 'Contact', onClick: () => navigate('/contact') },
  ];

  return (
    <div className="App" style={{
      position: 'relative',
      width: '100vw',
      height: '100dvh',
      overflowY: 'auto',
      overflowX: 'hidden',
      backgroundColor: '#000'
    }}>
      {/* Background Layer - PERSISTENT */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none'
      }}>
        <LightPillar
          topColor="#5227FF"
          bottomColor="#FF9FFC"
          intensity={1}
          rotationSpeed={0.3}
          glowAmount={0.002}
          pillarWidth={3}
          pillarHeight={0.4}
          noiseIntensity={0.5}
          pillarRotation={25}
          interactive={false}
          mixBlendMode="screen"
          quality="high"
        />
      </div>

      {/* Content Layer with Routes */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100%',
        display: 'flex',
        alignItems: 'center', // This might need adjustment for long content
        justifyContent: 'center',
        flexDirection: 'column'
      }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      {/* UI Layer - PERSISTENT */}
      <Dock
        items={items}
        panelHeight={50}
        baseItemSize={40}
        magnification={60}
      />
    </div>
  );
}

export default App;
