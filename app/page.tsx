import { prisma } from "@/lib/prisma";
import {
  Package,
  Tags,
  DollarSign,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Home() {
  // 1. Ejecutar las consultas en paralelo en el servidor de forma ultra eficiente
  const [productsCount, categoriesCount, productsData, lowStockCount] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.product.findMany({
      select: { price: true, quantity: true },
    }),
    prisma.product.count({
      where: { quantity: { lt: 5 } },
    }),
  ]);

  // 2. Calcular el valor del inventario en el servidor
  const totalValue = productsData.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const cards = [
    {
      label: "Total Productos",
      value: productsCount,
      icon: Package,
      color: "var(--color-accent)",
      bgGlow: "rgba(232, 168, 56, 0.15)",
    },
    {
      label: "Categorías",
      value: categoriesCount,
      icon: Tags,
      color: "var(--color-info)",
      bgGlow: "rgba(96, 165, 250, 0.12)",
    },
    {
      label: "Valor del Inventario",
      value: `$${totalValue.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: "var(--color-success)",
      bgGlow: "rgba(52, 211, 153, 0.12)",
    },
    {
      label: "Stock Bajo",
      value: lowStockCount,
      icon: AlertTriangle,
      color: lowStockCount > 0 ? "var(--color-danger)" : "var(--color-text-muted)",
      bgGlow: lowStockCount > 0 ? "rgba(248, 113, 113, 0.12)" : "rgba(255,255,255,0.04)",
    },
  ];

  return (
    <div className="animate-fade-in pb-8">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp size={16} className="text-accent" />
          <span className="font-mono text-[0.65rem] font-medium text-accent tracking-[0.15em] uppercase">
            Panel de Control
          </span>
        </div>
        <h1 className="font-serif text-[clamp(2rem,5vw,2.75rem)] text-text-primary m-0 leading-[1.1]">
          Dashboard
        </h1>
        <p className="text-text-muted mt-2.5 text-[0.95rem]">
          Resumen general de la bodega universitaria
        </p>
      </div>

      {/* Stats Grid */}
      <div className="stagger-children grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-surface-base border border-border-subtle rounded-xl p-6 flex items-start gap-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] transition-colors hover:border-border-default hover:bg-surface-raised"
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border border-white/[0.04]"
                style={{ background: card.bgGlow }}
              >
                <Icon size={18} style={{ color: card.color }} />
              </div>
              <div>
                <p className="font-mono text-[0.65rem] font-medium text-text-muted m-0 uppercase tracking-[0.06em]">
                  {card.label}
                </p>
                <h3 className="font-serif text-[1.75rem] text-text-primary mt-1.5 mb-0 leading-[1.1]">
                  {card.value}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
