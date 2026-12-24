function EventList({ events, onDeleteEvent, deletingId, loading }) {
  if (loading) {
    return <p className="status-text">Loading events...</p>;
  }

  if (events.length === 0) {
    return (
      <div className="empty-state">
        <p>No matching events found.</p>
      </div>
    );
  }

  return (
    <div className="events-grid">
      {events.map((event) => {
        const registeredCount = event.registeredCount ?? 0;
        const isFull = registeredCount >= event.maxParticipants;

        return (
          <article key={event._id} className="event-card">
            <div className="event-card-header">
              <span className="badge badge-category">{event.category}</span>
              <span className={`badge ${isFull ? 'badge-full' : 'badge-open'}`}>
                {isFull ? 'Full' : 'Open'}
              </span>
            </div>

            <h3>{event.title}</h3>
            <p className="event-description">{event.description}</p>

            <dl className="event-meta">
              <div>
                <dt>Venue</dt>
                <dd>{event.venue}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{new Date(event.eventDate).toLocaleDateString()}</dd>
              </div>
              <div>
                <dt>Seats</dt>
                <dd>
                  {registeredCount} / {event.maxParticipants} registered
                </dd>
              </div>
            </dl>

            <div className="event-card-footer">
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onDeleteEvent(event._id)}
                disabled={deletingId === event._id}
              >
                {deletingId === event._id ? 'Deleting...' : 'Delete Event'}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default EventList;
