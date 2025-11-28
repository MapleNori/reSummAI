import request from 'supertest';
import mongoose from 'mongoose';
import app from '../server.js';
import Report from '../models/Report.js';

// Test data
const testReport = {
  patientName: 'John Doe',
  patientAge: 35,
  patientGender: 'male',
  testDate: new Date().toISOString(),
  parameters: [
    {
      name: 'Hemoglobin',
      value: '14.5',
      unit: 'g/dL',
      referenceRange: '12.0-15.5 g/dL',
      status: 'normal'
    }
  ],
  notes: 'Routine checkup'
};

// Connect to a test database before running tests
beforeAll(async () => {
  const dbUrl = process.env.TEST_MONGODB_URI || 'mongodb://localhost:27017/medai-test';
  await mongoose.connect(dbUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

// Clear all test data after each test
afterEach(async () => {
  await Report.deleteMany({});
});

// Close the database connection after all tests are done
afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('Report API', () => {
  // Test creating a new report
  describe('POST /api/reports', () => {
    it('should create a new report', async () => {
      const res = await request(app)
        .post('/api/reports')
        .send(testReport);
      
      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('_id');
      expect(res.body.patientName).toBe(testReport.patientName);
      expect(res.body.parameters).toHaveLength(1);
    });

    it('should return 400 if required fields are missing', async () => {
      const res = await request(app)
        .post('/api/reports')
        .send({});
      
      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('errors');
    });
  });

  // Test getting all reports
  describe('GET /api/reports', () => {
    it('should get all reports', async () => {
      // First, create a test report
      await Report.create(testReport);
      
      const res = await request(app).get('/api/reports');
      
      expect(res.statusCode).toEqual(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toBe(1);
      expect(res.body[0].patientName).toBe(testReport.patientName);
    });
  });

  // Test getting a single report by ID
  describe('GET /api/reports/:id', () => {
    it('should get a single report by ID', async () => {
      // First, create a test report
      const report = await Report.create(testReport);
      
      const res = await request(app)
        .get(`/api/reports/${report._id}`);
      
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('_id', report._id.toString());
      expect(res.body.patientName).toBe(testReport.patientName);
    });

    it('should return 404 if report not found', async () => {
      const nonExistentId = new mongoose.Types.ObjectId();
      
      const res = await request(app)
        .get(`/api/reports/${nonExistentId}`);
      
      expect(res.statusCode).toEqual(404);
    });
  });

  // Test updating a report
  describe('PUT /api/reports/:id', () => {
    it('should update a report', async () => {
      // First, create a test report
      const report = await Report.create(testReport);
      
      const updates = {
        patientName: 'Jane Smith',
        'parameters.0.value': '15.0'
      };
      
      const res = await request(app)
        .put(`/api/reports/${report._id}`)
        .send(updates);
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.patientName).toBe(updates.patientName);
      expect(res.body.parameters[0].value).toBe(updates['parameters.0.value']);
    });
  });

  // Test deleting a report
  describe('DELETE /api/reports/:id', () => {
    it('should delete a report', async () => {
      // First, create a test report
      const report = await Report.create(testReport);
      
      const res = await request(app)
        .delete(`/api/reports/${report._id}`);
      
      expect(res.statusCode).toEqual(200);
      
      // Verify the report was deleted
      const deletedReport = await Report.findById(report._id);
      expect(deletedReport).toBeNull();
    });
  });
});
