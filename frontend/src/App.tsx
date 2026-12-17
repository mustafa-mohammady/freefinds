import { BrowserRouter, Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout';
import MessageProvider from './components/messages/MessageProvider';
import AddItemPage from './pages/AddItemPage';
import AllItemsPage from './pages/AllItemsPage';
import ComingSoonPage from './pages/ComingSoonPage';
import EditItemPage from './pages/EditItemPage';
import ItemDetailsPage from './pages/ItemDetailsPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import LoginPage from './pages/LoginPage';
import MyItemsPage from './pages/MyItemsPage';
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
            <Route path="/" element={<AllItemsPage />} />
            <Route path="/add" element={<AddItemPage />} />
            <Route path="/items/:id" element={<ItemDetailsPage />} />
            <Route path="/my-items" element={<MyItemsPage />} />
            <Route path="/my-items/:id/edit" element={<EditItemPage />} />
            <Route path="/profile" element={<ComingSoonPage title="Profile" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MessageProvider>
  );
}

export default App;
