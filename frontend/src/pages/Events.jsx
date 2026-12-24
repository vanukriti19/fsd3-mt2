import { useEffect, useState } from 'react';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';
import { createEvent, deleteEvent, getEvents } from '../services/event.service';

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await getEvents();
      setEvents(data.events || []);
    } catch (err) {
      setError(err.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleCreateEvent = async (eventData) => {
    try {
      setSubmitting(true);
      setError('');
      setSuccess('');
      const res = await createEvent(eventData);
      setSuccess(res.message || 'Event created successfully');
      await loadEvents();
      return true;
    } catch (err) {
      setError(err.message || 'Failed to create event');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteEvent = async (id) => {
    try {
      setDeletingId(id);
      setError('');
      setSuccess('');
      const res = await deleteEvent(id);
      setSuccess(res.message || 'Event deleted successfully');
      await loadEvents();
    } catch (err) {
      setError(err.message || 'Failed to delete event');
    } finally {
      setDeletingId('');
    }
  };

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Manage Events</h1>
          <p className="subtitle">Create, search, and remove campus events</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <EventForm onCreateEvent={handleCreateEvent} isSubmitting={submitting} />

      <section className="card">
        <div className="list-toolbar">
          <h2>All Events ({filteredEvents.length})</h2>
          <div className="search-box">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events by title..."
              aria-label="Search events by title"
            />
          </div>
        </div>

        <EventList
          events={filteredEvents}
          onDeleteEvent={handleDeleteEvent}
          deletingId={deletingId}
          loading={loading}
        />
      </section>
    </div>
  );
}

export default Events;
