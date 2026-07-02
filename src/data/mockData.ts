export type Section = 'overview' | 'performance' | 'users' | 'notifications';

export const navItems: { id: Section; label: string }[] = [
  { id: 'overview', label: "Vue d'ensemble" },
  { id: 'performance', label: 'Performance' },
  { id: 'users', label: 'Utilisateurs' },
  { id: 'notifications', label: 'Notifications' },
];

export const stats = [
  {
    id: 'users',
    label: 'Utilisateurs actifs',
    value: 12847,
    change: '+12.4%',
    positive: true,
    color: '#007BFF',
  },
  {
    id: 'load',
    label: 'Temps de chargement',
    value: 1.2,
    suffix: 's',
    change: '-38%',
    positive: true,
    color: '#40E0D0',
  },
  {
    id: 'uptime',
    label: 'Disponibilite',
    value: 99.9,
    suffix: '%',
    change: '+0.3%',
    positive: true,
    color: '#7B1FA2',
  },
  {
    id: 'comments',
    label: 'Commentaires temps reel',
    value: 342,
    change: '+28%',
    positive: true,
    color: '#00C9FF',
  },
];

export const performanceData = [
  { month: 'Jan', loadTime: 3.8, requests: 42000 },
  { month: 'Fev', loadTime: 3.2, requests: 45000 },
  { month: 'Mar', loadTime: 2.9, requests: 48000 },
  { month: 'Avr', loadTime: 2.4, requests: 51000 },
  { month: 'Mai', loadTime: 1.9, requests: 54000 },
  { month: 'Jun', loadTime: 1.2, requests: 58000 },
];

export const activityData = [
  { day: 'Lun', sessions: 820, notifications: 120 },
  { day: 'Mar', sessions: 940, notifications: 145 },
  { day: 'Mer', sessions: 1100, notifications: 180 },
  { day: 'Jeu', sessions: 980, notifications: 160 },
  { day: 'Ven', sessions: 1250, notifications: 210 },
  { day: 'Sam', sessions: 680, notifications: 90 },
  { day: 'Dim', sessions: 520, notifications: 75 },
];

export const users = [
  {
    id: 1,
    name: 'Sophie Martin',
    email: 'sophie.martin@email.fr',
    role: 'Administrateur',
    status: 'actif',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 2,
    name: 'Thomas Dubois',
    email: 'thomas.dubois@email.fr',
    role: 'Editeur',
    status: 'actif',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 3,
    name: 'Marie Lefevre',
    email: 'marie.lefevre@email.fr',
    role: 'Utilisateur',
    status: 'actif',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 4,
    name: 'Lucas Bernard',
    email: 'lucas.bernard@email.fr',
    role: 'Moderateur',
    status: 'inactif',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 5,
    name: 'Emma Rousseau',
    email: 'emma.rousseau@email.fr',
    role: 'Utilisateur',
    status: 'actif',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
  },
];

export const notifications = [
  {
    id: 1,
    title: 'Nouveau commentaire',
    message: 'Un utilisateur a commente la mise a jour v2.4',
    time: 'Il y a 2 min',
    type: 'comment',
    unread: true,
  },
  {
    id: 2,
    title: 'Performance optimisee',
    message: 'Le temps de chargement a diminue de 38%',
    time: 'Il y a 15 min',
    type: 'success',
    unread: true,
  },
  {
    id: 3,
    title: 'Nouvel utilisateur',
    message: 'Emma Rousseau a rejoint la plateforme',
    time: 'Il y a 1h',
    type: 'user',
    unread: false,
  },
  {
    id: 4,
    title: 'Mise a jour deployee',
    message: 'Version 2.4.1 deployee avec succes',
    time: 'Il y a 3h',
    type: 'deploy',
    unread: false,
  },
  {
    id: 5,
    title: 'Alerte performance',
    message: 'Pic de trafic detecte sur le serveur EU',
    time: 'Il y a 5h',
    type: 'warning',
    unread: false,
  },
];

export const activityFeed = [
  {
    id: 1,
    user: 'Sophie Martin',
    action: 'a valide la nouvelle interface utilisateur',
    time: 'Il y a 5 min',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
  },
  {
    id: 2,
    user: 'Thomas Dubois',
    action: 'a publie un nouveau contenu',
    time: 'Il y a 12 min',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
  },
  {
    id: 3,
    user: 'Systeme',
    action: 'a optimise le cache des requetes API',
    time: 'Il y a 25 min',
    avatar: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=80&h=80&fit=crop',
  },
  {
    id: 4,
    user: 'Marie Lefevre',
    action: 'a laisse un commentaire sur le dashboard',
    time: 'Il y a 45 min',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
  },
];

export const heroImage =
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop';
