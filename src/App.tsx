import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TimelineProvider } from './context/TimelineContext';
import { Navbar, Footer } from './components';
import { Home, FriendDetail, Timeline, Stats, NotFound } from './pages';

function App() {
  return (
    <TimelineProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-base-100 text-base-content">
          <Navbar />
          
          <main className="flex-grow bg-base-50">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/friend/:id" element={<FriendDetail />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/stats" element={<Stats />} />
              <Route path="*" element={<NotFound />} />
              <Route path="/404" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </TimelineProvider>
  );
}

export default App;
