"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { CategoryIcon } from "@/components/products/product-card";
import { EmptyState } from "@/components/shared/common-blocks";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { formatRupiah } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useProductStore } from "@/stores/product-store";
import { useSellerStore } from "@/stores/seller-store";
import type { Product, ProductCategory } from "@/types";

export default function SellerProductsPage() {
  const user = useAuthStore((s) => s.user);
  const sellers = useSellerStore((s) => s.sellers);
  const { products, addProduct, updateProduct, deleteProduct } =
    useProductStore();

  const store =
    sellers.find((s) => s.ownerUserId === user?.id) ??
    sellers.find((s) => s.id === "store_kopi_kantin");
  const storeProducts = store
    ? products.filter((p) => p.sellerId === store.id)
    : [];

  const [editing, setEditing] = useState<Product | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("25000");
  const [stock, setStock] = useState("10");
  const [category, setCategory] = useState<ProductCategory>("Food & Drinks");
  const [condition, setCondition] =
    useState<Product["condition"]>("New");
  const [isAvailable, setIsAvailable] = useState(true);
  const [imageUrl, setImageUrl] = useState("");

  const openAdd = () => {
    setEditing(null);
    setName("");
    setDescription("");
    setPrice("25000");
    setStock("10");
    setCategory(store?.categoryFocus ?? "Other");
    setCondition("New");
    setIsAvailable(true);
    setImageUrl("");
    setFormOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setName(product.name);
    setDescription(product.description);
    setPrice(String(product.price));
    setStock(String(product.stock));
    setCategory(product.category);
    setCondition(product.condition);
    setIsAvailable(product.isAvailable);
    setImageUrl(product.imageUrl ?? "");
    setFormOpen(true);
  };

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImageUrl(String(reader.result ?? ""));
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!store) return;
    const parsedPrice = Number(price);
    const parsedStock = Math.max(0, Number(stock));
    if (!name.trim() || !description.trim() || parsedPrice <= 0) {
      toast.error("Please enter valid name, description, and positive price.");
      return;
    }

    if (editing) {
      updateProduct(editing.id, {
        name: name.trim(),
        description: description.trim(),
        price: parsedPrice,
        stock: parsedStock,
        category,
        condition,
        isAvailable: parsedStock > 0 ? isAvailable : false,
        imageUrl: imageUrl || undefined,
      });
      toast.success("Product updated.");
    } else {
      addProduct({
        id: `prod_${Date.now()}`,
        sellerId: store.id,
        name: name.trim(),
        description: description.trim(),
        price: parsedPrice,
        category,
        stock: parsedStock,
        isAvailable: parsedStock > 0 ? isAvailable : false,
        condition,
        rating: 5,
        reviewCount: 0,
        accentColor: store.accentColor,
        imageUrl: imageUrl || undefined,
        createdAt: new Date().toISOString(),
      });
      toast.success("Product added to catalog.");
    }
    setFormOpen(false);
  };

  const handleDelete = (product: Product) => {
    deleteProduct(product.id);
    toast.success(`Deleted "${product.name}".`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#626262]">
          {storeProducts.length} product(s) in {store?.name ?? "your store"}
        </p>
        <Button onClick={openAdd}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Product
        </Button>
      </div>

      {formOpen && (
        <Card className="p-5 sm:p-6">
          <h3 className="font-heading text-lg font-semibold text-[#252525]">
            {editing ? "Edit Product" : "Add New Product"}
          </h3>
          <form onSubmit={handleSave} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="prod-name">Product Name</Label>
                <Input
                  id="prod-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-cat">Category</Label>
                <Select
                  id="prod-cat"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as ProductCategory)
                  }
                >
                  {PRODUCT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="prod-desc">Description</Label>
              <Textarea
                id="prod-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="prod-price">Price (Rp)</Label>
                <Input
                  id="prod-price"
                  type="number"
                  min={1}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-stock">Stock</Label>
                <Input
                  id="prod-stock"
                  type="number"
                  min={0}
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-cond">Condition</Label>
                <Select
                  id="prod-cond"
                  value={condition}
                  onChange={(e) =>
                    setCondition(e.target.value as Product["condition"])
                  }
                >
                  <option value="New">New</option>
                  <option value="Like New">Like New</option>
                  <option value="Good (Used)">Good (Used)</option>
                </Select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#E0D6CE] bg-[#FFF8F3] px-3.5 py-2 text-xs text-[#626262] hover:border-[#F47721]">
                <Upload className="h-4 w-4 text-[#D95D13]" aria-hidden="true" />
                {imageUrl ? "Change image preview" : "Upload image preview"}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleImagePick}
                />
              </label>

              <label className="flex cursor-pointer items-center gap-2 text-sm text-[#252525]">
                <input
                  type="checkbox"
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                  className="h-4 w-4 accent-[#D95D13]"
                />
                Available for buyers
              </label>
            </div>

            <div className="flex gap-2">
              <Button type="submit">
                {editing ? "Save Changes" : "Create Product"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {storeProducts.length === 0 ? (
        <EmptyState
          icon={Plus}
          title="No products yet"
          message="Add your first campus listing so students can find your store."
          actionLabel="Add Product"
          onAction={openAdd}
        />
      ) : (
        <div className="space-y-3">
          {storeProducts.map((product) => {
            const inStock = product.isAvailable && product.stock > 0;
            return (
              <Card
                key={product.id}
                className="flex flex-wrap items-center justify-between gap-4 p-4"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                    style={{ backgroundColor: `${product.accentColor}16` }}
                  >
                    {product.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <CategoryIcon
                        category={product.category}
                        className="h-6 w-6"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#252525]">
                      {product.name}
                    </p>
                    <p className="text-xs font-bold text-[#C24F0E]">
                      {formatRupiah(product.price)}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      <Badge className="bg-[#FFF8F3] text-[#626262]">
                        {product.category}
                      </Badge>
                      <Badge
                        className={
                          !inStock
                            ? "bg-[#FCECEC] text-[#D94A4A]"
                            : product.stock <= 5
                              ? "bg-[#FFF4E0] text-[#B86F0C]"
                              : "bg-[#E9F6EF] text-[#2E9B65]"
                        }
                      >
                        Stock: {product.stock}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEdit(product)}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(product)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
