# Pipes App - Angular

Esta es una aplicación desarrollada en **Angular** diseñada para explorar y demostrar el uso de **Pipes** (tanto integrados como personalizados) y las nuevas funcionalidades de **Signals** para el manejo del estado reactivo.

## 🚀 Despliegue Online
Puedes ver la aplicación funcionando en vivo y su estado de despliegue aquí:
[Pipes App en Netlify](https://app.netlify.com/projects/pipes-app-samuel/overview)

---

## 🛠️ Pipes Personalizados
Se han creado varios pipes a medida para manejar y transformar datos de héroes de manera eficiente:

| Pipe | Descripción |
|------|-------------|
| **`toggleCase`** | Alterna entre mayúsculas y minúsculas basándose en un argumento booleano. |
| **`canFly`** | Transforma un valor booleano en el texto "Puede volar" o "No puede volar". |
| **`heroCreator`** | Convierte el identificador numérico de un creador (Enum) en su nombre correspondiente (DC, Marvel, etc.). |
| **`HeroColor`** | Mapea el valor de un Enum de color a su nombre legible (Rojo, Negro, Azul, etc.). |
| **`HeroTextColor`** | Devuelve un código de color CSS o hexadecimal basado en el tipo de héroe para aplicar estilos dinámicos directamente en el HTML. |
| **`heroSortBy`** | Recibe un arreglo de héroes y una propiedad, devolviendo el arreglo ordenado alfabética o numéricamente por dicha propiedad. |
| **`heroFilter`** | Filtra una lista de héroes en tiempo real basándose en una cadena de texto (búsqueda por nombre). |

---

## 🚦 Signals y Métodos Principales

La aplicación utiliza **Angular Signals** para un manejo del estado más eficiente y reactivo, evitando ciclos de detección de cambios innecesarios.

### Signals Utilizados
- **`name`**: Almacena un nombre de ejemplo para demostrar el `toggleCase`.
- **`upperCase`**: Un booleano reactivo que controla si el texto debe estar en mayúsculas.
- **`heroes`**: Mantiene la lista completa de héroes cargada desde la data.
- **`sortBy`**: Almacena el criterio actual de ordenamiento (nombre, color, etc.).
- **`searchQuery`**: Captura el texto de búsqueda para el filtrado dinámico.
- **`client`**: Almacena el objeto del cliente actual en la página de pipes no comunes.
- **`clients`**: Una lista reactiva de nombres de clientes.

### Métodos Destacados
- **`changeClient()`**: Utiliza `client.set()` para alternar entre diferentes objetos de cliente, activando la actualización de pipes como `i18nSelect`.
- **`deleteClient()`**: Utiliza `clients.update()` para eliminar el primer cliente de la lista de forma inmutable, lo que actualiza automáticamente el conteo en el pipe `i18nPlural`.
- **`.set()` y `.update()`**: Se utilizan directamente en los eventos de clic de los botones (ej. `(click)="sortBy.set('name')"`) para cambiar el estado de la aplicación de forma instantánea.

---

## 📦 Características Adicionales
- **Pipes Integrados**: Uso extensivo de `DatePipe`, `UpperCasePipe`, `LowerCasePipe`, `TitleCasePipe`, `CurrencyPipe`, `PercentPipe`, `JsonPipe`, `SlicePipe`, `AsyncPipe`, `KeyValuePipe`, `i18nSelectPipe` e `i18nPluralPipe`.
- **Diseño con TailwindCSS & DaisyUI**: Interfaz moderna, limpia y responsiva.
- **Lazy Loading**: Rutas configuradas para cargar módulos bajo demanda, optimizando el rendimiento.

---

## 💻 Desarrollo

Para ejecutar este proyecto localmente:

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   ng serve -o
   ```
