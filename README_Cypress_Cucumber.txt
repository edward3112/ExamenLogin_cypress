# 🚀 Instalación y configuración de Cypress + Cucumber (Windows)

Este documento explica cómo levantar un proyecto de automatización con **Cypress** y **Cucumber (BDD con Gherkin)** en Windows 10/11.  

---

## 1. Crear el proyecto

Abre una terminal (PowerShell o Git Bash) y ejecuta:

```bash
mkdir proyecto_login
cd proyecto_login
npm init -y
```

Esto genera el archivo `package.json` en la raíz del proyecto.  

---

## 2. Instalar dependencias

Instalamos Cypress y los plugins necesarios:

```bash
npm install cypress @bahmutov/cypress-esbuild-preprocessor @badeball/cypress-cucumber-preprocessor cucumber --save-dev
```

Esto crea la carpeta `node_modules/` y actualiza `package.json` con las dependencias.  

---

## 3. Instalar Cypress (binario)

En Windows, Cypress descarga su ejecutable aparte. Hazlo con:

```bash
npx cypress install
```

Esto descarga **Cypress.exe** en:
```
C:\Users\<TU_USUARIO>\AppData\Local\Cypress\Cache\<version>\Cypress
```

---

## 4. Abrir Cypress por primera vez

```bash
npx cypress open
```

Esto crea la estructura inicial:

```
proyecto_login/
├── cypress/
│   ├── e2e/
│   ├── fixtures/
│   └── support/
├── cypress.config.js
├── node_modules/
├── package.json
└── package-lock.json
```

---

## 5. Configuración con Cucumber

Edita `cypress.config.js` y pega:

```js
const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
    async setupNodeEvents(on, config) {
      // 1. Plugin de cucumber
      await addCucumberPreprocessorPlugin(on, config);

      // 2. Bundler con esbuild
      on("file:preprocessor", createBundler({
        plugins: [createEsbuildPlugin(config)],
      }));

      return config;
    },
    specPattern: "cypress/e2e/features/**/*.feature",
    baseUrl: "https://www.automationexercise.com",
    supportFile: false,
  },
});
```

---

## 6. Crear un test mínimo con Gherkin

Carpeta: `cypress/e2e/features/login.feature`

```gherkin
Feature: Login

  Scenario: Abrir portal
    Given que el usuario navega a la página principal
```

Carpeta: `cypress/e2e/step_definitions/loginSteps.js`

```js
import { Given } from "@badeball/cypress-cucumber-preprocessor";

Given("que el usuario navega a la página principal", () => {
  cy.visit("/");
  cy.contains("Signup / Login").should("be.visible");
});
```

---

## 7. Ejecutar las pruebas

GUI interactiva:

```bash
npx cypress open
```

Modo headless (sin abrir navegador):

```bash
npx cypress run
```

---

✅ Con esto tienes un proyecto Cypress + Cucumber listo para automatizar casos reales (login exitoso, fallido, etc.).  
