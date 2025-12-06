import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const friend = await prisma.friend.findUnique({
            where: { id: parseInt(id) },
            include: { socials: true },
        });

        if (!friend) {
            return NextResponse.json({ error: 'Friend not found' }, { status: 404 });
        }

        return NextResponse.json(friend);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch friend' }, { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { name, bio, imagePath, socials, email, phone, address, notes, birthday, createdAt, tags } = body;

        // Transaction to update friend and replace socials
        const updatedFriend = await prisma.$transaction(async (tx) => {
            const friend = await tx.friend.update({
                where: { id: parseInt(id) },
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
                    tags: {
                        set: tags?.map((id: number) => ({ id })) || [],
                    },
                },
            });

            if (socials) {
                // Delete existing socials
                await tx.socialLink.deleteMany({
                    where: { friendId: parseInt(id) },
                });

                // Create new socials
                await tx.socialLink.createMany({
                    data: socials.map((s: any) => ({ ...s, friendId: parseInt(id) })),
                });
            }

            return friend;
        });

        return NextResponse.json(updatedFriend);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update friend' }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await prisma.friend.delete({
            where: { id: parseInt(id) },
        });

        return NextResponse.json({ message: 'Friend deleted' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete friend' }, { status: 500 });
    }
}
