# Template Base — Landing Page de Alta Conversão para Clínicas

Template reutilizável construído em **Next.js (App Router) + TypeScript + Tailwind CSS + Lucide React**, pensado para clínicas odontológicas e de estética locais (exemplo inicial: **Clínica Sorriso & Saúde — Palmeira dos Índios, AL**).

Todo o conteúdo, SEO, paleta de cores, WhatsApp, tratamentos, equipe, depoimentos, FAQ e mapa ficam centralizados em um único arquivo: **`src/config/clinic.ts`**.

---

## Como clonar para uma nova clínica em menos de 5 minutos

1. **Clone ou duplique o repositório** e instale as dependências:
   ```bash
   npm install
   ```

2. **Edite apenas `src/config/clinic.ts`:**
   - `brand`: nome da clínica, slogan e registro técnico (`CRO` / `CRM`).
   - `theme`: cores primária, hover, fundo suave e acento (aplicadas automaticamente como variáveis CSS em toda a página).
   - `contact`: número do WhatsApp (somente dígitos com DDI+DDD, ex.: `5582999990000`), telefone exibido, mensagem padrão e Instagram.
   - `seo`: `title`, `description`, `keywords` e `openGraph` para buscas locais.
   - `hero`, `treatments`, `about`, `team`, `reviews`, `faq`, `location`: textos, fotos, profissionais, avaliações do Google, perguntas frequentes e link/iframe do Google Maps.
   - `footer.credits`: assinatura discreta no rodapé.

3. **Substitua as imagens:**
   - Troque as URLs de `hero.image.src`, `about.image.src` e `team.members[].photo.src` por fotos reais da clínica (em `public/images/` ou URLs externas).
   - Se uma imagem falhar ou estiver offline, o componente `SafeImage` exibe automaticamente um placeholder vetorial limpo na paleta da clínica.

4. **Rode localmente:**
   ```bash
   npm run dev
   ```
   Acesse `http://localhost:3000`.

5. **Deploy na Vercel:**
   - Suba o repositório para o GitHub e importe na [Vercel](https://vercel.com).
   - O projeto está pronto para build estático/otimizado (`npm run build`) sem variáveis de ambiente obrigatórias.

---

## Estrutura principal

```text
src/
├── app/
│   ├── globals.css       # Tokens CSS (--clinic-*) e Tailwind v4
│   ├── layout.tsx        # Fontes (Plus Jakarta Sans + Inter), SEO dinâmico, JSON-LD e tema
│   └── page.tsx          # Composição das seções da landing page
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── TreatmentsSection.tsx
│   ├── AboutSection.tsx
│   ├── TeamSection.tsx
│   ├── ReviewsSection.tsx
│   ├── FaqSection.tsx
│   ├── LocationSection.tsx
│   ├── Footer.tsx
│   ├── FloatingWhatsApp.tsx
│   └── SafeImage.tsx
├── config/
│   └── clinic.ts         # Fonte única de verdade da clínica
└── lib/
    └── icons.tsx         # Mapa tipado de ícones do Lucide React
```
