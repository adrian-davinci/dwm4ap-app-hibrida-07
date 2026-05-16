## Idea del Proyecto
El proyecto consiste en una réplica interactiva del catálogo web de **Starbucks® at Home Argentina**.

## Wireframe
* **Diseño UI :** Se mantuvieron los colores institucionales (verde Starbucks, fondos limpios) y la tipografía oficial ('SoDo Sans') mediante clases personalizadas para replicar la experiencia de usuario real.
* **Componentes :** El catálogo de productos se diseñó con un sistema de rejilla fluido (utilizando Bootstrap 'row-cols'), adaptándose eficientemente a pantallas Mobile y Desktop de forma responsiva.

## Organización de Componentes
El proyecto frontend sigue una estructura modular:
frontend_07/src/
├── components/          # Componentes visuales y reutilizables
│   ├── Header.jsx       # Barra de navegación fija y menú mobile offcanvas
│   ├── Footer.jsx       # Pie de página legal e institucional
│   └── Card.jsx         # Componente avanzado de tarjeta (Contenedor genérico)
├── pages/               # Vistas principales de la aplicación
│   └── Home.jsx         # Página del catálogo (Maneja los datos y el .map())
├── App.jsx              # Conector principal y Layout general
└── main.jsx             # Punto de entrada de la aplicación en React

## ¿Cómo el uso de props mejora la reutilización?
Las Props nos permiten transformar componentes estáticos en plantillas dynamic inteligentes. En lugar de escribir un bloque de HTML rígido para cada uno de los 22 cafés, creamos un único componente genérico (Card.jsx) que recibe variables por parámetro (nombre, categoria, imagen). Se reduce la duplicación de código y centraliza los estilos visuales en un solo lugar.

## ¿Para qué se utilizó children?
Se utilizó para crear un componente reutilizable avanzado. En lugar de forzar a la Card a saber exactamente qué textos o botones debe renderizar en su interior, se diseñó con un espacio "abierto" ({children}). De esta forma, la página Home.jsx es la encargada de inyectar libremente la descripción del producto o el botón de favoritos dentro de la tarjeta, otorgándole máxima flexibilidad estructural a la Card.

## Qué ventaja tiene este enfoque en React?
La principal ventaja es la mantenibilidad y la escalabilidad. Al aislar la interfaz en piezas independientes (Componentes), si necesitamos modificar el diseño de los botones o agregar un contador de "Me gusta", solo modificamos una línea de código en un componente específico, impactando automáticamente en toda la aplicación de manera segura y controlada.