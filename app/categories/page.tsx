"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import {
  Plus,
  Tags,
  Pencil,
  Beaker,
  SprayCan,
  BookOpen,
  Boxes,
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  _count?: { products: number };
}

/**
 * Pick an icon based on category name keywords.
 * Falls back to Tags for unknown categories.
 */
function getCategoryIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes("papel") || n.includes("oficina")) return Pencil;
  if (n.includes("aula") || n.includes("salon") || n.includes("clase")) return BookOpen;
  if (n.includes("lab")) return Beaker;
  if (n.includes("aseo") || n.includes("limp")) return SprayCan;
  return Boxes;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    setSaving(true);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCategoryName }),
      });
      if (res.ok) {
        setNewCategoryName("");
        setIsModalOpen(false);
        fetchCategories();
      }
    } catch (error) {
      console.error("Error creating category:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="animate-fade-in pb-8">
      {/* Header */}
      <div className="flex justify-between items-start gap-4 mb-8 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Tags size={16} className="text-accent" />
            <span className="font-mono text-[0.65rem] font-medium text-accent tracking-[0.15em] uppercase">
              Organización
            </span>
          </div>
          <h1 className="font-serif text-[clamp(2rem,5vw,2.75rem)] text-text-primary m-0 leading-[1.1]">
            Categorías
          </h1>
          <p className="text-text-muted mt-2.5 text-[0.95rem]">
            {categories.length} categorías registradas
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          Nueva Categoría
        </Button>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="shimmer h-[72px] rounded-lg" />
          ))}
        </div>
      ) : !Array.isArray(categories) || categories.length === 0 ? (
        <div className="bg-surface-base border border-border-subtle rounded-xl py-16 px-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
          <Tags size={40} className="text-text-muted/50 mx-auto mb-5" strokeWidth={1.5} />
          <p className="text-text-secondary text-[0.95rem] mb-1">
            No hay categorías registradas.
          </p>
          <p className="text-text-muted text-[0.85rem]">
            Crea la primera categoría para empezar a organizar tus productos.
          </p>
        </div>
      ) : (
        <>
          {/* ═══ Desktop: Table ═══ */}
          <div className="hidden md:block bg-surface-base rounded-xl border border-border-subtle shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border-subtle bg-surface-deep/50">
                  {["Categoría", "ID"].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-4 text-left font-mono text-[0.68rem] text-text-muted uppercase tracking-[0.08em]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {categories.map((cat, i) => {
                  const Icon = getCategoryIcon(cat.name);
                  return (
                    <tr
                      key={cat.id}
                      className={`
                        transition-colors duration-150 ease-[var(--ease-snappy)] cursor-default hover:bg-white/[0.02]
                        ${i < categories.length - 1 ? "border-b border-border-subtle" : "border-none"}
                      `}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-[34px] h-[34px] rounded-lg bg-surface-deepest border border-white/[0.05] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
                            <Icon size={16} className="text-accent" />
                          </div>
                          <span className="text-[14px] font-medium text-text-primary">
                            {cat.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[13px] text-text-muted font-mono tracking-[0.04em]">
                        {cat.id.split("-")[0]}…
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* ═══ Mobile: Cards ═══ */}
          <div className="flex flex-col gap-3 md:hidden stagger-children">
            {categories.map((cat) => {
              const Icon = getCategoryIcon(cat.name);
              return (
                <div key={cat.id} className="bg-surface-base border border-border-subtle rounded-xl p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
                  <div className="flex items-center gap-3.5">
                    <div className="w-[38px] h-[38px] rounded-lg bg-surface-deepest border border-white/[0.05] flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
                      <Icon size={18} className="text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-sans text-[14px] font-medium text-text-primary m-0">
                        {cat.name}
                      </h3>
                      <span className="text-[12px] text-text-muted font-mono tracking-[0.02em] mt-0.5 block">
                        ID: {cat.id.split("-")[0]}…
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* ═══ Create Modal ═══ */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Nueva Categoría"
      >
        <form
          onSubmit={handleCreate}
          className="flex flex-col gap-4"
        >
          <Input
            label="Nombre de la categoría"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Ej. Material Didáctico"
            required
            autoFocus
          />
          <div className="flex justify-end gap-3 pt-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Guardando…" : "Guardar"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
