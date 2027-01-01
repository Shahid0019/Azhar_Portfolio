'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AdminLayoutWrapperNew } from '@/components/common/admin-layout-wrapper';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const initialFormData = {
    title: '',
    description: '',
    categoryId: '',
    type: 'portrate',
    role: 'Cinematographer',
    cameraUsed: '',
    embedCode: '',
    thumbnailUrl: '',
    order: '0',
    featured: false,
  };

  const [formData, setFormData] = useState(initialFormData);

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projectsData, categoriesData] = await Promise.all([
        apiClient.projects.getProjects(),
        apiClient.categories.getCategories(),
      ]);

      setProjects(projectsData || []);
      setCategories(categoriesData || []);
    } catch (error) {
      console.error('[Frontend] Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSaving(true);

    try {
      const projectPayload = {
        ...formData,
        order: parseInt(formData.order),
      };

      if (editingId) {
        await apiClient.projects.updateProject(editingId, projectPayload);
      } else {
        await apiClient.projects.createProject(projectPayload);
      }

      setFormData(initialFormData);
      setEditingId(null);
      setShowForm(false);

      loadData();
    } catch (error: any) {
      console.error('[Frontend] Error saving project:', error);

      alert(
        error?.message || 'Error saving project'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (project: any) => {
    setFormData({
      title: project.title || '',
      description: project.description || '',
      categoryId: project.categoryId?._id || project.categoryId || '',
      type: project.type || 'portrate',
      role: project.role || 'Cinematographer',
      cameraUsed: project.cameraUsed || '',
      embedCode: project.embedCode || '',
      thumbnailUrl: project.thumbnailUrl || '',
      order: project.order?.toString() || '0',
      featured: project.featured || false,
    });

    setEditingId(project._id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    const confirmDelete = confirm(
      'Are you sure you want to delete this project?'
    );

    if (!confirmDelete) return;

    try {
      await apiClient.projects.deleteProject(id);

      loadData();
    } catch (error) {
      console.error('[Frontend] Error deleting project:', error);

      alert('Error deleting project');
    }
  };

  return (
    <AdminLayoutWrapperNew>
      <div className="min-h-screen bg-[#0a0a0a]">
      {/* HEADER */}
      <div className="border-b border-border bg-secondary/30 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-light tracking-widest text-foreground">
                PROJECTS
              </h1>

              <p className="text-foreground/60 text-sm mt-1">
                Manage your portfolio works
              </p>
            </div>

            <div className="flex gap-4">
              <Link href="/admin/dashboard">
                <Button
                  variant="outline"
                  className="tracking-wider"
                >
                  Back
                </Button>
              </Link>

              <Button
                onClick={() => {
                  setFormData(initialFormData);
                  setEditingId(null);
                  setShowForm(!showForm);
                }}
                className="bg-foreground text-background hover:bg-foreground/90 font-light tracking-wider"
              >
                {showForm ? 'Cancel' : 'Add Project'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {showForm && (
          <div className="bg-secondary/50 border border-border rounded p-8 mb-8">
            <h2 className="text-xl font-light tracking-widest text-foreground mb-6">
              {editingId ? 'Edit Project' : 'Add New Project'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* TITLE + CATEGORY */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-light text-foreground/80 mb-2">
                    Project Title *
                  </label>

                  <Input
                    type="text"
                    placeholder="Project title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        title: e.target.value,
                      })
                    }
                    required
                    className="bg-secondary/50 border-border text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-light text-foreground/80 mb-2">
                    Category *
                  </label>

                  <select
                    value={formData.categoryId}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        categoryId: e.target.value,
                      })
                    }
                    required
                    className="w-full bg-secondary/50 border border-border rounded px-4 py-2 text-foreground text-sm"
                  >
                    <option value="">Select a category</option>

                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-light text-foreground/80 mb-2">
                    Orientation
                  </label>

                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        type: e.target.value,
                      })
                    }
                    className="w-full bg-secondary/50 border border-border rounded px-4 py-2 text-foreground text-sm"
                  >
                    <option value="portrate">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="block text-sm font-light text-foreground/80 mb-2">
                  Description *
                </label>

                <textarea
                  placeholder="Project description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  required
                  rows={3}
                  className="w-full bg-secondary/50 border border-border rounded px-4 py-2 text-foreground text-sm focus:outline-none"
                />
              </div>

              {/* ROLE + CAMERA */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-light text-foreground/80 mb-2">
                    Role
                  </label>

                  <Input
                    type="text"
                    placeholder="Cinematographer"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        role: e.target.value,
                      })
                    }
                    className="bg-secondary/50 border-border text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-light text-foreground/80 mb-2">
                    Camera Used
                  </label>

                  <Input
                    type="text"
                    placeholder="e.g., RED Komodo"
                    value={formData.cameraUsed}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        cameraUsed: e.target.value,
                      })
                    }
                    className="bg-secondary/50 border-border text-foreground"
                  />
                </div>
              </div>

              {/* EMBED CODE */}
              <div>
                <label className="block text-sm font-light text-foreground/80 mb-2">
                  Video Link or Embed Code *
                </label>

                <textarea
                  placeholder='Paste an Instagram or YouTube link, or a full iframe'
                  value={formData.embedCode}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      embedCode: e.target.value,
                    })
                  }
                  required
                  rows={4}
                  className="w-full bg-secondary/50 border border-border rounded px-4 py-2 text-foreground text-sm focus:outline-none font-mono text-xs"
                />

                <p className="text-xs text-foreground/50 mt-2">
                  Instagram or YouTube → Share → Copy link
                </p>
              </div>

              {/* THUMBNAIL */}
              <div>
                <label className="block text-sm font-light text-foreground/80 mb-2">
                  Thumbnail URL
                </label>

                <Input
                  type="text"
                  placeholder="https://... or /work/photo.jpg"
                  value={formData.thumbnailUrl}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      thumbnailUrl: e.target.value,
                    })
                  }
                  className="bg-secondary/50 border-border text-foreground"
                />
              </div>

              {/* ORDER */}
              <div>
                <label className="block text-sm font-light text-foreground/80 mb-2">
                  Display Order
                </label>

                <Input
                  type="number"
                  value={formData.order}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      order: e.target.value,
                    })
                  }
                  className="bg-secondary/50 border-border text-foreground"
                />
              </div>

              {/* FEATURED TOGGLE */}
              <div className="flex items-center justify-between border border-border rounded px-4 py-4 bg-secondary/50">
                <div>
                  <p className="text-sm text-foreground">
                    Featured Project
                  </p>

                  <p className="text-xs text-foreground/50 mt-1">
                    Only one project can be featured
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      featured: !formData.featured,
                    })
                  }
                  className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                    formData.featured
                      ? 'bg-green-500'
                      : 'bg-zinc-700'
                  }`}
                >
                  <span
                    className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                      formData.featured
                        ? 'translate-x-7'
                        : ''
                    }`}
                  />
                </button>
              </div>

              {/* SUBMIT */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isSaving}
                  className="bg-foreground text-background hover:bg-foreground/90"
                >
                  {isSaving
                    ? 'Saving...'
                    : editingId
                    ? 'Update'
                    : 'Create'}{' '}
                  Project
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* PROJECTS LIST */}
        {isLoading ? (
          <div className="text-center text-foreground/60">
            Loading projects...
          </div>
        ) : (
          <div className="bg-secondary/50 border border-border rounded overflow-hidden">
            {projects.length === 0 ? (
              <div className="p-8 text-center text-foreground/60">
                No projects found. Create your first one!
              </div>
            ) : (
              <div className="divide-y divide-border">
                {projects.map((project) => (
                  <div
                    key={project._id}
                    className="p-6 hover:bg-secondary/70 transition-colors"
                  >
                    <div className="flex justify-between items-start gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <p className="text-foreground font-light text-lg">
                            {project.title}
                          </p>

                          {project.featured && (
                            <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                              Featured
                            </span>
                          )}
                        </div>

                        <p className="text-foreground/60 text-sm mt-1">
                          Category:{' '}
                          <span className="text-foreground">
                            {project.categoryName}
                          </span>
                        </p>

                        <p className="text-foreground/50 text-xs mt-2 line-clamp-2">
                          {project.description}
                        </p>

                        <div className="flex gap-4 mt-3 text-xs text-foreground/50 flex-wrap">
                          {project.role && (
                            <span>
                              Role: {project.role}
                            </span>
                          )}

                          {project.type && (
                            <span>
                              Type:{' '}
                              {project.type === 'landscape'
                                ? 'Landscape'
                                : 'Portrait'}
                            </span>
                          )}

                          {project.cameraUsed && (
                            <span>
                              Camera: {project.cameraUsed}
                            </span>
                          )}

                          <span>
                            Order: {project.order}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(project)}
                          className="tracking-wider"
                        >
                          Edit
                        </Button>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            handleDelete(project._id)
                          }
                          className="tracking-wider text-red-400 hover:bg-red-500/10"
                        >
                          Delete
                        </Button>
                      </div>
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
