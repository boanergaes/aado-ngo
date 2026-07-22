import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { OurStoryPage } from '@/pages/OurStoryPage'
import { StrategicObjectivesPage } from '@/pages/StrategicObjectivesPage'
import { ProgramsPage } from '@/pages/ProgramsPage'
import { WhereWeWorkPage } from '@/pages/WhereWeWorkPage'
import { ImpactPage } from '@/pages/ImpactPage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { NewsEventsPage } from '@/pages/NewsEventsPage'
import { PublicationsPage } from '@/pages/PublicationsPage'
import { PartnersPage } from '@/pages/PartnersPage'
import { CareersPage } from '@/pages/CareersPage'
import { MediaGalleryPage } from '@/pages/MediaGalleryPage'
import { GetInvolvedPage } from '@/pages/GetInvolvedPage'
import { ContactPage } from '@/pages/ContactPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'our-story', element: <OurStoryPage /> },
      { path: 'strategic-objectives', element: <StrategicObjectivesPage /> },
      { path: 'programs', element: <ProgramsPage /> },
      { path: 'where-we-work', element: <WhereWeWorkPage /> },
      { path: 'impact', element: <ImpactPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'news-events', element: <NewsEventsPage /> },
      { path: 'publications', element: <PublicationsPage /> },
      { path: 'partners', element: <PartnersPage /> },
      { path: 'careers', element: <CareersPage /> },
      { path: 'media-gallery', element: <MediaGalleryPage /> },
      { path: 'get-involved', element: <GetInvolvedPage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
