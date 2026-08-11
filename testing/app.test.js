const request = require('supertest');
const app = require('./app');

describe('GET /user', () => {
    test('should return a JSON object w/a user name', (done) => {
        request(app)
        .get('/users')
        .expect('Content-Type', /json/)
        .expect(200, {name: 'Tony'})
        .end((err, res) => {
            if(err) throw err;
            done();
        })
    })

})