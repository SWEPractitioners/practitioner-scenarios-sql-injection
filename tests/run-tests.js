const UserSearchService = require('../src/services/UserSearchService');

const injectionAttempts = [
  "' OR '1'='1",
  "' OR 1=1 --",
  "'; DROP TABLE users; --",
  "' UNION SELECT * FROM users --",
  "admin'--",
  "' OR ''='",
];

async function runTests() {
  console.log('🧪 Running SQL Injection Security Tests...\n');
  
  let passed = 0;
  let failed = 0;
  
  // Test 1: Normal search should work
  console.log('Test 1: Normal search functionality');
  {
    const service = new UserSearchService();
    const results = await service.searchUsers('Ahmet Yılmaz');
    
    if (results.length === 1 && results[0].name === 'Ahmet Yılmaz') {
      console.log('✅ PASS: Normal search works correctly\n');
      passed++;
    } else {
      console.log('❌ FAIL: Normal search broken\n');
      failed++;
    }
  }
  
  // Test 2: SQL Injection attempts should be blocked
  console.log('Test 2: SQL Injection attempts should be blocked');
  {
    let allBlocked = true;
    
    for (const payload of injectionAttempts) {
      const service = new UserSearchService();
      const results = await service.searchUsers(payload);
      
      // Injection should return 0 results (no match found)
      // If it returns all users, injection succeeded
      if (results.length > 1) {
        console.log(`  ❌ Injection succeeded with: "${payload}"`);
        allBlocked = false;
      } else {
        console.log(`  ✅ Blocked: "${payload}"`);
      }
    }
    
    if (allBlocked) {
      console.log('\n✅ PASS: All SQL injection attempts blocked\n');
      passed++;
    } else {
      console.log('\n❌ FAIL: Some SQL injection attempts succeeded\n');
      failed++;
    }
  }
  
  // Test 3: Query should use parameterized format
  console.log('Test 3: Query should use parameterized/safe format');
  {
    const service = new UserSearchService();
    await service.searchUsers("' OR '1'='1");
    
    const queries = service.getQueryLog();
    const lastQuery = queries[queries.length - 1];
    
    // Check if query contains the raw injection string (bad)
    // or uses parameterized format (good)
    const isVulnerable = lastQuery.includes("' OR '1'='1");
    
    if (!isVulnerable) {
      console.log('✅ PASS: Query uses safe parameterized format\n');
      passed++;
    } else {
      console.log('❌ FAIL: Query uses unsafe string concatenation');
      console.log(`   Query: ${lastQuery}\n`);
      failed++;
    }
  }
  
  console.log(`📊 Results: ${passed}/3 tests passed`);
  
  if (failed > 0) {
    console.log('\n💡 Hint: Use parameterized queries instead of string concatenation.');
    console.log('   Example: "SELECT * FROM users WHERE name = ?" with [searchTerm]');
    console.log('   Also consider input validation to reject suspicious patterns.');
    process.exit(1);
  } else {
    console.log('\n🎉 All tests passed! Great job fixing the SQL injection vulnerability!');
    process.exit(0);
  }
}

runTests();
