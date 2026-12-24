import { useState } from 'react';

const initialForm = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  eventId: '',
};

function RegistrationForm({ events, onCreateRegistration, isSubmitting }) {
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onCreateRegistration(formData);
    if (ok) {
      setFormData(initialForm);
    }
  };

  return (
    <section className="card">
      <h2>Student Registration</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="e.g. Anukriti Verma"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="e.g. 2500320100251"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. student@campus.edu"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <input
            id="department"
            name="department"
            type="text"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g. CSE"
            required
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="eventId">Select Event</label>
          <select
            id="eventId"
            name="eventId"
            value={formData.eventId}
            onChange={handleChange}
            required
          >
            <option value="">-- Choose an Event --</option>
            {events.map((event) => {
              const registered = event.registeredCount ?? 0;
              const isFull = registered >= event.maxParticipants;
              return (
                <option key={event._id} value={event._id}>
                  {event.title} ({event.category}) - {registered}/{event.maxParticipants} seats
                  {isFull ? ' [FULL]' : ''}
                </option>
              );
            })}
          </select>
        </div>

        <div className="form-actions form-group-full">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting || events.length === 0}
          >
            {isSubmitting ? 'Registering...' : 'Register Student'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default RegistrationForm;
