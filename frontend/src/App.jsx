import { createBrowserRouter, RouterProvider } from 'react-router';
import Index from './pages/Index.jsx';
import QuizMenu from './pages/QuizMenu.jsx';
import Profil from './pages/Profil.jsx';
import LeaderBoard from './pages/Leaderboard.jsx';
import Admin from './pages/Admin.jsx';
import NotFound from './pages/NotFound.jsx';

const router = createBrowserRouter([
  { path: '/', element: <Index /> },
  { path: '/quiz', element: <QuizMenu /> },
  { path: '/profil', element: <Profil /> },
  { path: '/leaderboard', element: <LeaderBoard /> },
  { path: '/admin', element: <Admin /> },
  { path: '*', element: <NotFound /> },
])

export default function App() {
  return <RouterProvider router={router} />
}