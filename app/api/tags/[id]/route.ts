import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const { name, color } = await request.json();
        const tag = await prisma.tag.update({
            where: { id: parseInt(id) },
            data: { name, color },
        });
        return NextResponse.json(tag);
    } catch (error) {
        return NextResponse.json({ error: 'Error updating tag' }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await prisma.tag.delete({
            where: { id: parseInt(id) },
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Error deleting tag' }, { status: 500 });
    }
}
