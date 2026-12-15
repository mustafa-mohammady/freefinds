import { BrowserRouter, Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout';
import MessageProvider from './components/messages/MessageProvider';
import AddItemPage from './pages/AddItemPage';
import ComingSoonPage from './pages/ComingSoonPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

function App() {
  return (
    <MessageProvider>
      <BrowserRouter>
        <Routes>
          {/* Pages without the app layout */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Pages with sidebar, header and bottom bar (built in later issues) */}
          <Route element={<AppLayout />}>
            <Route
              path="/"
              element={
                <ComingSoonPage
                  title="Free items"
                  subtitle="Shared by people near you · newest first"
                />
              }
            />
            <Route path="/add" element={<AddItemPage />} />
            <Route path="/my-items" element={<ComingSoonPage title="My items" />} />
            <Route path="/profile" element={<ComingSoonPage title="Profile" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MessageProvider>
  );
}

export default App;
