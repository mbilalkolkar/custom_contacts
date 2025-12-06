import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
    try {
        const tags = await prisma.tag.findMany({
            orderBy: { name: 'asc' },
        });
        return NextResponse.json(tags);
    } catch (error) {
        return NextResponse.json({ error: 'Error fetching tags' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const { name, color } = await request.json();

        if (!name || !color) {
            return NextResponse.json({ error: 'Name and color are required' }, { status: 400 });
        }

        const tag = await prisma.tag.create({
            data: { name, color },
        });
        return NextResponse.json(tag);
    } catch (error) {
        return NextResponse.json({ error: 'Error creating tag' }, { status: 500 });
    }
}
