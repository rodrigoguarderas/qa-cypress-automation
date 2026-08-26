const loginPage = require('../../pages/LoginPage');

describe('Módulo de Autenticación - UI Tests', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('Debe mostrar error con credenciales inválidas', () => {
    loginPage.login('usuario_invalido', 'password123');
    loginPage.elements.errorMessage()
      .should('be.visible')
      .and('contain.text', 'Username and password do not match');
  });
});