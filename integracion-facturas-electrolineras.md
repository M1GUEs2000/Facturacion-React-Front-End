# Integración de facturas para electrolineras

## Objetivo

Permitir que una electrolinera registre sesiones de carga, que el conductor ingrese sus datos fiscales mediante QR, aplicación o kiosco, y que el backend emita la factura electrónica al SRI usando los datos medidos por el cargador.

La aplicación no debe confiar en los valores monetarios enviados por el usuario final. Los kWh, la duración y el cargador provienen de la integración técnica; el precio, impuestos y totales se calculan o validan en el backend.

## Flujo objetivo

```text
Cargador inicia una sesión
  -> Backend registra la sesión
  -> Pantalla muestra QR para solicitar factura
  -> Cliente registra datos fiscales mientras carga
  -> Cargador informa el cierre y los kWh reales
  -> Backend calcula, firma y envía la factura al SRI
  -> Cliente recibe PDF/XML por correo o mediante QR
```

La transmisión de comprobantes electrónicos al SRI es inmediata. Por ello, los datos del cliente deben estar disponibles antes de emitir el comprobante; no se debe modificar una factura ya transmitida.

## MVP recomendado: reutilizar la facturación actual

La primera versión no necesita un catálogo dinámico de productos ni un inicio de sesión humano en cada cargador.

1. Registrar una sola vez el producto fiscal `SERVICIO DE RECARGA VEHICULAR`, con código `RECARGA-KWH`, IVA configurado y precio de catálogo igual a `0.00`.
2. Cada máquina se autentica contra la API con una credencial técnica propia de la estación; no usa la pantalla de login de la aplicación.
3. La máquina crea una sesión y muestra el QR.
4. Al escanearlo, la web registra o actualiza el cliente con sus datos fiscales.
5. Al finalizar, la máquina informa los kWh consumidos. El backend calcula el valor con la tarifa vigente y prepara una factura normal usando el cliente recién guardado y el producto genérico.
6. El backend envía la factura al flujo actual: XML, firma, SRI, PDF y correo.

Para usar el contrato actual sin modificar la cantidad entera, el primer MVP puede representar la recarga como una línea única de cantidad `1` y total variable:

```json
{
  "Producto": "SERVICIO DE RECARGA VEHICULAR",
  "Cantidad": 1,
  "Valor": 5.18,
  "Total": 5.18,
  "Codigo": "RECARGA-KWH"
}
```

En este caso, los kWh y la tarifa se conservan en la sesión de carga y pueden ir como comentario o información adicional de la factura. Si se requiere que el XML/PDF muestre `28.75 kWh` como cantidad, se cambia el tipo actual de `Cantidad` de entero a decimal en el flujo de facturas.

## Fuente de cada dato

| Dato | Fuente confiable |
| --- | --- |
| Cédula/RUC, nombre, correo y dirección | Cliente, por QR/app/kiosco |
| Cargador, conector, inicio, fin y kWh | Plataforma del cargador |
| Precio por kWh, promociones e IVA | Configuración del backend |
| Totales, secuencial y clave de acceso | Backend |
| XML, firma y autorización SRI | Backend |

## Modelo de sesión de carga

Crear una entidad o tabla independiente de la factura: `SesionCarga`.

```json
{
  "id": "CHG-20260722-000123",
  "empresaId": "empresa-actual",
  "estacionId": "EC-01",
  "cargadorId": "CARGADOR-04",
  "conectorId": "CCS2-1",
  "estado": "FINALIZADA_SIN_FACTURAR",
  "inicio": "2026-07-22T10:00:00",
  "fin": "2026-07-22T10:45:00",
  "energiaKwh": 28.75,
  "precioKwh": 0.18,
  "descuento": 0.00,
  "subtotal": 5.18,
  "iva": 0.78,
  "total": 5.96,
  "referenciaProveedor": "charger-provider-event-id",
  "numeroFactura": null,
  "claveAcceso": null
}
```

Estados propuestos:

```text
INICIADA
IDENTIFICACION_PENDIENTE
EN_CARGA
FINALIZADA_SIN_FACTURAR
FACTURANDO
AUTORIZADA
PENDIENTE_SRI
NO_AUTORIZADA
ANULADA
```

La sesión debe guardar una instantánea de los datos fiscales usados para facturar:

```json
{
  "identificacion": "0912345678",
  "nombre": "JUAN PEREZ",
  "direccion": "Guayaquil, Av. Ejemplo 100",
  "correo": "juan@email.com",
  "telefono": "0999999999"
}
```

## Contratos API propuestos

### Integración técnica del cargador

```text
POST /api/v1/electrolineras/sesiones/inicio
POST /api/v1/electrolineras/sesiones/{id}/actualizacion
POST /api/v1/electrolineras/sesiones/{id}/finalizacion
```

Ejemplo de finalización:

