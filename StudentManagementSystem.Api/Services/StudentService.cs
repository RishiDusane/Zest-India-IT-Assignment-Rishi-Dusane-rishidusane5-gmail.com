using StudentManagementSystem.Api.DTOs;
using StudentManagementSystem.Api.Models;
using StudentManagementSystem.Api.Repositories;

namespace StudentManagementSystem.Api.Services
{
    public class StudentService : IStudentService
    {
        private readonly IStudentRepository _studentRepository;

        public StudentService(IStudentRepository studentRepository)
        {
            _studentRepository = studentRepository;
        }

        public async Task<IEnumerable<StudentDto>> GetAllStudentsAsync()
        {
            var students = await _studentRepository.GetAllAsync();
            return students.Select(s => new StudentDto
            {
                Id = s.Id,
                Name = s.Name,
                Email = s.Email,
                Age = s.Age,
                Course = s.Course,
                CreatedDate = s.CreatedDate
            });
        }

        public async Task<StudentDto?> GetStudentByIdAsync(int id)
        {
            var student = await _studentRepository.GetByIdAsync(id);
            if (student == null) return null;

            return new StudentDto
            {
                Id = student.Id,
                Name = student.Name,
                Email = student.Email,
                Age = student.Age,
                Course = student.Course,
                CreatedDate = student.CreatedDate
            };
        }

        public async Task<StudentDto> AddStudentAsync(CreateStudentDto studentDto)
        {
            var newStudent = new Student
            {
                Name = studentDto.Name,
                Email = studentDto.Email,
                Age = studentDto.Age,
                Course = studentDto.Course,
                CreatedDate = DateTime.UtcNow
            };

            var addedStudent = await _studentRepository.AddAsync(newStudent);

            return new StudentDto
            {
                Id = addedStudent.Id,
                Name = addedStudent.Name,
                Email = addedStudent.Email,
                Age = addedStudent.Age,
                Course = addedStudent.Course,
                CreatedDate = addedStudent.CreatedDate
            };
        }

        public async Task<bool> UpdateStudentAsync(int id, UpdateStudentDto studentDto)
        {
            var existingStudent = await _studentRepository.GetByIdAsync(id);
            if (existingStudent == null) return false;

            existingStudent.Name = studentDto.Name;
            existingStudent.Email = studentDto.Email;
            existingStudent.Age = studentDto.Age;
            existingStudent.Course = studentDto.Course;

            await _studentRepository.UpdateAsync(existingStudent);
            return true;
        }

        public async Task<bool> DeleteStudentAsync(int id)
        {
            var existingStudent = await _studentRepository.GetByIdAsync(id);
            if (existingStudent == null) return false;

            await _studentRepository.DeleteAsync(existingStudent);
            return true;
        }
    }
}
