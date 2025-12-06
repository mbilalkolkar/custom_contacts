import { prisma } from '@/lib/prisma';

async function main() {
    try {
        const friends = await prisma.friend.findMany({
            include: {
                tags: true,
            },
            take: 1,
        });
        console.log('Friends with tags:', JSON.stringify(friends, null, 2));
    } catch (error) {
        console.error('Error fetching friends:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
