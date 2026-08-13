import { useEffect, useState } from 'react';
import { studentApi, courseApi, registrationApi } from './api';

const emptyStudent = { name: '', email: '' };
const emptyCourse = { name: '', code: '', capacity: 30 };

export default function App() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [student, setStudent] = useState(emptyStudent);
  const [course, setCourse] = useState(emptyCourse);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [message, setMessage] = useState('');

  const loadData = async () => {
    const [s, c, r] = await Promise.all([
      studentApi.getAll(), courseApi.getAll(), registrationApi.getAll()
    ]);
    setStudents(s.data);
    setCourses(c.data);
    setRegistrations(r.data);
  };

  useEffect(() => { loadData().catch(showError); }, []);

  function showError(error) {
    setMessage(error.response?.data?.error || 'Something went wrong');
  }

  async function addStudent(e) {
    e.preventDefault();
    try {
      await studentApi.create(student);
      setStudent(emptyStudent);
      setMessage('Student added successfully');
      await loadData();
    } catch (e) { showError(e); }
  }

  async function addCourse(e) {
    e.preventDefault();
    try {
      await courseApi.create({ ...course, capacity: Number(course.capacity) });
      setCourse(emptyCourse);
      setMessage('Course added successfully');
      await loadData();
    } catch (e) { showError(e); }
  }

  async function register(e) {
    e.preventDefault();
    if (!selectedStudent || !selectedCourse) {
      setMessage('Select a student and course');
      return;
    }
    try {
      await registrationApi.register({
        studentId: Number(selectedStudent),
        courseId: Number(selectedCourse)
      });
      setMessage('Course registered successfully');
      await loadData();
    } catch (e) { showError(e); }
  }

  async function removeRegistration(id) {
    try {
      await registrationApi.cancel(id);
      setMessage('Registration cancelled');
      await loadData();
    } catch (e) { showError(e); }
  }

  return (
    <div className="container">
      <header>
        <h1>Student Course Registration Portal</h1>
        <p>Manage students, courses and registrations</p>
      </header>

      {message && <div className="message">{message}</div>}

      <section className="grid">
        <form className="card" onSubmit={addStudent}>
          <h2>Add Student</h2>
          <input placeholder="Student name" value={student.name}
            onChange={e => setStudent({...student, name: e.target.value})} required />
          <input type="email" placeholder="Email" value={student.email}
            onChange={e => setStudent({...student, email: e.target.value})} required />
          <button>Add Student</button>
        </form>

        <form className="card" onSubmit={addCourse}>
          <h2>Add Course</h2>
          <input placeholder="Course name" value={course.name}
            onChange={e => setCourse({...course, name: e.target.value})} required />
          <input placeholder="Course code" value={course.code}
            onChange={e => setCourse({...course, code: e.target.value})} required />
          <input type="number" min="1" placeholder="Capacity" value={course.capacity}
            onChange={e => setCourse({...course, capacity: e.target.value})} required />
          <button>Add Course</button>
        </form>

        <form className="card" onSubmit={register}>
          <h2>Register Course</h2>
          <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)} required>
            <option value="">Select student</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)} required>
            <option value="">Select course</option>
            {courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
          </select>
          <button>Register</button>
        </form>
      </section>

      <section className="card">
        <h2>Students</h2>
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Email</th></tr></thead>
          <tbody>
            {students.map(s => <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.email}</td></tr>)}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Courses</h2>
        <table>
          <thead><tr><th>Code</th><th>Name</th><th>Capacity</th><th>Enrolled</th></tr></thead>
          <tbody>
            {courses.map(c => {
              const count = registrations.filter(r => r.course.id === c.id).length;
              return <tr key={c.id}><td>{c.code}</td><td>{c.name}</td><td>{c.capacity}</td><td>{count}</td></tr>;
            })}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Registrations</h2>
        <table>
          <thead><tr><th>Student</th><th>Course</th><th>Registered At</th><th>Action</th></tr></thead>
          <tbody>
            {registrations.map(r => (
              <tr key={r.id}>
                <td>{r.student.name}</td>
                <td>{r.course.code} - {r.course.name}</td>
                <td>{new Date(r.registeredAt).toLocaleString()}</td>
                <td><button className="danger" onClick={() => removeRegistration(r.id)}>Cancel</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
