const assert = require('assert');
const { sanitizeUserData } = require('../utils/validation');

const sample = {
  name: 'Test User',
  email: 'Test@Example.com',
  password: 'Password123',
  userType: 'buyer',
  phone: '9876543210',
  location: 'Bengaluru'
};

const cleaned = sanitizeUserData(sample);
assert.strictEqual(cleaned.email, 'test@example.com');
console.log('auth regression check passed');
