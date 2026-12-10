import { BrowserRouter, Route, Routes } from 'react-router';
import ComingSoonPage from './pages/ComingSoonPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        {/* These pages are built in later issues */}
        <Route path="/" element={<ComingSoonPage title="All items" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
