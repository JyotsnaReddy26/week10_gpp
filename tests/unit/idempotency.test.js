const memoryStore = require('../../src/store/memoryStore');

describe('Memory Store Idempotency', () => {
    beforeEach(() => {
        // Clear store hack? requires modifying store to allowing clearing or just relying on unique IDs
        // Since we can't easily clear the module state without a method, we'll use unique IDs for each test
    });

    it('should add a new event', () => {
        const event = { eventId: '1', userId: 'user1', eventType: 'LOGIN' };
        const result = memoryStore.addEvent(event);
        expect(result).toBe(true);
        expect(memoryStore.hasProcessed('1')).toBe(true);
    });

    it('should not add a duplicate event', () => {
        const event = { eventId: '1', userId: 'user1', eventType: 'LOGIN' };
        // '1' was added in previous test if module state persists, but usually jest resets modules if configured or we use unique IDs
        // Let's use a new ID to be safe or investigate reset
        const event2 = { eventId: '2', userId: 'user2', eventType: 'LOGOUT' };

        memoryStore.addEvent(event2);
        const result = memoryStore.addEvent(event2);

        expect(result).toBe(false);
        expect(memoryStore.getEvents().filter(e => e.eventId === '2').length).toBe(1);
    });
});
