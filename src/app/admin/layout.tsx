'use client';

import { useSession, signOut, SessionProvider } from 'next-auth/react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, FileText, Briefcase, Mail, Users, LogOut, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';

function AdminSidebar({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (v: boolean) => void }) {
  const pathname = usePathname();

  const links = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Blog Posts', href: '/admin/blog', icon: FileText },
    { name: 'Case Studies', href: '/admin/case-studies', icon: Briefcase },
    { name: 'Messages', href: '/admin/contacts', icon: Mail },
    { name: 'Subscribers', href: '/admin/subscribers', icon: Users },
  ];

  return (
    <>
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-burgundy-dark text-cream transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 flex flex-col`}>
        <div className="flex items-center justify-between p-6 h-20 border-b border-burgundy/30">
          <Link href="/admin/dashboard" className="text-xl font-heading font-bold text-gold">Aurevix Admin</Link>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-cream hover:text-gold transition">
            <X size={24} />
          </button>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-burgundy text-white' : 'text-cream/80 hover:bg-burgundy/50 hover:text-white'}`}
              >
                <Icon size={20} />
                <span className="font-medium">{link.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-burgundy/30">
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            className="flex items-center space-x-3 px-4 py-3 w-full text-left text-cream/80 hover:bg-burgundy/50 hover:text-white rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated' && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [status, pathname, router]);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center bg-cream"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-burgundy"></div></div>;
  }

  if (status === 'authenticated') {
    return (
      <div className="flex h-screen bg-cream overflow-hidden">
        <Toaster position="top-right" />
        <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden text-dark-text hover:text-burgundy transition">
              <Menu size={24} />
            </button>
            <div className="ml-auto flex items-center space-x-4">
              <div className="text-sm">
                <p className="font-medium text-dark-text">Admin User</p>
                <p className="text-gray-500">{session.user?.email}</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-burgundy flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-cream p-6">
            {children}
          </main>
        </div>
      </div>
    );
  }

  return null;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </SessionProvider>
  );
}
