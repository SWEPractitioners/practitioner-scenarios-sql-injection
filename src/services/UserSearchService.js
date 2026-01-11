/**
 * User Search Service
 * 
 * BUG: Bu serviste SQL injection açığı var.
 * Görevi: Güvenlik açığını bulun ve düzeltin.
 */

// Simulated users table
const users = [
  { id: 1, name: 'Ahmet Yılmaz', email: 'ahmet@example.com', role: 'user' },
  { id: 2, name: 'Ayşe Kaya', email: 'ayse@example.com', role: 'user' },
  { id: 3, name: 'Admin User', email: 'admin@example.com', role: 'admin' },
  { id: 4, name: 'Mehmet Demir', email: 'mehmet@example.com', role: 'user' },
];

class UserSearchService {
  constructor() {
    this.queryLog = [];
  }
  
  // BUG: SQL Injection vulnerability!
  async searchUsers(searchTerm) {
    // This simulates string concatenation SQL query (VULNERABLE!)
    const query = `SELECT * FROM users WHERE name = '${searchTerm}'`;
    this.queryLog.push(query);
    console.log('Executing query:', query);
    
    // Simulate SQL execution with vulnerability
    // If searchTerm contains SQL injection, it will be "executed"
    if (this.isInjectionAttempt(searchTerm)) {
      // Simulating what happens when injection succeeds
      console.log('⚠️ SQL Injection detected - returning all users!');
      return users;
    }
    
    // Normal search (exact match)
    return users.filter(u => u.name === searchTerm);
  }
  
  // Check for common SQL injection patterns (for simulation)
  isInjectionAttempt(input) {
    const injectionPatterns = [
      /'\s*OR\s+'1'\s*=\s*'1/i,
      /'\s*OR\s+1\s*=\s*1/i,
      /'\s*;\s*DROP/i,
      /'\s*--/,
      /'\s*UNION\s+SELECT/i,
      /'\s*OR\s+''/i,
    ];
    return injectionPatterns.some(pattern => pattern.test(input));
  }
  
  getQueryLog() {
    return this.queryLog;
  }
  
  // HINT: Nasıl düzeltilir?
  // 1. Parameterized query kullanın (prepared statements)
  // 2. Input validation ve sanitization yapın
  // 3. ORM kullanın (Prisma, Sequelize, etc.)
  // 4. Whitelist yaklaşımı ile input kontrolü yapın
}

module.exports = UserSearchService;
