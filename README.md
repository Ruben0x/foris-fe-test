# Foris FrontEnd Test

## Descripción

Este proyecto es un juego de memoria en línea desarrollado con React. Permite a los usuarios iniciar sesión, jugar partidas con personajes aleatorios y mantener su progreso incluso al recargar la página. El proyecto combina lógica de juego, manejo de estado global y persistencia en localStorage para una experiencia fluida.
________________________________________

## Mi Enfoque de Desarrollo

Comencé revisando la API entregada para hacer la conexión. Me di cuenta de que no ofrecía una forma de traer un número limitado y random de personajes, solo podía filtrar por ID. Para resolver esto, creé una función que genera 6 números aleatorios, los cuales uso como IDs para traer siempre 6 personajes distintos por partida.

Luego, me enfoqué en crear las pantallas, los componentes y la navegación del proyecto, para esto ultimo use react-router-dom. Empecé con los componentes del juego: la carta, el grid de cartas, el layout y botones. Uniendo todo según el flujo demostrado en Figma. Para los estilos use SCSS usando una arquitectura modular, componente + página de estilo.

Con los componentes listos, pasé a trabajar en la lógica del juego. Para evitar redirecciones y recargas, decidí que todo el juego sucediera en una sola pantalla, cambiando los componentes según 3 etapas definidas: start, playing o finished. Para manejar esto, creé un estado global con Zustand, que me permite determinar en qué fase del juego está el usuario y renderizar los componentes correspondientes.

Además, decidí que el estado del juego debía poder guardarse en localStorage, para que si el usuario actualizaba el navegador, su avance no se perdiera. Por eso, la petición fetch de los personajes se hace al momento de entrar al juego y se guarda en localStorage. Luego, la lógica de mezclar las cartas y jugar se basa en esos datos almacenados.

También uso Zustand para guardar la cantidad de turnos y pares encontrados, manteniendo así el progreso del jugador incluso al recargar la página.

Para finalizar busco formas de refactorizar o hacer mas eficiente el código, realizo pruebas funcionales en busca de errores y reviso el estilo en modo responsive.
________________________________________

## Mecánica del Juego

La mecánica del juego es la siguiente:

   - Inicio: El jugador inicia sesión y es recibido en la página inicial. Las cartas ya han sido obtenidas de la API, guardadas en localStorage y presentadas en pares ordenados.

   - Comienzo: Al presionar "Iniciar", las cartas se barajan y se muestran por 3 segundos antes de voltearse.

   - Progreso:

         1. El jugador voltea una carta, que se añade a un estado flipped.

         2. Al voltear una segunda carta, se comparan ambas. 

         3. Si son iguales: Se marcan como matched y el contador de pares aumenta.

         4. Si no son iguales: Se voltean de nuevo después de un breve tiempo.   

   - Control de Juego:
       Durante la evaluación de un par, los clicks están bloqueados (disabled = true) para evitar movimientos adicionales. 
   
   - El juego finaliza cuando todos los pares han sido encontrados.

### Pantalla Final y Opciones de Rejugabilidad

La pantalla final de la partida ofrece dos opciones:

    Repetir: Redirige al jugador a la pantalla inicial, pero utilizando las mismas cartas de la partida anterior (usando los datos de localStorage). Esto permite una nueva partida con los mismos personajes.

    Inicio: Retorna a la pantalla inicial y realiza una nueva petición a la API, obteniendo un conjunto de personajes diferente para la siguiente partida.
________________________________________
## Login


Para la autenticación, decidí usar  [DummyJSON](https://dummyjson.com/docs/auth)
una API gratuita que permite simular usuarios y contraseñas. Esta API entrega JWT y refreshToken, que guardo en Zustand y localStorage. Con esto ya implementado, pude proteger rutas y aplicar redirecciones según el estado de autenticación del usuario. Y usar el refreshtoken para mantener la sesión activa

## Decisiones Técnicas
•	Uso Zustand para estado global: ya que es de sencilla aplicación (solo 1 archivo por store) y me permite acceder y modificar fácilmente el estado del juego y del usuario desde cualquier componente. Además usando persist puedo acceder al localStorage de forma automática

•	localStorage: asegura que el progreso del jugador no se pierda al actualizar la página de fácil acceso usando zustand.

•	Componentes reutilizables: para mantener el código limpio y escalable.

•	Juego en una sola pantalla: mejora la experiencia al evitar redirecciones o recargas innecesarias.

•	Fetch de personajes al inicio del juego: garantiza consistencia de datos y facilita la lógica de mezclado de cartas.

•	Dos flujos en la pantalla final: permitir al jugador reiniciar con las mismas cartas o empezar de cero con nuevos personajes.

•	Uso de SCSS con patrón módulo para estilos


# Como correr el proyecto:

1. Clonar repositorio

```
git clone https://github.com/Ruben0x/foris-fe-test.git
```

```
cd foris-fe-test
```


2. Instalar dependencias

```
npm install
```

3.	Duplicar `.env.template` y renombrar a `.env`

4. Iniciar el proyecto

```
npm run dev
```

5. Visitar [localhost://5173](http://localhost:5173)

6. Para login usar credenciales:
```
Usuario: emilys
Password: emilyspass
```
