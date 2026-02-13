const mockProducer = {
    connect: jest.fn(),
    send: jest.fn(),
    disconnect: jest.fn(),
};

// Mock Kafka
jest.mock('../../src/config/kafka', () => ({
    producer: jest.fn(() => mockProducer),
}));

const producerService = require('../../src/services/producer');
// const kafka = require('../../src/config/kafka'); // Not strictly needed if we use mockProducer

describe('Producer Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should connect to kafka', async () => {
        await producerService.connectProducer();
        expect(mockProducer.connect).toHaveBeenCalled();
    });

    it('should send an event successfully', async () => {
        mockProducer.send.mockResolvedValue(true);
        const result = await producerService.sendEvent('test-topic', { eventId: '123' });
        expect(result).toBe(true);
        expect(mockProducer.send).toHaveBeenCalledWith({
            topic: 'test-topic',
            messages: [{ value: JSON.stringify({ eventId: '123' }) }]
        });
    });

    it('should handle send errors', async () => {
        mockProducer.send.mockRejectedValue(new Error('Kafka error'));
        const result = await producerService.sendEvent('test-topic', { eventId: '123' });
        expect(result).toBe(false);
    });
});
