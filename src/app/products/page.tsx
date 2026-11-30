import type { Metadata } from 'next';
import { Suspense } from 'react';
import ProductsClient from './ProductsClient';

export const metadata: Metadata = {
  title: 'Catálogo de Productos',
  description: 'Catálogo de accesorios para cimbra en Querétaro y Bajío: silletas, puntales, cuñas, moños, PVC, desmoldante, vigas H20. Entrega en 24h.',
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsClient />
    </Suspense>
  );
}
