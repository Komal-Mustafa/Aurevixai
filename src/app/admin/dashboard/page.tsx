'use client';

import { useState, useEffect } from 'react';
import { Mail, FileText, Briefcase, Users } from 'lucide-react';
import Link from 'next/link';
import type { DashboardStats } from '@/types';

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="animate-pulse flex space-x-4">Loading stats...</div>;
  }

  const statCards = [
    { title: 'Total Messages', value: stats?.totalContacts, icon: Mail, href: '/admin/contacts', badge: stats?.unreadContacts ? `${stats.unreadContacts} unread` : null },
    { title: 'Blog Posts', value: stats?.totalPosts, icon: FileText, href: '/admin/blog', subtitle: `${stats?.publishedPosts} published` },
    { title: 'Case Studies', value: stats?.totalCaseStudies, icon: Briefcase, href: '/admin/case-studies' },
    { title: 'Subscribers', value: stats?.totalSubscribers, icon: Users, href: '/admin/subscribers' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-dark-text mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <Link key={i} href={card.href}>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-cream rounded-lg">
                    <Icon className="text-burgundy" size={24} />
                  </div>
                  {card.badge && (
                    <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      {card.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-gray-500 text-sm font-medium">{card.title}</h3>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-dark-text">{card.value}</span>
                  {card.subtitle && <span className="text-sm text-gray-500">{card.subtitle}</span>}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/admin/blog" className="block w-full text-center py-2 px-4 bg-burgundy text-white rounded-lg hover:bg-burgundy-dark transition">
              New Blog Post
            </Link>
            <Link href="/admin/case-studies" className="block w-full text-center py-2 px-4 bg-white border border-burgundy text-burgundy rounded-lg hover:bg-cream transition">
              New Case Study
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
