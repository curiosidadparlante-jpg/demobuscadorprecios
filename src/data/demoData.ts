/**
 * DEMO DATA — Hardcoded products and providers for the standalone demo.
 * This file replaces all Supabase / Google Drive dependencies.
 */

export interface DemoProduct {
  id: number;
  codigo_proveedor: string;
  nombre_producto: string;
  nombre_proveedor: string;
  precio: number;
  precio_interno: number;
  ultima_actualizacion: number;
  orden_original: number;
}

export interface DemoProvider {
  nombre: string;
  direccion: string;
  telefono: string;
}

// ── Providers ──
export const DEMO_PROVIDERS: DemoProvider[] = [
  { nombre: 'Distrib. Aceros del Sur',   direccion: 'Av. San Martín 1200, CABA',       telefono: '011-4555-1234' },
  { nombre: 'Bulonera Central',           direccion: 'Libertad 890, Rosario',            telefono: '0341-455-6789' },
  { nombre: 'Herramientas Industriales',  direccion: 'Ruta 9 km 305, Córdoba',           telefono: '0351-422-3344' },
  { nombre: 'Química & Pinturas SRL',     direccion: 'Belgrano 560, Mendoza',            telefono: '0261-433-5566' },
  { nombre: 'Electricidad Total',         direccion: 'Av. Corrientes 3200, CABA',        telefono: '011-4800-9988' },
];

// ── Products ──
const now = Date.now();

