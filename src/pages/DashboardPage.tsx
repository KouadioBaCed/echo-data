import { useNavigate } from 'react-router-dom';
import { LogOut, Brain, Trophy, Clock, ChevronRight, Home, Settings, BarChart3, Menu, X, Shield, Users, TrendingUp, ChevronDown, ChevronUp, CheckCircle, XCircle, UserCheck, MessageSquare, Mail, Phone, Eye, MessageCircle } from 'lucide-react';
import QuizIcon from '../components/QuizIcon';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import { quizScoreService, QuizScore, adminService, UserStats, contactService, ContactMessage } from '../config/firebase';
import DashboardQuiz from '../components/DashboardQuiz';
import ThemeToggle from '../components/ThemeToggle';
import WhatsappSetting from '../components/WhatsappSetting';
import CopyButton from '../components/CopyButton';

type DashboardView = 'home' | 'quiz' | 'scores' | 'settings' | 'admin' | 'interactions';

const DASHBOARD_VIEW_KEY = 'echodata_dashboard_view';

const getSavedView = (): DashboardView => {
  try {
    const saved = localStorage.getItem(DASHBOARD_VIEW_KEY);
    if (saved && ['home', 'quiz', 'scores', 'settings', 'admin', 'interactions'].includes(saved)) {
      return saved as DashboardView;
    }
  } catch (e) {
    console.error('Error loading view:', e);
  }
  return 'home';
};

