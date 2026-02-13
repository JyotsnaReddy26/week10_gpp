const processedEvents = [];
const processedEventIds = new Set();

const addEvent = (event) => {
    if (!processedEventIds.has(event.eventId)) {
        processedEvents.push(event);
        processedEventIds.add(event.eventId);
        return true;
    }
    return false;
};

const hasProcessed = (eventId) => {
    return processedEventIds.has(eventId);
};

const getEvents = () => {
    return processedEvents;
};

module.exports = {
    addEvent,
    hasProcessed,
    getEvents
};