export const DEMO_PRODUCTS: DemoProduct[] = [
  // ─── Distrib. Aceros del Sur ───
  { id: 1,  codigo_proveedor: 'AC-001', nombre_producto: 'Hierro redondo liso 6mm x 12m',        nombre_proveedor: 'Distrib. Aceros del Sur', precio: 4520,   precio_interno: 5876,   ultima_actualizacion: now, orden_original: 0 },
  { id: 2,  codigo_proveedor: 'AC-002', nombre_producto: 'Hierro redondo liso 8mm x 12m',        nombre_proveedor: 'Distrib. Aceros del Sur', precio: 7350,   precio_interno: 9555,   ultima_actualizacion: now, orden_original: 1 },
  { id: 3,  codigo_proveedor: 'AC-003', nombre_producto: 'Hierro redondo liso 10mm x 12m',       nombre_proveedor: 'Distrib. Aceros del Sur', precio: 11200,  precio_interno: 14560,  ultima_actualizacion: now, orden_original: 2 },
  { id: 4,  codigo_proveedor: 'AC-004', nombre_producto: 'Hierro redondo liso 12mm x 12m',       nombre_proveedor: 'Distrib. Aceros del Sur', precio: 15800,  precio_interno: 20540,  ultima_actualizacion: now, orden_original: 3 },
  { id: 5,  codigo_proveedor: 'AC-005', nombre_producto: 'Perfil L 1" x 1/8" x 6m',             nombre_proveedor: 'Distrib. Aceros del Sur', precio: 18900,  precio_interno: 24570,  ultima_actualizacion: now, orden_original: 4 },
  { id: 6,  codigo_proveedor: 'AC-006', nombre_producto: 'Perfil C 80x40x15x2mm x 6m',          nombre_proveedor: 'Distrib. Aceros del Sur', precio: 32500,  precio_interno: 42250,  ultima_actualizacion: now, orden_original: 5 },
  { id: 7,  codigo_proveedor: 'AC-007', nombre_producto: 'Caño estructural cuadrado 20x20x1.2mm', nombre_proveedor: 'Distrib. Aceros del Sur', precio: 8750,   precio_interno: 11375,  ultima_actualizacion: now, orden_original: 6 },
  { id: 8,  codigo_proveedor: 'AC-008', nombre_producto: 'Caño estructural redondo 1" x 1.2mm',  nombre_proveedor: 'Distrib. Aceros del Sur', precio: 7200,   precio_interno: 9360,   ultima_actualizacion: now, orden_original: 7 },
  { id: 9,  codigo_proveedor: 'AC-009', nombre_producto: 'Chapa galvanizada lisa C27 1.22x2.44m', nombre_proveedor: 'Distrib. Aceros del Sur', precio: 28900,  precio_interno: 37570,  ultima_actualizacion: now, orden_original: 8 },
  { id: 10, codigo_proveedor: 'AC-010', nombre_producto: 'Malla sima 15x15 d4.2mm 2x5m',         nombre_proveedor: 'Distrib. Aceros del Sur', precio: 42000,  precio_interno: 54600,  ultima_actualizacion: now, orden_original: 9 },

  // ─── Bulonera Central ───
  { id: 11, codigo_proveedor: 'BUL-001', nombre_producto: 'Bulón hexagonal 8x50mm zinc (x100)',    nombre_proveedor: 'Bulonera Central', precio: 12500,  precio_interno: 16250,  ultima_actualizacion: now, orden_original: 10 },
  { id: 12, codigo_proveedor: 'BUL-002', nombre_producto: 'Bulón hexagonal 10x60mm zinc (x100)',   nombre_proveedor: 'Bulonera Central', precio: 18200,  precio_interno: 23660,  ultima_actualizacion: now, orden_original: 11 },
  { id: 13, codigo_proveedor: 'BUL-003', nombre_producto: 'Tuerca hexagonal 8mm zinc (x100)',      nombre_proveedor: 'Bulonera Central', precio: 3800,   precio_interno: 4940,   ultima_actualizacion: now, orden_original: 12 },
  { id: 14, codigo_proveedor: 'BUL-004', nombre_producto: 'Arandela plana 8mm zinc (x100)',        nombre_proveedor: 'Bulonera Central', precio: 1950,   precio_interno: 2535,   ultima_actualizacion: now, orden_original: 13 },
  { id: 15, codigo_proveedor: 'BUL-005', nombre_producto: 'Tornillo autoperforante TEH 14x1" (x100)', nombre_proveedor: 'Bulonera Central', precio: 8900, precio_interno: 11570,  ultima_actualizacion: now, orden_original: 14 },
  { id: 16, codigo_proveedor: 'BUL-006', nombre_producto: 'Remache pop aluminio 4x10mm (x500)',    nombre_proveedor: 'Bulonera Central', precio: 6200,   precio_interno: 8060,   ultima_actualizacion: now, orden_original: 15 },
  { id: 17, codigo_proveedor: 'BUL-007', nombre_producto: 'Clavo 2" punta paris (x1kg)',           nombre_proveedor: 'Bulonera Central', precio: 2100,   precio_interno: 2730,   ultima_actualizacion: now, orden_original: 16 },
  { id: 18, codigo_proveedor: 'BUL-008', nombre_producto: 'Tirafondo hexagonal 8x50mm (x50)',      nombre_proveedor: 'Bulonera Central', precio: 5400,   precio_interno: 7020,   ultima_actualizacion: now, orden_original: 17 },
  { id: 19, codigo_proveedor: 'BUL-009', nombre_producto: 'Prisionero Allen M6x10mm (x100)',       nombre_proveedor: 'Bulonera Central', precio: 7600,   precio_interno: 9880,   ultima_actualizacion: now, orden_original: 18 },
  { id: 20, codigo_proveedor: 'BUL-010', nombre_producto: 'Arandela grower 10mm zinc (x100)',      nombre_proveedor: 'Bulonera Central', precio: 2800,   precio_interno: 3640,   ultima_actualizacion: now, orden_original: 19 },

  // ─── Herramientas Industriales ───
  { id: 21, codigo_proveedor: 'HI-001', nombre_producto: 'Amoladora angular 4 1/2" 750W',          nombre_proveedor: 'Herramientas Industriales', precio: 89000,  precio_interno: 115700, ultima_actualizacion: now, orden_original: 20 },
  { id: 22, codigo_proveedor: 'HI-002', nombre_producto: 'Taladro percutor 13mm 800W',             nombre_proveedor: 'Herramientas Industriales', precio: 125000, precio_interno: 162500, ultima_actualizacion: now, orden_original: 21 },
  { id: 23, codigo_proveedor: 'HI-003', nombre_producto: 'Sierra caladora 650W velocidad variable', nombre_proveedor: 'Herramientas Industriales', precio: 98500,  precio_interno: 128050, ultima_actualizacion: now, orden_original: 22 },
  { id: 24, codigo_proveedor: 'HI-004', nombre_producto: 'Rotomartillo SDS Plus 800W',             nombre_proveedor: 'Herramientas Industriales', precio: 185000, precio_interno: 240500, ultima_actualizacion: now, orden_original: 23 },
  { id: 25, codigo_proveedor: 'HI-005', nombre_producto: 'Soldadora inverter 200A MMA',            nombre_proveedor: 'Herramientas Industriales', precio: 320000, precio_interno: 416000, ultima_actualizacion: now, orden_original: 24 },
  { id: 26, codigo_proveedor: 'HI-006', nombre_producto: 'Compresor 50 litros 2HP',                nombre_proveedor: 'Herramientas Industriales', precio: 275000, precio_interno: 357500, ultima_actualizacion: now, orden_original: 25 },
  { id: 27, codigo_proveedor: 'HI-007', nombre_producto: 'Mecha HSS 6mm (x10)',                    nombre_proveedor: 'Herramientas Industriales', precio: 4500,   precio_interno: 5850,   ultima_actualizacion: now, orden_original: 26 },
  { id: 28, codigo_proveedor: 'HI-008', nombre_producto: 'Disco de corte metal 4 1/2" (x25)',      nombre_proveedor: 'Herramientas Industriales', precio: 15800,  precio_interno: 20540,  ultima_actualizacion: now, orden_original: 27 },
  { id: 29, codigo_proveedor: 'HI-009', nombre_producto: 'Llave combinada 10mm cromo vanadio',     nombre_proveedor: 'Herramientas Industriales', precio: 3200,   precio_interno: 4160,   ultima_actualizacion: now, orden_original: 28 },
  { id: 30, codigo_proveedor: 'HI-010', nombre_producto: 'Juego tubos 1/2" 10 piezas con criquet', nombre_proveedor: 'Herramientas Industriales', precio: 45000,  precio_interno: 58500,  ultima_actualizacion: now, orden_original: 29 },

  // ─── Química & Pinturas SRL ───
  { id: 31, codigo_proveedor: 'QP-001', nombre_producto: 'Esmalte sintético brillante blanco x1L',       nombre_proveedor: 'Química & Pinturas SRL', precio: 8900,   precio_interno: 11570,  ultima_actualizacion: now, orden_original: 30 },
  { id: 32, codigo_proveedor: 'QP-002', nombre_producto: 'Esmalte sintético brillante negro x1L',        nombre_proveedor: 'Química & Pinturas SRL', precio: 8900,   precio_interno: 11570,  ultima_actualizacion: now, orden_original: 31 },
  { id: 33, codigo_proveedor: 'QP-003', nombre_producto: 'Latex interior blanco x20L',                   nombre_proveedor: 'Química & Pinturas SRL', precio: 62000,  precio_interno: 80600,  ultima_actualizacion: now, orden_original: 32 },
  { id: 34, codigo_proveedor: 'QP-004', nombre_producto: 'Fijador sellador al agua x4L',                 nombre_proveedor: 'Química & Pinturas SRL', precio: 15500,  precio_interno: 20150,  ultima_actualizacion: now, orden_original: 33 },
  { id: 35, codigo_proveedor: 'QP-005', nombre_producto: 'Convertidor de óxido x1L',                     nombre_proveedor: 'Química & Pinturas SRL', precio: 12200,  precio_interno: 15860,  ultima_actualizacion: now, orden_original: 34 },
  { id: 36, codigo_proveedor: 'QP-006', nombre_producto: 'Diluyente para esmalte sintético x1L',         nombre_proveedor: 'Química & Pinturas SRL', precio: 5600,   precio_interno: 7280,   ultima_actualizacion: now, orden_original: 35 },
  { id: 37, codigo_proveedor: 'QP-007', nombre_producto: 'Enduido plástico interior x15kg',              nombre_proveedor: 'Química & Pinturas SRL', precio: 18500,  precio_interno: 24050,  ultima_actualizacion: now, orden_original: 36 },
  { id: 38, codigo_proveedor: 'QP-008', nombre_producto: 'Pintura para pisos gris x4L',                  nombre_proveedor: 'Química & Pinturas SRL', precio: 22000,  precio_interno: 28600,  ultima_actualizacion: now, orden_original: 37 },
  { id: 39, codigo_proveedor: 'QP-009', nombre_producto: 'Sellador acrílico transparente cartucho 280ml', nombre_proveedor: 'Química & Pinturas SRL', precio: 4200, precio_interno: 5460,   ultima_actualizacion: now, orden_original: 38 },
  { id: 40, codigo_proveedor: 'QP-010', nombre_producto: 'Rodillo lana sintética 22cm con marco',        nombre_proveedor: 'Química & Pinturas SRL', precio: 6500,   precio_interno: 8450,   ultima_actualizacion: now, orden_original: 39 },

  // ─── Electricidad Total ───
  { id: 41, codigo_proveedor: 'ET-001', nombre_producto: 'Cable unipolar 2.5mm² rojo x100m',       nombre_proveedor: 'Electricidad Total', precio: 38000,  precio_interno: 49400,  ultima_actualizacion: now, orden_original: 40 },
  { id: 42, codigo_proveedor: 'ET-002', nombre_producto: 'Cable unipolar 2.5mm² azul x100m',       nombre_proveedor: 'Electricidad Total', precio: 38000,  precio_interno: 49400,  ultima_actualizacion: now, orden_original: 41 },
  { id: 43, codigo_proveedor: 'ET-003', nombre_producto: 'Cable unipolar 4mm² verde/amarillo x100m', nombre_proveedor: 'Electricidad Total', precio: 55000, precio_interno: 71500,  ultima_actualizacion: now, orden_original: 42 },
  { id: 44, codigo_proveedor: 'ET-004', nombre_producto: 'Llave térmica bipolar 2x20A',             nombre_proveedor: 'Electricidad Total', precio: 18500,  precio_interno: 24050,  ultima_actualizacion: now, orden_original: 43 },
  { id: 45, codigo_proveedor: 'ET-005', nombre_producto: 'Diferencial bipolar 2x40A 30mA',          nombre_proveedor: 'Electricidad Total', precio: 42000,  precio_interno: 54600,  ultima_actualizacion: now, orden_original: 44 },
  { id: 46, codigo_proveedor: 'ET-006', nombre_producto: 'Tablero embutir 12 módulos con puerta',   nombre_proveedor: 'Electricidad Total', precio: 28000,  precio_interno: 36400,  ultima_actualizacion: now, orden_original: 45 },
  { id: 47, codigo_proveedor: 'ET-007', nombre_producto: 'Foco LED bulbo 9W E27 luz fría (x10)',    nombre_proveedor: 'Electricidad Total', precio: 12000,  precio_interno: 15600,  ultima_actualizacion: now, orden_original: 46 },
  { id: 48, codigo_proveedor: 'ET-008', nombre_producto: 'Tubo LED 18W 120cm luz día',              nombre_proveedor: 'Electricidad Total', precio: 6800,   precio_interno: 8840,   ultima_actualizacion: now, orden_original: 47 },
  { id: 49, codigo_proveedor: 'ET-009', nombre_producto: 'Cinta aisladora PVC 19mm x20m negra',    nombre_proveedor: 'Electricidad Total', precio: 1800,   precio_interno: 2340,   ultima_actualizacion: now, orden_original: 48 },
  { id: 50, codigo_proveedor: 'ET-010', nombre_producto: 'Tomacorriente doble 10A línea completa',  nombre_proveedor: 'Electricidad Total', precio: 4500,   precio_interno: 5850,   ultima_actualizacion: now, orden_original: 49 },
];
