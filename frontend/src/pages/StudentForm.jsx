import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';

function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [student, setStudent] = useState({
    name: '',
    email: '',
    age: '',
    course: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode) {
      fetchStudent();
    }
  }, [id]);

  const fetchStudent = async () => {
    try {
      const response = await api.get(`/students/${id}`);
      setStudent({
        name: response.data.name,
        email: response.data.email,
        age: response.data.age,
        course: response.data.course
      });
    } catch (err) {
      setError('Failed to fetch student details.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await api.put(`/students/${id}`, student);
      } else {
        await api.post('/students', student);
      }
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to save student. Please check your input.');
    }
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>{isEditMode ? 'Edit Student' : 'Add New Student'}</h2>
        {error && <div className="error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={student.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={student.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              value={student.age}
              onChange={handleChange}
              required
              min="1"
            />
          </div>
          
          <div className="form-group">
            <label>Course</label>
            <input
              type="text"
              name="course"
              value={student.course}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Save</button>
            <Link to="/dashboard" className="btn btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
