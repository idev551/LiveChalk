# Uso por agente

A skill é uma só e segue o formato aberto [Agent Skills](https://agentskills.io) (`SKILL.md`). O que muda entre os agentes é a pasta onde ela fica.

| Agente | `-Agente` no instalador | Pasta (para todos os projetos) |
|---|---|---|
| Codex, Gemini CLI, Cursor, GitHub Copilot, OpenCode, Cline, Windsurf, Zed, Amp, Goose, Roo, Kilo, Warp, Qwen, Kimi, Kiro e outros | `universal` | `~/.agents/skills/` |
| Claude Code | `claude` | `~/.claude/skills/` |
| Antigravity | `antigravity` | `~/.gemini/config/skills/` |
| OpenClaw | `openclaw` | `~/.openclaw/skills/` |
| Hermes Agent | `hermes` | `~/.hermes/skills/` |
| Continue | `continue` | `~/.continue/skills/` |
| Trae | `trae` | `~/.trae/skills/` |

Caminhos conforme a tabela de [vercel-labs/skills](https://github.com/vercel-labs/skills/blob/main/docs/agents.md), consultada em 2026-12-21. Algumas ferramentas mudam isso com o tempo.

## Se o agente não reconhecer a skill

Instale com `universal` dentro do projeto e adicione a regra:

- **Cursor:** copie `cursor.mdc` para `.cursor/rules/livechalk.mdc`.
- **Cline:** copie `regra-geral.md` para `.clinerules/`.
- **Windsurf:** copie `regra-geral.md` para `.windsurf/rules/`.
- **GitHub Copilot:** acrescente o texto de `regra-geral.md` em `.github/copilot-instructions.md`.
- **Gemini CLI:** acrescente o texto em `GEMINI.md`.
- **Aider e outros com `AGENTS.md` ou `CONVENTIONS.md`:** acrescente o texto nesse arquivo.
- **Chat sem arquivos (ChatGPT, Claude, Gemini no navegador):** veja `prompt-universal.md`.
