const { v4: uuidv4 } = require('uuid');
const producerService = require('../services/producer');
const memoryStore = require('../store/memoryStore');
require('dotenv').config();

const generateEvent = async (req, res) => {
    const { userId, eventType, payload } = req.body;

    if (!userId || !eventType) {
        return res.status(400).json({ error: 'userId and eventType are required' });
    }

    const event = {
        eventId: uuidv4(),
        userId,
        eventType,
        timestamp: new Date().toISOString(),
        payload: payload || {}
    };

    const success = await producerService.sendEvent(process.env.KAFKA_TOPIC, event);

    if (success) {
        res.status(201).json({ eventId: event.eventId });
    } else {
        res.status(500).json({ error: 'Failed to publish event to Kafka' });
    }
};

const getProcessedEvents = (req, res) => {
    const events = memoryStore.getEvents();
    res.status(200).json(events);
};

module.exports = {
    generateEvent,
    getProcessedEvents
};
