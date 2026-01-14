module.exports = {
  invalidEmail: {
    email: 'invalid@test.com',
    password: 'trainer123'
  },
  invalidPassword: {
    email: 'validuser@test.com',
    password: 'wrong123'
  },
  invalidEmailFormat: {
    email: 'validuser@com',
    password: 'trainer123'
  },
  emptyEmailAndPassword: { 
    email: '',
    password: ''
  },
  emptyEmail: {
    email: '',
    password: 'trainer123'
  },
  emptyPassword: {
    email: 'validuser@test.com',
    password: ''
  },
  validUser: {
    email: 'validuser@test.com',
    password: 'trainer123'
  }
};