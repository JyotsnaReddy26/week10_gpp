const request = require('supertest');

const mockProducer = {
    connect: jest.fn(),
    send: jest.fn(),
    disconnect: jest.fn(),
};

const mockConsumer = {
    connect: jest.fn(),
    subscribe: jest.fn(),
    run: jest.fn(),
};

// Mock Kafka entirely for integration test
jest.mock('../../src/config/kafka', () => ({
    producer: jest.fn(() => mockProducer),
    consumer: jest.fn(() => mockConsumer)
}));

const app = require('../../src/app');
const memoryStore = require('../../src/store/memoryStore');

describe('Integration Tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should generate an event and return 201', async () => {
        mockProducer.send.mockResolvedValue(true);

        const res = await request(app)
            .post('/events/generate')
            .send({
                userId: 'user123',
                eventType: 'LOGIN',
                payload: { method: 'google' }
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('eventId');
        expect(mockProducer.send).toHaveBeenCalled();
    });

    it('should fail if input is invalid', async () => {
        const res = await request(app)
            .post('/events/generate')
            .send({
                userId: 'user123'
                // missing eventType
            });

        expect(res.statusCode).toEqual(400);
    });

    it('should retrieve processed events', async () => {
        // Manually add event to store to simulate processing
        memoryStore.addEvent({
            eventId: 'test-event-1',
            userId: 'user1',
            eventType: 'TEST',
            timestamp: new Date().toISOString()
        });

        const res = await request(app).get('/events/processed');

        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.find(e => e.eventId === 'test-event-1')).toBeTruthy();
    });
});
