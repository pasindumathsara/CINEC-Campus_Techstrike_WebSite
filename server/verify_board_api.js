const fetch = require('node-fetch');

const API_URL = 'http://localhost:5000/api/board';

async function verifyBoardAPI() {
    console.log('--- Verifying Board API ---');
    try {
        // 1. GET all members
        const resList = await fetch(API_URL);
        const dataList = await resList.json();
        console.log('GET /api/board:', dataList.success ? 'SUCCESS' : 'FAILED', dataList.data.length, 'members found');

        // 2. Add a member
        const resAdd = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test Member',
                position: 'Test Position',
                section: 'Executive Board',
                roleColor: '#ffffff'
            })
        });
        const dataAdd = await resAdd.json();
        console.log('POST /api/board:', dataAdd.success ? 'SUCCESS' : 'FAILED');

        if (dataAdd.success) {
            const memberId = dataAdd.data._id;

            // 3. Update member
            const resUpdate = await fetch(`${API_URL}/${memberId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: 'Updated Test Member',
                    position: 'Updated Position',
                    section: 'Executive Board',
                    roleColor: '#000000'
                })
            });
            const dataUpdate = await resUpdate.json();
            console.log('PUT /api/board/:id:', dataUpdate.success ? 'SUCCESS' : 'FAILED');

            // 4. Delete member
            const resDelete = await fetch(`${API_URL}/${memberId}`, {
                method: 'DELETE'
            });
            const dataDelete = await resDelete.json();
            console.log('DELETE /api/board/:id:', dataDelete.success ? 'SUCCESS' : 'FAILED');
        }
    } catch (error) {
        console.error('Verification failed:', error.message);
    }
}

verifyBoardAPI();
