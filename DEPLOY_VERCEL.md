# 🚀 Guia de Deploy no Vercel

## Pré-requisitos

1. **Conta GitHub** - para conectar o repositório
2. **Conta Vercel** - crie em https://vercel.com
3. **Chaves de API configuradas:**
   - Google Gemini API Key
   - Google Apps Script URL (para enviar dados)
   - Google Spreadsheet URL (para auditoria)

---

## 📋 Passo 1: Obter Chaves de API

### 1.1 Google Gemini API Key
1. Acesse: https://aistudio.google.com/apikey
2. Clique em "Create API Key"
3. Selecione seu projeto (ou crie um novo)
4. Copie a chave gerada

### 1.2 Google Apps Script URL
1. Acesse: https://script.google.com
2. Crie um novo projeto
3. Cole este código:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = e.parameter;
  
  // Adiciona linha com os dados
  sheet.appendRow([
    new Date().toLocaleString('pt-BR'),
    data.placa || '',
    data.modelo || '',
    data.nomeMotorista || '',
    data.unidade || '',
    data.kmInicial || '',
    data.kmFinal || '',
    data.destino || '',
    data.dataSaida || '',
    data.localRetorno || '',
    parseFloat(data.kmFinal || 0) - parseFloat(data.kmInicial || 0)
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({success: true}))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Clique em "Deploy" → "New deployment"
5. Selecione "Type: Web app"
6. Execute como: Seu email
7. Permitir acesso: Qualquer um
8. Copie a URL do Web app

### 1.3 Google Spreadsheet URL
1. Crie uma planilha em https://sheets.google.com
2. Adicione cabeçalhos na primeira linha:
   - Timestamp | Placa | Modelo | Motorista | Unidade | KM Inicial | KM Final | Destino | Data Saída | Local Retorno | Total KM

3. Compartilhe com o Apps Script
4. Copie o ID da planilha da URL:
   ```
   https://docs.google.com/spreadsheets/d/[ID_AQUI]/edit
   ```

---

## 🔗 Passo 2: Deploy no Vercel via GitHub

### 2.1 Conectar Repositório

1. **Faça push para GitHub:**
   ```bash
   cd /workspaces/Di-rio-de-Bordo-App.
   git add .
   git commit -m "feat: preparar para deploy vercel"
   git push origin main
   ```

2. **Acesse Vercel:**
   - Vá para https://vercel.com/dashboard
   - Clique em "Add New..." → "Project"
   - Selecione seu repositório GitHub

### 2.2 Configurar Variáveis de Ambiente

No painel Vercel, vá para **Settings** → **Environment Variables**

Adicione as seguintes variáveis:

```
NEXT_PUBLIC_GOOGLE_SCRIPT_URL = https://script.google.com/macros/s/[SEU_ID]/exec
NEXT_PUBLIC_SPREADSHEET_URL = https://docs.google.com/spreadsheets/d/[SEU_ID]/edit?gid=0
NEXT_PUBLIC_GEMINI_API_KEY = [SUA_CHAVE_GEMINI]
```

### 2.3 Deploy

1. Clique em "Deploy"
2. Aguarde a conclusão (2-3 minutos)
3. Copie a URL gerada: `https://seu-projeto.vercel.app`

---

## ✅ Validar o Deploy

1. Acesse a URL gerada
2. Teste funcionalidades:
   - ✨ Escanear QR Code (simula dados)
   - 📊 Registrar saída
   - 📝 Encerrar viagem
   - 🤖 Gerar relatório com IA

---

## 🔧 Troubleshooting

### Erro: "URL do Google Script não configurada"
- Verifique se `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` está definida em **Environment Variables**

### Erro: "Chave Gemini API não configurada"
- Verifique se `NEXT_PUBLIC_GEMINI_API_KEY` está definida
- Confirme que a chave é válida em https://aistudio.google.com

### Dados não estão sendo salvos
- Verifique se a URL do Apps Script está correta
- Teste a URL em um cliente REST (Postman, Insomnia)
- Confirme que a planilha foi compartilhada com o Apps Script

### Problema com CORS
- O Vercel suporta chamadas para Google APIs
- Se persistir, use um middleware serverless (veja `api/` no projeto)

---

## 📱 Acessar em Produção

```
🔗 URL: https://seu-projeto.vercel.app
📱 Mobile: Acesse pelo navegador do celular
🔐 Seguro: HTTPS automático
⚡ Rápido: CDN global Vercel
```

---

## 🔄 Updates e Manutenção

### Fazer atualizações:
```bash
# No seu repositório local
git pull origin main
# Faça suas mudanças
git add .
git commit -m "fix: descrição da mudança"
git push origin main
# Vercel redeploya automaticamente!
```

### Ver logs:
- Acesse: https://vercel.com/dashboard
- Selecione o projeto
- Vá em **Deployments** para ver histórico
- Clique em um deploy para ver logs

---

**Pronto! 🎉 Seu projeto está live no Vercel!**
