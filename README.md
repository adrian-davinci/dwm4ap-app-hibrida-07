# API Starbucks Argentina

## Descripción
API RESTful desarrollada con Node.js y Express para gestionar productos y usuarios de Starbucks Argentina. Permite consultar el menú de bebidas y gestionar autenticación de usuarios con JWT.

## Endpoints

### Productos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/products` | Obtener todos los productos |
| GET | `/api/products/:id` | Obtener producto por ID |
| POST | `/api/products` | Agregar nuevo producto |
| PUT | `/api/products/:id` | Actualizar producto |
| DELETE | `/api/products/:id` | Eliminar producto |

### Usuarios
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/users/register` | Registrar nuevo usuario |
| POST | `/api/users/login` | Iniciar sesión |
| GET | `/api/users` | Obtener todos los usuarios |

##  Tecnologías
- Node.js
- Express
- JSON Web Token (JWT)
- Bcrypt

## Integrantes
- jordy Zuñiga
- Adrian Flores
- Santino iuvaro
- Braian Quiroz

## Instalación
1. Clonar el repositorio
2. Ejecutar `npm install`
3. Crear archivo `.env` con `JWT_SECRET` y `PORT`
4. Ejecutar `npm start`
5. instalar MONGODB npm install mongoose


## mongoDB
braianquiroz_db_user
contra:tripleN