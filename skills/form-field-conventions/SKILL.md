---
name: form-field-conventions
description: >-
  Convenciones de diseño y validación de campos de formulario según su uso.
  Define, para cada tipo de dato (RIF, cédula, teléfono, email, moneda, fecha,
  placa, tarjeta, OTP, etc.), el tipo de input correcto, la máscara, el teclado
  móvil, la validación y el feedback. Usar SIEMPRE al crear, revisar o corregir
  cualquier campo de entrada en Flutter, Flutter Web o web. Énfasis en
  convenciones de Venezuela / LATAM.
metadata:
  type: reference
---

# Convenciones de campos de formulario

Regla maestra: **el campo se diseña según el dato que captura**, no según "es un
texto". Para cada campo decidir SIEMPRE estas 6 cosas:

1. **Tipo de input** (texto libre, selección, numérico, segmentado…)
2. **Máscara / formato** mientras se escribe
3. **Teclado móvil** (`keyboardType`, `inputFormatters` en Flutter)
4. **Validación** (regla + cuándo dispara)
5. **Feedback** (inline, después de interacción, no antes)
6. **Normalización** al guardar (qué se persiste vs. qué se muestra)

## Principios transversales (aplican a todo campo)

- **Label visible siempre.** El placeholder NO reemplaza al label; usar el
  placeholder solo para ejemplo de formato (`J-12345678-9`, `MM/AAAA`).
- **Validación inline tras interacción**, nunca antes de que el usuario toque el
  campo. Mostrar éxito (✓ verde) y error (texto rojo + ícono) con mensaje claro
  de *qué* corregir, no "campo inválido".
- **Teclado correcto en móvil**: numérico para números, email para email, etc.
  Reduce errores por deslices.
- **Máscara para formatos fijos** (RIF, teléfono, tarjeta, fecha). NO usar
  máscara en campos libres (email, nombres, direcciones).
- **Normalizar al guardar**: persistir el dato canónico (ej. RIF sin guiones o
  con guiones de forma consistente; teléfono en E.164) y formatear solo en UI.
- **Accesibilidad**: `autofillHints`, `errorText` asociado, contraste de error.

---

## Catálogo de campos (Venezuela / LATAM)

### RIF (Registro de Información Fiscal)
- **Input**: selector de tipo `[J, G, V, E, P]` + campo numérico.
- **Formato**: `X-NNNNNNNN-N` → ej. `J-12345678-9` (1 letra, 8 dígitos, 1
  dígito verificador).
- **Teclado**: numérico para la parte de dígitos.
- **Máscara**: insertar guiones automáticamente: `J` + `-` + 8 dígitos + `-` +
  1 dígito.
- **Validación**: letra ∈ {J,G,V,E,P}; exactamente 9 dígitos. Idealmente validar
  el **dígito verificador** (algoritmo módulo 11 del SENIAT).
- **Normalizar**: guardar como `J123456789` o `J-12345678-9` (elegir uno y ser
  consistente en todo el proyecto).
- **Flutter**: `TextInputType.number` + `FilteringTextInputFormatter.digitsOnly`
  + `inputFormatter` de máscara (paquete `mask_text_input_formatter`).

### Cédula de identidad (Venezuela)
- **Input**: selector `[V, E]` (Venezolano/Extranjero) + numérico.
- **Formato**: `V-12.345.678` (con separador de miles opcional en display).
- **Validación**: 6 a 8 dígitos. Sin dígito verificador.
- **Normalizar**: guardar `V12345678` (sin puntos).

### Teléfono (Venezuela)
- **Input**: numérico. Opcional prefijo país fijo `+58`.
- **Formato**: móvil `0414-1234567` / `+58 414 1234567`. Operadoras válidas:
  `0412, 0414, 0416, 0424, 0426` (móvil); `0212`, `02XX` (fijo).
- **Teclado**: `TextInputType.phone`.
- **Validación**: 11 dígitos nacionales (04XX + 7) o E.164 `+58XXXXXXXXXX`.
- **Normalizar**: guardar en **E.164** (`+584141234567`).

