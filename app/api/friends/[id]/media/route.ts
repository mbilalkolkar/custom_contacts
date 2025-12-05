import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { type, path } = await request.json();
        const { id } = await params;
        const friendId = parseInt(id);

        const media = await prisma.media.create({
            data: {
                type,
                path,
                friendId,
            },
        });

        return NextResponse.json(media);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to add media' }, { status: 500 });
    }
}
