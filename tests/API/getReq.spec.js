import { test, expect, request } from '@playwright/test';

test('Get Request', async ({ request }) => {

    const response= await request.get('https://qa.taltektc.com/api/students',{

                            headers: {

                                'Content-Type':'application/json',
                                'api_token':'DevGF4sg665s4ggFddfdgdgFFrs54D87sr54afggsTTC'

                            }
                });

        await expect(response.status()).toBe(200);

        const responseBody=await response.json();
        await expect(responseBody.message).toBe('Students retrieved successfully');

 
});