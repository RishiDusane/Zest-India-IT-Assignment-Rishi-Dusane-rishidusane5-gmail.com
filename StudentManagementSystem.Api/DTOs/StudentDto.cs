namespace StudentManagementSystem.Api.DTOs
{
    public class StudentDto
    {
        public int Id { get; set; }
        public required string Name { get; set; }
        public required string Email { get; set; }
        public int Age { get; set; }
        public required string Course { get; set; }
        public DateTime CreatedDate { get; set; }
    }

    public class CreateStudentDto
    {
        public required string Name { get; set; }
        public required string Email { get; set; }
        public int Age { get; set; }
        public required string Course { get; set; }
    }

    public class UpdateStudentDto
    {
        public required string Name { get; set; }
        public required string Email { get; set; }
        public int Age { get; set; }
        public required string Course { get; set; }
    }
}
