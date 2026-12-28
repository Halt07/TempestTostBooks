import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Layout } from './components/Layout';
import { pageInfo } from './pageInfo';
import { About } from './pages/About';
import { AuthorPage, BookPage } from './pages/Details';
import { Home } from './pages/Home';
import { AuthorList, BookList, CollectionPage, FeaturedList, NewReleases, SeriesList, SeriesPage, StandaloneList } from './pages/Lists';
import { NotFound, Privacy } from './pages/Simple';
import { useSlideIn } from './useSlideIn';
import { useSwirl } from './useSwirl';

export function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = pageInfo(pathname).title;
    window.scrollTo(0, 0);
  }, [pathname]);
  useSlideIn(pathname); // after the scroll above, so it knows what's on screen
  useSwirl(pathname);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/authors" element={<AuthorList />} />
        <Route path="/authors/:slug" element={<AuthorPage />} />
        <Route path="/new-releases" element={<NewReleases />} />
        <Route path="/featured" element={<FeaturedList />} />
        <Route path="/books" element={<BookList />} />
        <Route path="/books/:slug" element={<BookPage />} />
        <Route path="/collections/:slug" element={<CollectionPage />} />
        <Route path="/series" element={<SeriesList />} />
        <Route path="/series/standalone" element={<StandaloneList />} />
        <Route path="/series/:slug" element={<SeriesPage />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
