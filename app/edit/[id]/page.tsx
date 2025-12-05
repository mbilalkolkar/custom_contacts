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
            <FriendForm initialData={friend} isEdit />
        </Layout>
    );
}
