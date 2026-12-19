import { getCategories } from '@/lib/catalogApi';

// Las páginas estáticas solicitan las categorías al abrir el menú.
export async function GET() {
  const categories = await getCategories();
  return Response.json(categories, { status: categories.error ? 502 : 200 });
}
