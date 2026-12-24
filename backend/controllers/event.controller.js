const mongoose = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

// POST /api/events - Create a new campus event
const createEvent = async (req, res) => {
  try {
    const { title, description, category, venue, eventDate, maxParticipants } = req.body;

    if (
      !title ||
      !description ||
      !category ||
      !venue ||
      !eventDate ||
      maxParticipants === undefined ||
      maxParticipants === null ||
      maxParticipants === ''
    ) {
      return res.status(400).json({ message: 'All event fields are required' });
    }

    const parsedDate = new Date(eventDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: 'Invalid event date' });
    }

    const parsedMax = Number(maxParticipants);
    if (
      typeof maxParticipants === 'boolean' ||
      !Number.isInteger(parsedMax) ||
      parsedMax < 1
    ) {
      return res.status(400).json({ message: 'Maximum participants must be a positive whole number' });
    }

    const event = await Event.create({
      title: String(title).trim(),
      description: String(description).trim(),
      category: String(category).trim(),
      venue: String(venue).trim(),
      eventDate: parsedDate,
      maxParticipants: parsedMax,
    });

    return res.status(201).json({
      message: 'Event created successfully',
      event,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    console.error('Error creating event:', error);
    return res.status(500).json({ message: 'Server error while creating event' });
  }
};

// GET /api/events - Fetch all events (with optional ?search= title filter and registration counts)
const getEvents = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.title = { $regex: escapedSearch, $options: 'i' };
    }

    const events = await Event.find(filter).sort({ eventDate: 1, createdAt: -1 });

    // Count registrations per event so the UI can show seats filled
    const counts = await Registration.aggregate([
      { $group: { _id: '$eventId', count: { $sum: 1 } } },
    ]);

    const countMap = {};
    counts.forEach((item) => {
      if (item._id) {
        countMap[item._id.toString()] = item.count;
      }
    });

    const eventsWithCounts = events.map((event) => ({
      ...event.toObject(),
      registeredCount: countMap[event._id.toString()] || 0,
    }));

    return res.status(200).json({
      message: 'Events fetched successfully',
      count: eventsWithCounts.length,
      events: eventsWithCounts,
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    return res.status(500).json({ message: 'Server error while fetching events' });
  }
};

// DELETE /api/events/:id - Delete an event and all of its registrations
const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id) || !/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({ message: 'Invalid event ID' });
    }

    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const deletedRegistrations = await Registration.deleteMany({ eventId: id });
    await Event.findByIdAndDelete(id);

    return res.status(200).json({
      message: 'Event and its registrations deleted successfully',
      deletedRegistrationsCount: deletedRegistrations.deletedCount,
    });
  } catch (error) {
    console.error('Error deleting event:', error);
    return res.status(500).json({ message: 'Server error while deleting event' });
  }
};

module.exports = {
  createEvent,
  getEvents,
  deleteEvent,
};
