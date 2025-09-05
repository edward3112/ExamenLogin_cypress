import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que el usuario navega al login", () => {
  cy.visit("/");
  cy.contains("Signup / Login").click();
});

When("ingresa un email válido y contraseña válida", () => {
  cy.get('[data-qa="login-email"]').type("edwardzh.31@gmail.com");
  cy.get('[data-qa="login-password"]').type("F8sAR$T");
  cy.get('[data-qa="login-button"]').click();
});

When("ingresa un email inválido y contraseña inválida", () => {
  cy.get('[data-qa="login-email"]').type("fake@example.com");
  cy.get('[data-qa="login-password"]').type("wrongpass");
  cy.get('[data-qa="login-button"]').click();
});

Then("debería ver el mensaje {string}", (mensaje) => {
  cy.contains(mensaje).should("be.visible");
});

When("intenta hacer login sin email y contraseña", () => {
  cy.get('[data-qa="login-button"]').click();
});

Then("debería ver que el campo email es obligatorio", () => {
  cy.get('[data-qa="login-email"]').then(($input) => {
    //vota falso
    expect($input[0].checkValidity()).to.be.false;
    //valida que es falso 
  });
});