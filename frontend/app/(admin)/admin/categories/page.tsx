"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminLayoutWrapperNew } from "@/components/common/admin-layout-wrapper";
import { apiClient } from "@/lib/api";

// 1. Define a clear interface for your category data
interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  thumbnailUrl?: string;
}

// Auto-generate a URL-friendly slug from the category name
const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

export default function CategoriesPage() {
  // 2. Apply the interface to your state
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    thumbnailUrl: "",
  });
  // Tracks whether the user has manually edited the slug, so we stop
  // auto-generating it from the name once they've customized it
  const [slugEdited, setSlugEdited] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await apiClient.categories.getCategories();
      setCategories(data || []);
    } catch (error) {
      console.error("[Frontend] Error loading categories:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.thumbnailUrl.trim()) {
      alert("Thumbnail is required");
      return;
    }

    setIsSaving(true);

    try {
      if (editingId) {
        await apiClient.categories.updateCategory(
          editingId,
          {
          name:formData.name,
          slug:formData.slug,
          description:formData.description,
          thumbnailUrl:formData.thumbnailUrl || "",
          }
        );
      } else {
        await apiClient.categories.createCategory(
          {
          name:formData.name,
          slug:formData.slug,
          description:formData.description,
          thumbnailUrl:formData.thumbnailUrl || "",
          }
        );
      }
      
      // Reset form properly
      setFormData({ name: "", slug: "", description: "", thumbnailUrl: "" });
      setSlugEdited(false);
      setEditingId(null);
      setShowForm(false);
      loadCategories();
    } catch (error) {
      console.error("[Frontend] Error saving category:", error);
      alert("Error saving category");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (category: Category) => {
    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description || "",
      thumbnailUrl: category.thumbnailUrl || "",
    });
    // Existing category already has a slug - don't auto-overwrite it
    setSlugEdited(true);
    setEditingId(category._id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      await apiClient.categories.deleteCategory(id);
      loadCategories();
    } catch (error) {
      console.error("[Frontend] Error deleting category:", error);
      alert("Error deleting category");
    }
  };

  return (
    <AdminLayoutWrapperNew>
      <div className="min-h-screen bg-[#0a0a0a]">
        {/* Header */}
        <div className="border-b border-border bg-secondary/30 backdrop-blur sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-light tracking-widest text-foreground">
                  CATEGORIES
                </h1>
                <p className="text-foreground/60 text-sm mt-1">
                  Manage work categories
                </p>
              </div>
              <div className="flex gap-4">
                <Link href="/admin/dashboard">
                  <Button variant="outline" className="tracking-wider">
                    Back
                  </Button>
                </Link>
                <Button
                  onClick={() => {
                    setFormData({
                      name: "",
                      slug: "",
                      description: "",
                      thumbnailUrl: "",
                    });
                    setSlugEdited(false);
                    setEditingId(null);
                    setShowForm(!showForm);
                  }}
                  className="bg-foreground text-background hover:bg-foreground/90 font-light tracking-wider"
                >
                  {showForm ? "Cancel" : "Add Category"}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {showForm && (
            <div className="bg-secondary/50 border border-border rounded p-8 mb-8">
              <h2 className="text-xl font-light tracking-widest text-foreground mb-6">
                {editingId ? "Edit Category" : "Add New Category"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-light text-foreground/80 mb-2">
                      Category Name
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g., Music Videos"
                      value={formData.name}
                      onChange={(e) => {
                        const name = e.target.value;
                        setFormData((prev) => ({
                          ...prev,
                          name,
                          slug: slugEdited ? prev.slug : slugify(name),
                        }));
                      }}
                      required
                      className="bg-secondary/50 border-border text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-light text-foreground/80 mb-2">
                      URL Slug (auto-generated)
                    </label>
                    <Input
                      type="text"
                      placeholder="music-videos"
                      value={formData.slug}
                      onChange={(e) => {
                        setSlugEdited(true);
                        setFormData({ ...formData, slug: e.target.value });
                      }}
                      required
                      className="bg-secondary/50 border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-light text-foreground/80 mb-2">
                    Thumbnail URL
                  </label>
                  <Input
                    type="text"
                    placeholder="https://example.com/thumb.jpg"
                    value={formData.thumbnailUrl} // Removed (formData as any) cast
                    onChange={(e) =>
                      setFormData({ ...formData, thumbnailUrl: e.target.value })
                    }
                    required
                    className="bg-secondary/50 border-border text-foreground"
                  />
                  <div className="mt-3">
                    <p className="text-xs text-foreground/60 mb-2">Preview</p>
                    <img
                      src={formData.thumbnailUrl || "/placeholder.jpg"} // Removed (formData as any) cast
                      alt="Thumbnail preview"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.jpg";
                      }}
                      className="w-48 h-28 object-cover rounded border border-border"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-light text-foreground/80 mb-2">
                    Description (Optional)
                  </label>
                  <Input
                    type="text"
                    placeholder="Short description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="bg-secondary/50 border-border text-foreground"
                  />
                </div>
                
                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    disabled={isSaving}
                    className="bg-foreground text-background hover:bg-foreground/90"
                  >
                    {isSaving ? "Saving..." : editingId ? "Update" : "Create"}{" "}
                    Category
                  </Button>
                </div>
              </form>
            </div>
          )}

          {isLoading ? (
            <div className="text-center text-foreground/60">
              Loading categories...
            </div>
          ) : (
            <div className="bg-secondary/50 border border-border rounded overflow-hidden">
              {categories.length === 0 ? (
                <div className="p-8 text-center text-foreground/60">
                  No categories found. Create your first one!
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {categories.map((category) => (
                    <div
                      key={category._id}
                      className="p-6 hover:bg-secondary/70 transition-colors flex justify-between items-center"
                    >
                      <div>
                        <p className="text-foreground font-light text-lg">
                          {category.name}
                        </p>
                        <p className="text-foreground/60 text-sm mt-1">
                          /{category.slug}
                        </p>
                        {category.description && (
                          <p className="text-foreground/50 text-xs mt-2">
                            {category.description}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(category)}
                          className="tracking-wider"
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(category._id)}
                          className="tracking-wider text-red-400 hover:bg-red-500/10"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AdminLayoutWrapperNew>
  );
}