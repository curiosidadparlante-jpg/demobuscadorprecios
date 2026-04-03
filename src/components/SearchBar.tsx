import React, { useState, useEffect } from 'react';
import { X, Filter, ArrowUpDown, Loader2, Save } from 'lucide-react';
import { getProviderNames, updateLocalPrices } from '../services';

interface SearchBarProps {
  onSearch: (query: string, providerFilter?: string, sortBy?: string) => void;
  syncVersion?: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, syncVersion }) => {
  const [query, setQuery] = useState('');
  const [providerNames, setProviderNames] = useState<string[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<string | undefined>();
  const [sortBy, setSortBy] = useState<string>('orden_asc');
  
  const [multiplier, setMultiplier] = useState<string>('30');
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  useEffect(() => {
    const savedMultiplier = localStorage.getItem('precioMultiplier');
    if (savedMultiplier) {
      setMultiplier(savedMultiplier);
    }
  }, []);

  useEffect(() => {
    setProviderNames(getProviderNames());
  }, [syncVersion]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query, selectedProvider, sortBy || undefined);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, selectedProvider, sortBy, onSearch]);

  const handleSaveMultiplier = async () => {
    setActionLoading(true);
    setError(null);
    setSavedMessage(null);
    
    try {
      localStorage.setItem('precioMultiplier', multiplier);
      await updateLocalPrices(multiplier);

      setSavedMessage('¡Guardado!');
      
      // Refresh results with new prices
      onSearch(query, selectedProvider, sortBy || undefined);

      setTimeout(() => setSavedMessage(null), 3000);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error al actualizar múltiplo.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="search-container">
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Buscar producto o código..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />

        <div className="filter-divider"></div>

        <div className="provider-filter">
          <Filter size={16} className="filter-icon" />
          <select
            className="filter-select"
            value={selectedProvider || ''}
            onChange={(e) => setSelectedProvider(e.target.value || undefined)}
          >
            <option value="">Todos los proveedores</option>
            {providerNames.map(name => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>

        {query && (
          <button onClick={() => setQuery('')} className="clear-button" title="Borrar búsqueda">
            <X size={18} />
          </button>
        )}
      </div>

      <div className="advanced-filters">
        <div className="multiplier-sleek-container">
          <div className="multiplier-sleek-ui" style={{ margin: 0, padding: '0.25rem 0.5rem' }}>
            <label htmlFor="multiplier" className="multiplier-sleek-label" style={{ fontSize: '0.75rem' }}>Múltiplo</label>
            
            <input 
              type="range"
              className="multiplier-sleek-slider"
              min="0"
              max="200"
              step="1"
              value={multiplier}
              onChange={(e) => setMultiplier(e.target.value)}
              disabled={actionLoading}
              style={{ width: '80px' }}
            />
            
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input
                id="multiplier"
                className="multiplier-sleek-input"
                type="number"
                value={multiplier}
                onChange={(e) => setMultiplier(e.target.value)}
                min="0"
                step="0.1"
                disabled={actionLoading}
                style={{ width: '40px', fontSize: '0.85rem' }}
              />
              <span style={{ fontWeight: 700, marginLeft: '2px', fontSize: '0.85rem' }}>%</span>
            </div>

            <button 
              className="multiplier-sleek-sync-btn"
              onClick={handleSaveMultiplier}
              disabled={actionLoading}
              style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
            >
              {actionLoading ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />} 
              {actionLoading ? '...' : 'Aplicar'}
            </button>
          </div>
          {error && <span className="error-message" style={{ fontSize: '0.75rem', color: 'var(--coral)', position: 'absolute' }}>{error}</span>}
          {savedMessage && <span className="text-success" style={{ fontSize: '0.75rem', position: 'absolute' }}>{savedMessage}</span>}
        </div>

        <div className="sort-filter">
          <ArrowUpDown size={14} className="sort-icon" />
          <span className="sort-label">Ordenar:</span>
          <select
            className="filter-select small"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="orden_asc">Orden Original</option>
            <option value="precio_asc">Menor Precio</option>
            <option value="precio_desc">Mayor Precio</option>
            <option value="nombre_asc">Nombre (A - Z)</option>
            <option value="nombre_desc">Nombre (Z - A)</option>
            <option value="codigo_asc">Código (A - Z)</option>
          </select>
        </div>
      </div>



      <style>{`
        .search-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .search-wrapper {
          display: flex;
          align-items: center;
          padding: 1rem 1.5rem;
          gap: 1rem;
          background: var(--white);
          border: 2px solid var(--black);
          transition: all 0.2s;
        }
        .search-wrapper:focus-within {
          border-color: var(--coral);
        }
        .search-icon {
          color: var(--black);
          flex-shrink: 0;
        }
        .search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-size: 1.25rem;
          font-weight: 800;
          min-width: 0;
          font-family: 'Montserrat', sans-serif;
          letter-spacing: -0.02em;
        }
        .search-input::placeholder {
          color: var(--text-secondary);
          font-weight: 400;
        }
        .filter-divider {
          width: 2px;
          height: 20px;
          background: var(--black);
          opacity: 0.15;
        }
        .provider-filter {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border: 1px solid rgba(0,0,0,0.15);
          background: var(--ivory);
          font-family: 'Montserrat', sans-serif;
          font-weight: 800;
          transition: all 0.2s;
        }
        .provider-filter:hover {
          border-color: var(--coral);
          background: var(--white);
        }
        .filter-icon {
          color: var(--coral);
        }
        .advanced-filters {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 0;
          gap: 1rem;
        }
        .multiplier-sleek-container {
          display: flex;
          flex-direction: column;
          position: relative;
        }
        .sort-filter {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--black);
          font-size: 0.85rem;
          background: var(--white);
          border: 1px solid var(--border);
          padding: 0.5rem 1rem;
        }
        .sort-icon { color: var(--coral); }
        .sort-label {
          font-weight: 900;
          font-family: 'Montserrat', sans-serif;
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.05em;
          color: var(--black);
        }
        .filter-select {
          background: transparent;
          color: var(--black);
          border: none;
          outline: none;
          font-size: 0.85rem;
          cursor: pointer;
          appearance: none;
          padding: 0.4rem 1.8rem 0.4rem 0.5rem;
          font-family: 'Montserrat', sans-serif;
          font-weight: 500;
          text-transform: uppercase;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23C0443C' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right center;
          background-size: 0.75rem;
        }
        .filter-select.small {
          font-size: 0.75rem;
          color: var(--black);
        }
        .filter-select:focus { color: var(--coral); }
        .filter-select option {
          background: var(--white);
          color: var(--black);
          font-family: 'Montserrat', sans-serif;
          font-weight: 500;
          padding: 0.5rem;
        }
        .clear-button {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          padding: 0.3rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .clear-button:hover {
          color: var(--coral);
        }
        @media(max-width: 600px) {
          .search-wrapper {
            flex-direction: column;
            align-items: stretch;
            padding: 1.25rem;
          }
          .filter-divider { display: none; }
          .provider-filter {
            width: 100%;
            justify-content: space-between;
          }
          .search-input {
            padding: 0.5rem 0;
            text-align: center;
          }
          .advanced-filters {
            flex-direction: column;
            align-items: stretch;
            gap: 0.75rem;
          }
          .export-sheets-btn { justify-content: center; }
        }
      `}</style>
    </div>
  );
};
