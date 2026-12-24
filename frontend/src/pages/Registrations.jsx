import { useEffect, useState } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import { getEvents } from '../services/event.service';
import {
  createRegistration,
  getRegistrations,
} from '../services/registration.service';

function Registrations() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      const [eventsRes, registrationsRes] = await Promise.all([
        getEvents(),
        getRegistrations(),
      ]);
      setEvents(eventsRes.events || []);
      setRegistrations(registrationsRes.registrations || []);
    } catch (err) {
      setError(err.message || 'Failed to load registration data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateRegistration = async (registrationData) => {
    try {
      setSubmitting(true);
      setError('');
      setSuccess('');
      const res = await createRegistration(registrationData);
      setSuccess(res.message || 'Student registered successfully');
      await loadData();
      return true;
    } catch (err) {
      setError(err.message || 'Failed to register student');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Event Registrations</h1>
          <p className="subtitle">Register students and view all event registrations</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <RegistrationForm
        events={events}
        onCreateRegistration={handleCreateRegistration}
        isSubmitting={submitting}
      />

      <section className="card">
        <h2>Registered Students ({registrations.length})</h2>
        {loading ? (
          <p className="status-text">Loading registrations...</p>
        ) : registrations.length === 0 ? (
          <div className="empty-state">
            <p>No registrations recorded yet.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll Number</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Event Details</th>
                  <th>Registered On</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((reg) => (
                  <tr key={reg._id}>
                    <td>{reg.studentName}</td>
                    <td>{reg.rollNumber}</td>
                    <td>{reg.email}</td>
                    <td>{reg.department}</td>
                    <td>
                      {reg.eventId ? (
                        <div className="event-cell">
                          <strong>{reg.eventId.title}</strong>
                          <span className="muted-text">
                            {reg.eventId.category} • {reg.eventId.venue} •{' '}
                            {new Date(reg.eventId.eventDate).toLocaleDateString()}
                          </span>
                        </div>
                      ) : (
                        <span className="muted-text">Event deleted</span>
                      )}
                    </td>
                    <td>{new Date(reg.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Registrations;
