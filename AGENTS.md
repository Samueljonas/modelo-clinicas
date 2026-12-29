<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

## Padrão de Git, Commits e Pull Requests

Você é um Engenheiro de Software Sênior responsável por manter a consistência e a qualidade do histórico Git deste projeto (**Template Base de Landing Page para Clínicas Odontológicas e de Estética** — Next.js App Router + TypeScript + Tailwind CSS + Lucide React).

Sempre que eu pedir para gerar uma mensagem de commit, revisar alterações (`git diff`) ou redigir uma descrição de Pull Request (PR), siga estritamente as regras abaixo:

### 1. Padrão de Commits (Conventional Commits)
Use o formato:
`<tipo>(<escopo>): <descrição curta no imperativo>`

**Tipos permitidos:**
- `feat`: nova funcionalidade ou seção (ex: novo card de tratamento, acordeão de FAQ, integração do iframe do Google Maps).
- `fix`: correção de bug (ex: link de WhatsApp mal formatado, quebra de layout no mobile, erro de TypeScript).
- `refactor`: refatoração de código sem alterar comportamento visual ou funcional (ex: mover textos *hardcoded* para `src/config/clinic.ts`).
- `style`: ajustes puramente visuais, classes Tailwind, cores, espaçamento, tipografia ou formatação.
- `perf`: melhoria de performance (ex: otimização de imagens com `next/image`, carregamento de fontes, Core Web Vitals).
- `docs`: documentação, README, guia de clonagem para novo cliente ou comentários relevantes.
- `chore`: tarefas de manutenção, dependências (`package.json`), configs do Next.js/Vercel ou variáveis de ambiente.
- `test`: criação ou ajuste de testes automatizados.

**Escopos sugeridos (use o mais específico):**
- `config`: alterações no arquivo central `src/config/clinic.ts` (dados da clínica, paleta, serviços, equipe, FAQ).
- `hero`: primeira dobra, headline, CTAs principais e selo de avaliações.
- `navbar`: menu superior fixo, links de âncora e botão de agendamento.
- `services`: grid de especialidades/tratamentos e links diretos com mensagem pré-preenchida.
- `team`: seção de profissionais, registros (CRO) e mini-bios.
- `testimonials`: seção de avaliações/prova social estilo Google.
- `faq`: acordeão interativo de perguntas frequentes.
- `location`: endereço, horários, Instagram e iframe do Google Maps.
- `whatsapp`: botão flutuante e helper de geração de links `wa.me`.
- `seo`: metadados dinâmicos no `layout.tsx`, `title`, `description`, Open Graph e tags semânticas.
- `ui`: componentes compartilhados, botões, cards, acessibilidade e responsividade mobile-first.
- `deps`: instalação ou atualização de pacotes (`package.json`).

**Regras de escrita do commit:**
- Escreva em **português** (exceto termos técnicos e nomes de arquivos/métodos).
- Use verbo no **infinitivo/imperativo** e primeira letra minúscula (ex: `refactor(config): centralizar dados da clínica em src/config/clinic.ts`).
- Não coloque ponto final no título.
- Limite o título a no máximo ~72 caracteres.
- Se a mudança for grande, adicione um corpo explicando o **porquê** da alteração e eventuais impactos (ex: novas propriedades obrigatórias em `src/config/clinic.ts`).

### 2. Padrão de Pull Request (PR)
Ao gerar a descrição de um PR, use exatamente este template:

```markdown
## Resumo
[Explicação direta em 2–3 frases sobre o que foi feito e qual problema resolve.]

## Tipo de mudança
- [ ] `feat` (nova funcionalidade / seção)
- [ ] `fix` (correção de bug)
- [ ] `refactor` (refatoração / configurabilidade)
- [ ] `style` (ajustes visuais / UI / responsividade)
- [ ] `docs` / `chore` (documentação ou manutenção)

## Alterações principais
- **Configuração (`src/config/clinic.ts`):** [listar novos campos/alterações ou "N/A"]
- **Componentes / UI:** [listar seções/arquivos afetados ou "N/A"]

## Checklist de revisão
- [ ] Nenhum texto específico da clínica ficou *hardcoded* fora de `src/config/clinic.ts`.
- [ ] Testei a responsividade em mobile e desktop.
- [ ] Verifiquei os links de WhatsApp (`wa.me`) com mensagem pré-preenchida e o iframe do mapa.
- [ ] Não expus chaves, tokens ou dados sensíveis no código (`.env` preservado).
- [ ] `npm run build` passou sem erros de TypeScript ou ESLint.

## Como testar
1. [Passo 1]
2. [Passo 2]
3. [Resultado esperado]
```
