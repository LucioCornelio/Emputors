import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Leat11Draft from './pages/Leat11Draft';
import AdvancedSearch from './pages/AdvancedSearch';
import BuildOrders from './pages/BuildOrders';
import BuildOrderDetail from './pages/BuildOrderDetail';
import Home from './pages/Home';
import BuildOrderCreator from './pages/admin/BuildOrderCreator';
import DraftPlanCreator from './pages/admin/DraftPlanCreator';
import CurrentEvent from './pages/CurrentEvent'; 
import GuidePage from './pages/academy/GuidePage';
import { useScrollMemory } from './scrollMemory';
import Showmatch from './pages/stream/Showmatch';
import ShowmatchControl from './pages/stream/ShowmatchControl';

// F5 keeps the scroll position (see scrollMemory.js); needs the router, so it lives inside it
const ScrollMemory = () => { useScrollMemory(); return null; };

// 1. Clan Wars VII import
import ClanWarsVII from './pages/ClanWarsVII'; 

const PastEvents = () => <div style={{ padding: '3rem', color: '#fff', textAlign: 'center' }}><h2>📚 Past Events</h2><p>Tournament archive in development...</p></div>;
const HallOfFame = () => <div style={{ padding: '3rem', color: '#fff', textAlign: 'center' }}><h2>🏅 Hall of Fame</h2><p>Hall of Fame in development...</p></div>;
const Roster = () => <div style={{ padding: '3rem', color: '#fff', textAlign: 'center' }}><h2>⚔️ Clan Roster</h2><p>Member list in development...</p></div>;
const About = () => <div style={{ padding: '3rem', color: '#fff', textAlign: 'center' }}><h2>🛡️ About</h2><p>Philosophy and Rules...</p></div>;

// Stream overlays (/stream/...) render alone: no navbar, transparent background for Streamlabs
function StreamOrSite({ children }) {
  const { pathname } = useLocation();
  if (pathname.startsWith('/stream/')) {
    return (
      <Routes>
        <Route path="/stream/showmatch/control" element={<ShowmatchControl />} />
        <Route path="/stream/showmatch/:scene" element={<Showmatch />} />
      </Routes>
    );
  }
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollMemory />
      <StreamOrSite>
      <div style={{ minHeight: '100vh', backgroundColor: '#161920', fontFamily: 'Segoe UI, sans-serif' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Tools routes */}
          <Route path="/tools/advanced-search" element={<AdvancedSearch />} />
          <Route path="/tools/clan-wars-vii" element={<ClanWarsVII />} />
          <Route path="/tools/leat11" element={<Leat11Draft />} />
          
          {/* Academy routes */}
          <Route path="/academy/build-orders" element={<BuildOrders />} />
          <Route path="/academy/build-orders/:buildId" element={<BuildOrderDetail />} />
          <Route path="/academy/guides/:guideId" element={<GuidePage />} />
          
          {/* Tournament routes */}
          <Route path="/tournaments/current" element={<CurrentEvent />} />
          <Route path="/tournaments/past-events" element={<PastEvents />} />
          <Route path="/tournaments/hall-of-fame" element={<HallOfFame />} />
          
          {/* Clan routes */}
          <Route path="/clan/roster" element={<Roster />} />
          <Route path="/clan/about" element={<About />} />
          <Route path="/admin/creator" element={<BuildOrderCreator />} />
          <Route path="/admin/draft-plan-creator" element={<DraftPlanCreator />} />
        </Routes>
      </div>
      </StreamOrSite>
    </BrowserRouter>
  );
}

export default App;