# SECRETAR.IA — Landing Page

Landing page interativa da Secretária Comercial IA para clínicas.

## Configuração

Copie o arquivo de ambiente e informe o WhatsApp comercial:

```bash
cp .env.example .env.local
```

Edite `NEXT_PUBLIC_WHATSAPP_URL` usando o formato:

```text
https://wa.me/5511999999999
```

Todos os CTAs reutilizam essa variável e acrescentam a mensagem adequada.

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- Lucide React
- Radix UI

## Projeto vinculado ao v0

Este repositório está vinculado a um projeto [v0](https://v0.app). Você pode continuar o desenvolvimento no link abaixo — inicie novos chats para fazer alterações e o v0 enviará commits diretamente para este repositório. Cada merge na `main` fará deploy automático.

[Continuar no v0 →](https://v0.app/chat/projects/prj_9lMHG258LO2KaeeF0BsItQUWoOj5)

## Primeiros passos

Primeiro, rode o servidor de desenvolvimento:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver o resultado.

Você pode começar a editar a página alterando `app/page.tsx`. A página atualiza automaticamente enquanto você edita o arquivo.

## Saiba mais

Para saber mais, veja os recursos abaixo:

- [Documentação do Next.js](https://nextjs.org/docs) - conheça recursos e API do Next.js.
- [Aprenda Next.js](https://nextjs.org/learn) - tutorial interativo de Next.js.
- [Documentação do v0](https://v0.app/docs) - entenda o v0 e como usar.
