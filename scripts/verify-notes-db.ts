import { prisma } from '../lib/prisma';

async function main() {
    console.log('Verifying DB notes field...');

    // 1. Get the first friend
    const friend = await prisma.friend.findFirst();
    if (!friend) {
        console.log('No friends found to test.');
        return;
    }
    console.log(`Testing with friend: ${friend.name} (ID: ${friend.id})`);

    // 2. Update notes
    const testNote = `Test note generated at ${new Date().toISOString()}`;
    console.log(`Attempting to update notes to: "${testNote}"`);

    const updated = await prisma.friend.update({
        where: { id: friend.id },
        data: { notes: testNote }
    });

    // 3. Verify update
    if (updated.notes === testNote) {
        console.log('SUCCESS: Notes updated and retrieved correctly from DB.');
    } else {
        console.error('FAILURE: Notes did not match after update.');
        console.error('Expected:', testNote);
        console.error('Got:', updated.notes);
    }
}

main()
    .catch(e => {
        console.error('ERROR:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
