import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { unlink } from 'fs/promises';
import path from 'path';

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string; mediaId: string }> }
) {
    try {
        const { mediaId: mediaIdParam } = await params;
        const mediaId = parseInt(mediaIdParam);

        // Get media to delete file
        const media = await prisma.media.findUnique({
            where: { id: mediaId },
        });

        if (media) {
            // Delete file from filesystem
            try {
                const filepath = path.join(process.cwd(), 'public', media.path);
                await unlink(filepath);
            } catch (e) {
                console.error('Failed to delete file:', e);
            }

            // Delete from database
            await prisma.media.delete({
                where: { id: mediaId },
            });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to delete media' }, { status: 500 });
    }
}
