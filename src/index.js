const UserSearchService = require('./services/UserSearchService');

async function main() {
  const service = new UserSearchService();
  
  console.log('=== Normal Search ===');
  let results = await service.searchUsers('Ahmet Yılmaz');
  console.log('Results:', results.length, 'users found\n');
  
  console.log('=== SQL Injection Attack ===');
  results = await service.searchUsers("' OR '1'='1");
  console.log('Results:', results.length, 'users found\n');
  
  if (results.length > 1) {
    console.log('⚠️ WARNING: SQL Injection vulnerability exists!');
    console.log('The attacker was able to retrieve all users.');
  }
}

main();
