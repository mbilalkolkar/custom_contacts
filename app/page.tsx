import { prisma } from '@/lib/prisma';
import FriendCard from '@/components/FriendCard';
import Layout from '@/components/Layout';

// Force dynamic rendering to ensure we always get the latest data
export const dynamic = 'force-dynamic';

export default async function Home() {
  const friends = await prisma.friend.findMany({
    include: {
      socials: true,
      tags: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <Layout>
      <div className="mb-12">
        <h1 className="text-5xl font-bold mb-3">My Circles</h1>
        <p className="text-gray-400 text-lg">Manage your friends and connections in one beautiful place.</p>
      </div>

      {friends.length === 0 ? (
        <div className="glass-panel p-16 text-center max-w-2xl mx-auto">
          <div className="w-20 h-20 rounded-full bg-indigo-500/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-white mb-3">No friends yet</h2>
          <p className="text-gray-400 mb-6">Start building your network by adding your first friend!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {friends.map((friend) => (
            <FriendCard key={friend.id} friend={friend} />
          ))}
        </div>
      )}
    </Layout>
  );
}
