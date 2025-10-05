import { createBrowserRouter } from 'react-router-dom'
import AppLayout from './shared/AppLayout'
import Home from './views/Home'
import Team from './views/Team'
import Projects from './views/Projects'
import Events from './views/Events'
import Admin from './views/Admin'
import Login from './views/Login'
import Alumni from './views/Alumni'
import Faculty from './views/Faculty'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'team', element: <Team /> },
      { path: 'projects', element: <Projects /> },
      { path: 'events', element: <Events /> },
      { path: 'faculty', element: <Faculty /> },
      { path: 'alumni', element: <Alumni /> },
      { path: 'admin', element: <Admin /> },
      { path: 'login', element: <Login /> },
    ],
  },
])

export default router


