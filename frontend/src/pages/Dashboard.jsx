import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await api.get('/students');
      setStudents(response.data);
      setLoading(false);
    } catch (err) {
      if (err.response && err.response.status === 401) {
        // Unauthorized, redirect to login
        localStorage.removeItem('token');
        navigate('/login');
      } else {
        setError('Failed to fetch students. Please make sure the backend API is running.');
        setLoading(false);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await api.delete(`/students/${id}`);
        fetchStudents(); // Refresh the list
      } catch (err) {
        alert('Failed to delete student.');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) return <div>Loading students...</div>;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Student Management Dashboard</h2>
        <button onClick={handleLogout} className="btn btn-danger">Logout</button>
      </header>
      
      {error && <div className="error">{error}</div>}

      <div className="action-bar">
        <Link to="/add-student" className="btn btn-primary">Add New Student</Link>
      </div>

      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">No students found.</td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>
                <td className="actions">
                  <Link to={`/edit-student/${student.id}`} className="btn btn-secondary btn-sm">Edit</Link>
                  <button onClick={() => handleDelete(student.id)} className="btn btn-danger btn-sm">Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
