import { useState, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { ResultsList } from './components/ResultsList';
import { FileUpload } from './components/FileUpload';
import { searchProducts, type SearchResult } from './services';
import { Hammer, UploadCloud, Search as SearchIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [activeTab, setActiveTab] = useState<'search' | 'upload'>('search');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback(async (query: string, providerFilter?: string, sortBy?: string) => {
    if (!query && !providerFilter) {
      setResults([]);
      return;
    }
    setIsSearching(true);
    const data = await searchProducts(query, providerFilter, sortBy);
    setResults(data);
    setIsSearching(false);
  }, []);

  return (
    <div className="app-container">
      <header className="main-header">
        <div className="header-content">
          <div className="logo">
            <Hammer size={28} className="logo-icon" />
            <h1>Buscador de Productos</h1>
          </div>
          <span className="demo-badge">DEMO</span>
        </div>
      </header>

      <main className="content">
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            <SearchIcon size={18} />
            <span>Buscador</span>
          </button>
          <button
            className={`tab ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            <UploadCloud size={18} />
            <span>Actualizar listas</span>
          </button>
        </div>

        <div className="tab-content">
          <AnimatePresence mode="wait">
            {activeTab === 'search' ? (
              <motion.div
                key="search"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="pane"
              >
                <SearchBar onSearch={handleSearch} />
                {isSearching ? (
                  <div className="loading-state">Buscando productos...</div>
                ) : (
                  <ResultsList products={results} />
                )}
              </motion.div>
            ) : (
              <motion.div
                key="upload"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="pane"
              >
                <FileUpload />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <style>{`
        .app-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .main-header {
          position: sticky;
          top: 0;
          z-index: 100;
          padding: 1rem;
          border-bottom: 2px solid var(--black);
          background: var(--white);
        }
        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .logo-icon {
          color: var(--coral);
        }
        .logo h1 {
          font-family: 'Montserrat', sans-serif;
          font-weight: 900;
          text-transform: uppercase;
          font-size: 1.5rem;
          color: var(--black);
          letter-spacing: -0.05em;
        }
        .demo-badge {
          background: var(--coral);
          color: var(--white);
          padding: 0.25rem 0.75rem;
          font-family: 'Montserrat', sans-serif;
          font-weight: 900;
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          border: 2px solid var(--black);
        }
        .content {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding-bottom: 2rem;
          background-color: var(--ivory);
          min-height: calc(100vh - 70px);
        }
        .tabs {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          padding: 2.5rem 1rem 1.5rem;
        }
        .tab {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.8rem 1.5rem;
          background: transparent;
          color: var(--coral);
          border: 2px solid var(--coral);
          font-weight: 800;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .tab:hover {
          background: rgba(192, 68, 60, 0.1);
        }
        .tab.active {
          background: var(--coral);
          color: var(--white);
          border-color: var(--coral);
        }
        .tab-content {
          flex: 1;
          overflow: hidden;
        }
        .pane {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        .loading-state {
          padding: 3rem;
          color: var(--text-secondary);
          font-style: italic;
        }
        .empty-state {
          padding: 6rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          color: var(--text-secondary);
          text-align: center;
          max-width: 400px;
          margin: 0 auto;
        }
        .empty-icon {
          opacity: 0.15;
          color: var(--primary);
        }
        .empty-state p {
            font-size: 1.1rem;
            line-height: 1.5;
        }
      `}</style>
    </div>
  );
}

export default App;
