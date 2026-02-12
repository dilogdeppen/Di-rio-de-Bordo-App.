#!/bin/bash

# Script de Setup para Deploy no Vercel
# Uso: bash setup-vercel.sh

set -e

echo "🚀 Setup Diário de Bordo - Vercel Connection"
echo "=============================================="
echo ""

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

# 1. Verificar pré-requisitos
echo -e "${BLUE}[1/5]${NC} Verificando pré-requisitos..."

if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js não encontrado. Instale em: https://nodejs.org${NC}"
    exit 1
fi

if ! command -v git &> /dev/null; then
    echo -e "${YELLOW}⚠️  Git não encontrado. Instale Git primeiro.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js: $(node --version)${NC}"
echo -e "${GREEN}✅ Git: $(git --version)${NC}"
echo ""

# 2. Instalar dependências
echo -e "${BLUE}[2/5]${NC} Instalando dependências..."
npm install
echo -e "${GREEN}✅ Dependências instaladas${NC}"
echo ""

# 3. Validar código
echo -e "${BLUE}[3/5]${NC} Validando TypeScript..."
npm run build > /dev/null 2>&1 && echo -e "${GREEN}✅ Compilação OK${NC}" || {
    echo -e "${YELLOW}⚠️  Erros de compilação encontrados (verifique com 'npm run build')${NC}"
}
echo ""

# 4. Configurar variáveis de ambiente
echo -e "${BLUE}[4/5]${NC} Variáveis de Ambiente"
echo -e "${YELLOW}Cole suas credenciais abaixo:${NC}"
echo ""

read -p "Google Apps Script URL (ex: https://script.google.com/...): " GOOGLE_SCRIPT_URL
read -p "Google Spreadsheet URL (ex: https://docs.google.com/...): " SPREADSHEET_URL
read -p "Google Gemini API Key: " GEMINI_API_KEY

# Atualizar .env.local
cat > .env.local << EOF
# Variáveis de ambiente para desenvolvimento
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=$GOOGLE_SCRIPT_URL
NEXT_PUBLIC_SPREADSHEET_URL=$SPREADSHEET_URL
NEXT_PUBLIC_GEMINI_API_KEY=$GEMINI_API_KEY
EOF

echo -e "${GREEN}✅ .env.local configurado${NC}"
echo ""

# 5. Instruções Vercel
echo -e "${BLUE}[5/5]${NC} Deploy no Vercel"
echo ""
echo -e "${YELLOW}Próximos passos:${NC}"
echo ""
echo "1️⃣  Faça push para GitHub:"
echo "   git add ."
echo "   git commit -m 'chore: configurar deploy vercel'"
echo "   git push origin main"
echo ""
echo "2️⃣  Acesse https://vercel.com"
echo "   - Conecte seu repositório GitHub"
echo "   - Adicione as mesmas variáveis de ambiente em Settings"
echo "   - Clique em Deploy"
echo ""
echo "3️⃣  Compartilhe sua URL:"
echo "   https://seu-projeto.vercel.app"
echo ""
echo -e "${GREEN}✨ Setup completo!${NC}"
echo ""
