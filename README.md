# Sistema de Controle de Validade de Produtos

Um sistema completo e moderno para gerenciar a validade de produtos, desenvolvido com Next.js, React, Tailwind CSS e JavaScript.

## 🚀 Funcionalidades

### ✅ Versão 1.0 - Funcionalidades Implementadas

- **Sistema de Login Seguro**
  - Autenticação baseada em CSV
  - Sessões persistentes
  - Proteção de rotas

- **Gerenciamento de Produtos**
  - Cadastro completo de produtos
  - Edição e exclusão de produtos
  - Validação de dados em tempo real
  - Formato brasileiro de datas (DD/MM/AAAA)

- **Dashboard Inteligente**
  - Estatísticas em tempo real
  - Alertas visuais por cores
  - Gráficos de pizza interativos
  - Interface responsiva

- **Alertas de Validade**
  - 🔴 Produtos vencidos
  - 🟠 Produtos que vencem em até 7 dias
  - 🟡 Produtos que vencem entre 8-15 dias
  - 🟢 Produtos válidos (mais de 15 dias)

- **Análise de Dados**
  - Gráfico de status de validade
  - Distribuição por categoria
  - Níveis de estoque
  - Insights automáticos

## 🛠️ Tecnologias Utilizadas

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Next.js API Routes
- **Banco de Dados**: Arquivos CSV (sem dependências externas)
- **Gráficos**: Recharts
- **Autenticação**: Sistema próprio com cookies

## 📋 Campos do Sistema

### Produtos
- **Nome do Produto** (obrigatório)
- **Data de Validade** (obrigatório, formato DD/MM/AAAA)
- **Código do Produto** (obrigatório - código de barras, SKU, etc.)
- **Código do Lote** (opcional)
- **Quantidade** (obrigatório)
- **Categoria** (opcional)

### Usuários
- **ID** (automático)
- **Usuário** (login)
- **Senha**
- **Nome completo**
- **Email**

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação
```bash
# Clone ou acesse o diretório do projeto
cd sistema-validade

# Instale as dependências
npm install

# Execute o servidor de desenvolvimento
npm run dev
```

### Acesso
- Abra o navegador em: `http://localhost:3000`
- Será redirecionado para a página de login

## 👤 Credenciais de Acesso

### Usuários Padrão
- **Administrador**
  - Usuário: `admin`
  - Senha: `admin123`

- **Usuário Padrão**
  - Usuário: `usuario`
  - Senha: `user123`

## 📁 Estrutura do Projeto

```
sistema-validade/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/          # APIs de autenticação
│   │   │   └── produtos/      # APIs de produtos
│   │   ├── login/             # Página de login
│   │   └── page.js            # Dashboard principal
│   ├── components/
│   │   ├── Layout.js          # Layout principal
│   │   ├── ProductForm.js     # Formulário de produtos
│   │   ├── ProductTable.js    # Tabela de produtos
│   │   ├── ProductCharts.js   # Gráficos de análise
│   │   └── ProtectedRoute.js  # Proteção de rotas
│   ├── hooks/
│   │   └── useAuth.js         # Hook de autenticação
│   └── lib/
│       ├── csvUtils.js        # Utilitários para CSV de produtos
│       └── authUtils.js       # Utilitários de autenticação
├── data/
│   ├── produtos.csv           # Banco de dados de produtos
│   └── usuarios.csv           # Banco de dados de usuários
└── README.md
```

## 💾 Armazenamento de Dados

### Arquivos CSV
- **`data/produtos.csv`**: Armazena todos os produtos cadastrados
- **`data/usuarios.csv`**: Armazena usuários do sistema

### Vantagens do CSV
- ✅ Sem dependência de banco de dados externo
- ✅ Fácil backup e migração
- ✅ Dados legíveis e editáveis
- ✅ Portabilidade total

## 🎨 Interface do Usuário

### Dashboard Principal
- Estatísticas em cards coloridos
- Gráficos de pizza interativos
- Tabela responsiva com ordenação
- Formulários intuitivos

### Responsividade
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1919px)
- ✅ Mobile (320px - 767px)

## 📊 Gráficos e Análises

### Status de Validade
Mostra a distribuição dos produtos por status de vencimento

### Distribuição por Categoria
Visualiza quantos produtos existem em cada categoria

### Níveis de Estoque
Analisa os níveis de quantidade em estoque:
- Estoque Baixo (1-10 unidades)
- Estoque Médio (11-50 unidades)
- Estoque Alto (50+ unidades)

## 🔒 Segurança

- Autenticação obrigatória
- Sessões com cookies seguros
- Validação de dados no frontend e backend
- Proteção contra acesso não autorizado

## 🚀 Próximas Versões (Roadmap)

### V2.0 - Planejado
- [ ] Notificações por WhatsApp
- [ ] Relatórios em PDF
- [ ] Backup automático
- [ ] Múltiplos usuários com permissões

### V3.0 - Futuro
- [ ] Integração com código de barras
- [ ] App mobile
- [ ] Sincronização em nuvem
- [ ] Dashboard avançado

## 🐛 Solução de Problemas

### Erro ao iniciar
```bash
# Limpe o cache e reinstale
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Dados não aparecem
- Verifique se os arquivos CSV existem em `data/`
- Confirme as permissões de leitura/escrita

### Login não funciona
- Verifique o arquivo `data/usuarios.csv`
- Use as credenciais padrão listadas acima

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique este README
2. Consulte os logs no console do navegador
3. Verifique os arquivos CSV na pasta `data/`

## 📄 Licença

Este projeto foi desenvolvido como sistema personalizado para controle de validade de produtos.

---

**Desenvolvido com ❤️ usando Next.js, React e Tailwind CSS**