### Placa de vehículo (Venezuela)
- **Input**: texto en mayúsculas, longitud fija.
- **Formato**: actual `AB123CD` (auto) / `AB1234` u otros según tipo.
- **Validación**: regex por tipo de vehículo; forzar `toUpperCase()`.
- **Normalizar**: sin espacios, mayúsculas.

### Moneda (doble Bs / USD — patrón frecuente en estos proyectos)
- **Input**: numérico con decimales.
- **Formato**: `Bs 1.234,56` (coma decimal, punto de miles, es-VE) /
  `$1,234.56` (en-US). **Respetar el locale por moneda.**
- **Teclado**: `TextInputType.numberWithOptions(decimal: true)`.
- **Validación**: ≥ 0; máx 2 decimales; no permitir letras.
- **Normalizar**: guardar como número (centavos/`int` o `Decimal`), NUNCA como
  string formateado. Formatear con `NumberFormat.currency(locale, symbol)`.

### Fecha
- **Input**: `DatePicker` (preferido) o campo con máscara.
- **Formato display**: `DD/MM/AAAA` (LATAM). Mostrar el patrón como placeholder.
- **Validación**: fecha válida; rango lógico (ej. fecha de nacimiento ≤ hoy).
- **Normalizar**: guardar **ISO 8601** (`YYYY-MM-DD`) o timestamp UTC.

### Email
- **Input**: texto, **sin máscara**. `TextInputType.emailAddress`.
- **Validación**: regex simple y permisiva (no sobre-validar); confirmar con el
  flujo real (verificación). `autofillHints: [AutofillHints.email]`.
- **Normalizar**: `trim()` + `toLowerCase()`.

### Contraseña
- **Input**: `obscureText: true` + toggle mostrar/ocultar.
- **Validación**: longitud y reglas mostradas como checklist en vivo (no error
  hostil). `autofillHints: [AutofillHints.newPassword]`.

### OTP / código de verificación
- **Input**: campos segmentados (un dígito por casilla) o pinput.
- **Teclado**: numérico; `autofillHints: [AutofillHints.oneTimeCode]` (SMS
  autofill).
- **Validación**: N dígitos exactos; auto-submit al completar.

### Tarjeta de crédito / débito
- **Input**: numérico con máscara `#### #### #### ####`.
- **Validación**: **Luhn**; detectar marca por BIN; CVV 3-4 dígitos numérico;
  expiración `MM/AA` con máscara y validación de no-vencida.
- **Teclado**: numérico. `autofillHints: [AutofillHints.creditCardNumber]`.

### Selección (estados, bancos, categorías)
- Usar `Dropdown`/`Autocomplete` con lista cerrada en vez de texto libre cuando
  el dominio es finito (evita typos y facilita validación/normalización).

---

## Checklist al implementar un campo (Flutter)

```dart
TextFormField(
  decoration: InputDecoration(
    labelText: 'RIF',           // label siempre visible
    hintText: 'J-12345678-9',   // ejemplo de formato
    errorText: _error,          // feedback tras interacción
  ),
  keyboardType: TextInputType.number,        // teclado correcto
  inputFormatters: [rifMask],                // máscara automática
  autovalidateMode: AutovalidateMode.onUserInteraction, // no antes de tocar
  validator: validateRif,                    // regla de dominio
  // onSaved: normalizar antes de persistir
);
```

## Anti-patrones a corregir siempre
- Campo de texto libre para datos de formato fijo (RIF, teléfono, fecha).
- Validar/mostrar error antes de que el usuario interactúe.
- Guardar el valor **formateado** (con guiones/símbolo) en vez del canónico.
- Teclado alfabético en campos puramente numéricos en móvil.
- Placeholder usado como único label.
- Regex de email excesivamente estricta que rechaza correos válidos.

> Complementar con `ui-ux-pro-max` (sistema de diseño/estética del formulario) y
> `web-design-guidelines` (auditoría de accesibilidad/UX en web).
