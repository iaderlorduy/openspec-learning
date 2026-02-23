# 📋 OpenSpec Mastery — Curso Interactivo

Aprende **Spec-Driven Development (SDD)** con OpenSpec construyendo **TaskBoard**, una app Kanban de gestión de tareas, en 15 lecciones guiadas por Claude Code.

## 📋 Requisitos previos

- **Node.js 18+** → `node --version`
- **Claude Code** → `npm install -g @anthropic-ai/claude-code`

## 🚀 Instalación

```bash
# Crea el directorio del proyecto
mkdir -p ~/projects/claude-learning/openspec-learning

# Copia todo el contenido de esta carpeta ahí
cp -r . ~/projects/claude-learning/openspec-learning/
```

## ▶️ Empezar el curso

```bash
cd ~/projects/claude-learning/openspec-learning
claude
```

Una vez dentro de Claude Code:

| Comando | Qué hace |
|---------|----------|
| `/openspec-mastery` | Ver el currículum completo con tu progreso |
| `/openspec-mastery lesson 1` | Empezar la Lección 1 |
| `/openspec-mastery evaluate` | Evaluar tu trabajo de la lección actual |
| `/openspec-mastery status` | Ver tu dashboard de progreso |

## 📚 Módulos del curso

| # | Módulo | Lecciones | Temas |
|---|--------|-----------|-------|
| 1 | Foundations | 1–4 | Por qué SDD, instalar OpenSpec, primer cambio, artifacts |
| 2 | Core Workflow | 5–8 | Cambios iterativos, exploración, delta specs, trabajo paralelo |
| 3 | Advanced | 9–12 | Verificación, archivos, config, schemas personalizados |
| 4 | Real-World | 13–15 | Features complejos, refactoring, playbook personal |

## 🤔 ¿Qué es OpenSpec?

OpenSpec agrega una capa de especificaciones para que tú y tu AI coding assistant **acuerden qué construir antes de escribir código**. En vez de prompts vagos, usas un workflow estructurado:

```
/opsx:new add-dark-mode       → Crear un cambio
/opsx:ff                       → Generar proposal, specs, design, tasks
/opsx:apply                    → Implementar el código
/opsx:verify                   → Verificar que todo esté correcto
/opsx:archive                  → Archivar el cambio completado
```

## 🏗️ Estructura del proyecto

```
openspec-learning/
├── CLAUDE.md                              ← Instrucciones para Claude Code
├── README.md                              ← Este archivo
├── .claude/
│   └── skills/
│       └── openspec-mastery/
│           ├── SKILL.md                   ← Definición del skill
│           ├── curriculum.md              ← Las 15 lecciones
│           └── progress.json              ← Tu progreso
├── taskboard/                             ← Proyecto de práctica (Lección 1)
│   ├── openspec/                          ← Artifacts de OpenSpec (Lección 2)
│   └── src/                               ← Código de la app
└── lessons-completed/                     ← Snapshots de lecciones completadas
```

## 💡 Tips

- El curso te enseña en **español** pero los specs y código son en inglés
- OpenSpec es una **metodología** — lo importante es el proceso de pensar, no solo los comandos
- Cada lección construye sobre la anterior
- Al final tendrás un TaskBoard completo Y un `PLAYBOOK.md` con tus mejores prácticas

¡Buena suerte! 🎉
