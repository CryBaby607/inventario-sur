"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input, selectClasses } from "@/components/ui/Input";
import { createProduct, updateProduct, deleteProduct } from "@/app/actions/products";
import { Plus, Package, DollarSign, Layers, Search, MoreVertical, Edit2, Trash2, AlertTriangle } from "lucide-react";
import { Category, ProductWithCategory } from "@/lib/types";

interface ProductClientViewProps {
  products: ProductWithCategory[];
  categories: Category[];
}

function StockBadge({ quantity }: { quantity: number }) {
  if (quantity === 0) {
    return (
      <span className="badge bg-danger/15 text-danger border border-danger/30 font-semibold shadow-[0_0_10px_rgba(239,68,68,0.1)]">
        Agotado (0)
      </span>
    );
  }

  let cls = "badge bg-success/15 text-success";
  let label = `${quantity} und.`;

  if (quantity < 5) {
    cls = "badge bg-warning/15 text-warning";
    label = `⚠ ${quantity} und.`;
  } else if (quantity < 10) {
    cls = "badge bg-warning/10 text-warning";
  }

  return <span className={cls}>{label}</span>;
}

export default function ProductClientView({ products, categories }: ProductClientViewProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [editingProduct, setEditingProduct] = useState<ProductWithCategory | null>(null);
  const [productToDelete, setProductToDelete] = useState<ProductWithCategory | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const defaultCategoryId = categories.length > 0 ? categories[0].id : "";

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "0",
    categoryId: defaultCategoryId,
  });

  const openEditModal = (product: ProductWithCategory) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || "",
      price: product.price.toString(),
      quantity: product.quantity.toString(),
      categoryId: product.categoryId,
    });
    setOpenDropdownId(null);
    setError(null);
    setIsModalOpen(true);
  };

  const closeModals = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setError(null);
    setFormData({
      name: "",
      description: "",
      price: "",
      quantity: "0",
      categoryId: categories.length > 0 ? categories[0].id : "",
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.categoryId) return;

    setSaving(true);
    setError(null);
    try {
      const payload = {
        name: formData.name,
        description: formData.description || null,
        price: formData.price,
        quantity: formData.quantity,
        categoryId: formData.categoryId,
      };

      let res;
      if (editingProduct) {
        res = await updateProduct(editingProduct.id, payload);
      } else {
        res = await createProduct(payload);
      }

      if (res.success) {
        closeModals();
      } else {
        setError(res.error || "Ocurrió un error al guardar el producto.");
      }
    } catch (err) {
      console.error("Error saving product:", err);
      setError("Error de red. Intenta de nuevo.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!productToDelete) return;
    setSaving(true);
    setError(null);
    try {
      const res = await deleteProduct(productToDelete.id);
      if (res.success) {
        setProductToDelete(null);
      } else {
        setError(res.error || "Error al eliminar el producto.");
      }
    } catch (err) {
      console.error("Error deleting product:", err);
      setError("Error de red. Intenta de nuevo.");
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products;
    const query = searchQuery.toLowerCase();
    return products.filter((p) => {
      return (
        p.name.toLowerCase().includes(query) ||
        (p.description && p.description.toLowerCase().includes(query)) ||
        (p.category && p.category.name.toLowerCase().includes(query))
      );
    });
  }, [products, searchQuery]);

  return (
    <div className="animate-fade-in pb-8">
      {/* Header */}
      <div className="flex justify-between items-start gap-4 mb-8 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Package size={16} className="text-accent" />
            <span className="font-mono text-[0.65rem] font-medium text-accent tracking-[0.15em] uppercase">
              Inventario
            </span>
          </div>
          <h1 className="font-serif text-[clamp(2rem,5vw,2.75rem)] text-text-primary m-0 leading-[1.1]">
            Productos
          </h1>
          <p className="text-text-muted mt-2.5 text-[0.95rem]">
            {products.length} artículos registrados
          </p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-[280px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-surface-deep border border-border-subtle shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] rounded-lg text-text-primary text-[13px] font-sans transition-all duration-200 ease-[var(--ease-snappy)] outline-none hover:border-border-default focus:border-accent focus:shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_0_0_1px_var(--color-accent),0_0_12px_rgba(229,183,69,0.1)] focus:bg-surface-deepest placeholder:text-text-muted/60"
            />
          </div>
          <Button onClick={() => {
            closeModals();
            setIsModalOpen(true);
          }} className="shrink-0">
            <Plus size={16} />
            <span className="hidden sm:inline">Nuevo Producto</span>
          </Button>
        </div>
      </div>

      {openDropdownId && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setOpenDropdownId(null)}
        />
      )}

      {/* Content */}
      {products.length === 0 ? (
        <div className="bg-surface-base border border-border-subtle rounded-xl py-16 px-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
          <Package
            size={40}
            className="text-text-muted/50 mx-auto mb-5"
            strokeWidth={1.5}
          />
          <p className="text-text-secondary text-[0.95rem] mb-1">
            No hay productos registrados.
          </p>
          <p className="text-text-muted text-[0.85rem]">
            Crea el primer producto para comenzar.
          </p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-surface-base border border-border-subtle rounded-xl py-16 px-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
          <Search
            size={40}
            className="text-text-muted/50 mx-auto mb-5"
            strokeWidth={1.5}
          />
          <p className="text-text-secondary text-[0.95rem] mb-1">
            No se encontraron resultados
          </p>
          <p className="text-text-muted text-[0.85rem]">
            No hay productos que coincidan con "{searchQuery}".
          </p>
        </div>
      ) : (
        <>
          {/* ═══ Desktop: Table ═══ */}
          <div className="hidden md:block bg-surface-base rounded-xl border border-border-subtle shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border-subtle bg-surface-deep/50">
                  {["Producto", "Categoría", "Precio", "Stock", ""].map((h, index) => (
                    <th
                      key={index}
                      className="px-6 py-4 text-left font-mono text-[0.68rem] text-text-muted uppercase tracking-[0.08em]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((prod, i) => (
                  <tr
                    key={prod.id}
                    className={`
                      transition-colors duration-150 ease-[var(--ease-snappy)] cursor-default hover:bg-white/[0.02]
                      ${i < filteredProducts.length - 1 ? "border-b border-border-subtle" : "border-none"}
                    `}
                  >
                    <td className="px-6 py-4">
                      <div className="text-[14px] font-medium text-text-primary">
                        {prod.name}
                      </div>
                      {prod.description && (
                        <div className="text-[12.5px] text-text-muted mt-1 max-w-[320px] overflow-hidden text-ellipsis whitespace-nowrap">
                          {prod.description}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="badge bg-white/[0.04] text-text-secondary border border-border-subtle text-[11px] font-medium px-2 py-1 rounded">
                        {prod.category?.name || "N/A"}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-[13px] text-accent">
                      ${prod.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <StockBadge quantity={prod.quantity} />
                    </td>
                    <td className={`px-6 py-4 relative text-right ${openDropdownId === prod.id ? "z-50" : ""}`}>
                      <button
                        onClick={() => setOpenDropdownId(openDropdownId === prod.id ? null : prod.id)}
                        className="p-1.5 rounded-md hover:bg-white/10 text-text-muted hover:text-text-primary transition-colors z-10 relative"
                      >
                        <MoreVertical size={16} />
                      </button>
                      
                      {openDropdownId === prod.id && (
                        <div className="absolute right-8 top-10 w-36 bg-surface-deepest border border-border-default rounded-lg shadow-[0_4px_24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)] z-50 overflow-hidden animate-scale-in origin-top-right">
                          <button
                            onClick={() => openEditModal(prod)}
                            className="w-full px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-white/5 flex items-center gap-2 transition-colors"
                          >
                            <Edit2 size={14} className="text-text-muted" />
                            Editar
                          </button>
                          <button
                            onClick={() => {
                              setProductToDelete(prod);
                              setOpenDropdownId(null);
                            }}
                            className="w-full px-3 py-2.5 text-left text-[13px] text-danger hover:bg-danger/10 flex items-center gap-2 transition-colors"
                          >
                            <Trash2 size={14} />
                            Eliminar
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ═══ Mobile: Cards ═══ */}
          <div className="flex flex-col gap-3 md:hidden stagger-children">
            {filteredProducts.map((prod) => (
              <div key={prod.id} className={`bg-surface-base border border-border-subtle rounded-xl p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] ${openDropdownId === prod.id ? "relative z-50" : ""}`}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 min-w-0 pr-4">
                    <h3 className="font-sans text-[14px] font-medium text-text-primary m-0">
                      {prod.name}
                    </h3>
                    {prod.description && (
                      <p className="text-[12.5px] text-text-muted mt-1.5 overflow-hidden text-ellipsis whitespace-nowrap">
                        {prod.description}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="relative">
                      <button
                        onClick={() => setOpenDropdownId(openDropdownId === prod.id ? null : prod.id)}
                        className="p-1 -mr-1 rounded hover:bg-white/10 text-text-muted"
                      >
                        <MoreVertical size={16} />
                      </button>
                      
                      {openDropdownId === prod.id && (
                        <div className="absolute right-0 top-6 w-36 bg-surface-deepest border border-border-default rounded-lg shadow-[0_4px_24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)] z-50 overflow-hidden animate-scale-in origin-top-right">
                          <button
                            onClick={() => openEditModal(prod)}
                            className="w-full px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-white/5 flex items-center gap-2"
                          >
                            <Edit2 size={14} className="text-text-muted" />
                            Editar
                          </button>
                          <button
                            onClick={() => {
                              setProductToDelete(prod);
                              setOpenDropdownId(null);
                            }}
                            className="w-full px-3 py-2.5 text-left text-[13px] text-danger hover:bg-danger/10 flex items-center gap-2"
                          >
                            <Trash2 size={14} />
                            Eliminar
                          </button>
                        </div>
                      )}
                    </div>
                    <span className="font-mono text-[13px] text-accent mt-0.5">
                      ${prod.price.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="badge bg-white/[0.04] text-text-secondary border border-border-subtle text-[11px] font-medium px-2 py-1 rounded flex items-center gap-1.5">
                    <Layers size={10} />
                    {prod.category?.name || "N/A"}
                  </span>
                  <StockBadge quantity={prod.quantity} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ═══ Create/Edit Modal ═══ */}
      <Modal.Root
        isOpen={isModalOpen}
        onClose={closeModals}
      >
        <Modal.Header>
          {editingProduct ? "Editar Producto" : "Nuevo Producto"}
        </Modal.Header>
        <Modal.Body>
          {categories.length === 0 ? (
            <div className="p-4 bg-warning/10 border border-warning/20 rounded-md text-warning text-[0.85rem]">
              Debes crear al menos una categoría antes de registrar un producto.
            </div>
          ) : (
            <form
              onSubmit={handleSave}
              className="flex flex-col gap-4"
            >
              <Input
                label="Nombre del producto"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                autoFocus
                placeholder="Ej. Resmas de papel carta"
              />
              <Input
                label="Descripción (opcional)"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Breve descripción del artículo"
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Precio"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  placeholder="0.00"
                />
                <Input
                  label="Cantidad"
                  name="quantity"
                  type="number"
                  min="0"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.78rem] font-medium text-text-secondary tracking-[0.02em]">
                  Categoría
                </label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleInputChange}
                  required
                  className={selectClasses}
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p className="text-danger text-[12.5px] font-medium leading-none mt-1">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={closeModals}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? "Guardando…" : "Guardar"}
                </Button>
              </div>
            </form>
          )}
        </Modal.Body>
      </Modal.Root>

      {/* ═══ Delete Modal ═══ */}
      <Modal.Root
        isOpen={!!productToDelete}
        onClose={() => setProductToDelete(null)}
      >
        <Modal.Header>Eliminar Producto</Modal.Header>
        <Modal.Body>
          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-danger/5 border border-danger/20">
              <AlertTriangle size={24} className="text-danger shrink-0 mt-0.5" />
              <div>
                <h4 className="text-text-primary text-[14px] font-medium m-0 mb-1">
                  ¿Estás seguro de eliminar este producto?
                </h4>
                <p className="text-text-muted text-[13px] m-0">
                  Esta acción no se puede deshacer. Se perderán todos los datos y el historial asociado a <strong>{productToDelete?.name}</strong>.
                </p>
              </div>
            </div>

            {error && (
              <p className="text-danger text-[12.5px] font-medium leading-none px-1">
                {error}
              </p>
            )}
            
            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setProductToDelete(null)}
                disabled={saving}
              >
                Cancelar
              </Button>
              <Button 
                type="button" 
                variant="danger" 
                onClick={handleDelete}
                disabled={saving}
              >
                {saving ? "Eliminando…" : "Sí, eliminar"}
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal.Root>
    </div>
  );
}