export default function DashboardPage() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [view, setViewState] = useState<DashboardView>(getSavedView);

  // Wrapper pour setView qui sauvegarde aussi dans localStorage
  const setView = (newView: DashboardView) => {
    setViewState(newView);
    try {
      localStorage.setItem(DASHBOARD_VIEW_KEY, newView);
    } catch (e) {
      console.error('Error saving view:', e);
    }
  };
  const [scores, setScores] = useState<QuizScore[]>([]);
  const [loadingScores, setLoadingScores] = useState(true);
  const [bestInfoScore, setBestInfoScore] = useState<QuizScore | null>(null);
  const [bestProbaScore, setBestProbaScore] = useState<QuizScore | null>(null);
  const [bestMathgenScore, setBestMathgenScore] = useState<QuizScore | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Admin state
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLoading, setAdminLoading] = useState(true);
  const [usersStats, setUsersStats] = useState<UserStats[]>([]);
  const [globalStats, setGlobalStats] = useState<{
    totalUsers: number;
    totalQuizzes: number;
    avgScore: number;
    infoQuizzes: number;
    probaQuizzes: number;
    mathgenQuizzes: number;
  } | null>(null);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [selectedUserScores, setSelectedUserScores] = useState<QuizScore[]>([]);
  const [loadingUserScores, setLoadingUserScores] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);
  const [userAdminStatus, setUserAdminStatus] = useState<'pending' | 'approved' | 'rejected' | null>(null);
  const [statusError, setStatusError] = useState<{ userId: string; msg: string } | null>(null);
  const [userFilter, setUserFilter] = useState<'all' | 'approved' | 'rejected'>('all');

  // Interactions state
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  // Quiz state
  const [selectedQuizType, setSelectedQuizType] = useState<'info' | 'proba' | 'mathgen' | null>(null);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    } else if (!currentUser.emailVerified) {
      navigate('/verify-email');
    }
  }, [currentUser, navigate]);

  // Vérifier si l'utilisateur est admin
  useEffect(() => {
    const checkAdmin = async () => {
      if (currentUser) {
        setAdminLoading(true);
        const adminStatus = await adminService.isAdmin(currentUser.uid);
        setIsAdmin(adminStatus);
        setAdminLoading(false);
      }
    };
    checkAdmin();
  }, [currentUser]);

  // Écouter le statut admin de l'utilisateur connecté en temps réel
  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = adminService.subscribeToUserAdminStatus(
      currentUser.uid,
      (status) => {
        console.log('Received admin status update:', status);
        setUserAdminStatus(status);
      }
    );

    return () => unsubscribe();
  }, [currentUser]);

  // Charger les scores de l'utilisateur
  useEffect(() => {
    const loadScores = async () => {
      if (currentUser) {
        setLoadingScores(true);
        const [userScores, infoBest, probaBest, mathgenBest] = await Promise.all([
          quizScoreService.getUserScores(currentUser.uid),
          quizScoreService.getBestScore(currentUser.uid, 'info'),
          quizScoreService.getBestScore(currentUser.uid, 'proba'),
          quizScoreService.getBestScore(currentUser.uid, 'mathgen')
        ]);
        setScores(userScores);
        setBestInfoScore(infoBest);
        setBestProbaScore(probaBest);
        setBestMathgenScore(mathgenBest);
        setLoadingScores(false);
      }
    };

    loadScores();
  }, [currentUser, view]);

  // Charger les données admin
  useEffect(() => {
    const loadAdminData = async () => {
      if (isAdmin && view === 'admin') {
        const [stats, global] = await Promise.all([
          adminService.getUsersStats(),
          adminService.getGlobalStats()
        ]);
        setUsersStats(stats);
        setGlobalStats(global);
      }
    };
    loadAdminData();
  }, [isAdmin, view]);

  // Charger les messages de contact
  useEffect(() => {
    const loadMessages = async () => {
      if (isAdmin && view === 'interactions') {
        setLoadingMessages(true);
        const messages = await contactService.getAllMessages();
        setContactMessages(messages);
        setUnreadCount(messages.filter(m => !m.read).length);
        setLoadingMessages(false);
      }
    };
    loadMessages();
  }, [isAdmin, view]);

  // Charger le nombre de messages non lus pour le badge
  useEffect(() => {
    const loadUnreadCount = async () => {
      if (isAdmin) {
        const count = await contactService.getUnreadCount();
        setUnreadCount(count);
      }
    };
    loadUnreadCount();
  }, [isAdmin]);

  // Gérer le clic sur un message
  const handleMessageClick = async (messageId: string) => {
    if (selectedMessage === messageId) {
      setSelectedMessage(null);
      return;
    }
    setSelectedMessage(messageId);

    // Marquer comme lu
    const message = contactMessages.find(m => m.id === messageId);
    if (message && !message.read) {
      await contactService.markAsRead(messageId);
      setContactMessages(prev => prev.map(m =>
        m.id === messageId ? { ...m, read: true } : m
      ));
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
  };

  // Charger les scores d'un utilisateur sélectionné
  const loadUserScores = async (userId: string) => {
    if (selectedUser === userId) {
      setSelectedUser(null);
      setSelectedUserScores([]);
      return;
    }

    setLoadingUserScores(true);
    setSelectedUser(userId);
    const scores = await adminService.getScoresByUser(userId);
    setSelectedUserScores(scores);
    setLoadingUserScores(false);
  };

  // Mettre à jour le statut admin d'un utilisateur
  const handleUpdateAdminStatus = async (userId: string, status: 'approved' | 'rejected') => {
    setUpdatingStatus(userId);
    setStatusError(null);
    const { ok, code } = await adminService.updateUserAdminStatus(userId, status);
    if (!ok) {
      setStatusError({
        userId,
        msg: code === 'permission-denied'
          ? "Action refusée par Firestore : votre compte n'a pas les droits admin dans les règles de sécurité."
          : 'Une erreur est survenue. Veuillez réessayer.',
      });
    }
    if (ok) {
      // Mettre à jour l'état local
      setUsersStats(prev => prev.map(user =>
        user.user_id === userId ? { ...user, admin_status: status } : user
      ));
    }
    setUpdatingStatus(null);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!currentUser || !currentUser.emailVerified) {
    return null;
  }

  const menuItems: { id: DashboardView; label: string; icon: typeof Home; badge?: number }[] = [
    { id: 'home', label: 'Accueil', icon: Home },
    // { id: 'scores', label: 'Mes Scores', icon: BarChart3 },
    { id: 'settings', label: 'Paramètres', icon: Settings },
  ];

  // Ajouter les options admin si l'utilisateur est admin
  if (isAdmin && !adminLoading) {
    menuItems.push({ id: 'admin', label: 'Administration', icon: Shield });
    menuItems.push({ id: 'interactions', label: 'Interactions', icon: MessageSquare, badge: unreadCount });
  }

  const renderContent = () => {
    switch (view) {
      case 'quiz':
        return <DashboardQuiz onBack={() => { setView('home'); setSelectedQuizType(null); }} initialQuizType={selectedQuizType || undefined} />;

      case 'interactions':
        if (!isAdmin) {
          return (
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 text-red-300 mx-auto mb-4" />
              <p className="text-red-500 font-medium">Accès non autorisé</p>
            </div>
          );
        }

        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-brand-fg flex items-center gap-2">
                <MessageSquare className="w-7 h-7 text-indigo-600" />
                Interactions
              </h1>
              <p className="text-brand-muted">Messages reçus depuis le formulaire de contact</p>
            </div>

            {/* Stats des messages */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="account-card p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-indigo-600" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-brand-fg">{contactMessages.length}</p>
                <p className="text-sm text-brand-muted">Total messages</p>
              </div>

              <div className="account-card p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-red-500" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-brand-fg">{unreadCount}</p>
                <p className="text-sm text-brand-muted">Non lus</p>
              </div>

              <div className="account-card p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <Eye className="w-5 h-5 text-green-500" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-brand-fg">{contactMessages.length - unreadCount}</p>
                <p className="text-sm text-brand-muted">Lus</p>
              </div>
            </div>

            {/* Liste des messages */}
            <div>
              <h2 className="text-lg font-bold text-brand-fg flex items-center gap-2 mb-4">
                <Mail className="w-5 h-5 text-brand-muted" />
                Messages
              </h2>

              {loadingMessages ? (
                <div className="text-center py-12 text-brand-muted">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto mb-3"></div>
                  Chargement...
                </div>
              ) : contactMessages.length === 0 ? (
                <div className="account-card p-8 text-center">
                  <MessageSquare className="w-12 h-12 text-brand-line mx-auto mb-3" />
                  <p className="text-brand-muted">Aucun message reçu</p>
                </div>
              ) : (
                <div className="account-card overflow-hidden">
                  <div className="divide-y divide-gray-100">
                    {contactMessages.map((msg) => {
                      const subjectLabels: Record<string, string> = {
                        'formation-inphb': 'Formation INPHB',
                        'formation-data': 'Formation Data Analytics',
                        'services': 'Services digitaux',
                        'partenariat': 'Partenariat',
                        'autre': 'Autre'
                      };

                      return (
                        <div key={msg.id}>
                          <div
                            className={`p-4 hover:bg-gray-50 cursor-pointer transition-all ${!msg.read ? 'bg-indigo-50/50' : ''}`}
                            onClick={() => handleMessageClick(msg.id!)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${!msg.read ? 'bg-brand-gradient' : 'bg-gradient-to-r from-gray-400 to-gray-500'}`}>
                                  {msg.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <p className={`font-semibold ${!msg.read ? 'text-brand-fg' : 'text-brand-light'}`}>{msg.name}</p>
                                    {!msg.read && (
                                      <span className="inline-flex items-center text-xs bg-cyan-500/15 text-cyan-300 px-2 py-0.5 rounded-full">
                                        Nouveau
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-sm text-brand-muted">{msg.email}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="text-right">
                                  <span className="inline-block text-xs font-medium bg-brand-navy text-brand-muted px-2 py-1 rounded-lg">
                                    {subjectLabels[msg.subject] || msg.subject}
                                  </span>
                                  <p className="text-xs text-brand-muted mt-1">
                                    {msg.created_at ? new Date(msg.created_at).toLocaleDateString('fr-FR', {
                                      day: 'numeric',
                                      month: 'short',
                                      year: 'numeric',
                                      hour: '2-digit',
                                      minute: '2-digit'
                                    }) : ''}
                                  </p>
                                </div>
                                <div>
                                  {selectedMessage === msg.id ? (
                                    <ChevronUp className="w-5 h-5 text-brand-muted" />
                                  ) : (
                                    <ChevronDown className="w-5 h-5 text-brand-muted" />
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Détails du message */}
                          {selectedMessage === msg.id && (
                            <div className="bg-brand-night px-4 pb-4">
                              <div className="bg-brand-card rounded-xl p-4 space-y-3">
                                <div className="flex items-center gap-4 text-sm">
                                  <div className="flex items-center gap-2 text-brand-muted">
                                    <Mail className="w-4 h-4" />
                                    <a href={`mailto:${msg.email}`} className="text-indigo-600 hover:underline">{msg.email}</a>
                                  </div>
                                  {msg.phone && (
                                    <div className="flex items-center gap-2 text-brand-muted">
                                      <Phone className="w-4 h-4" />
                                      <a href={`tel:${msg.phone}`} className="text-indigo-600 hover:underline">{msg.phone}</a>
                                    </div>
                                  )}
                                </div>
                                <div className="border-t pt-3">
                                  <p className="text-sm font-medium text-brand-light mb-2">Message :</p>
                                  <p className="text-brand-muted whitespace-pre-wrap">{msg.message}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'admin':
        if (!isAdmin) {
          return (
            <div className="text-center py-12">
              <Shield className="w-16 h-16 text-red-300 mx-auto mb-4" />
              <p className="text-red-500 font-medium">Accès non autorisé</p>
            </div>
          );
        }

        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-brand-fg flex items-center gap-2">
                <Shield className="w-7 h-7 text-purple-600" />
                Administration
              </h1>
              <p className="text-brand-muted">Gérez et suivez les performances des utilisateurs</p>
            </div>

            {/* Stats globales */}
            {globalStats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="account-card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                      <Users className="w-5 h-5 text-brand-accent" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-brand-fg">{globalStats.totalUsers}</p>
                  <p className="text-sm text-brand-muted">Utilisateurs</p>
                </div>

                <div className="account-card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-green-500" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-brand-fg">{globalStats.totalQuizzes}</p>
                  <p className="text-sm text-brand-muted">Quiz passés</p>
                </div>

                <div className="account-card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-yellow-600" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-brand-fg">{globalStats.avgScore}%</p>
                  <p className="text-sm text-brand-muted">Score moyen</p>
                </div>

                <div className="account-card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-purple-600" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-lg font-bold text-purple-500">{globalStats.infoQuizzes}</span>
                    <span className="text-brand-line">/</span>
                    <span className="text-lg font-bold text-green-500">{globalStats.probaQuizzes}</span>
                    <span className="text-brand-line">/</span>
                    <span className="text-lg font-bold text-red-500">{globalStats.mathgenQuizzes}</span>
                  </div>
                  <p className="text-sm text-brand-muted inline-flex items-center gap-1.5"><QuizIcon type="info" size={14} /> / <QuizIcon type="proba" size={14} /> / <QuizIcon type="mathgen" size={14} /></p>
                </div>
              </div>
            )}

            {/* Liste des utilisateurs */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <h2 className="text-lg font-bold text-brand-fg flex items-center gap-2">
                  <Users className="w-5 h-5 text-brand-muted" />
                  Utilisateurs
                </h2>

                {(() => {
                  const numbers = usersStats
                    .filter(u => userFilter === 'all' || u.admin_status === userFilter)
                    .map(u => u.user_whatsapp)
                    .filter((n): n is string => !!n);
                  return numbers.length > 0 ? (
                    <CopyButton
                      text={numbers.join('\n')}
                      label={`Copier les numéros WhatsApp (${numbers.length})`}
                      copiedLabel={`${numbers.length} numéros copiés !`}
                      title="Copier tous les numéros de la liste affichée (un par ligne)"
                      className="sm:ml-auto px-4 py-2 border border-brand-line hover:border-green-500/50 text-sm font-semibold font-display"
                    />
                  ) : null;
                })()}

                {/* Onglets de filtre */}
                <div className="flex bg-brand-navy rounded-xl p-1">
                  <button
                    onClick={() => setUserFilter('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      userFilter === 'all'
                        ? 'bg-brand-card text-brand-fg shadow-sm'
                        : 'text-brand-muted hover:text-gray-700'
                    }`}
                  >
                    Tous ({usersStats.length})
                  </button>
                  <button
                    onClick={() => setUserFilter('approved')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      userFilter === 'approved'
                        ? 'bg-green-500 text-white shadow-sm'
                        : 'text-brand-muted hover:text-gray-700'
                    }`}
                  >
                    Validés ({usersStats.filter(u => u.admin_status === 'approved').length})
                  </button>
                  <button
                    onClick={() => setUserFilter('rejected')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      userFilter === 'rejected'
                        ? 'bg-red-500 text-white shadow-sm'
                        : 'text-brand-muted hover:text-gray-700'
                    }`}
                  >
                    Refusés ({usersStats.filter(u => u.admin_status === 'rejected').length})
                  </button>
                </div>
              </div>

              {(() => {
                const filteredUsers = usersStats.filter(user => {
                  if (userFilter === 'all') return true;
                  if (userFilter === 'approved') return user.admin_status === 'approved';
                  if (userFilter === 'rejected') return user.admin_status === 'rejected';
                  return true;
                });

                return filteredUsers.length === 0 ? (
                <div className="account-card p-8 text-center">
                  <Users className="w-12 h-12 text-brand-line mx-auto mb-3" />
                  <p className="text-brand-muted">
                    {userFilter === 'all'
                      ? "Aucun utilisateur n'a encore passé de quiz"
                      : userFilter === 'approved'
                        ? "Aucun utilisateur validé"
                        : "Aucun utilisateur refusé"
                    }
                  </p>
                </div>
              ) : (
                <div className="account-card overflow-hidden">
                  <div className="divide-y divide-gray-100">
                    {filteredUsers.map((user) => (
                      <div key={user.user_id}>
                        <div
                          className="p-4 hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={() => loadUserScores(user.user_id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-brand-gradient flex items-center justify-center text-white font-bold text-lg">
                                {user.user_email.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-semibold text-brand-fg">{user.user_email}</p>
                                  {user.admin_status === 'approved' && (
                                    <span className="inline-flex items-center gap-1 text-xs bg-green-500/15 text-green-500 px-2 py-0.5 rounded-full">
                                      <UserCheck size={12} /> Validé
                                    </span>
                                  )}
                                  {user.admin_status === 'rejected' && (
                                    <span className="inline-flex items-center gap-1 text-xs bg-red-500/15 text-red-500 px-2 py-0.5 rounded-full">
                                      <XCircle size={12} /> Refusé
                                    </span>
                                  )}
                                </div>
                                {user.user_whatsapp ? (
                                  <a
                                    href={`https://wa.me/${user.user_whatsapp.replace(/\D/g, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-green-500 hover:text-green-400 transition-colors"
                                    title="Ouvrir la conversation WhatsApp"
                                  >
                                    <MessageCircle size={14} />
                                    {user.user_whatsapp}
                                  </a>
                                ) : null}
                                {user.user_whatsapp && (
                                  <CopyButton text={user.user_whatsapp} title="Copier le numéro" className="ml-2 p-1 align-middle hover:bg-brand-fg/5" />
                                )}
                                {user.user_whatsapp ? null : (
                                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-brand-muted">
                                    <MessageCircle size={14} />
                                    WhatsApp non renseigné
                                  </p>
                                )}
                                <p className="text-sm text-brand-muted">
                                  {user.total_quizzes} quiz • Dernier: {user.last_quiz_date ? new Date(user.last_quiz_date).toLocaleDateString('fr-FR') : 'N/A'}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4 flex-wrap">
                              <div className="text-center min-w-[50px]">
                                <p className="text-xs text-brand-muted uppercase">Moy.</p>
                                <p className={`text-lg font-bold ${user.avg_percentage >= 60 ? 'text-green-500' : user.avg_percentage >= 40 ? 'text-yellow-500' : 'text-red-500'}`}>
                                  {user.avg_percentage}%
                                </p>
                              </div>
                              <div className="text-center min-w-[45px]">
                                <p className="text-xs text-brand-muted flex justify-center"><QuizIcon type="info" size={14} /></p>
                                <p className="text-sm font-bold text-purple-500">
                                  {user.best_info !== null ? `${user.best_info}%` : '--'}
                                </p>
                              </div>
                              <div className="text-center min-w-[45px]">
                                <p className="text-xs text-brand-muted flex justify-center"><QuizIcon type="proba" size={14} /></p>
                                <p className="text-sm font-bold text-green-500">
                                  {user.best_proba !== null ? `${user.best_proba}%` : '--'}
                                </p>
                              </div>
                              <div className="text-center min-w-[45px]">
                                <p className="text-xs text-brand-muted flex justify-center"><QuizIcon type="mathgen" size={14} /></p>
                                <p className="text-sm font-bold text-red-500">
                                  {user.best_mathgen !== null ? `${user.best_mathgen}%` : '--'}
                                </p>
                              </div>
                              <div className="ml-2">
                                {selectedUser === user.user_id ? (
                                  <ChevronUp className="w-5 h-5 text-brand-muted" />
                                ) : (
                                  <ChevronDown className="w-5 h-5 text-brand-muted" />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Détails des scores de l'utilisateur */}
                        {selectedUser === user.user_id && (
                          <div className="bg-brand-night px-4 pb-4">
                            {loadingUserScores ? (
                              <div className="text-center py-4">
                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-teal-600 mx-auto"></div>
                              </div>
                            ) : (
                              <div className="space-y-4">
                                {/* Boutons Valider/Refuser */}
                                <div className="flex flex-wrap items-center gap-3 py-3 border-b border-brand-line">
                                  <span className="text-sm font-medium text-brand-muted">Statut candidature :</span>
                                  {updatingStatus === user.user_id ? (
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-teal-600"></div>
                                  ) : (
                                    <div className="flex gap-2">
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleUpdateAdminStatus(user.user_id, 'approved');
                                        }}
                                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                                          user.admin_status === 'approved'
                                            ? 'bg-green-500 text-white'
                                            : 'bg-green-500/15 text-green-500 hover:bg-green-500/25'
                                        }`}
                                      >
                                        <CheckCircle size={14} />
                                        Valider
                                      </button>
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleUpdateAdminStatus(user.user_id, 'rejected');
                                        }}
                                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                                          user.admin_status === 'rejected'
                                            ? 'bg-red-500 text-white'
                                            : 'bg-red-500/15 text-red-500 hover:bg-red-500/25'
                                        }`}
                                      >
                                        <XCircle size={14} />
                                        Refuser
                                      </button>
                                    </div>
                                  )}
                                  {statusError?.userId === user.user_id && (
                                    <span className="text-xs text-red-500 inline-flex items-center gap-1">
                                      <XCircle size={12} /> {statusError.msg}
                                    </span>
                                  )}
                                </div>

                                {/* Historique des quiz */}
                                {selectedUserScores.length === 0 ? (
                                  <p className="text-brand-muted text-center py-4">Aucun quiz passé</p>
                                ) : (
                                  <div className="space-y-2">
                                    <p className="text-sm font-medium text-brand-muted mb-3">Historique des quiz :</p>
                                    {selectedUserScores.map((score, idx) => {
                                      const quizConfig = {
                                        info: { icon: 'info', name: 'Informatique' },
                                        proba: { icon: 'proba', name: 'Probabilités & Stats' },
                                        mathgen: { icon: 'mathgen', name: 'Math Général' }
                                      }[score.quiz_type] || { icon: 'quiz', name: 'Quiz' };

                                      return (
                                        <div key={score.id || idx} className="flex items-center justify-between bg-brand-card rounded-lg p-3">
                                          <div className="flex items-center gap-3">
                                            <QuizIcon type={quizConfig.icon} size={18} tile />
                                            <div>
                                              <p className="font-medium text-brand-light text-sm">{quizConfig.name}</p>
                                              <p className="text-xs text-brand-muted">
                                                {score.created_at ? new Date(score.created_at).toLocaleDateString('fr-FR', {
                                                  day: 'numeric',
                                                  month: 'short',
                                                  year: 'numeric',
                                                  hour: '2-digit',
                                                  minute: '2-digit'
                                                }) : ''}
                                              </p>
                                            </div>
                                          </div>
                                          <div className="text-right">
                                            <p className={`text-lg font-bold ${score.percentage >= 60 ? 'text-green-500' : score.percentage >= 40 ? 'text-yellow-500' : 'text-red-500'}`}>
                                              {score.percentage}%
                                            </p>
                                            <p className="text-xs text-brand-muted">{score.score}/{score.total_questions}</p>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
              })()}
            </div>
          </div>
        );

      case 'scores':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-brand-fg">Mes Scores</h1>
              <p className="text-brand-muted">Historique de tous vos quiz</p>
            </div>

            {loadingScores ? (
              <div className="text-center py-12 text-brand-muted">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-600 mx-auto mb-3"></div>
                Chargement...
              </div>
            ) : scores.length === 0 ? (
              <div className="account-card p-12 text-center">
                <Brain className="w-16 h-16 text-brand-line mx-auto mb-4" />
                <p className="text-brand-muted font-medium text-lg">Aucun quiz passé</p>
                <p className="text-brand-muted mt-1">Passez votre premier quiz pour voir vos résultats ici</p>
                <button
                  onClick={() => setView('quiz')}
                  className="mt-6 bg-brand-gradient text-white px-8 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  Passer un quiz
                </button>
              </div>
            ) : (
              <div className="account-card overflow-hidden">
                <div className="divide-y divide-gray-100">
                  {scores.map((s, index) => {
                    const quizConfig = {
                      info: { icon: 'info', name: 'Informatique', bg: 'bg-cyan-500/15' },
                      proba: { icon: 'proba', name: 'Probabilités & Stats', bg: 'bg-green-100' },
                      mathgen: { icon: 'mathgen', name: 'Math Général', bg: 'bg-red-100' }
                    }[s.quiz_type] || { icon: 'quiz', name: 'Quiz', bg: 'bg-brand-navy' };

                    return (
                      <div key={s.id || index} className="flex items-center justify-between p-5 hover:bg-gray-50 transition-all">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${quizConfig.bg}`}>
                            <QuizIcon type={quizConfig.icon} size={20} tile />
                          </div>
                          <div>
                            <p className="font-semibold text-brand-fg">{quizConfig.name}</p>
                            <p className="text-sm text-brand-muted flex items-center gap-1">
                              <Clock size={14} />
                              {s.created_at ? new Date(s.created_at).toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              }) : 'Date inconnue'}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-3xl font-bold ${s.percentage >= 60 ? 'text-green-500' : s.percentage >= 40 ? 'text-yellow-500' : 'text-red-500'}`}>
                            {s.percentage}%
                          </p>
                          <p className="text-sm text-brand-muted">{s.score}/{s.total_questions} bonnes réponses</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-brand-fg">Paramètres</h1>
              <p className="text-brand-muted">Gérez votre compte</p>
            </div>

            <div className="account-card p-6 space-y-6">
              <div>
                <label className="text-sm font-medium text-brand-muted uppercase tracking-wide">Email</label>
                <p className="text-lg text-brand-fg mt-1">{currentUser.email}</p>
                <span className="inline-flex items-center gap-1 text-green-500 text-sm mt-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Vérifié
                </span>
              </div>

              <WhatsappSetting userId={currentUser.uid} />

              <div className="border-t border-brand-line pt-6">
                <label className="text-sm font-medium text-brand-muted uppercase tracking-wide">ID Utilisateur</label>
                <p className="text-brand-muted mt-1 font-mono text-sm">{currentUser.uid}</p>
              </div>

              <div className="border-t border-brand-line pt-6">
                <label className="text-sm font-medium text-brand-muted uppercase tracking-wide">Rôle</label>
                <p className="text-brand-fg mt-1 flex items-center gap-2">
                  {isAdmin ? (
                    <>
                      <Shield className="w-4 h-4 text-brand-accent" />
                      <span className="text-brand-accent font-medium">Administrateur</span>
                    </>
                  ) : (
                    <span>Utilisateur</span>
                  )}
                </p>
              </div>

              <div className="border-t border-brand-line pt-6">
                <label className="text-sm font-medium text-brand-muted uppercase tracking-wide">Date de création</label>
                <p className="text-brand-fg mt-1">
                  {currentUser.metadata.creationTime
                    ? new Date(currentUser.metadata.creationTime).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })
                    : 'N/A'}
                </p>
              </div>

              <div className="border-t border-brand-line pt-6">
                <button
                  onClick={handleLogout}
                  className="bg-red-500/10 text-red-500 px-6 py-3 rounded-xl font-medium hover:bg-red-500/20 transition-all flex items-center gap-2"
                >
                  <LogOut size={18} />
                  Se déconnecter
                </button>
              </div>
            </div>
          </div>
        );

      default: // home
        return (
          <div className="space-y-6">
            {/* Welcome Card */}
            <div className="bg-brand-gradient rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-teal-100 text-sm">Bienvenue sur votre espace</p>
                  <h1 className="text-2xl font-bold mt-1">{currentUser.email?.split('@')[0]}</h1>
                  <p className="text-teal-100 text-sm mt-2">Testez vos connaissances avec nos quiz</p>
                </div>
                {isAdmin && (
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    <span className="text-sm font-medium">Admin</span>
                  </div>
                )}
              </div>
            </div>

            {/* Bannière statut candidature */}
            {userAdminStatus === 'approved' && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <UserCheck className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-green-800">Candidature Validée !</h3>
                    <p className="text-green-500 text-sm">Votre profil a été validé. Vous serez contacté(e) très bientôt par notre équipe.</p>
                  </div>
                </div>
              </div>
            )}

            {userAdminStatus === 'rejected' && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <XCircle className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-red-800">Candidature Non Retenue</h3>
                    <p className="text-red-500 text-sm">Malheureusement, votre candidature n'a pas été retenue. Merci pour votre participation.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Résultats des Quiz */}
            <div>
              <h2 className="text-lg font-bold text-brand-fg mb-4">Vos Résultats</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Résultat Info */}
                <div className={`rounded-2xl shadow-sm p-5 ${bestInfoScore ? 'bg-gradient-to-br from-brand-navy to-brand-navy border border-purple-100' : 'bg-brand-card'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <QuizIcon type="info" size={18} tile />
                      <span className="font-semibold text-brand-fg">Informatique</span>
                    </div>
                    {bestInfoScore ? (
                      <span className="text-xs font-medium text-green-500 bg-green-100 px-2 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle size={12} /> Complété
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-brand-muted bg-brand-navy px-2 py-1 rounded-full">En attente</span>
                    )}
                  </div>
                  {bestInfoScore ? (
                    <div className="mt-4">
                      <div className="flex items-end gap-2">
                        <p className={`text-4xl font-bold ${bestInfoScore.percentage >= 60 ? 'text-green-500' : bestInfoScore.percentage >= 40 ? 'text-yellow-600' : 'text-red-500'}`}>
                          {bestInfoScore.percentage}%
                        </p>
                        <p className="text-brand-muted mb-1">{bestInfoScore.score}/{bestInfoScore.total_questions}</p>
                      </div>
                      <div className="w-full bg-brand-line rounded-full h-2 mt-3">
                        <div
                          className={`h-2 rounded-full ${bestInfoScore.percentage >= 60 ? 'bg-green-500' : bestInfoScore.percentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${bestInfoScore.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 text-center py-4">
                      <p className="text-brand-muted">Quiz non passé</p>
                    </div>
                  )}
                </div>

                {/* Résultat Proba */}
                <div className={`rounded-2xl shadow-sm p-5 ${bestProbaScore ? 'bg-gradient-to-br from-green-500/10 to-teal-400/10 border border-green-100' : 'bg-brand-card'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <QuizIcon type="proba" size={18} tile />
                      <span className="font-semibold text-brand-fg">Probabilités & Stats</span>
                    </div>
                    {bestProbaScore ? (
                      <span className="text-xs font-medium text-green-500 bg-green-100 px-2 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle size={12} /> Complété
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-brand-muted bg-brand-navy px-2 py-1 rounded-full">En attente</span>
                    )}
                  </div>
                  {bestProbaScore ? (
                    <div className="mt-4">
                      <div className="flex items-end gap-2">
                        <p className={`text-4xl font-bold ${bestProbaScore.percentage >= 60 ? 'text-green-500' : bestProbaScore.percentage >= 40 ? 'text-yellow-600' : 'text-red-500'}`}>
                          {bestProbaScore.percentage}%
                        </p>
                        <p className="text-brand-muted mb-1">{bestProbaScore.score}/{bestProbaScore.total_questions}</p>
                      </div>
                      <div className="w-full bg-brand-line rounded-full h-2 mt-3">
                        <div
                          className={`h-2 rounded-full ${bestProbaScore.percentage >= 60 ? 'bg-green-500' : bestProbaScore.percentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${bestProbaScore.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 text-center py-4">
                      <p className="text-brand-muted">Quiz non passé</p>
                    </div>
                  )}
                </div>

                {/* Résultat Math Général */}
                <div className={`rounded-2xl shadow-sm p-5 ${bestMathgenScore ? 'bg-gradient-to-br from-red-50 to-brand-navy border border-red-100' : 'bg-brand-card'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <QuizIcon type="mathgen" size={18} tile />
                      <span className="font-semibold text-brand-fg">Math Général</span>
                    </div>
                    {bestMathgenScore ? (
                      <span className="text-xs font-medium text-green-500 bg-green-100 px-2 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle size={12} /> Complété
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-brand-muted bg-brand-navy px-2 py-1 rounded-full">En attente</span>
                    )}
                  </div>
                  {bestMathgenScore ? (
                    <div className="mt-4">
                      <div className="flex items-end gap-2">
                        <p className={`text-4xl font-bold ${bestMathgenScore.percentage >= 60 ? 'text-green-500' : bestMathgenScore.percentage >= 40 ? 'text-yellow-600' : 'text-red-500'}`}>
                          {bestMathgenScore.percentage}%
                        </p>
                        <p className="text-brand-muted mb-1">{bestMathgenScore.score}/{bestMathgenScore.total_questions}</p>
                      </div>
                      <div className="w-full bg-brand-line rounded-full h-2 mt-3">
                        <div
                          className={`h-2 rounded-full ${bestMathgenScore.percentage >= 60 ? 'bg-green-500' : bestMathgenScore.percentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${bestMathgenScore.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 text-center py-4">
                      <p className="text-brand-muted">Quiz non passé</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-lg font-bold text-brand-fg mb-4">Quiz d'évaluation</h2>
              {bestInfoScore && bestProbaScore && bestMathgenScore ? (
                // Tous les quiz sont terminés
                <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Trophy className="w-6 h-6 text-green-500" />
                  </div>
                  <p className="text-green-800 font-medium">Vous avez complété tous les quiz !</p>
                  {/* <p className="text-green-500 text-sm mt-1">Consultez vos scores dans l'onglet "Mes Scores"</p> */}
                </div>
              ) : (
                <div className="grid md:grid-cols-3 gap-4">
                  {!bestInfoScore && (
                    <button
                      onClick={() => { setSelectedQuizType('info'); setView('quiz'); }}
                      className="bg-brand-gradient rounded-2xl p-6 text-white text-left hover:shadow-lg transition-all group"
                    >
                      <span className="inline-flex w-14 h-14 rounded-2xl bg-white/15 border border-white/25 items-center justify-center"><QuizIcon type="info" size={28} /></span>
                      <h3 className="text-xl font-bold mt-3">Informatique</h3>
                      <p className="text-purple-100 text-sm mt-1">7 questions • ~7 min</p>
                      <div className="flex items-center gap-1 mt-4 text-sm font-medium">
                        Commencer <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  )}

                  {!bestProbaScore && (
                    <button
                      onClick={() => { setSelectedQuizType('proba'); setView('quiz'); }}
                      className="bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl p-6 text-white text-left hover:shadow-lg transition-all group"
                    >
                      <span className="inline-flex w-14 h-14 rounded-2xl bg-white/15 border border-white/25 items-center justify-center"><QuizIcon type="proba" size={28} /></span>
                      <h3 className="text-xl font-bold mt-3">Probabilités & Stats</h3>
                      <p className="text-green-100 text-sm mt-1">7 questions • ~7 min</p>
                      <div className="flex items-center gap-1 mt-4 text-sm font-medium">
                        Commencer <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  )}

                  {!bestMathgenScore && (
                    <button
                      onClick={() => { setSelectedQuizType('mathgen'); setView('quiz'); }}
                      className="bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl p-6 text-white text-left hover:shadow-lg transition-all group"
                    >
                      <span className="inline-flex w-14 h-14 rounded-2xl bg-white/15 border border-white/25 items-center justify-center"><QuizIcon type="mathgen" size={28} /></span>
                      <h3 className="text-xl font-bold mt-3">Math Général</h3>
                      <p className="text-red-100 text-sm mt-1">7 questions • ~7 min</p>
                      <div className="flex items-center gap-1 mt-4 text-sm font-medium">
                        Commencer <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  )}
                </div>
              )}
            </div>

          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-night">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-brand-card/85 backdrop-blur-xl border-b border-brand-line flex items-center justify-between px-4 z-40">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 hover:bg-white/5 rounded-lg"
        >
          <Menu size={24} className="text-brand-muted" />
        </button>
        <img src="/logos/echodata-nav@2x.png" srcSet="/logos/echodata-nav@2x.png 2x, /logos/echodata-nav@3x.png 3x" alt="EchoData" className="h-8 w-auto" />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center text-white font-bold font-display shadow-[0_0_15px_rgba(0,229,255,0.4)]">
            {currentUser.email?.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-deep/70 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        theme-dark account-sidebar fixed top-0 left-0 h-full w-72 z-50
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="relative py-6 px-5 border-b border-white/10">
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden absolute top-3 right-3 p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X size={20} className="text-white" />
            </button>
            <div className="flex justify-center">
              <img src="/logos/echodata-nav@2x.png" srcSet="/logos/echodata-nav@2x.png 2x, /logos/echodata-nav@3x.png 3x" alt="EchoData" className="h-11 w-auto max-w-full object-contain" />
            </div>
          </div>

          {/* User Info */}
          <div className="p-5">
            <div className="rounded-2xl p-4 border border-teal-400/25 bg-gradient-to-br from-cyan-600/20 to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div className="flex items-center gap-4">
                <div className="neon-icon w-12 h-12 rounded-xl flex items-center justify-center text-brand-cyan font-bold font-display text-lg">
                  {currentUser.email?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold font-display text-white truncate">
                    {currentUser.email?.split('@')[0]}
                  </p>
                  <p className="text-xs text-brand-muted truncate">{currentUser.email}</p>
                </div>
              </div>
              {isAdmin && (
                <div className="mt-3 flex items-center gap-2 bg-brand-gradient text-white text-xs px-3 py-1.5 rounded-full w-fit shadow-[0_0_15px_rgba(0,229,255,0.35)]">
                  <Shield size={14} />
                  <span className="font-medium">Administrateur</span>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
            <p className="text-xs font-semibold font-display text-brand-muted/70 uppercase tracking-[0.2em] px-4 mb-3">Menu</p>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = view === item.id;
              const isAdminItem = item.id === 'admin' || item.id === 'interactions';
              const badge = item.badge;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setView(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-display text-sm transition-all duration-200
                    ${isActive
                      ? 'account-nav-active text-white'
                      : isAdminItem
                        ? 'text-brand-muted hover:bg-white/5 hover:text-white'
                        : 'text-brand-muted hover:bg-white/5 hover:text-white'
                    }
                  `}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                  {badge !== undefined && badge > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                      {badge > 99 ? '99+' : badge}
                    </span>
                  )}
                  {isActive && !badge && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-brand-cyan shadow-[0_0_8px_#00E5FF]"></div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between px-4 py-2 text-sm text-brand-muted font-display">
              <span>Thème</span>
              <ThemeToggle />
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-brand-muted font-display text-sm hover:bg-red-500/15 hover:text-red-300 transition-all duration-200"
            >
              <LogOut size={20} />
              <span className="font-medium">Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="account-main lg:ml-72 min-h-screen pt-16 lg:pt-0">
        <div className="p-4 sm:p-6 lg:p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
