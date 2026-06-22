"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Shield, 
  Bell, 
  CreditCard, 
  Key, 
  Users, 
  Save,
  CheckCircle2,
  Trash2,
  UserPlus,
  Eye,
  EyeOff,
  AlertTriangle,
  Copy,
  Plus,
  Lock,
  Layers,
  Sparkles,
  Info
} from "lucide-react";
import { 
  updateProfileAction, 
  updateSecurityAction, 
  addTeamUserAction, 
  deleteTeamUserAction, 
  createApiKeyAction, 
  revokeApiKeyAction, 
  saveSettingAction 
} from "@/app/actions/settings";

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  roleName: string;
}

interface TeamUser {
  id: string;
  name: string;
  email: string;
  status: string;
  role: { name: string };
}

interface ApiKeyItem {
  id: string;
  name: string;
  key: string;
  createdAt: Date;
}

interface SettingItem {
  key: string;
  value: string;
}

interface SettingsClientProps {
  currentUser: CurrentUser;
  initialUsers: TeamUser[];
  initialApiKeys: ApiKeyItem[];
  initialSettings: SettingItem[];
}

export default function SettingsClient({
  currentUser,
  initialUsers,
  initialApiKeys,
  initialSettings
}: SettingsClientProps) {
  const [activeTab, setActiveTab] = useState("profile");
  const [isPending, startTransition] = useTransition();
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // States
  const [users, setUsers] = useState<TeamUser[]>(initialUsers);
  const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>(initialApiKeys);
  const [newKey, setNewKey] = useState<string | null>(null);

  // Form toggles
  const [showAddUser, setShowAddUser] = useState(false);
  const [showAddKey, setShowAddKey] = useState(false);
  const [showPass, setShowPass] = useState({ cur: false, new: false, conf: false });

  // Notifications state
  const savedNotifs = initialSettings.find(s => s.key === "notifications_config")?.value;
  const parsedNotifs = savedNotifs ? JSON.parse(savedNotifs) : { leads: true, security: true, weekly: false };
  const [notifs, setNotifs] = useState(parsedNotifs);

  // Billing state
  const savedPlan = initialSettings.find(s => s.key === "billing_config")?.value;
  const parsedPlan = savedPlan ? JSON.parse(savedPlan) : { plan: "standard" };
  const [activePlan, setActivePlan] = useState(parsedPlan.plan);

  const tabs = [
    { id: "profile", name: "Profil Administrateur", icon: User },
    { id: "security", name: "Sécurité & Accès", icon: Shield },
    { id: "team", name: "Équipe", icon: Users },
    { id: "notifications", name: "Notifications", icon: Bell },
    { id: "api", name: "Clés API", icon: Key },
    { id: "billing", name: "Facturation", icon: CreditCard },
  ];

  const triggerToast = (success: boolean, text: string) => {
    if (success) {
      setSuccessMsg(text);
      setTimeout(() => setSuccessMsg(""), 4000);
    } else {
      setErrorMsg(text);
      setTimeout(() => setErrorMsg(""), 4000);
    }
  };

  // Actions
  const handleUpdateProfile = async (formData: FormData) => {
    startTransition(async () => {
      const res = await updateProfileAction(formData);
      if (res?.error) triggerToast(false, res.error);
      else triggerToast(true, "Profil mis à jour avec succès !");
    });
  };

  const handleUpdateSecurity = async (formData: FormData) => {
    const newPass = formData.get("newPassword") as string;
    const confPass = formData.get("confirmPassword") as string;

    if (newPass !== confPass) {
      triggerToast(false, "Les mots de passe ne correspondent pas.");
      return;
    }

    startTransition(async () => {
      const res = await updateSecurityAction(formData);
      if (res?.error) triggerToast(false, res.error);
      else {
        triggerToast(true, "Mot de passe modifié avec succès !");
        (document.getElementById("security-form") as HTMLFormElement)?.reset();
      }
    });
  };

  const handleAddUser = async (formData: FormData) => {
    startTransition(async () => {
      const res = await addTeamUserAction(formData);
      if (res?.error) triggerToast(false, res.error);
      else {
        triggerToast(true, "Membre d'équipe ajouté !");
        setShowAddUser(false);
        // Refresh local user list approximation
        const newEmail = formData.get("email") as string;
        const newName = formData.get("name") as string;
        const newRole = formData.get("role") as string;
        setUsers(prev => [
          ...prev, 
          { id: Math.random().toString(), name: newName, email: newEmail, status: "ACTIVE", role: { name: newRole } }
        ]);
      }
    });
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) return;

    startTransition(async () => {
      const res = await deleteTeamUserAction(userId);
      if (res?.error) triggerToast(false, res.error);
      else {
        triggerToast(true, "Utilisateur supprimé !");
        setUsers(prev => prev.filter(u => u.id !== userId));
      }
    });
  };

  const handleCreateApiKey = async (formData: FormData) => {
    startTransition(async () => {
      const res = await createApiKeyAction(formData);
      if (res?.error) triggerToast(false, res.error);
      else {
        triggerToast(true, "Clé API générée !");
        setNewKey(res.key || null);
        setShowAddKey(false);
        setApiKeys(prev => [
          ...prev,
          { id: Math.random().toString(), name: formData.get("name") as string, key: res.key || "", createdAt: new Date() }
        ]);
      }
    });
  };

  const handleRevokeApiKey = async (keyId: string) => {
    if (!confirm("Voulez-vous vraiment révoquer cette clé API ? Les intégrations l'utilisant cesseront de fonctionner.")) return;

    startTransition(async () => {
      const res = await revokeApiKeyAction(keyId);
      if (res?.error) triggerToast(false, res.error);
      else {
        triggerToast(true, "Clé API révoquée avec succès.");
        setApiKeys(prev => prev.filter(k => k.id !== keyId));
      }
    });
  };

  const handleSaveNotifications = async (updated: typeof notifs) => {
    setNotifs(updated);
    startTransition(async () => {
      const res = await saveSettingAction("NOTIFICATIONS", "notifications_config", JSON.stringify(updated));
      if (res?.error) triggerToast(false, res.error);
      else triggerToast(true, "Préférences de notification enregistrées.");
    });
  };

  const handleSelectPlan = async (plan: string) => {
    setActivePlan(plan);
    startTransition(async () => {
      const res = await saveSettingAction("GENERAL", "billing_config", JSON.stringify({ plan }));
      if (res?.error) triggerToast(false, res.error);
      else triggerToast(true, `Abonnement mis à jour vers le plan ${plan.toUpperCase()} !`);
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20 font-poppins relative">
      
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {(successMsg || errorMsg) && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-6 right-6 z-toast flex items-center gap-3 px-5 py-4 rounded-2xl shadow-elevation-4 border backdrop-blur-md ${
              successMsg 
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600" 
                : "bg-red-500/10 border-red-500/20 text-red-500"
            }`}
          >
            <div className={`w-2.5 h-2.5 rounded-full ${successMsg ? "bg-emerald-500" : "bg-red-500"}`} />
            <span className="text-sm font-semibold">{successMsg || errorMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Paramètres</h1>
        <p className="text-slate-500 mt-1 font-medium">Gérez votre profil d'équipe, votre clé d'API et l'infrastructure SaaS.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Navigation Sidebar */}
        <div className="w-full md:w-64 shrink-0 glass-panel p-2 shadow-elevation-1">
          <nav className="flex flex-col space-y-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setNewKey(null);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all relative ${
                    isActive 
                      ? "text-admin-accent bg-admin-accent/10" 
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="settingsTab"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-admin-accent rounded-r-full"
                    />
                  )}
                  <tab.icon className={`w-5 h-5 ${isActive ? "text-admin-accent" : "text-slate-400"}`} />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0 w-full">
          <AnimatePresence mode="wait">
            
            {/* ═══════ 1. PROFILE TAB ═══════ */}
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-panel overflow-hidden shadow-elevation-1"
              >
                <div className="p-6 border-b border-slate-200/60">
                  <h2 className="text-xl font-bold text-slate-800">Informations Personnelles</h2>
                  <p className="text-sm text-slate-500 mt-1">Mettez à jour vos informations publiques.</p>
                </div>
                
                <form action={handleUpdateProfile}>
                  <div className="p-6 space-y-6 bg-white/50">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-admin-accent to-blue-400 p-[2px] shadow-sm">
                        <div className="w-full h-full bg-white rounded-full flex items-center justify-center border-2 border-white">
                          <span className="font-bold text-admin-accent text-xl">{currentUser.name.slice(0,2).toUpperCase()}</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">{currentUser.name}</h4>
                        <p className="text-xs text-slate-400 font-semibold">{currentUser.roleName}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Nom complet</label>
                        <input 
                          type="text" 
                          name="name"
                          defaultValue={currentUser.name}
                          required
                          className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-admin-accent/20 focus:border-admin-accent shadow-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Email (Non modifiable)</label>
                        <input 
                          type="email" 
                          defaultValue={currentUser.email}
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-400 cursor-not-allowed"
                          disabled
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-slate-50/50 border-t border-slate-200/60 flex items-center justify-between">
                    <p className="text-xs text-slate-500 font-medium">Les changements s'appliqueront immédiatement.</p>
                    <button 
                      type="submit"
                      disabled={isPending}
                      className="btn-primary flex items-center gap-2"
                      style={{ padding: '0.6rem 1.2rem', borderRadius: '12px' }}
                    >
                      {isPending ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <><Save className="w-4 h-4" /> Enregistrer</>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* ═══════ 2. SECURITY TAB ═══════ */}
            {activeTab === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-panel overflow-hidden shadow-elevation-1"
              >
                <div className="p-6 border-b border-slate-200/60">
                  <h2 className="text-xl font-bold text-slate-800">Sécurité & Accès</h2>
                  <p className="text-sm text-slate-500 mt-1">Modifiez le mot de passe de votre compte administrateur.</p>
                </div>
                
                <form id="security-form" action={handleUpdateSecurity}>
                  <div className="p-6 space-y-6 bg-white/50">
                    <div className="space-y-4 max-w-lg">
                      
                      {/* Current Pass */}
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Mot de passe actuel</label>
                        <div className="relative">
                          <input 
                            type={showPass.cur ? "text" : "password"} 
                            name="currentPassword"
                            required
                            className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-admin-accent/20 focus:border-admin-accent shadow-sm"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPass(p => ({ ...p, cur: !p.cur }))}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                          >
                            {showPass.cur ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                          </button>
                        </div>
                      </div>

                      {/* New Pass */}
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Nouveau mot de passe</label>
                        <div className="relative">
                          <input 
                            type={showPass.new ? "text" : "password"} 
                            name="newPassword"
                            required
                            className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-admin-accent/20 focus:border-admin-accent shadow-sm"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPass(p => ({ ...p, new: !p.new }))}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                          >
                            {showPass.new ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                          </button>
                        </div>
                      </div>

                      {/* Confirm New Pass */}
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Confirmer le nouveau mot de passe</label>
                        <div className="relative">
                          <input 
                            type={showPass.conf ? "text" : "password"} 
                            name="confirmPassword"
                            required
                            className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-admin-accent/20 focus:border-admin-accent shadow-sm"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPass(p => ({ ...p, conf: !p.conf }))}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                          >
                            {showPass.conf ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>

                  <div className="p-6 bg-slate-50/50 border-t border-slate-200/60 flex items-center justify-between">
                    <p className="text-xs text-slate-500 font-medium">Recommandé : au moins 8 caractères avec chiffres et symboles.</p>
                    <button 
                      type="submit"
                      disabled={isPending}
                      className="btn-primary flex items-center gap-2"
                      style={{ padding: '0.6rem 1.2rem', borderRadius: '12px' }}
                    >
                      {isPending ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <><Lock className="w-4 h-4" /> Mettre à jour</>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* ═══════ 3. TEAM TAB ═══════ */}
            {activeTab === "team" && (
              <motion.div
                key="team"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="glass-panel overflow-hidden shadow-elevation-1">
                  <div className="p-6 border-b border-slate-200/60 flex justify-between items-center">
                    <div>
                      <h2 className="text-xl font-bold text-slate-800">Équipe & Utilisateurs</h2>
                      <p className="text-sm text-slate-500 mt-1">Gérez les comptes d'accès à l'administration.</p>
                    </div>
                    {currentUser.roleName === "SUPER_ADMIN" && (
                      <button 
                        onClick={() => setShowAddUser(!showAddUser)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-admin-accent hover:bg-admin-accent-hover text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
                      >
                        <UserPlus className="w-4 h-4" />
                        Nouveau membre
                      </button>
                    )}
                  </div>

                  {/* Add User Expandable Drawer */}
                  <AnimatePresence>
                    {showAddUser && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden border-b border-slate-200 bg-slate-50/50"
                      >
                        <form action={handleAddUser} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Nom complet</label>
                            <input type="text" name="name" required className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-admin-accent" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Adresse Email</label>
                            <input type="email" name="email" required className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-admin-accent" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Mot de passe temporaire</label>
                            <input type="password" name="password" required className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-admin-accent" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Rôle d'accès</label>
                            <select name="role" required className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-admin-accent">
                              <option value="MANAGER">MANAGER (Editer Leads)</option>
                              <option value="ADMIN">ADMIN (Editer Paramètres)</option>
                              <option value="VIEWER">VIEWER (Lecture Seule)</option>
                              <option value="SUPER_ADMIN">SUPER_ADMIN (Accès Total)</option>
                            </select>
                          </div>
                          <div className="md:col-span-2 pt-2 flex gap-3">
                            <button type="submit" disabled={isPending} className="px-4 py-2 bg-admin-accent text-white rounded-lg text-sm font-semibold hover:bg-admin-accent-hover shadow-sm flex items-center gap-1.5">
                              {isPending ? <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Créer le compte"}
                            </button>
                            <button type="button" onClick={() => setShowAddUser(false)} className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-50">
                              Annuler
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Users Grid */}
                  <div className="p-6 bg-white/40 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {users.map(u => (
                      <div key={u.id} className="p-4 border border-slate-200/60 rounded-xl bg-white flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border">
                            {u.name.slice(0,2).toUpperCase()}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                              {u.name}
                              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200/50">
                                {u.role.name}
                              </span>
                            </h4>
                            <p className="text-xs text-slate-400 mt-0.5 font-medium">{u.email}</p>
                          </div>
                        </div>

                        {currentUser.roleName === "SUPER_ADMIN" && u.email !== currentUser.email && (
                          <button 
                            onClick={() => handleDeleteUser(u.id)}
                            disabled={isPending}
                            className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                            title="Supprimer l'accès"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-slate-50/50 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-slate-400">
                    <Info className="w-4 h-4 text-slate-400" />
                    <span>Seul un Super Administrateur peut révoquer les accès ou ajouter des membres.</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ═══════ 4. NOTIFICATIONS TAB ═══════ */}
            {activeTab === "notifications" && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-panel overflow-hidden shadow-elevation-1"
              >
                <div className="p-6 border-b border-slate-200/60">
                  <h2 className="text-xl font-bold text-slate-800">Canaux de Notification</h2>
                  <p className="text-sm text-slate-500 mt-1">Configurez les alertes reçues par l'équipe.</p>
                </div>
                
                <div className="p-6 bg-white/50 space-y-6">
                  <div className="space-y-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={notifs.leads}
                        onChange={(e) => handleSaveNotifications({ ...notifs, leads: e.target.checked })}
                        className="w-4.5 h-4.5 text-admin-accent rounded-lg border-slate-200 focus:ring-0 mt-0.5"
                      />
                      <div>
                        <span className="text-sm font-bold text-slate-800">Alertes de Nouveaux Prospects</span>
                        <p className="text-xs text-slate-400 font-medium mt-0.5">Recevoir un e-mail instantané dès qu'un client remplit le formulaire public.</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={notifs.security}
                        onChange={(e) => handleSaveNotifications({ ...notifs, security: e.target.checked })}
                        className="w-4.5 h-4.5 text-admin-accent rounded-lg border-slate-200 focus:ring-0 mt-0.5"
                      />
                      <div>
                        <span className="text-sm font-bold text-slate-800">Alertes de Sécurité</span>
                        <p className="text-xs text-slate-400 font-medium mt-0.5">Notifications en cas d'activité inhabituelle ou de changement de privilèges d'accès.</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={notifs.weekly}
                        onChange={(e) => handleSaveNotifications({ ...notifs, weekly: e.target.checked })}
                        className="w-4.5 h-4.5 text-admin-accent rounded-lg border-slate-200 focus:ring-0 mt-0.5"
                      />
                      <div>
                        <span className="text-sm font-bold text-slate-800">Rapports Hebdomadaires</span>
                        <p className="text-xs text-slate-400 font-medium mt-0.5">Résumé analytique des diagnostics et statistiques de conversion chaque lundi matin.</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="p-4 bg-slate-50/50 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-500/5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Les préférences de notification sont sauvegardées automatiquement.</span>
                </div>
              </motion.div>
            )}

            {/* ═══════ 5. API KEYS TAB ═══════ */}
            {activeTab === "api" && (
              <motion.div
                key="api"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                
                {/* Generated Key Panel */}
                <AnimatePresence>
                  {newKey && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="p-6 border border-emerald-500/20 bg-emerald-500/5 rounded-2xl flex flex-col gap-3.5 shadow-sm"
                    >
                      <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                        <Sparkles className="w-5 h-5" />
                        Clé API générée avec succès !
                      </div>
                      <p className="text-xs text-slate-500 font-medium">
                        Copiez cette clé maintenant. Pour des raisons de sécurité, **elle ne sera plus affichée** après avoir quitté ou rafraîchi la page.
                      </p>
                      <div className="flex items-center gap-2 max-w-xl">
                        <input 
                          type="text" 
                          readOnly 
                          value={newKey} 
                          className="flex-1 font-mono text-sm px-4 py-2.5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800"
                        />
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(newKey);
                            triggerToast(true, "Clé copiée !");
                          }}
                          className="px-4 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 border border-slate-800 text-sm font-semibold flex items-center gap-1.5"
                        >
                          <Copy className="w-4 h-4" />
                          Copier
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="glass-panel overflow-hidden shadow-elevation-1">
                  <div className="p-6 border-b border-slate-200/60 flex justify-between items-center">
                    <div>
                      <h2 className="text-xl font-bold text-slate-800">Clés API d'Intégration</h2>
                      <p className="text-sm text-slate-500 mt-1">Connectez Quali-Expert à vos outils tiers (CRM, Zapier).</p>
                    </div>
                    <button 
                      onClick={() => {
                        setShowAddKey(!showAddKey);
                        setNewKey(null);
                      }}
                      className="flex items-center gap-1.5 px-4 py-2 bg-admin-accent hover:bg-admin-accent-hover text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                      Créer une clé
                    </button>
                  </div>

                  {/* Add Key Form */}
                  <AnimatePresence>
                    {showAddKey && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden border-b border-slate-200 bg-slate-50/50"
                      >
                        <form action={handleCreateApiKey} className="p-6 space-y-4 max-w-md">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Nom de la clé</label>
                            <input 
                              type="text" 
                              name="name" 
                              required 
                              placeholder="ex: Zapier Leads Sync"
                              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-admin-accent" 
                            />
                          </div>
                          <div className="flex gap-3">
                            <button type="submit" disabled={isPending} className="px-4 py-2 bg-admin-accent text-white rounded-lg text-sm font-semibold hover:bg-admin-accent-hover shadow-sm flex items-center gap-1.5">
                              {isPending ? <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Générer la clé"}
                            </button>
                            <button type="button" onClick={() => setShowAddKey(false)} className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-50">
                              Annuler
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Keys list */}
                  <div className="p-6 bg-white/40 space-y-4">
                    {apiKeys.length === 0 ? (
                      <div className="text-center py-8 text-slate-400 font-medium text-sm">
                        Aucune clé API active. Générez-en une pour intégrer vos services tiers.
                      </div>
                    ) : (
                      apiKeys.map(k => (
                        <div key={k.id} className="p-4 border border-slate-200/60 rounded-xl bg-white flex items-center justify-between shadow-sm">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-50 border flex items-center justify-center text-slate-500">
                              <Key className="w-5 h-5 text-slate-400" />
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-slate-800">{k.name}</h4>
                              <p className="text-xs text-slate-400 mt-1 font-mono">
                                qe_live_••••••••••••••••{k.key?.slice(-4) || "xxxx"}
                              </p>
                            </div>
                          </div>
                          <button 
                            onClick={() => handleRevokeApiKey(k.id)}
                            disabled={isPending}
                            className="px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg border border-red-200/30 transition-colors"
                          >
                            Révoquer
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ═══════ 6. BILLING TAB ═══════ */}
            {activeTab === "billing" && (
              <motion.div
                key="billing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="glass-panel overflow-hidden shadow-elevation-1">
                  <div className="p-6 border-b border-slate-200/60">
                    <h2 className="text-xl font-bold text-slate-800">Plan d'Abonnement SaaS</h2>
                    <p className="text-sm text-slate-500 mt-1">Sélectionnez la puissance d'analyse requise pour votre entreprise.</p>
                  </div>
                  
                  {/* Pricing Cards */}
                  <div className="p-6 bg-white/40 grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Free Plan */}
                    <div 
                      onClick={() => handleSelectPlan("standard")}
                      className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col relative ${
                        activePlan === "standard" 
                          ? "bg-slate-900 text-white border-slate-900 shadow-glow-blue/10 scale-[1.02]" 
                          : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {activePlan === "standard" && (
                        <span className="absolute -top-3 left-6 text-[10px] font-extrabold uppercase bg-blue-600 text-white px-2.5 py-1 rounded-full border border-blue-500 shadow-sm">
                          Plan Actuel
                        </span>
                      )}
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Standard</span>
                      <h3 className="text-3xl font-extrabold mt-3">Gratuit</h3>
                      <p className="text-xs text-slate-400 mt-1 font-medium">Essai, développement & test local</p>
                      
                      <ul className="mt-6 space-y-3 flex-1 text-xs font-semibold">
                        <li className="flex items-center gap-2">✔ SQLite local intégré</li>
                        <li className="flex items-center gap-2">✔ Export Excel standard</li>
                        <li className="flex items-center gap-2">✔ Max 100 leads</li>
                      </ul>
                    </div>

                    {/* Pro Plan */}
                    <div 
                      onClick={() => handleSelectPlan("professionnel")}
                      className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col relative ${
                        activePlan === "professionnel" 
                          ? "bg-slate-900 text-white border-slate-900 shadow-glow-blue/10 scale-[1.02]" 
                          : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {activePlan === "professionnel" && (
                        <span className="absolute -top-3 left-6 text-[10px] font-extrabold uppercase bg-blue-600 text-white px-2.5 py-1 rounded-full border border-blue-500 shadow-sm">
                          Plan Actuel
                        </span>
                      )}
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Professionnel</span>
                      <h3 className="text-3xl font-extrabold mt-3">49 DH <span className="text-sm font-medium text-slate-400">/mois</span></h3>
                      <p className="text-xs text-slate-400 mt-1 font-medium font-inter">Audit de normes & CRM avancé</p>
                      
                      <ul className="mt-6 space-y-3 flex-1 text-xs font-semibold">
                        <li className="flex items-center gap-2">✔ Base PostgreSQL cloud</li>
                        <li className="flex items-center gap-2">✔ Exports Excel & PDF</li>
                        <li className="flex items-center gap-2">✔ Clés API d'intégration</li>
                        <li className="flex items-center gap-2">✔ Rapports par email</li>
                      </ul>
                    </div>

                    {/* Enterprise Plan */}
                    <div 
                      onClick={() => handleSelectPlan("entreprise")}
                      className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col relative ${
                        activePlan === "entreprise" 
                          ? "bg-slate-900 text-white border-slate-900 shadow-glow-blue/10 scale-[1.02]" 
                          : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {activePlan === "entreprise" && (
                        <span className="absolute -top-3 left-6 text-[10px] font-extrabold uppercase bg-blue-600 text-white px-2.5 py-1 rounded-full border border-blue-500 shadow-sm">
                          Plan Actuel
                        </span>
                      )}
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Entreprise</span>
                      <h3 className="text-3xl font-extrabold mt-3">199 DH <span className="text-sm font-medium text-slate-400">/mois</span></h3>
                      <p className="text-xs text-slate-400 mt-1 font-medium">Personnalisation SaaS totale</p>
                      
                      <ul className="mt-6 space-y-3 flex-1 text-xs font-semibold">
                        <li className="flex items-center gap-2">✔ Base dédiée cloud</li>
                        <li className="flex items-center gap-2">✔ SMS & WhatsApp direct</li>
                        <li className="flex items-center gap-2">✔ Multi-utilisateurs illimités</li>
                        <li className="flex items-center gap-2">✔ Support dédié H24</li>
                      </ul>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