```json
{
  "referenciaProveedor": "OCPI-SESSION-928374",
  "cargadorId": "CARGADOR-04",
  "conectorId": "CCS2-1",
  "inicio": "2026-07-22T10:00:00Z",
  "fin": "2026-07-22T10:45:00Z",
  "energiaKwh": 28.75
}
```

El proveedor no manda el total fiscal definitivo. El backend calcula o recupera la tarifa aplicable.

### Captura de cliente mediante QR

```text
GET  /api/v1/electrolineras/qr/{token}
POST /api/v1/electrolineras/qr/{token}/cliente
```

```json
{
  "identificacion": "0912345678",
  "nombre": "JUAN PEREZ",
  "direccion": "Guayaquil, Av. Ejemplo 100",
  "correo": "juan@email.com",
  "telefono": "0999999999"
}
```

### Facturación y consulta de sesión

```text
POST /api/v1/electrolineras/sesiones/{id}/facturar
GET  /api/v1/electrolineras/sesiones/{id}
```

La facturación se ejecuta automáticamente al finalizar la carga si ya se tienen datos fiscales. En caso contrario, se aplica la política configurada para consumidor final, si corresponde.

## Detalle fiscal de la recarga

El producto fiscal se configura por empresa o estación y no se busca por nombre en el catálogo de productos actual.

```json
{
  "Codigo": "RECARGA-KWH",
  "Descripcion": "SERVICIO DE RECARGA VEHICULAR",
  "Cantidad": 28.75,
  "PrecioUnitario": 0.18,
  "Subtotal": 5.18
}
```

## Cambios requeridos en la facturación actual

- Crear un flujo específico de facturación de electrolinera; no cambiar el flujo de venta actual sin aislamiento.
- Permitir cantidad decimal: el contrato actual usa `Cantidad: int`, pero los kWh son decimales.
- No depender de que el cliente ni el producto existan previamente en la base de datos.
- Mantener la generación de XML, firma, recepción, autorización SRI, PDF y correo ya existentes.
- Generar el detalle fiscal desde una sesión de carga validada, no desde valores editables por el cliente.
- Guardar `idSesionCarga`, `referenciaProveedor`, número de factura y clave de acceso para auditoría y recuperación.

## Seguridad e idempotencia

- La plataforma del cargador usa API key por estación, JWT máquina-a-máquina o firma HMAC.
- `referenciaProveedor` es única por empresa/estación para impedir duplicados.
- Todo evento recibido del cargador conserva su payload original para auditoría.
- Un evento repetido devuelve la sesión ya creada y nunca crea una segunda factura.
- El token QR es aleatorio, temporal y solo permite registrar datos en una sesión.
- No exponer un identificador de sesión predecible en la URL pública.
- Derivar usuario e IP de la autenticación o infraestructura; no confiar en esos valores enviados por el cliente.

## Interfaz QR/app/kiosco

Pantalla mínima:

```text
Factura de su recarga

Cédula/RUC *
Nombre o razón social *
Correo *
Dirección
Teléfono

[Guardar datos para esta factura]
```

Estados mostrados al cliente:

```text
Datos registrados
Carga en progreso
Carga finalizada
Factura autorizada
Factura pendiente de autorización
```

Al finalizar, mostrar número de factura, clave de acceso, enlace al PDF, enlace al XML y opción de reenvío por correo.

## Pruebas obligatorias

1. Recarga con cédula válida.
2. Recarga con RUC empresarial.
3. Flujo sin datos fiscales, según la política aprobada.
4. kWh decimales: `0.50`, `28.75` y `100.125`.
5. Reintento del mismo evento de finalización.
6. Eventos simultáneos de la misma sesión.
7. SRI sin respuesta, pendiente y recuperación posterior.
8. Rechazo del SRI.
9. Error de correo después de la autorización.
10. Token QR vencido o usado para otra sesión.
11. Cambio de tarifa durante una carga; aplicar la regla comercial definida.
12. Verificación de XML, PDF, impuestos, clave y total final.

## Despliegue gradual

1. Confirmar tratamiento fiscal, IVA y política de consumidor final con contador/asesor tributario.
2. Probar en ambiente SRI de pruebas con un simulador de cargador.
3. Integrar una estación y un cargador piloto.
4. Activar QR y trazabilidad de sesiones antes de emitir automáticamente.
5. Activar emisión automática controlada.
6. Pasar a producción con alertas para duplicados, pendientes SRI, rechazos y sesiones sin cierre.

## Decisiones pendientes

- Protocolo de la plataforma de carga: OCPP, OCPI, API propia o eventos.
- Momento del pago: antes, durante o después de la recarga.
- Regla de precio: tarifa congelada al inicio o tarifa vigente al final.
- Tarifa IVA y tratamiento fiscal exactos del servicio de recarga.
- Política de facturación cuando el usuario no registra datos.
- Registro opcional de clientes para recargas futuras.
- Relación entre empresa emisora, estación y cargador si existen varios puntos de carga.
