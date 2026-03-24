import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  User, 
  Sword, 
  Target, 
  Trophy,
  Calendar,
  Settings,
  Bell,
  AlertTriangle,
  Zap,
  Shield,
  Eye
} from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import { useTasks } from '@/hooks/useTasks';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface SystemWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SystemWindow = ({ isOpen, onClose }: SystemWindowProps) => {
  const { profile } = useProfile();
  const { tasks } = useTasks();
  const [activeTab, setActiveTab] = useState('status');
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'quest', message: 'New Daily Quest Available', time: '2 min ago' },
    { id: 2, type: 'level', message: 'Level Up! You are now Level 12', time: '1 hour ago' },
    { id: 3, type: 'warning', message: 'Task overdue: "Complete workout routine"', time: '3 hours ago' },
  ]);

  // System stats calculation
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;
  const totalXP = tasks.filter(t => t.status === 'completed').reduce((sum, task) => sum + task.xp_reward, 0);
  
  const getRankTitle = (level: number) => {
    if (level >= 50) return 'Shadow Monarch';
    if (level >= 40) return 'S-Rank Hunter';
    if (level >= 30) return 'A-Rank Hunter';
    if (level >= 20) return 'B-Rank Hunter';
    if (level >= 10) return 'C-Rank Hunter';
    if (level >= 5) return 'D-Rank Hunter';
    return 'E-Rank Hunter';
  };

  const getLevelProgress = (level: number, totalXP: number) => {
    const xpForNext = level * 100;
    const xpForCurrent = (level - 1) * 100;
    const currentLevelXP = totalXP - xpForCurrent;
    const xpNeeded = xpForNext - xpForCurrent;
    return {
      percentage: Math.min(100, (currentLevelXP / xpNeeded) * 100),
      current: currentLevelXP,
      needed: xpNeeded
    };
  };

  const levelProgress = profile ? getLevelProgress(profile.level, profile.total_xp) : { percentage: 0, current: 0, needed: 100 };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="relative w-full max-w-4xl h-[80vh] mx-4 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 border-2 border-cyan-400 rounded-lg shadow-2xl shadow-cyan-500/50 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* System Header */}
          <div className="bg-black/50 border-b border-cyan-400 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <h1 className="font-mono text-xl font-bold text-cyan-400 tracking-wider">
                SYSTEM INTERFACE v2.0
              </h1>
              <Badge variant="secondary" className="bg-cyan-900/50 text-cyan-300 border-cyan-400">
                ACTIVE
              </Badge>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose}
              className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-900/30"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-cyan-400/50 bg-black/30">
            {[
              { id: 'status', label: 'Status', icon: User },
              { id: 'quests', label: 'Quests', icon: Target },
              { id: 'inventory', label: 'Inventory', icon: Trophy },
              { id: 'system', label: 'System', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 font-mono text-sm font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-cyan-900/30 text-cyan-300 border-b-2 border-cyan-400'
                      : 'text-cyan-600 hover:text-cyan-400 hover:bg-cyan-900/10'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-hidden p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'status' && (
                <motion.div
                  key="status"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full space-y-6"
                >
                  {/* Player Info */}
                  <Card className="bg-black/40 border-cyan-400/50">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 font-mono text-cyan-400">
                        <User className="h-5 w-5" />
                        PLAYER STATUS
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="font-mono text-sm text-cyan-600">NAME</p>
                          <p className="font-mono text-lg text-cyan-300">{profile?.username || 'Hunter'}</p>
                        </div>
                        <div>
                          <p className="font-mono text-sm text-cyan-600">RANK</p>
                          <p className="font-mono text-lg text-cyan-300">{getRankTitle(profile?.level || 1)}</p>
                        </div>
                        <div>
                          <p className="font-mono text-sm text-cyan-600">LEVEL</p>
                          <p className="font-mono text-2xl font-bold text-cyan-300">{profile?.level || 1}</p>
                        </div>
                        <div>
                          <p className="font-mono text-sm text-cyan-600">TOTAL XP</p>
                          <p className="font-mono text-lg text-cyan-300">{profile?.total_xp || 0} XP</p>
                        </div>
                      </div>
                      
                      {/* Level Progress */}
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="font-mono text-sm text-cyan-600">LEVEL PROGRESS</span>
                          <span className="font-mono text-sm text-cyan-300">
                            {levelProgress.current}/{levelProgress.needed} XP
                          </span>
                        </div>
                        <div className="w-full h-3 bg-black/50 rounded-full border border-cyan-400/30 overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${levelProgress.percentage}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-black/40 border-cyan-400/50">
                      <CardHeader className="pb-2">
                        <CardTitle className="font-mono text-cyan-400 text-sm">COMBAT STATS</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-mono text-sm text-cyan-600">STRENGTH</span>
                          <span className="font-mono text-sm text-cyan-300">LV.{Math.floor((profile?.strength_xp || 0) / 100) + 1}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-sm text-cyan-600">AGILITY</span>
                          <span className="font-mono text-sm text-cyan-300">LV.{Math.floor((profile?.discipline_xp || 0) / 100) + 1}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-sm text-cyan-600">INTELLIGENCE</span>
                          <span className="font-mono text-sm text-cyan-300">LV.{Math.floor((profile?.intelligence_xp || 0) / 100) + 1}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-sm text-cyan-600">VITALITY</span>
                          <span className="font-mono text-sm text-cyan-300">LV.{Math.floor((profile?.vitality_xp || 0) / 100) + 1}</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-black/40 border-cyan-400/50">
                      <CardHeader className="pb-2">
                        <CardTitle className="font-mono text-cyan-400 text-sm">MISSION STATUS</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-mono text-sm text-cyan-600">COMPLETED</span>
                          <span className="font-mono text-sm text-green-400">{completedTasks}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-sm text-cyan-600">PENDING</span>
                          <span className="font-mono text-sm text-yellow-400">{pendingTasks}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-sm text-cyan-600">TOTAL XP EARNED</span>
                          <span className="font-mono text-sm text-cyan-300">+{totalXP} XP</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-sm text-cyan-600">SUCCESS RATE</span>
                          <span className="font-mono text-sm text-cyan-300">
                            {tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0}%
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              )}

              {activeTab === 'quests' && (
                <motion.div
                  key="quests"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full"
                >
                  <Card className="bg-black/40 border-cyan-400/50 h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 font-mono text-cyan-400">
                        <Target className="h-5 w-5" />
                        ACTIVE QUESTS
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {tasks.length === 0 ? (
                        <div className="text-center py-12">
                          <Target className="h-16 w-16 mx-auto mb-4 text-cyan-600/50" />
                          <p className="font-mono text-cyan-600">NO ACTIVE QUESTS</p>
                          <p className="font-mono text-sm text-cyan-700 mt-2">
                            Create your first quest to begin your journey
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3 max-h-96 overflow-y-auto">
                          {tasks.map((task) => (
                            <div 
                              key={task.id}
                              className="p-3 bg-black/30 border border-cyan-400/30 rounded font-mono text-sm"
                            >
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <p className="text-cyan-300 font-bold">{task.title}</p>
                                  <p className="text-cyan-600 text-xs mt-1">{task.description}</p>
                                  <div className="flex gap-2 mt-2">
                                    <Badge 
                                      variant="secondary" 
                                      className="bg-cyan-900/50 text-cyan-300 text-xs"
                                    >
                                      {task.category}
                                    </Badge>
                                    <Badge 
                                      variant="secondary" 
                                      className={`${
                                        task.status === 'completed' ? 'bg-green-900/50 text-green-300' :
                                        task.status === 'in_progress' ? 'bg-blue-900/50 text-blue-300' :
                                        'bg-yellow-900/50 text-yellow-300'
                                      } text-xs`}
                                    >
                                      {task.status.replace('_', ' ').toUpperCase()}
                                    </Badge>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-cyan-400 font-bold">+{task.xp_reward} XP</p>
                                  <p className="text-cyan-700 text-xs">
                                    {new Date(task.created_at).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {activeTab === 'inventory' && (
                <motion.div
                  key="inventory"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full"
                >
                  <Card className="bg-black/40 border-cyan-400/50 h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 font-mono text-cyan-400">
                        <Trophy className="h-5 w-5" />
                        INVENTORY
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-12">
                        <Trophy className="h-16 w-16 mx-auto mb-4 text-cyan-600/50" />
                        <p className="font-mono text-cyan-600">INVENTORY SYSTEM</p>
                        <p className="font-mono text-sm text-cyan-700 mt-2">
                          Items and achievements will appear here
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {activeTab === 'system' && (
                <motion.div
                  key="system"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full space-y-6"
                >
                  {/* Notifications */}
                  <Card className="bg-black/40 border-cyan-400/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 font-mono text-cyan-400">
                        <Bell className="h-5 w-5" />
                        SYSTEM NOTIFICATIONS
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 max-h-48 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div 
                            key={notification.id}
                            className="p-3 bg-black/30 border border-cyan-400/30 rounded font-mono text-sm flex items-start gap-3"
                          >
                            {notification.type === 'quest' && <Target className="h-4 w-4 text-green-400 mt-0.5" />}
                            {notification.type === 'level' && <Zap className="h-4 w-4 text-yellow-400 mt-0.5" />}
                            {notification.type === 'warning' && <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5" />}
                            <div className="flex-1">
                              <p className="text-cyan-300">{notification.message}</p>
                              <p className="text-cyan-700 text-xs mt-1">{notification.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* System Info */}
                  <Card className="bg-black/40 border-cyan-400/50">
                    <CardHeader>
                      <CardTitle className="font-mono text-cyan-400 text-sm">SYSTEM INFORMATION</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-mono text-cyan-600">SYSTEM STATUS</p>
                          <p className="font-mono text-green-400">ONLINE</p>
                        </div>
                        <div>
                          <p className="font-mono text-cyan-600">CONNECTION</p>
                          <p className="font-mono text-cyan-300">STABLE</p>
                        </div>
                        <div>
                          <p className="font-mono text-cyan-600">UPTIME</p>
                          <p className="font-mono text-cyan-300">99.98%</p>
                        </div>
                        <div>
                          <p className="font-mono text-cyan-600">LAST SYNC</p>
                          <p className="font-mono text-cyan-300">Just now</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* System Footer */}
          <div className="bg-black/50 border-t border-cyan-400/50 p-3 flex items-center justify-between text-xs font-mono text-cyan-600">
            <div className="flex items-center gap-4">
              <span>SYSTEM TIME: {new Date().toLocaleTimeString()}</span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                OPERATIONAL
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-3 w-3" />
              <span>MONITORING ACTIVE</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};