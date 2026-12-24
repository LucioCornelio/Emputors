import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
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
import ShowMatches from './pages/showmatches/ShowMatches';
import ShowMatchPage from './pages/showmatches/ShowMatchPage';
import { EmputorsTournaments, ClanParticipations, HallOfFame } from './pages/showmatches/TournamentPages';
import TournamentPage from './pages/tournaments/TournamentPage';
import MatchPage from './pages/tournaments/MatchPage';

// F5 keeps the scroll position (see scrollMemory.js); needs the router, so it lives inside it
const ScrollMemory = () => { useScrollMemory(); return null; };

// 1. Clan Wars VII import
import ClanWarsVII from './pages/ClanWarsVII'; 
import Roster from './pages/clan/Roster';
import About from './pages/clan/About';
import PlayerPage from './pages/clan/PlayerPage';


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
          <Route path="/tournaments/master-of-puppets" element={<CurrentEvent />} />
          <Route path="/tournaments/current" element={<Navigate to="/tournaments/master-of-puppets" replace />} />
          <Route path="/tournaments/internal" element={<EmputorsTournaments />} />
          <Route path="/tournaments/cups" element={<Navigate to="/tournaments/internal" replace />} />
          <Route path="/tournaments/participations" element={<ClanParticipations />} />
          <Route path="/tournaments/past-events" element={<Navigate to="/tournaments/participations" replace />} />
          <Route path="/tournaments/hall-of-fame" element={<HallOfFame />} />
          <Route path="/tournaments/:tournamentId" element={<TournamentPage />} />
          <Route path="/tournaments/:tournamentId/:matchId" element={<MatchPage />} />

          {/* Show matches (register in content/showmatches.js) */}
          <Route path="/show-matches" element={<ShowMatches />} />
          <Route path="/show-matches/:matchId" element={<ShowMatchPage />} />
          
          {/* Clan routes */}
          <Route path="/clan/roster" element={<Roster />} />
          <Route path="/clan/roster/:playerId" element={<PlayerPage />} />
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