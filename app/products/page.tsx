import { prisma } from "@/lib/prisma";
import ProductClientView from "./ProductClientView";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      include: { category: true },
      orderBy: { name: "asc" },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  return <ProductClientView products={products} categories={categories} />;
}
