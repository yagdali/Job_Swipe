const request = require('supertest');
const express = require('express');
const router = require('./routes/router');

const app = express();
app.use('/', router);

describe('Router Tests', () => {
    test('GET /users should return user data', async () => {
        const response = await request(app).get('/users');
        
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBe(4);
        
        // Test structure of first user
        expect(response.body[0]).toEqual({
            id: 1,
            name: "Pete Pirate",
            email: "pp@ecu.edu", 
            website: "ECU.edu"
        });

        // Test that all users have required fields
        response.body.forEach(user => {
            expect(user).toHaveProperty('id');
            expect(user).toHaveProperty('name');
            expect(user).toHaveProperty('email');
            expect(user).toHaveProperty('website');
        });
    });
});