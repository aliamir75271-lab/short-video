import { syncUser } from '@/lib/user';
import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';

export default async function DashboardPage() {
  const { userId } = await auth();

  // If not logged in, redirect to home
  if (!userId) {
    redirect('/');
  }

  // Automatically sync the user to Supabase when they visit the dashboard
  const syncResult = await syncUser();

  const user = await currentUser();

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      {/* Dashboard Header with Logout button */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-white/10 bg-black/50 backdrop-blur-md">
        <Link href="/" className="font-bold text-xl tracking-tight flex items-center gap-2">
          VideoAI
        </Link>
        <div className="flex items-center gap-4">
          <UserButton />
        </div>
      </header>

      <div className="flex-1 p-8 pt-12">
        <div className="max-w-4xl mx-auto w-full">
          <h1 className="text-4xl font-bold mb-6">
            Welcome to your Dashboard, {user?.firstName || 'Creator'}!
          </h1>
          
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
          <h2 className="text-xl font-semibold mb-2">Account Status</h2>
          <p className="text-zinc-400 mb-4">
            Your account is ready and fully synced with the Supabase database.
          </p>
          {syncResult?.error && (
            <p className="text-red-400 text-sm">
              Note: There was an issue syncing your account: {syncResult.error}
            </p>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
