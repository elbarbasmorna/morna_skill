# Morna Skills

Skills propias de **Morna.tech** para Claude Code. Capacidades creadas a medida para nuestro flujo de trabajo y nuestro mercado (Venezuela / LATAM).

## Skills incluidas

| Skill | Para qué sirve |
|-------|----------------|
| **`form-field-conventions`** | Convenciones de diseño y validación de campos de formulario por uso (RIF, cédula, teléfono VE, moneda Bs/USD, placa, OTP…). Énfasis Venezuela/LATAM. |
| **`video-tutorial-creator`** | Crea videos tutoriales animados con Remotion a partir de un documento (PDF/Markdown/notas), con presets de marca y voz opcional de ElevenLabs. |
| **`ui-ux-pro-max`** | Inteligencia de diseño UI/UX: estilos, paletas, combinaciones de fuentes, gráficos y guías a través de 13 stacks. |

## Instalación

Necesitas tener [Node.js](https://nodejs.org) y [Claude Code](https://claude.com/claude-code) instalados.

### Todas las skills (recomendado)

```bash
npx skills add elbarbasmorna/morna_skill --global --yes
```

### Una sola skill

Corre el mismo comando **sin `--yes`** para que aparezca el selector y elijas con espacio/enter:

```bash
npx skills add elbarbasmorna/morna_skill --global
```

> `--global` las deja disponibles en **todos** tus proyectos. Sin `--global` se instalan solo en el proyecto actual.

### Ver / quitar

```bash
npx skills list
npx skills remove <nombre-skill>
```

## Uso

Dentro de Claude Code, invoca una skill escribiendo `/<nombre-skill>`, o simplemente describe la tarea: Claude la activa sola cuando aplica.

---

Mantenido por **Omar Adrián** · Morna.tech
