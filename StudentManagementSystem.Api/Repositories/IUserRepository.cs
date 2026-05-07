using StudentManagementSystem.Api.Models;

namespace StudentManagementSystem.Api.Repositories
{
    public interface IUserRepository
    {
        Task<User?> GetByUsernameAsync(string username);
        Task<User> AddAsync(User user);
        Task<bool> ExistsAsync(string username);
    }
}
