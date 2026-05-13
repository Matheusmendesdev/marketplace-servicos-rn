import {
  Service,
  Proposal,
  WorkHistory,
  ProfessionalProfile,
  User,
  ProposalStatus,
  WorkStatus,
} from '../types';

export const mockProfile: ProfessionalProfile = {
  id: 'prof-001',
  name: 'João Silva',
  specialty: 'Encanador Profissional',
  bio: 'Mais de 10 anos de experiência em serviços de encanamento residencial e comercial. Atendo toda a região metropolitana com garantia de qualidade.',
  rating: 4.8,
  totalJobs: 247,
  acceptanceRate: 0.92,
  email: 'joao.silva@conecta.com',
  phone: '(11) 98765-4321',
  joinedDate: '2014-03-15',
};

export const mockUser: User = {
  id: 'user-001',
  email: 'joao.silva@conecta.com',
  password: 'senha123', // Demo only
  profile: mockProfile,
};

export const mockServices: Service[] = [
  {
    id: 'service-001',
    title: 'Reparo de Encanamento',
    description: 'Conserto de vazamentos, entupimentos e trocas de tubulações',
    category: 'Encanamento',
    pricePerHour: 120,
    estimatedHours: 2,
    proposalsCount: 5,
    isActive: true,
    createdAt: '2024-01-10',
  },
  {
    id: 'service-002',
    title: 'Instalação de Chuveiro',
    description: 'Instalação completa de chuveiro com garantia',
    category: 'Instalação',
    pricePerHour: 150,
    estimatedHours: 1,
    proposalsCount: 3,
    isActive: true,
    createdAt: '2024-02-05',
  },
  {
    id: 'service-003',
    title: 'Limpeza de Caixa de Água',
    description: 'Limpeza profissional e desinfecção de caixa de água',
    category: 'Limpeza',
    pricePerHour: 200,
    estimatedHours: 3,
    proposalsCount: 2,
    isActive: false,
    createdAt: '2024-01-20',
  },
];

export const mockProposals: Proposal[] = [
  {
    id: 'proposal-001',
    serviceName: 'Reparo de Encanamento',
    description: 'Vazamento na cozinha - urgente',
    client: {
      id: 'client-001',
      name: 'Maria Santos',
    },
    offeredValue: 250,
    suggestedValue: 240,
    proposedDate: '2024-05-12',
    proposedTime: '14:00',
    location: 'Rua das Flores, 123 - São Paulo',
    status: ProposalStatus.PENDING,
    createdAt: '2024-05-12T09:30:00',
  },
  {
    id: 'proposal-002',
    serviceName: 'Instalação de Chuveiro',
    description: 'Trocar chuveiro antigo por novo modelo',
    client: {
      id: 'client-002',
      name: 'Carlos Oliveira',
    },
    offeredValue: 180,
    suggestedValue: 150,
    proposedDate: '2024-05-13',
    proposedTime: '10:00',
    location: 'Av. Paulista, 456 - São Paulo',
    status: ProposalStatus.ACCEPTED,
    createdAt: '2024-05-11T15:20:00',
  },
  {
    id: 'proposal-003',
    serviceName: 'Reparo de Encanamento',
    description: 'Entupimento no banheiro',
    client: {
      id: 'client-003',
      name: 'Ana Costa',
    },
    offeredValue: 200,
    suggestedValue: 200,
    proposedDate: '2024-05-14',
    proposedTime: '16:00',
    location: 'Rua Augusta, 789 - São Paulo',
    status: ProposalStatus.NEGOTIATING,
    createdAt: '2024-05-10T11:45:00',
  },
  {
    id: 'proposal-004',
    serviceName: 'Instalação de Chuveiro',
    description: 'Instalação em apartamento novo',
    client: {
      id: 'client-004',
      name: 'Pedro Mendes',
    },
    offeredValue: 120,
    suggestedValue: 150,
    proposedDate: '2024-05-12',
    proposedTime: '09:00',
    location: 'Rua Oscar Freire, 321 - São Paulo',
    status: ProposalStatus.REJECTED,
    createdAt: '2024-05-09T13:15:00',
  },
];

export const mockWorkHistory: WorkHistory[] = [
  {
    id: 'work-001',
    serviceName: 'Reparo de Encanamento',
    client: {
      id: 'client-005',
      name: 'Roberto Silva',
    },
    value: 280,
    completedDate: '2024-05-05',
    status: WorkStatus.COMPLETED,
    rating: 5,
    comment: 'Excelente trabalho! Muito profissional e atencioso. Recomendo!',
  },
  {
    id: 'work-002',
    serviceName: 'Instalação de Chuveiro',
    client: {
      id: 'client-006',
      name: 'Fernanda Lima',
    },
    value: 150,
    completedDate: '2024-05-03',
    status: WorkStatus.COMPLETED,
    rating: 4.5,
    comment: 'Bom serviço, mas demorou um pouco mais que o previsto.',
  },
  {
    id: 'work-003',
    serviceName: 'Limpeza de Caixa de Água',
    client: {
      id: 'client-007',
      name: 'Gustavo Pereira',
    },
    value: 600,
    completedDate: '2024-04-28',
    status: WorkStatus.COMPLETED,
    rating: 4.8,
    comment: 'Profissional muito competente. Voltarei a contratar com certeza.',
  },
];
