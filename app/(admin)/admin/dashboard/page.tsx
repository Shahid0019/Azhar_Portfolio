'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';
import { AdminLayoutWrapperNew } from '@/components/common/admin-layout-wrapper';
// ─── Types ────────────────────────────────────────────────────────────────────
interface Contact {
  status: string;
  name?: string;
  email?: string;
  createdAt?: string;
}

interface ActivityItem {
  id: string;
  type: 'inquiry' | 'project' | 'category' | 'photo';
  label: string;
  time: string;
  status?: 'pending' | 'done' | 'info';
}

// ─── Stat Box ─────────────────────────────────────────────────────────────────
function StatBox({
  label,
  value,
  loading,
  accent,
}: {
  label: string;
  value: number;
  loading: boolean;
  accent?: boolean;
}) {
  return (
    <div className="bg-[#141414] border border-[#1f1f1f] rounded-xl p-5 hover:border-[#2a2a2a] hover:bg-[#161616] transition-all">
      <p className="text-xs text-[#666] mb-3 uppercase tracking-widest font-medium">
        {label}
      </p>
      {loading ? (
        <div className="h-8 w-16 bg-[#1f1f1f] rounded animate-pulse" />
      ) : (
        <p className={`text-3xl font-bold tracking-tight ${accent ? 'text-[#e8a020]' : 'text-[#f0f0ee]'}`}>
          {value}
        </p>
      )}
    </div>
  );
}

// ─── Activity Row ─────────────────────────────────────────────────────────────
function ActivityRow({ item }: { item: ActivityItem }) {
  const dotColor =
    item.status === 'pending'
      ? 'bg-amber-600'
      : item.status === 'done'
      ? 'bg-green-600'
      : 'bg-slate-600';

  const badgeBg =
    item.status === 'pending'
      ? 'bg-amber-950 text-amber-500'
      : item.status === 'done'
      ? 'bg-green-950 text-green-500'
      : '';

  return (
    <div className="flex items-center gap-3 p-4 border-b border-[#1f1f1f] hover:bg-[#161616] transition-colors last:border-b-0">
      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-[#d0d0d0] mb-0.5 truncate">{item.label}</p>
        <p className="text-xs text-[#555]">{item.time}</p>
      </div>
      {item.status && item.status !== 'info' && (
        <span className={`text-xs px-2 py-1 rounded font-semibold whitespace-nowrap ${badgeBg}`}>
          {item.status === 'pending' ? 'Pending' : 'Done'}
        </span>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [projectCount, setProjectCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [photoCount, setPhotoCount] = useState(0);
  const [contactCount, setContactCount] = useState(0);
  const [pendingContacts, setPendingContacts] = useState(0);
  const [recentActivity, setRecentActivity] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [projects, categories, contacts, photos] = await Promise.all([
          apiClient.projects.getProjects(),
          apiClient.categories.getCategories(),
          apiClient.contacts.getContactSubmissions(),
          apiClient.photos.getPhotos(),
        ]);

        setProjectCount(projects?.length || 0);
        setCategoryCount(categories?.length || 0);
        setPhotoCount(photos?.length || 0);
        setContactCount(contacts?.length || 0);

        const pending = contacts?.filter((c: Contact) => c.status === 'pending') || [];
        setPendingContacts(pending.length);

        const activity: ActivityItem[] = (contacts || [])
          .slice(0, 5)
          .map((c: Contact, i: number) => ({
            id: String(i),
            type: 'inquiry',
            label: c.name ? `New inquiry from ${c.name}` : 'New contact inquiry',
            time: c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'Recently',
            status: c.status === 'pending' ? 'pending' : 'done',
          }));

        setRecentActivity(activity);
      } catch (error) {
        console.error('[Frontend] Dashboard error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  return (
    <AdminLayoutWrapperNew>
      <div className="flex flex-col flex-1">
        {/* Header */}
        <div className="px-8 py-6 border-b border-[#1a1a1a]">
          <h2 className="text-2xl font-semibold text-[#f0f0ee] mb-1 tracking-tight">
            Overview
          </h2>
          <p className="text-sm text-[#666]">
            Your portfolio statistics and recent activity
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* Statistics */}
          <section className="mb-10">
            <h3 className="text-xs font-semibold text-[#555] mb-4 uppercase tracking-widest">
              Key Metrics
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
              <StatBox label="Projects" value={projectCount} loading={isLoading} />
              <StatBox label="Categories" value={categoryCount} loading={isLoading} />
              <StatBox label="Photos" value={photoCount} loading={isLoading} />
              <StatBox label="Inquiries" value={contactCount} loading={isLoading} />
              <StatBox label="Pending" value={pendingContacts} loading={isLoading} accent />
            </div>
          </section>

          {/* Activity Feed */}
          <section>
            <h3 className="text-xs font-semibold text-[#555] mb-4 uppercase tracking-widest">
              Recent Activity
            </h3>
            <div className="bg-[#141414] border border-[#1f1f1f] rounded-xl overflow-hidden">
              {isLoading ? (
                <p className="p-8 text-center text-[#555] text-sm">Loading activity...</p>
              ) : recentActivity.length === 0 ? (
                <p className="p-8 text-center text-[#555] text-sm">No recent activity yet.</p>
              ) : (
                recentActivity.map((item) => <ActivityRow key={item.id} item={item} />)
              )}
            </div>
          </section>
        </div>
      </div>
    </AdminLayoutWrapperNew>
  );
}
