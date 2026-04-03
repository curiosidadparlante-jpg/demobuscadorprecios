import React from 'react';
import { Package, DollarSign } from 'lucide-react';
import type { SearchResult } from '../services';

interface Props {
  products: SearchResult[];
}

export const ResultsList: React.FC<Props> = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <Package size={48} className="empty-icon" />
        <h3>Sin resultados</h3>
        <p>No se encontraron productos con ese término.</p>
      </div>
    );
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('es-AR', {
      day: '2-digit', month: '2-digit', year: 'numeric'
    });
  };

  return (
    <div className="results-container">
      <div className="table-wrapper">
        <div className="table-header">
          <div className="col-code">Cód. Interno</div>
          <div className="col-supplier">Proveedor</div>
          <div className="col-desc">Descripción</div>
          <div className="col-price">Precio Lista</div>
          <div className="col-price-internal">Precio Interno</div>
          <div className="col-date">Última Act.</div>
        </div>

        <div className="table-body">
          {products.map((product) => (
            <div key={product.id} className="table-row">
              <div className="cell col-code">
                {product.codigo_proveedor ? (
                  <span className="badge internal">{product.codigo_proveedor}</span>
                ) : (
                  <span className="text-muted">-</span>
                )}
              </div>
              <div className="cell col-supplier">
                <span className="badge supplier" title={product.supplierName}>
                  {product.supplierName}
                </span>
              </div>
              <div className="cell col-desc">
                <h3 className="product-name" title={product.nombre_producto}>
                  {product.nombre_producto}
                </h3>
              </div>
              <div className="cell col-price">
                <span className="price-amount">
                  <DollarSign size={14} strokeWidth={3} />
                  {product.precio.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="cell col-price-internal">
                <span className="price-amount internal-price">
                  {product.precio_interno ? (
                    <><DollarSign size={14} strokeWidth={3} />{product.precio_interno.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </span>
              </div>
              <div className="cell col-date">
                <span className="date-text">{formatDate(product.ultima_actualizacion)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .results-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 1rem 0;
        }
        
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem;
          text-align: center;
          color: var(--text-secondary);
          background: var(--white);
          border: 2px solid var(--black);
          margin-top: 2rem;
        }
        .empty-state .empty-icon {
          color: var(--coral);
          margin-bottom: 1rem;
        }
        .empty-state h3 {
          font-size: 1.5rem;
          font-weight: 800;
          font-family: 'Montserrat', sans-serif;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
          text-transform: uppercase;
        }
        .empty-state p {
          font-size: 1rem;
          font-family: 'Space Grotesk', sans-serif;
          max-width: 300px;
        }

        .table-wrapper {
          background: var(--white);
          border: 2px solid var(--black);
          overflow-x: auto;
        }

        /* GRID LAYOUT: Proporciones de columnas */
        .table-header, .table-row {
          display: grid;
          grid-template-columns: 1fr 1.5fr 3.5fr 1.3fr 1.3fr 1fr;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          min-width: 900px; /* Force scroll on small screens */
        }

        .table-header {
          background: var(--black);
          border-bottom: 3px solid var(--black);
          font-weight: 900;
          font-family: 'Montserrat', sans-serif;
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 0.05em;
          color: var(--white);
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .table-row {
          border-bottom: 2px solid var(--border);
          transition: background 0.15s;
        }
        .table-row:last-child {
          border-bottom: none;
        }
        .table-row:hover {
          background: #f8f9fa;
        }

        .cell {
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        /* COLUMN SPECIFICS */
        .col-price, .col-price-internal {
          justify-content: flex-end;
          text-align: right;
        }
        .col-date {
          justify-content: center;
          text-align: center;
        }

        /* TYPOGRAPHY & ELEMENTS */
        .product-name {
          font-weight: 800;
          font-size: 1rem;
          line-height: 1.2;
          color: var(--black);
          margin: 0;
          font-family: 'Montserrat', sans-serif;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          padding: 0.2rem 0.5rem;
          font-size: 0.7rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          letter-spacing: 0.02em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }
        .badge.internal {
          background: var(--ivory);
          color: var(--text-secondary);
          border: 1px solid var(--border);
        }
        .badge.supplier {
          background: var(--yellow);
          color: var(--black);
          border: 1px solid var(--black);
        }

        .price-amount {
          font-size: 1.1rem;
          font-weight: 900;
          color: var(--coral);
          display: flex;
          align-items: center;
          gap: 0.1rem;
          font-family: 'Montserrat', sans-serif;
        }
        .price-amount.internal-price {
          color: var(--black);
          font-size: 1rem;
        }

        .date-text {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-family: 'Space Grotesk', sans-serif;
        }

        .text-muted {
          color: var(--border);
          font-weight: bold;
        }

        @media (max-width: 768px) {
          .results-container {
            padding: 1rem;
          }
          /* We keep the grid min-width so users can scroll horizontally 
             instead of breaking the tabular layout into a mess */
          .table-wrapper {
            margin: 0 -1rem;
            border-left: none;
            border-right: none;
          }
        }
      `}</style>
    </div>
  );
};
