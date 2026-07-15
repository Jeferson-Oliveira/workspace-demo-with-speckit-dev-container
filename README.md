# Loja App — Projeto de estudo: Dev Container + Spec-Driven Development

Este repositório é um esqueleto pronto para você praticar dois conceitos:

1. **Dev Container**: ambiente de desenvolvimento reproduzível.
2. **SDD (spec-kit)**: desenvolver a partir de especificações, não de "vibe coding".

Os arquivos dentro de `.specify/` já estão preenchidos como EXEMPLO do que
os comandos `/speckit.*` geram automaticamente. Na prática, você mesmo vai
apagar/gerar esses arquivos rodando os comandos com seu agente de IA
(Claude Code, Copilot, etc.) dentro do dev container.

## Passo 1 — Abrir no dev container

1. Instale a extensão **Dev Containers** no VS Code.
2. Abra esta pasta no VS Code.
3. Aperte `Ctrl/Cmd+Shift+P` → **"Dev Containers: Reopen in Container"**.
4. O VS Code vai construir a imagem definida em `.devcontainer/devcontainer.json`
   e reabrir dentro dela. O terminal do VS Code passa a rodar DENTRO do container.

## Passo 2 — Instalar e rodar o spec-kit dentro do container

```bash
# instala o CLI do spec-kit (specify) via uv
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git

# inicializa o spec-kit na pasta atual, escolhendo seu agente de IA
specify init --here --ai claude
```

## Passo 3 — Rodar o fluxo SDD com seu agente de IA

Dentro do agente (ex: Claude Code aberto no terminal do container):

```
/speckit.constitution   → define os princípios do projeto (uma vez só)
/speckit.specify        → descreve O QUE construir (sem falar de tech)
/speckit.clarify        → (opcional) o agente pergunta o que está ambíguo
/speckit.plan           → define COMO construir (stack, arquitetura)
/speckit.tasks          → quebra o plano em tarefas pequenas
/speckit.analyze        → (opcional) checa consistência entre spec/plan/tasks
/speckit.implement      → o agente escreve o código de fato
```

Os prompts de exemplo usados para gerar os arquivos em `.specify/` estão
copiados dentro de cada arquivo (`spec.md`, `plan.md`, `tasks.md`).

## Passo 4 — Rodar o app depois do /speckit.implement

```bash
npm install
npm run dev
```

O dev container já expõe a porta 5173 automaticamente.
