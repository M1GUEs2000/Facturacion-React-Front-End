# Manual de integración: facturas de electrolinera

## Propósito

Este manual está dirigido al sistema externo de la electrolinera (cargador, plataforma de carga o POS) que debe solicitar la emisión de una factura electrónica.

El producto siempre es el mismo:

```text
SERVICIO DE RECARGA VEHICULAR
Código: RECARGA-KWH
Cantidad: 1
```

El único valor variable por cada recarga es el precio final calculado por el sistema de la electrolinera.

> Nota: el endpoint específico para electrolineras descrito en este documento es el contrato propuesto por implementar. Mientras se implemente, la emisión puede reutilizar `POST /api/v1/facturas` una vez que el QR haya registrado al cliente.

## Flujo de uso

```text
1. El cliente escanea el QR y registra sus datos fiscales.
2. El sistema guarda o actualiza el cliente.
3. La carga termina y la electrolinera calcula el total.
4. El sistema externo envía el JSON de emisión.
5. La API genera, firma y transmite la factura al SRI.
```

La factura se debe enviar al terminar la recarga, cuando ya se conoce el precio final.

## Autenticación de la máquina

Cada máquina o estación debe usar una credencial técnica asignada por el administrador. No se requiere iniciar sesión con usuario y contraseña en la pantalla del cargador.

La forma final de autenticación puede ser API key, JWT máquina-a-máquina o firma HMAC. La credencial identifica la empresa y estación emisora; no debe enviarse un `Usuario` editable por el cliente.

## Datos que debe enviar el sistema externo

### Contrato recomendado para electrolinera

```text
POST /api/v1/electrolineras/facturas
Content-Type: application/json
```

```json
{
  "ReferenciaExterna": "EC-01-CARGADOR-04-20260722-000123",
  "Cliente": {
    "Cedula": "0912345678",
    "Nombre": "JUAN PEREZ",
    "Direccion": "Guayaquil, Av. Ejemplo 100",
    "Correo": "juan@email.com",
    "Telefono": "0999999999"
  },
  "Recarga": {
    "CargadorId": "CARGADOR-04",
    "ConectorId": "CCS2-1",
    "Inicio": "2026-07-22T10:00:00-05:00",
    "Fin": "2026-07-22T10:45:00-05:00",
    "Kwh": 28.75,
    "TarifaKwh": 0.18,
    "Total": 5.18
  },
  "Comentario": "Recarga 28.75 kWh | Tarifa $0.18/kWh"
}
```

### Significado de los campos

| Campo | Obligatorio | Uso |
| --- | --- | --- |
| `ReferenciaExterna` | Sí | Identificador único de la recarga. Evita facturas duplicadas. |
| `Cliente.Cedula` | Sí para factura identificada | Cédula, RUC o identificación del comprador. |
| `Cliente.Nombre` | Sí para factura identificada | Nombre o razón social. |
| `Cliente.Direccion` | Recomendado | Dirección del comprador. |
| `Cliente.Correo` | Recomendado | Destino de PDF y XML autorizados. |
| `Cliente.Telefono` | No | Información adicional. |
| `Recarga.CargadorId` | Sí | Identifica el equipo que reporta la venta. |
| `Recarga.ConectorId` | Sí | Identifica el conector utilizado. |
| `Recarga.Inicio` / `Fin` | Sí | Auditoría de la sesión de carga. |
| `Recarga.Kwh` | Sí | Dato operativo; se guarda en la sesión y comentario. |
| `Recarga.TarifaKwh` | Sí | Dato operativo para auditoría y validación. |
| `Recarga.Total` | Sí | Precio final de la recarga antes de impuestos, según la regla fiscal configurada. |
| `Comentario` | No | Texto adicional que se incluirá en la factura. |

## Factura que generará el backend

Internamente, la API convierte la recarga en el detalle existente de factura:

```json
{
  "Producto": "SERVICIO DE RECARGA VEHICULAR",
  "Cantidad": 1,
  "Valor": 5.18,
  "Total": 5.18,
  "Codigo": "RECARGA-KWH"
}
```

No enviar desde el sistema externo:

- Clave de acceso.
- Secuencial o número de factura.
- RUC, certificado `.p12` o contraseña de firma.
- XML o PDF.
- IVA calculado, total final con impuestos o código tributario del producto como valores de confianza.

El backend obtiene esos datos desde la empresa/estación configurada, valida la tarifa, calcula impuestos, genera la clave de acceso, firma el XML y lo envía al SRI.

## Reutilización temporal de la API existente

Si el QR ya guardó el cliente y aún no existe el endpoint específico de electrolinera, el sistema externo puede emitir con la API actual:

```text
POST /api/v1/facturas
Content-Type: application/json
```

```json
{
  "CedulaCliente": "0912345678",
  "ClienteTexto": "JUAN PEREZ",
  "EsFacturaElectronica": true,
  "FechaPago": "22/07/2026",
  "TotalVisual": "5.18",
  "FormaPago": "TARJETA",
  "Comentario": "Recarga 28.75 kWh | Tarifa $0.18/kWh | Cargador CARGADOR-04",
  "Detalles": [
    {
      "Producto": "SERVICIO DE RECARGA VEHICULAR",
      "Cantidad": 1,
      "Valor": 5.18,
      "Total": 5.18,
      "Codigo": "RECARGA-KWH"
    }
  ],
  "Usuario": "SERVICIO_ELECTROLINERA",
  "Ip": "IP_DEL_SERVIDOR"
}
```

Condiciones para usar temporalmente este endpoint:

1. El cliente ya debe estar guardado con la cédula enviada.
2. El producto `SERVICIO DE RECARGA VEHICULAR` ya debe estar creado.
3. `FormaPago` debe existir en la configuración de formas de pago.
4. El backend debe reemplazar posteriormente `Usuario` e `Ip` por la identidad técnica de la máquina.

## Respuesta esperada

```json
{
  "Exito": true,
  "Autorizado": true,
  "SecuencialRepetido": false,
  "EsElectronica": true,
  "EnvioCorreoExitoso": true,
  "NumeroDocumento": "001-001-000000123",
  "ClaveAcceso": "2207202601...",
  "RutaPdf": "ruta-o-url-del-pdf",
  "RutaXmlAutorizado": "ruta-o-url-del-xml",
  "Mensaje": "Factura electrónica autorizada correctamente."
}
```

## Manejo de respuestas

| Caso | Acción del sistema externo |
| --- | --- |
| `Exito: true`, `Autorizado: true` | Mostrar factura autorizada y entregar PDF/XML. |
| `Exito: true`, `Autorizado: false` | Mostrar que la factura está pendiente; consultar luego por la referencia. |
| `SecuencialRepetido: true` | No reenviar con una referencia nueva; reportar el error para revisión. |
| `Exito: false` | Conservar la referencia externa y reintentar solo mediante la política de recuperación. |
| `EnvioCorreoExitoso: false` | La factura puede estar autorizada; permitir reenvío de correo sin recrearla. |

## Reglas importantes

1. Una `ReferenciaExterna` corresponde a una única sesión y una única factura.
2. Si se reintenta una llamada por falla de red, se debe usar la misma `ReferenciaExterna`.
3. El precio se calcula a partir de los datos de la recarga; no se toma del precio fijo del producto.
4. El producto siempre será `SERVICIO DE RECARGA VEHICULAR`.
5. La cantidad fiscal del MVP es siempre `1`.
6. Los kWh reales se guardan como parte de la sesión y comentario; no cambian la cantidad fiscal del MVP.
7. La máquina nunca debe conocer ni manejar certificado digital, clave de acceso, XML ni secuencial.
