import Hero from './components/Hero';
import FeaturedPosts from './components/FeaturedPosts';
import LatestPosts from './components/LatestPosts';
import TagsBar from './components/TagsBar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-shell">
      <Hero />
      <main className="layout-grid">
        <section className="content-area">
          <FeaturedPosts />
          <LatestPosts />
        </section>
        <aside className="sidebar-area">
          <Sidebar />
          <TagsBar />
        </aside>
      </main>
      <Footer />
    </div>
  );
}

export default App;
