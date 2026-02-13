const kafka = require('../config/kafka');

const producer = kafka.producer();

const connectProducer = async () => {
    try {
        await producer.connect();
        console.log('Kafka Producer connected');
    } catch (error) {
        console.error('Error connecting Kafka Producer:', error);
    }
};

const sendEvent = async (topic, event) => {
    try {
        await producer.send({
            topic,
            messages: [
                { value: JSON.stringify(event) }
            ],
        });
        console.log('Event sent successfully:', event.eventId);
        return true;
    } catch (error) {
        console.error('Error sending event:', error);
        return false;
    }
};

module.exports = {
    connectProducer,
    sendEvent,
    producer // Exporting for testing/shutdown if needed
};
