# Formato de Archivo Excel para Importar Rutas

## Estructura del Archivo

El archivo Excel debe contener las siguientes columnas (el orden no importa, pero los nombres deben ser similares):

### Columnas Requeridas:
- **Dirección** / **Direccion** / **Address**: La dirección completa del punto de parada

### Columnas Opcionales:
- **Referencia** / **Reference**: Información adicional sobre la ubicación
- **Contacto** / **Contact** / **Nombre**: Nombre de la persona de contacto
- **Teléfono** / **Telefono** / **Phone** / **Tel**: Número de teléfono de contacto

## Ejemplo de Estructura

| Dirección | Referencia | Contacto | Teléfono |
|-----------|------------|----------|----------|
| Calle 123, Ciudad, País | Casa azul con portón blanco | Juan Pérez | 555-0123 |
| Av. Principal 456, Ciudad, País | Edificio comercial, piso 3 | María García | 555-0456 |
| Boulevard Central 789, Ciudad, País | Al lado del parque | Carlos López | 555-0789 |

## Notas Importantes

1. La primera fila debe contener los encabezados de las columnas
2. Solo se importarán las filas que tengan una dirección válida
3. Los formatos de archivo aceptados son: `.xlsx` y `.xls`
4. El sistema detectará automáticamente los nombres de las columnas en español o inglés
5. Los campos opcionales pueden estar vacíos sin problema

## Cómo Importar

1. Ve a la sección "Crear Ruta"
2. Haz clic en el botón "Importar" en la barra superior
3. Selecciona tu archivo Excel
4. El sistema cargará automáticamente todos los puntos de parada

## Solución de Problemas

- **"El archivo Excel debe contener una columna de dirección"**: Asegúrate de que tu archivo tenga una columna llamada "Dirección", "Direccion" o "Address"
- **"No se encontraron datos válidos"**: Verifica que tu archivo tenga datos después de la fila de encabezados y que las direcciones no estén vacías
- **"Error al procesar el archivo"**: Asegúrate de que el archivo sea un Excel válido (.xlsx o .xls)
