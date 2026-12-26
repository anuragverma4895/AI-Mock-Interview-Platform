import { motion } from "framer-motion"
import { useState } from "react"
import { useAuthStore } from "../store/authStore"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Sidebar, SidebarItem } from "@/components/ui/sidebar"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useTheme } from "@/components/theme-provider"
import {
  User,
  Home,
  Play,
  Code2,
  FileText,
  TrendingUp,
  Settings as SettingsIcon,
  Bell,
  Moon,
  Lock,
  Globe,
  Trash2,
  ShieldAlert
} from "lucide-react"
import { ThemeToggle } from "@/components/ThemeToggle"
import { authAPI } from "../services/api"

export default function Settings() {
  const { user, setUser } = useAuthStore()
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const isDarkMode = theme === 'dark'

  const handleUpdateRole = async (newRole: string) => {
    if (!user) return
    setLoading(true)
    try {
      await authAPI.updateSettings({ role: newRole })
      setUser({ ...user, role: newRole })
      alert('Default role updated successfully!')
    } catch (error) {
      console.error('Update failed:', error)
      alert('Failed to update settings.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
      <div className="flex flex-col md:flex-row min-h-screen">
        {/* Sidebar */}
        <Sidebar>
          <SidebarItem icon={<Home />} onClick={() => navigate('/dashboard')}>
            Dashboard
          </SidebarItem>
          <SidebarItem icon={<Play />} onClick={() => navigate('/interview')}>
            Start Interview
          </SidebarItem>
          <SidebarItem icon={<Code2 />} onClick={() => navigate('/coding')}>
            Coding Practice
          </SidebarItem>
          <SidebarItem icon={<FileText />} onClick={() => navigate('/resume')}>
            Resume Analysis
          </SidebarItem>
          <SidebarItem icon={<TrendingUp />} onClick={() => navigate('/analytics')}>
            Analytics
          </SidebarItem>
          <SidebarItem icon={<User />} onClick={() => navigate('/profile')}>
            Profile
          </SidebarItem>
          <SidebarItem icon={<SettingsIcon />} isActive={true}>
            Settings
          </SidebarItem>
        </Sidebar>

        {/* Main Content */}
        <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Platform Settings</h1>
              <ThemeToggle className="hidden md:inline-flex" />
            </div>

            <div className="space-y-6">
              {/* Account Preferences */}
              <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-2xl">
                    <ShieldAlert className="h-5 w-5 text-indigo-500 shrink-0" />
                    Interview Role
                  </CardTitle>
                  <CardDescription>Select your primary goal on the platform.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <Button 
                        variant={user?.role === 'candidate' ? 'default' : 'outline'}
                        onClick={() => handleUpdateRole('candidate')}
                        disabled={loading}
                        className="h-auto min-h-14 py-3 px-4 whitespace-normal text-center"
                      >
                        Candidate (Looking for Jobs)
                      </Button>
                      <Button 
                        variant={user?.role === 'interviewer' ? 'default' : 'outline'}
                        onClick={() => handleUpdateRole('interviewer')}
                        disabled={loading}
                        className="h-auto min-h-14 py-3 px-4 whitespace-normal text-center"
                      >
                        Interviewer (Practicing Reviews)
                      </Button>
                   </div>
                </CardContent>
              </Card>

              {/* Appearance */}
              <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-2xl">
                    <Moon className="h-5 w-5 text-blue-500 shrink-0" />
                    Appearance
                  </CardTitle>
                  <CardDescription>Manage how the platform looks for you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <Label>Dark Mode</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Switch between light and dark themes.</p>
                    </div>
                    <Switch
                      checked={isDarkMode}
                      onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                      aria-label="Toggle dark mode"
                      className="shrink-0"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-2xl">
                    <Bell className="h-5 w-5 text-emerald-500 shrink-0" />
                    Notifications
                  </CardTitle>
                  <CardDescription>Configure your email and platform alerts.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <Label>Interview Reminders</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Receive alerts about upcoming mock interviews.</p>
                    </div>
                    <Switch defaultChecked className="shrink-0" />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <Label>Performance Reports</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Weekly summary of your session analytics.</p>
                    </div>
                    <Switch defaultChecked className="shrink-0" />
                  </div>
                </CardContent>
              </Card>

              {/* Security */}
              <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-2xl">
                    <Lock className="h-5 w-5 text-purple-500 shrink-0" />
                    Security
                  </CardTitle>
                  <CardDescription>Secure your account with advanced options.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start rounded-xl h-auto py-4 px-4 whitespace-normal text-left">
                    <Lock className="mr-3 h-5 w-5 shrink-0" />
                    <span>Change Account Password</span>
                  </Button>
                  <Button variant="outline" className="w-full justify-start rounded-xl h-auto py-4 px-4 whitespace-normal text-left">
                    <Globe className="mr-3 h-5 w-5 shrink-0" />
                    <span>Manage Active Login Sessions</span>
                  </Button>
                </CardContent>
              </Card>

              {/* Danger Zone */}
              <Card className="border-red-200 bg-red-50/20 dark:bg-red-950/10 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <Trash2 className="h-5 w-5" />
                    Danger Zone
                  </CardTitle>
                  <CardDescription>Permanent actions that cannot be undone.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="destructive" className="rounded-xl">
                    Deactivate Account
                  </Button>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
