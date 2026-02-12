# 📋 Diário de Bordo DEPPEN - VTR

Sistema inteligente de logística para gerenciamento de frota com integração a Gemini AI, Google Sheets e Text-to-Speech.

**Versão**: 1.0.0  
**Status**: Pronto para produção  
**Plataforma**: Next.js 14 + TypeScript + Tailwind CSS + Vercel

---

## ✨ Destaques

- 🎯 **QR Code Scanning** - Identifique veículos instantaneamente
- 📊 **Sync Automático** - Dados salvos em Google Sheets em tempo real
- 🤖 **IA Gemini** - Relatórios operacionais gerados automaticamente
- 🔊 **Text-to-Speech** - Feedback em áudio profissional
- 📱 **Mobile-First** - Funciona perfeito em smartphones
- ⚡ **Performance** - Hospedado no Vercel com CDN global

---

## 🚀 Deploy em 3 Passos (Recomendado)

### Opção 1: Deploy Automático via GitHub

```bash
# 1. Clone este repositório
git clone https://github.com/dilogdeppen/Di-rio-de-Bordo-App.git
cd Di-rio-de-Bordo-App.

# 2. Faça push para seu repositório GitHub
git add .
git commit -m "feat: deploy vercel"
git push

# 3. Acesse: https://vercel.com
# - Conecte seu repositório GitHub
# - Vercel detectará automaticamente como Next.js
# - Configure as variáveis de ambiente (veja abaixo)
# - Clique "Deploy"
```

### Opção 2: Setup Assistido

```bash
# Execute o script interativo
bash setup-vercel.sh
```

---

## 🔑 Variáveis de Ambiente Necessárias

Configure estas variáveis no **Vercel Dashboard** → **Settings** → **Environment Variables**:

| Variável | Valor | Obter em |
|----------|-------|---------|
| `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` | URL do Apps Script | [DEPLOY_VERCEL.md](DEPLOY_VERCEL.md#12-google-apps-script-url) |
| `NEXT_PUBLIC_SPREADSHEET_URL` | URL da Planilha Google | [Google Sheets](https://sheets.google.com) |
| `NEXT_PUBLIC_GEMINI_API_KEY` | Chave API do Gemini | [AI Studio](https://aistudio.google.com/apikey) |

📄 **Guia Completo**: [DEPLOY_VERCEL.md](DEPLOY_VERCEL.md)

---

## ⚡ Desenvolvimento Local

```bash
# 1. Instale dependências
npm install

# 2. Configure ambiente local
cp .env.example .env.local
# Edite .env.local com valores de teste

# 3. Inicie servidor dev
npm run dev

# 4. Acesse: http://localhost:3000
```

### Comandos Disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm start        # Inicie servidor de produção
npm run lint     # Validar código TypeScript
```

---

## 🎯 Features Principais

✅ **Módulo Motorista**
- Escanear QR Code de VTR
- Registrar saída (KM inicial)
- Registrar retorno (KM final)
- Validações em tempo real

✅ **Módulo Administrativo**
- Acesso à planilha de controle
- Auditoria de viagens
- Histórico de rotas

✅ **IA & Automação**
- Geração de relatórios profissionais
- Análise de dados com Gemini
- Notificações em áudio

---

## 📱 Interface Responsiva

```
Desktop: Versão completa (max-width: 896px)
Tablet:  Layout otimizado
Mobile:  Touch-friendly, viewport otimizado
```

---

## 🔒 Segurança

- ✅ Variáveis sensíveis em `.env.local` (não commitar)
- ✅ HTTPS automático no Vercel
- ✅ Validações de entrada em cliente e servidor
- ✅ CORS habilitado apenas para Google APIs
- ✅ Dados enviados via POST com verificação

---

## 📊 Stack Tecnológico

```
Frontend:  Next.js 14 | React 18 | TypeScript | Tailwind CSS
Components: Lucide React Icons
APIs:      Google Gemini | Google Apps Script | Google Sheets
Hosting:   Vercel (Global CDN)
```

---

## 🐛 Troubleshooting

| Problema | Solução |
|----------|---------|
| "URL não configurada" | Verifique Environment Variables no Vercel |
| Dados não salvam | Teste URL do Apps Script em Postman |
| IA não funciona | Verifique chave Gemini em https://aistudio.google.com |
| CSS/UI quebrada | Limpe cache: `npm run build && npm start` |

📚 **Guia Completo**: [DEPLOY_VERCEL.md](DEPLOY_VERCEL.md)

---

## 📄 Estrutura do Projeto

```
.
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Layout raiz
│   └── globals.css           # Estilos globais
├── components/
│   └── DiarioDeBordo.tsx     # Componente principal
├── public/                   # Assets estáticos
├── .env.example              # Template de variáveis
├── vercel.json              # Config Vercel
├── next.config.ts           # Config Next.js
├── tsconfig.json            # Config TypeScript
├── tailwind.config.ts       # Config Tailwind
└── package.json             # Dependências
```

---

## 👥 Desenvolvido para

**SESP PR - DEPPEN**  
Departamento de Transportes Especializados de Pessoal  
Secretaria de Segurança Pública do Paraná

---

## 📝 Licença

Propriedade organizacional - Uso interno apenas

---

## 📖 Documentação Adicional

- 📘 [Deploy no Vercel](DEPLOY_VERCEL.md) - Passo a passo completo
- 📗 [README Técnico](README-NOVO.md) - Detalhes de implementação
- 🔗 [Repositório GitHub](https://github.com/dilogdeppen/Di-rio-de-Bordo-App)

---

**🌐 [Demo ao Vivo](https://di-rio-de-bordo-app.vercel.app)** ← Clique aqui para testar!
