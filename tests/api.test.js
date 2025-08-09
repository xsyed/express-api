const request = require('supertest');
const app = require('../src/app');

describe('API Endpoints', () => {
  // Test the GET /api/items endpoint
  describe('GET /api/items', () => {
    it('should fetch all items', async () => {
      const response = await request(app).get('/api/items');
      
      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });
  });

  // Test the GET /api/items/:id endpoint
  describe('GET /api/items/:id', () => {
    it('should fetch a single item', async () => {
      const itemId = '1'; // Using a known ID from our mock data
      const response = await request(app).get(`/api/items/${itemId}`);
      
      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('id', itemId);
      expect(response.body).toHaveProperty('name');
      expect(response.body).toHaveProperty('description');
    });

    it('should return 404 for non-existent item', async () => {
      const response = await request(app).get('/api/items/999');
      
      expect(response.statusCode).toBe(404);
      expect(response.body).toHaveProperty('message');
    });
  });

  // Test the POST /api/items endpoint
  describe('POST /api/items', () => {
    it('should create a new item', async () => {
      const newItem = {
        name: 'Test Item',
        description: 'Test Description',
      };
      
      const response = await request(app)
        .post('/api/items')
        .send(newItem);
      
      expect(response.statusCode).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('name', newItem.name);
      expect(response.body).toHaveProperty('description', newItem.description);
    });

    it('should return 400 when missing required fields', async () => {
      const response = await request(app)
        .post('/api/items')
        .send({ name: 'Incomplete Item' });
      
      expect(response.statusCode).toBe(400);
    });
  });

  // Test the PUT /api/items/:id endpoint
  describe('PUT /api/items/:id', () => {
    it('should update an existing item', async () => {
      const itemId = '2'; // Using a known ID from our mock data
      const updatedData = {
        name: 'Updated Item',
        description: 'Updated Description',
      };
      
      const response = await request(app)
        .put(`/api/items/${itemId}`)
        .send(updatedData);
      
      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('id', itemId);
      expect(response.body).toHaveProperty('name', updatedData.name);
      expect(response.body).toHaveProperty('description', updatedData.description);
    });

    it('should return 404 for non-existent item', async () => {
      const response = await request(app)
        .put('/api/items/999')
        .send({ name: 'Test', description: 'Test' });
      
      expect(response.statusCode).toBe(404);
    });
  });

  // Test the DELETE /api/items/:id endpoint
  describe('DELETE /api/items/:id', () => {
    it('should delete an item', async () => {
      const itemId = '3'; // Using a known ID from our mock data
      const response = await request(app).delete(`/api/items/${itemId}`);
      
      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('message');
    });

    it('should return 404 for non-existent item', async () => {
      const response = await request(app).delete('/api/items/999');
      
      expect(response.statusCode).toBe(404);
    });
  });
});
