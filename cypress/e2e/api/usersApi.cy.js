describe('Gestión de Usuarios - API Tests', () => {
  it('GET /api/users - Debe listar usuarios con status 200', () => {
    cy.request({
      method: 'GET',
      url: '/api/users?page=2'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('data');
      expect(response.body.data).to.be.an('array').that.is.not.empty;
    });
  });

  it('POST /api/users - Debe crear un nuevo usuario con status 201', () => {
    const payload = {
      name: "Carlos QA",
      job: "Automation Engineer"
    };

    cy.request({
      method: 'POST',
      url: '/api/users',
      body: payload
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.name).to.eq(payload.name);
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('createdAt');
    });
  });
});