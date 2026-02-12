# 📋 Diário de Bordo DEPPEN - VTR

Sistema inteligente de logística para gerenciamento de frota com integração a Gemini AI, Google Sheets e Text-to-Speech.

## 🎯 Funcionalidades

- ✅ **Escanear QR Code** de veículos operacionais
- 📍 **Registrar trajetos** com KM inicial e final
- 🚗 **Dados de motorista** e unidade de lotação
- 📊 **Sincronização automática** com Google Sheets
- 🤖 **Relatórios IA** gerados com Gemini
- 🔊 **Feedback em áudio** (Text-to-Speech)
- 📱 **Interface responsiva** mobile-first
- 🔐 **Segurança de dados** com variáveis de ambiente

## 🛠️ Tecnologias

- **Next.js 14** - Framework React moderno
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones
- **Google Gemini API** - IA para relatórios
- **Google Sheets API** - Armazenamento de dados
- **Web Speech API** - Áudio feedback

## 📦 Instalação

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Conta Google (para Gemini API e Google Sheets)

### Setup Local

```bash
# 1. Clonar o repositório
git clone https://github.com/dilogdeppen/Di-rio-de-Bordo-App.git
cd Di-rio-de-Bordo-App.

# 2. Instalar dependências
npm install

# 3. Configurar variáveis de ambiente
cp .env.example .env.local
# Editar .env.local com suas chaves

# 4. Iniciar servidor de desenvolvimento
npm run dev
```

Acesse em: http://localhost:3000

## 🔑 Configuração de Variáveis de Ambiente

### 1. Google Gemini API

1. Acesse: https://aistudio.google.com/apikey
2. Clique em "Create API Key"
3. Copie a chave e adicione ao `.env.local`:
   ```
   NEXT_PUBLIC_GEMINI_API_KEY=sua_chave_aqui
   ```

### 2. Google Sheets Integration

1. Crie uma planilha Google
2. Copie o ID da URL:
   ```
   https://docs.google.com/spreadsheets/d/[ID_AQUI]/edit
   ```
3. Adicione ao `.env.local`:
   ```
   NEXT_PUBLIC_SPREADSHEET_URL=https://docs.google.com/spreadsheets/d/ID/edit?gid=0#gid=0
   ```

### 3. Google Apps Script (Backend)

1. Acesse: https://script.google.com
2. Create New Project
3. Cole o código do Apps Script (disponível em `/scripts/appscript.gs`)
4. Deploy como Web App
5. Copie a URL e adicione ao `.env.local`:
   ```
   NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/ID/exec
   ```

**Exemplo de Apps Script:**
```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const values = e.parameter;
  
  sheet.appendRow([
    new Date(),
    values.placa || '',
    values.modelo || '',
    values.nomeMotorista || '',
    values.kmInicial || '',
    values.kmFinal || '',
    values.destino || '',
    values.localRetorno || ''
  ]);
  
  return ContentService
    .createTextOutput(JSON.stringify({status: 'ok'}))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## 🚀 Deploy no Vercel

### Opção 1: Via GitHub + Vercel (Recomendado)

```bash
# 1. Push para GitHub
git add .
git commit -m "Deploy inicial"
git push origin main

# 2. Acesse https://vercel.com
# 3. Clique em "New Project"
# 4. Conecte seu repositório
# 5. Configure as variáveis de ambiente:
#    - NEXT_PUBLIC_GOOGLE_SCRIPT_URL
#    - NEXT_PUBLIC_SPREADSHEET_URL
#    - NEXT_PUBLIC_GEMINI_API_KEY
# 6. Deploy automático!
```

### Opção 2: Via CLI

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Fazer login
vercel login

# 3. Deploy
vercel --prod
```

## 📱 Uso da Aplicação

### Fluxo do Motorista

1. **Tela Inicial**: Escolha "Módulo Motorista"
2. **Scanear VTR**: Clique para escanear QR code do veículo
3. **Preencher Dados**:
   - Nome completo do condutor
   - Unidade de lotação
   - KM inicial
   - Destino principal
4. **Registrar Saída**: Confirme os dados
5. **Durante Trajeto**: Sistema aguarda retorno
6. **Retorno**:
   - Registrar KM final
   - Local de retorno
   - Encerrar e enviar dados
7. **Relatório IA**: Gere relatório operacional (opcional)

## 🔍 Troubleshooting

### Erro: "Chave Gemini API não configurada"
- Verificar `.env.local`
- Confirmar que `NEXT_PUBLIC_GEMINI_API_KEY` está preenchido
- Chave válida em https://aistudio.google.com/apikey

### Erro: "Falha na comunicação com o servidor"
- Verificar URL do Google Apps Script
- Confirmar que o script está publicado
- Compartilhar a planilha adequadamente

### Erro: "KM Final deve ser superior ao inicial"
- Validação de dados
- Inserir valor maior que KM inicial

### Audio não funciona
- Verificar permissão de áudio no navegador
- Testar em navegador diferente
- Alguns navegadores móveis podem ter limitações

## 📊 Estrutura do Projeto

```
Di-rio-de-Bordo-App/
├── app/                    # App directory Next.js
│   ├── layout.tsx         # Layout raiz
│   ├── page.tsx           # Página inicial
│   └── globals.css        # Estilos globais
├── components/            # Componentes React
│   └── DiarioDeBordo.tsx  # Componente principal
├── public/               # Assets estáticos
├── package.json          # Dependências
├── next.config.ts        # Configuração Next.js
├── tailwind.config.ts    # Configuração Tailwind
├── tsconfig.json         # Configuração TypeScript
├── .env.example          # Exemplo variáveis
└── .env.local           # Variáveis (git ignored)
```

## 🔒 Segurança

- ✅ Variáveis sensíveis em `.env.local` (nunca comitar)
- ✅ Validação de entrada de dados
- ✅ Chaves de API isoladas do código
- ✅ HTTPS obrigatório em produção
- ✅ CORS configurado corretamente

## 📝 Versão

- **Versão atual**: 0.1.0
- **Status**: Em desenvolvimento
- **Última atualização**: Fevereiro 2026

## 👥 Contribuir

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Propriedade da SESP PR - DEPPEN (Departamento de Transportes)

## 📞 Suporte

Para dúvidas ou problemas, contacte a equipe de TI da SESP PR.

---

**Desenvolvido para a SESP PR | DEPPEN - 2026** 🇧🇷
