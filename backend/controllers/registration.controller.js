const mongoose = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

// POST /api/registrations - Register a student for an event
const createRegistration = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;

    if (
      !studentName ||
      !String(studentName).trim() ||
      !rollNumber ||
      !String(rollNumber).trim() ||
      !email ||
      !String(email).trim() ||
      !department ||
      !String(department).trim() ||
      !eventId
    ) {
      return res.status(400).json({ message: 'All registration fields are required' });
    }

    if (
      typeof eventId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(eventId) ||
      !/^[0-9a-fA-F]{24}$/.test(eventId)
    ) {
      return res.status(400).json({ message: 'Invalid event ID' });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const cleanRollNumber = String(rollNumber).trim();

    // Explicit duplicate check before saving
    const existingRegistration = await Registration.findOne({
      rollNumber: cleanRollNumber,
      eventId,
    });
    if (existingRegistration) {
      return res.status(409).json({
        message: 'This roll number is already registered for the selected event',
      });
    }

    // Reject registration when the event has reached maximum capacity
    const registeredCount = await Registration.countDocuments({ eventId });
    if (registeredCount >= event.maxParticipants) {
      return res.status(400).json({
        message: 'Registration rejected: Event is already full',
      });
    }

    const registration = await Registration.create({
      studentName: String(studentName).trim(),
      rollNumber: cleanRollNumber,
      email: String(email).trim(),
      department: String(department).trim(),
      eventId,
    });

    await registration.populate('eventId');

    return res.status(201).json({
      message: 'Student registered successfully',
      registration,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'This roll number is already registered for the selected event',
      });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    console.error('Error creating registration:', error);
    return res.status(500).json({ message: 'Server error while registering student' });
  }
};

// GET /api/registrations - Get all registrations populated with event details
const getRegistrations = async (req, res) => {
  try {
    const { eventId } = req.query;
    const filter = {};

    if (eventId) {
      if (
        typeof eventId !== 'string' ||
        !mongoose.Types.ObjectId.isValid(eventId) ||
        !/^[0-9a-fA-F]{24}$/.test(eventId)
      ) {
        return res.status(400).json({ message: 'Invalid event ID' });
      }
      filter.eventId = eventId;
    }

    const registrations = await Registration.find(filter)
      .populate('eventId')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: 'Registrations fetched successfully',
      count: registrations.length,
      registrations,
    });
  } catch (error) {
    console.error('Error fetching registrations:', error);
    return res.status(500).json({ message: 'Server error while fetching registrations' });
  }
};

module.exports = {
  createRegistration,
  getRegistrations,
};
