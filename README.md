# LiveChalk

[Português (BR)](README.pt-BR.md)

A skill that lets AI agents build **animated whiteboards**: a single HTML file with a hand-drawn look, step-by-step reveals, dots travelling along the arrows, a pen to draw on top during meetings, and full screen. No install and no internet needed to open it.

Free. Commercial use allowed, no credit required. Reselling is not allowed ([license](LICENSE.md)).

## Install

With Node.js:

```bash
npx skills add idev551/LiveChalk
```

Or download the repository and run, inside its folder.

Windows (PowerShell):

```powershell
powershell -ExecutionPolicy Bypass -File .\instalar.ps1 -Agente universal
```

```powershell
powershell -ExecutionPolicy Bypass -File .\instalar.ps1 -Agente claude
```

macOS and Linux:

```bash
sh instalar.sh universal
```

`instalar` means "install" and `-Agente` picks the agent: `universal`, `claude`, `antigravity`, `openclaw`, `hermes`, `continue` or `trae`. Folders per agent are listed in [agentes/README.md](agentes/README.md) (in Portuguese).

## Use

Ask your agent:

> Make an animated whiteboard with the stages of my client's website project.

On the board: arrow keys advance, `P` pen, `E` eraser, `V` move, `Home` shows everything.

The template interface is in Portuguese. The skill tells the agent to translate it to your language.

## Example

Open [exemplos/site-de-padaria.html](exemplos/site-de-padaria.html) in a browser (a fictional bakery website, in Portuguese).

## Limits

- Up to 6 stages, 3 steps each.
- The handwritten font ships with Windows; on other systems the look changes a bit.
- Made for desktop screens; it works on phones with small text.
