import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ForumProvider } from './state/ForumProvider';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { ThreadPage } from './pages/ThreadPage';
import { SavedPage } from './pages/SavedPage';
import { GaragePage } from './pages/GaragePage';
import { NotFoundPage } from './pages/NotFoundPage';

/** Routes from spec section 2.4, inside the responsive AppShell. */
export default function App() {
  return (
    <BrowserRouter>
      <ForumProvider>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/g/:generationId" element={<HomePage />} />
            <Route path="/g/:generationId/:categoryId" element={<HomePage />} />
            <Route path="/c/:categoryId" element={<HomePage />} />
            <Route path="/t/:threadId" element={<ThreadPage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="/garage" element={<GaragePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ForumProvider>
    </BrowserRouter>
  );
}
