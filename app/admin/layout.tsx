import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { signOut } from '@/lib/auth';
import { LayoutDashboard, Settings, Layers, Image as ImageIcon, MessageSquare, Calendar, LogOut } from 'lucide-react';
import { Role } from '@prisma/client';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user || session.user.role !== Role.ADMIN) {
    redirect('/login');
  }

  const navItems = [
    { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
    { href: '/admin/configuration', icon: Settings, label: 'Configuration' },
    { href: '/admin/services', icon: Layers, label: 'Services' },
    { href: '/admin/galerie', icon: ImageIcon, label: 'Galerie' },
    { href: '/admin/temoignages', icon: MessageSquare, label: 'Témoignages' },
    { href: '/admin/rendez-vous', icon: Calendar, label: 'Rendez-vous' },
  ];

  return (
    <div className="flex min-h-screen bg-muted/50">
      {/* Sidebar */}
      <aside className="hidden w-64 border-r bg-card md:block">
        <div className="flex h-16 items-center border-b px-6">
          <span className="text-lg font-bold text-primary">RehabConnect</span>
          <span className="ml-2 text-xs text-muted-foreground">Admin</span>
        </div>
        <nav className="space-y-1 p-4">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button variant="ghost" className="w-full justify-start">
                <item.icon className="mr-2 h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-4 left-4 right-4">
          <form
            action={async () => {
              'use server';
              await signOut({ redirectTo: '/login' });
            }}
          >
            <Button variant="ghost" className="w-full justify-start">
              <LogOut className="mr-2 h-4 w-4" />
              Déconnexion
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <header className="flex h-16 items-center justify-between border-b bg-card px-6">
          <h1 className="text-lg font-semibold">Administration</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">
              {session.user.name || session.user.email}
            </span>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
