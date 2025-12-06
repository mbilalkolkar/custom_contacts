import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const friends = await prisma.friend.findMany({
            include: { socials: true },
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(friends);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch friends' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, bio, imagePath, socials, email, phone, address, notes, birthday, createdAt, tags } = body;

        const friend = await prisma.friend.create({
            data: {
                name,
                bio,
                imagePath,
                email,
                phone,
                address,
                notes,
                birthday: birthday ? new Date(birthday) : null,
                createdAt: createdAt ? new Date(createdAt) : undefined,
                socials: {
                    create: socials, // Expecting array of { platform, url }
                },
                tags: {
                    connect: tags?.map((id: number) => ({ id })) || [],
                },
            },
            include: { socials: true },
        });

        return NextResponse.json(friend);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create friend' }, { status: 500 });
    }
}
