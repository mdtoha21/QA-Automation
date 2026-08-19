import { test, expect, request } from '@playwright/test';

test('Put Request', async ({ request }) => {

    const login = await request.post('https://qa.taltektc.com/api/login', {
        headers: {
            'Content-Type': 'application/json',
            'api_token': 'DevGF4sg665s4ggFddfdgdgFFrs54D87sr54afggsTTC'
        },
        data: {
            'id': 'TTC0197',
            'password': "123456"
        }
    });

    const loginBody = await login.json();
    const accessToken = loginBody.access_token;
    const studentId = loginBody.student_id;

    await expect(login.status()).toBe(200);
    await expect(loginBody.message).toBe('Successfully signed in');

    const requestBody = {
        firstName: 'JohnUpdated',
        lastName: 'DoeUpdated',
        email: `test${Date.now()}@taltektc.com`,
        dob: {
            year: 1999,
            month: 3,
            day: 2
        },
        gender: 'male'
    };

    const putResponse = await request.put(`https://qa.taltektc.com/api/student/update/${studentId}`, {
        headers: {
            'Content-Type': 'application/json',
            'api_token': 'DevGF4sg665s4ggFddfdgdgFFrs54D87sr54afggsTTC',
            'Authorization': `Bearer ${accessToken}`
        },
        data: requestBody
    });

    await expect(putResponse.status()).toBe(200);

    const updatedBody=await putResponse.json();

    await expect(updatedBody.data.first_name).toBe(requestBody.firstName);


});
