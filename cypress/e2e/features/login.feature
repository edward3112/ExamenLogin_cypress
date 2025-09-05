Feature: Login en AutomationExercise

  Como usuario quiero iniciar sesión en el portal
  Para poder acceder a mi cuenta

  @login-exitoso
  Scenario: Login exitoso con credenciales válidas
    Given que el usuario navega al login
    When ingresa un email válido y contraseña válida
    Then debería ver el mensaje "Logged in as"

  @login-invalido
  Scenario: Login fallido con credenciales incorrectas
    Given que el usuario navega al login
    When ingresa un email inválido y contraseña inválida
    Then debería ver el mensaje "Your email or password is incorrect!"

  @login-sin-credenciales
  Scenario: Login fallido sin ingresar credenciales
    Given que el usuario navega al login
    When intenta hacer login sin email y contraseña
    Then debería ver que el campo email es obligatorio