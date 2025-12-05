async function main() {
    const friendId = 4; // Assuming ID 4 exists from previous logs
    const baseUrl = 'http://localhost:3000/api/friends/' + friendId;

    console.log(`Testing API at ${baseUrl}...`);

    try {
        // 1. GET current data
        const getRes = await fetch(baseUrl);
        if (!getRes.ok) {
            throw new Error(`GET failed: ${getRes.status} ${getRes.statusText}`);
        }
        const initialData = await getRes.json();
        console.log('Current Notes:', initialData.notes);

        // 2. PUT update
        const testNote = `API Test Note ${new Date().toISOString()}`;
        console.log(`Updating notes to: "${testNote}"`);

        const putRes = await fetch(baseUrl, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...initialData,
                notes: testNote
            })
        });

        if (!putRes.ok) {
            throw new Error(`PUT failed: ${putRes.status} ${putRes.statusText}`);
        }
        const updatedData = await putRes.json();

        // 3. Verify
        if (updatedData.notes === testNote) {
            console.log('SUCCESS: API updated notes correctly.');
        } else {
            console.error('FAILURE: API returned different notes.');
            console.error('Expected:', testNote);
            console.error('Got:', updatedData.notes);
        }

    } catch (error) {
        console.error('API Test Failed:', error);
    }
}

main();
