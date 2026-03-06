# Explorador Studio Ghibli API

Proyecto desarrollado para la práctica de consumo de servicios REST, manejo de asincronía y aplicación de Programación Orientada a Objetos (POO) en JavaScript.

## 📋 Descripción del Proyecto
Este explorador permite interactuar con la base de datos de películas de Studio Ghibli mediante una clase dedicada (`GhibliAPI`). La aplicación implementa un sistema de caché en memoria para optimizar el rendimiento y un sistema de *fallback* para garantizar la disponibilidad del servicio ante fallos de red.

## 🛠 Tecnologías Utilizadas
* **JavaScript (ES6+)**: Implementación de clases y métodos asíncronos.
* **Fetch API**: Para la comunicación con el servidor.
* **HTML5 y CSS3**: Interfaz de usuario con diseño adaptable.
* **DOM API**: Para la manipulación dinámica del contenido en pantalla.

## 🚀 Funcionalidades Principales
La clase `GhibliAPI` encapsula la lógica para:
* **Obtención de Datos**: Uso de `async/await` para gestionar peticiones HTTP.
* **Transformación**: Uso de métodos funcionales como `.map()` para filtrar campos específicos y `.filter()` para búsquedas por año.
* **Optimización**: Almacenamiento en caché (`this.cache`) tras la primera consulta.
* **Resiliencia**: Implementación de un sistema de *fallback* que cambia automáticamente de servidor (Heroku → Vercel) en caso de error 404 o CORS.

## ⚙️ Cómo ejecutarlo
1. Clona este repositorio o descarga el archivo `.zip`.
2. Asegúrate de tener un servidor local activo (se recomienda la extensión *Live Server* de VS Code).
3. Abre `index.html` en tu navegador.
4. Presiona **F12** para abrir las herramientas de desarrollador y visualizar las tablas de datos en la pestaña **Console**.

## 📊 Evidencias de Funcionamiento
El proyecto incluye un conjunto de capturas de pantalla en la carpeta `/evidencias` que demuestran:
* La correcta respuesta del sistema ante peticiones asíncronas.
* La visualización tabular en la consola del navegador.
* El manejo de errores mediante el sistema de respaldo.
