import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../services/event.service';
import { getRegistrations } from '../services/registration.service';

function Dashboard() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError('');
        const [eventsRes, registrationsRes] = await Promise.all([
          getEvents(),
          getRegistrations(),
        ]);
        setEvents(eventsRes.events || []);
        setRegistrations(registrationsRes.registrations || []);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalCapacity = events.reduce((sum, event) => sum + (event.maxParticipants || 0), 0);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Campus Event Dashboard</h1>
          <p className="subtitle">Overview of campus events and student registrations</p>
        </div>
        <div className="header-actions">
          <Link to="/events" className="btn btn-secondary">
            Manage Events
          </Link>
          <Link to="/registrations" className="btn btn-primary">
            Register Student
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <p className="status-text">Loading dashboard summary...</p>
      ) : (
        <>
          <section className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total Events</span>
              <strong className="stat-value">{events.length}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Registrations</span>
              <strong className="stat-value">{registrations.length}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Event Capacity</span>
              <strong className="stat-value">{totalCapacity}</strong>
            </div>
          </section>

          <section className="dashboard-panels">
            <div className="card">
              <h2>Recent Events</h2>
              {events.length === 0 ? (
                <p className="empty-inline">No events found. Add your first event from Events.</p>
              ) : (
                <ul className="summary-list">
                  {events.slice(0, 5).map((event) => (
                    <li key={event._id} className="summary-item">
                      <div>
                        <strong>{event.title}</strong>
                        <span className="muted-text">
                          {event.category} • {event.venue}
                        </span>
                      </div>
                      <span className="badge badge-category">
                        {event.registeredCount ?? 0}/{event.maxParticipants}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="card">
              <h2>Latest Registrations</h2>
              {registrations.length === 0 ? (
                <p className="empty-inline">No student registrations yet.</p>
              ) : (
                <ul className="summary-list">
                  {registrations.slice(0, 5).map((reg) => (
                    <li key={reg._id} className="summary-item">
                      <div>
                        <strong>
                          {reg.studentName} ({reg.rollNumber})
                        </strong>
                        <span className="muted-text">
                          {reg.eventId ? reg.eventId.title : 'Event unavailable'}
                        </span>
                      </div>
                      <span className="badge badge-open">{reg.department}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default Dashboard;
