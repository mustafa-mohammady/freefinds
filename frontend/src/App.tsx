import { BrowserRouter, Route, Routes } from 'react-router';
import ComingSoonPage from './pages/ComingSoonPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        {/* These pages are built in later issues */}
        <Route path="/" element={<ComingSoonPage title="All items" />} />
        <Route path="/signup" element={<ComingSoonPage title="Sign up" />} />
        <Route path="/forgot-password" element={<ComingSoonPage title="Forgot password" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
