/**
 * services.ts — DEMO VERSION (hardcoded data, no backend)
 * All search & data logic runs locally against hardcoded demo data.
 */

import { DEMO_PRODUCTS, DEMO_PROVIDERS, type DemoProduct } from './data/demoData';

export interface ColumnMapping {
    col_codigo: string;
    col_nombre: string;
    col_precio: string;
}

export interface ExcelPreview {
    headers: string[];
    sampleData: any[];
    guessedMapping: ColumnMapping;
    rawData: any[];
    proveedorId?: number;
    sheetNames: string[];
    selectedSheet: string;
}

// Interface for search results
export interface SearchResult {
    id?: number;
    proveedor_id: number;
    codigo_proveedor: string;
    nombre_producto: string;
    nombre_proveedor: string;
    precio: number;
    precio_interno: number;
    ultima_actualizacion: number;
    orden_original: number;
    supplierName: string;
}

// ── Internal state (simulates DB) ──
let products: DemoProduct[] = [...DEMO_PRODUCTS];


// ── Search ──
export const searchProducts = async (query: string, providerFilter?: string, sortBy?: string): Promise<SearchResult[]> => {
    let filtered = [...products];

    // 1. Provider filter
    if (providerFilter) {
        filtered = filtered.filter(p => p.nombre_proveedor === providerFilter);
    }

    // 2. Text search (product name or code)
    if (query) {
        const q = query.toLowerCase();
        filtered = filtered.filter(p =>
            p.nombre_producto.toLowerCase().includes(q) ||
            p.codigo_proveedor.toLowerCase().includes(q)
        );
    }

    // 3. Sorting
    if (sortBy) {
        switch (sortBy) {
            case 'nombre_asc':  filtered.sort((a, b) => a.nombre_producto.localeCompare(b.nombre_producto)); break;
            case 'nombre_desc': filtered.sort((a, b) => b.nombre_producto.localeCompare(a.nombre_producto)); break;
            case 'precio_asc':  filtered.sort((a, b) => a.precio - b.precio); break;
            case 'precio_desc': filtered.sort((a, b) => b.precio - a.precio); break;
            case 'codigo_asc':  filtered.sort((a, b) => a.codigo_proveedor.localeCompare(b.codigo_proveedor)); break;
            case 'codigo_desc': filtered.sort((a, b) => b.codigo_proveedor.localeCompare(a.codigo_proveedor)); break;
            case 'orden_asc':   filtered.sort((a, b) => a.orden_original - b.orden_original); break;
        }
    } else {
        filtered.sort((a, b) => a.orden_original - b.orden_original);
    }

    // Limit
    const limited = filtered.slice(0, 100);

    return limited.map(p => ({
        ...p,
        proveedor_id: 0,
        supplierName: p.nombre_proveedor || 'Sin proveedor'
    }));
};

// ── Get provider names ──
export const getProviderNames = (): string[] => {
    return DEMO_PROVIDERS.map(p => p.nombre).sort();
};

// ── Recalculate prices ──
export const updateLocalPrices = async (multiplierString: string): Promise<void> => {
    let parsedMultiplier = parseFloat(multiplierString);
    if (isNaN(parsedMultiplier)) parsedMultiplier = 30;
    const factor = 1 + (parsedMultiplier / 100);

    products = products.map(p => ({
        ...p,
        precio_interno: Math.round(p.precio * factor * 100) / 100
    }));
};

export const normalizePrice = (val: any): number => {
    if (typeof val === 'number') return val;
    if (!val) return 0;
    let strVal = String(val).trim();
    if (!strVal) return 0;
    strVal = strVal.replace(/[^0-9,.-]/g, '');
    const lastComma = strVal.lastIndexOf(',');
    const lastDot = strVal.lastIndexOf('.');
    if (lastComma > -1 && lastDot > -1) {
        if (lastComma > lastDot) {
            strVal = strVal.replace(/\./g, '').replace(',', '.');
        } else {
            strVal = strVal.replace(/,/g, '');
        }
    } else if (lastComma > -1) {
        strVal = strVal.replace(',', '.');
    } else if (lastDot > -1) {
        const dotCount = strVal.split('.').length - 1;
        if (dotCount > 1) {
            strVal = strVal.replace(/\./g, '');
        }
    }
    return parseFloat(strVal) || 0;
};
