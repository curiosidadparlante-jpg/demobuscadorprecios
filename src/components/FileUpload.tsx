import React from 'react';
import { Upload, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export const FileUpload: React.FC = () => {
  return (
    <div className="upload-wrapper">
      <h2 className="section-title">Actualizar Listas</h2>
      <motion.div 
        className="upload-container glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="demo-upload-notice">
          <div className="demo-icon-wrapper">
            <Upload size={40} className="demo-upload-icon" />
            <Lock size={20} className="demo-lock-icon" />
          </div>
          <h3>Función deshabilitada en modo Demo</h3>
          <p>
            En la versión completa, esta sección permite subir archivos Excel (.xlsx, .xls) 
            para actualizar las listas de precios de cada proveedor. El sistema detecta 
            automáticamente las columnas y sincroniza los datos en tiempo real.
          </p>
          <div className="demo-features">
            <div className="demo-feature-item">
              <span className="feature-dot"></span>
              <span>Importación inteligente de Excel con detección de columnas</span>
            </div>
            <div className="demo-feature-item">
              <span className="feature-dot"></span>
              <span>Sincronización automática con Google Sheets</span>
            </div>
            <div className="demo-feature-item">
              <span className="feature-dot"></span>
              <span>Gestión de perfiles de mapeo por proveedor</span>
            </div>
            <div className="demo-feature-item">
              <span className="feature-dot"></span>
              <span>Soporte para múltiples hojas dentro de un mismo archivo</span>
            </div>
          </div>
        </div>
      </motion.div>

      <style>{`
        .upload-wrapper {
          width: 100%;
          max-width: 600px;
          margin: 2rem auto;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .section-title {
          font-size: 1.8rem;
          color: var(--text-primary);
          text-align: center;
          font-weight: 800;
          font-family: 'Montserrat', sans-serif;
          letter-spacing: -0.02em;
        }
        .upload-container {
          padding: 2.5rem;
          background: var(--white);
          border: 2px solid var(--black);
        }
        .demo-upload-notice {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          text-align: center;
          padding: 2rem 1rem;
        }
        .demo-icon-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .demo-upload-icon {
          color: var(--text-secondary);
          opacity: 0.3;
        }
        .demo-lock-icon {
          position: absolute;
          bottom: -4px;
          right: -8px;
          color: var(--coral);
          background: var(--white);
          border-radius: 50%;
          padding: 2px;
        }
        .demo-upload-notice h3 {
          font-family: 'Montserrat', sans-serif;
          font-weight: 900;
          font-size: 1.1rem;
          text-transform: uppercase;
          color: var(--coral);
          margin: 0;
        }
        .demo-upload-notice p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
          max-width: 450px;
        }
        .demo-features {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          width: 100%;
          max-width: 400px;
          text-align: left;
          background: var(--ivory);
          border: 1px solid var(--border);
          padding: 1.25rem;
        }
        .demo-feature-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-primary);
          font-family: 'Space Grotesk', sans-serif;
        }
        .feature-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--coral);
          flex-shrink: 0;
        }
      `}</style>
    </div>
  );
};
