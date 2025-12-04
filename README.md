




# Todo App - Proyecto React

Este proyecto es una aplicación web de gestión de tareas (ToDos) desarrollada con **React**, **Vite**, **React Router** y **React Query**, diseñada para ofrecer una experiencia similar a la de una aplicación móvil. La aplicación permite a los usuarios registrarse, iniciar sesión y gestionar listas de tareas de manera sencilla.

El frontend se comunica con un backend que gestiona los datos de usuarios y tareas. Las llamadas al backend se realizan mediante **Axios**, y la sincronización y caché de datos se manejan con **React Query**, separando la lógica de llamadas (`actions`) de los hooks que las consumen (`hooks`).

---

## Arquitectura de la aplicación

La aplicación está organizada por funcionalidades:

src/
├─ auth/

│ ├─ components/ # Componentes reutilizables de autenticación

│ ├─ pages/ # LoginPage, RegisterPage

│ ├─ actions/ # Funciones que llaman al backend usando Axios

│ └─ hooks/ # Hooks personalizados (useQuery, useMutation) que usan las actions

├─ todos/

│ ├─ components/ # Componentes reutilizables de tareas

│ ├─ pages/ # TodoListsPage, TodoItemsPage, TodoListSharePage

│ ├─ actions/ # Funciones que llaman al backend usando Axios

│ └─ hooks/ # useQuery y useMutation para tareas, usando actions

├─ layouts/ # MainLayout, TodosLayout

├─ app.router.tsx # Definición de rutas con createBrowserRouter o createHashRouter

└─ main.jsx # Punto de entrada de la aplicación



- Los `actions` encapsulan todas las llamadas al backend usando Axios.
- Los `hooks` utilizan las actions para exponer `useQuery` y `useMutation` de manera modular.
- La separación en funcionalidades (`auth` y `todos`) permite mantener el código organizado y escalable.

---

## Flujo de la aplicación

1. **MainLayout**: al iniciar la app, se comprueba si existe un token en `localStorage`.  
   - Si existe, el usuario es redirigido a `TodoListsPage`.
   - Si no, se dirige al login (`LoginPage`).

2. **Autenticación**:
   - **Login**: permite iniciar sesión con email o nombre.
   - **Registro**: registro simple usando nombre o email, sin verificación de correo para simplificar.  
   La interfaz intenta imitar la experiencia móvil, incluyendo barra superior y navegación tipo “ir atrás”.

3. **Gestión de tareas**:
   - `TodoListsPage`: muestra todas las listas de tareas.
   - `TodoItemsPage`: muestra los items de una lista específica.
   - `TodoListSharePage`: permite compartir una lista con otros usuarios.  
   Todas las operaciones se gestionan mediante React Query y Axios, manteniendo la lógica separada y modular.

---

## Backend

El proyecto requiere un backend que gestione usuarios y tareas. El repositorio del backend se encuentra en:

[Repositorio del Backend](https://github.com/usuario/backend-todos)

Es necesario seguir los pasos de instalación y ejecución que se indican en ese repositorio antes de ejecutar la aplicación frontend. El backend expone las APIs que consumen las actions del frontend.


## NOTA : En este proyecto no obstante, no hace falta arrancar ningún backend porque en el .env ya lleva la dirección donde se aloja el backend

---

## Ejecución de la aplicación

Para ejecutar la aplicación en modo desarrollo, una vez instalado el backend y las dependencias:


``npm run dev``

La aplicación normalmente estará disponible en:

http://localhost:5173


Gracias al hot reload de Vite, cualquier cambio en el código se reflejará automáticamente en el navegador.

Para producción, se puede generar un build optimizado con:

``npm run build``


La app puede funcionar en subcarpetas del hosting usando basename en BrowserRouter o createHashRouter para evitar problemas de 404.

La navegación simula una app móvil, con barra superior, botones de “ir atrás” y flujo simple entre login, registro y tareas.

Tecnologías principales

React: componentes y hooks

Vite: bundler rápido y ligero

React Router: navegación

React Query: gestión de datos, cache y sincronización con backend

Axios: llamadas HTTP al backend

TailwindCSS: estilos rápidos y responsivos