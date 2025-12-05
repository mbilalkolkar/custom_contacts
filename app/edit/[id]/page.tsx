import { prisma } from '@/lib/prisma';
import Layout from '@/components/Layout';
import FriendForm from '@/components/FriendForm';
import { notFound } from 'next/navigation';

export default async function EditFriend({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const friend = await prisma.friend.findUnique({
        where: { id: parseInt(id) },
        include: { socials: true },
    });

    if (!friend) {
        notFound();
    }

    return (
        <Layout>
            <div className="max-w-2xl mx-auto mb-8">
                <a
                    href={`/friend/${id}`}
                    className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-6"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Profile
                </a>
                <FriendForm initialData={friend} isEdit />
            </div>
        </Layout>
    );
}
