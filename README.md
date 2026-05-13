# Conecta Serviços - React Native

Aplicativo móvel em **React Native com Expo** para gerenciamento de serviços profissionais, com suporte nativo para iOS e Android.

## Visão Geral

O **Conecta Serviços** é um marketplace focado no fluxo do profissional prestador de serviços. O aplicativo permite que profissionais:

- **Cadastrem e gerenciem seus serviços** com preços, categorias e disponibilidade
- **Recebam e avaliem propostas** de clientes interessados
- **Acompanhem histórico de trabalhos** com avaliações e comentários
- **Mantenham seu perfil profissional** atualizado com estatísticas

## Tecnologias

- **React Native** - Framework multiplataforma
- **Expo** - Plataforma de desenvolvimento e build
- **React Navigation** - Navegação entre telas
- **TypeScript** - Tipagem estática
- **Context API** - Gerenciamento de estado global
- **React Native StyleSheet** - Estilização nativa

## Estrutura do Projeto

```
marketplace-servicos-rn/
├── src/
│   ├── components/           # Componentes reutilizáveis
│   │   ├── Button.tsx
│   │   ├── Cards.tsx
│   │   ├── FilterChip.tsx
│   │   ├── TextInput.tsx
│   │   └── index.ts
│   ├── context/              # Context API
│   │   └── AuthContext.tsx
│   ├── data/                 # Dados mock
│   │   └── mockData.ts
│   ├── navigation/           # Navegação
│   │   └── RootNavigator.tsx
│   ├── screens/              # Telas principais
│   │   ├── LoginScreen.tsx
│   │   ├── ServicesScreen.tsx
│   │   ├── ProposalsScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── index.ts
│   ├── theme/                # Tema e cores
│   │   └── colors.ts
│   └── types/                # Tipos TypeScript
│       └── index.ts
├── App.tsx                   # Arquivo principal
├── app.json                  # Configuração Expo
└── package.json              # Dependências
```

## Telas Principais

### 1. **Login Screen**
- Autenticação local com email e senha
- Modo demonstração com dados pré-preenchidos
- Validação de formulário

### 2. **Services Screen (Meus Serviços)**
- Lista de serviços cadastrados
- Status ativo/inativo
- Preço por hora e contagem de propostas
- Botão para adicionar novo serviço

### 3. **Proposals Screen (Propostas Recebidas)**
- Lista de propostas com filtros por status
- Filtros: Pendentes, Aceitas, Recusadas, Negociando
- Visualização de cliente, valor e data proposta
- Ação rápida para aceitar/recusar

### 4. **History Screen (Histórico)**
- Histórico de trabalhos realizados
- Filtros por status: Concluído, Em Andamento, Cancelado
- Avaliações de clientes com comentários
- Estatísticas de desempenho

### 5. **Profile Screen (Perfil)**
- Informações do profissional
- Estatísticas: total de trabalhos, avaliação média, taxa de aceitação
- Contato: email e telefone
- Opções de editar perfil e sair

## Paleta de Cores

| Cor | Código | Uso |
|-----|--------|-----|
| Primary | `#0F3D56` | Botões, ícones, destaques |
| Secondary | `#27AE60` | Sucesso, ações positivas |
| Accent | `#F39C12` | Avisos, chamadas de atenção |
| Background | `#FFFFFF` | Fundo das telas |
| Surface | `#F7FAFC` | Superfícies elevadas, cards |

## Componentes Reutilizáveis

- `Button` - Botão com variantes (primary, secondary, danger)
- `ServiceCard` - Card para exibição de serviço
- `ProposalCard` - Card para exibição de proposta
- `WorkHistoryCard` - Card para exibição de histórico
- `FilterChip` - Chip para filtros
- `TextInput` - Input customizado com validação

## Dados Mock

O aplicativo inclui dados mock para demonstração:

- **3 serviços** cadastrados com diferentes categorias
- **4 propostas** em diferentes status
- **3 trabalhos** no histórico com avaliações
- **1 perfil profissional** completo

## Credenciais de Demonstração

```
Email: joao.silva@conecta.com
Senha: senha123
```

**Nota**: Em modo demonstração, qualquer email e senha são aceitos.

## Como Executar

### Pré-requisitos

- Node.js 16+
- npm ou yarn
- Expo CLI: `npm install -g expo-cli`

### Instalação

```bash
cd marketplace-servicos-rn
npm install
```

### Desenvolvimento

```bash
# Iniciar servidor Expo
npm start

# Ou especificar a plataforma
npm run ios      # iOS (requer macOS)
npm run android  # Android
npm run web      # Web
```

### Build

```bash
# Android
eas build --platform android

# iOS
eas build --platform ios

# Ambas
eas build
```

## Estrutura de Dados

### Service
```typescript
{
  id: string;
  title: string;
  description: string;
  category: string;
  pricePerHour: number;
  estimatedHours: number;
  proposalsCount: number;
  isActive: boolean;
  createdAt: string;
}
```

### Proposal
```typescript
{
  id: string;
  serviceName: string;
  description: string;
  client: { id: string; name: string };
  offeredValue: number;
  suggestedValue: number;
  proposedDate: string;
  proposedTime: string;
  location?: string;
  status: ProposalStatus;
  createdAt: string;
}
```

### WorkHistory
```typescript
{
  id: string;
  serviceName: string;
  client: { id: string; name: string };
  value: number;
  completedDate: string;
  status: WorkStatus;
  rating: number;
  comment: string;
}
```

### ProfessionalProfile
```typescript
{
  id: string;
  name: string;
  specialty: string;
  bio: string;
  rating: number;
  totalJobs: number;
  acceptanceRate: number;
  email: string;
  phone?: string;
  joinedDate: string;
}
```

## Próximos Passos

1. **Persistência Real**: Integrar AsyncStorage para manter dados entre sessões
2. **Backend Integration**: Conectar com API REST para sincronização de dados
3. **Autenticação Segura**: Implementar OAuth 2.0 e token refresh
4. **Notificações Push**: Integrar Firebase Cloud Messaging
5. **Chat/Mensagens**: Sistema de comunicação entre profissional e cliente
6. **Pagamentos**: Integração com gateway de pagamento
7. **Testes**: Testes unitários e de integração

## Dependências Principais

```json
{
  "@react-navigation/native": "^6.x",
  "@react-navigation/bottom-tabs": "^6.x",
  "@react-navigation/native-stack": "^6.x",
  "react-native": "^0.71.x",
  "expo": "^48.x",
  "typescript": "^4.x"
}
```

## Licença

Propriedade da Conecta Serviços © 2024
