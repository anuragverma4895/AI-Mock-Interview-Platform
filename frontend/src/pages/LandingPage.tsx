import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Logo } from "@/components/Logo"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { useAuthStore } from "../store/authStore"
import {
  ArrowRight,
  Bot,
  Brain,
  Code,
  FileText,
  Menu,
  MessageSquare,
  PlayCircle,
  Users,
  TrendingUp,
  Shield,
  Upload,
  X
} from "lucide-react"

export default function LandingPage() {
  const navigate = useNavigate()
  const { token } = useAuthStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (token) {
      navigate('/dashboard')
    }
  }, [token, navigate])

  const features = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: "AI-Powered Interviews",
      description: "Experience realistic mock interviews with advanced AI that adapts to your responses and provides personalized feedback."
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Live Coding Challenges",
      description: "Practice coding interviews with our integrated code editor and real-time syntax highlighting."
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Resume Analysis",
      description: "Upload your resume and get AI-powered insights on how to improve it for better job prospects."
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Performance Analytics",
      description: "Track your progress with detailed analytics, identify weak areas, and see your improvement over time."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Multiple Interview Types",
      description: "Prepare for technical, behavioral, system design, and HR interviews with our comprehensive question bank."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Privacy First",
      description: "Your resume and interview history are linked to your account. Recordings can be published only when you choose."
    }
  ]

  const workflowSteps = [
    {
      icon: <Upload className="h-7 w-7" />,
      title: "Upload your resume",
      description: "Start with your resume or continue without one. The platform prepares questions around your profile and goals."
    },
    {
      icon: <MessageSquare className="h-7 w-7" />,
      title: "Practice realistic rounds",
      description: "Choose your role, interview type, and difficulty, then answer AI-generated questions in a focused session."
    },
    {
      icon: <TrendingUp className="h-7 w-7" />,
      title: "Review your feedback",
      description: "Get scores, improvement areas, transcripts, and analytics so your next attempt is sharper than the last."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-2">
            <motion.div
              className="flex items-center shrink-0"
              whileHover={{ scale: 1.05 }}
            >
              <Logo size="sm" className="sm:hidden" />
              <Logo className="hidden sm:flex" />
            </motion.div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors">
                Features
              </a>
              <a href="#workflow" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors">
                How It Works
              </a>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-3">
              <ThemeToggle />
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex md:h-10 md:px-4" onClick={() => navigate('/login')}>
                Sign In
              </Button>
              <Button size="sm" className="px-3 sm:px-4 md:h-10 text-xs sm:text-sm" onClick={() => navigate('/register')}>
                Get Started
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileMenuOpen(prev => !prev)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-slate-200/70 dark:border-slate-800/70 py-3 space-y-2">
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-2 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Features
              </a>
              <a
                href="#workflow"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-2 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                How It Works
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  navigate('/login')
                }}
                className="w-full text-left px-2 py-2 rounded-lg text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 sm:hidden"
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Badge variant="indigo" className="mb-4 sm:mb-6">
              PrepVerse Beta — Practice smarter
            </Badge>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
              <span className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 dark:from-white dark:via-blue-100 dark:to-indigo-100 bg-clip-text text-transparent">
                Master Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Interview Skills
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
              Practice with AI-generated questions and review detailed feedback after finishing an interview.
              Practice interview skills with realistic questions and structured feedback.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-md sm:max-w-none mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <Button
                size="xl"
                className="group w-full sm:w-auto"
                onClick={() => navigate('/register')}
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="xl"
                className="group w-full sm:w-auto"
                onClick={() => navigate('/demo')}
              >
                Watch Demo
                <PlayCircle className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Hero Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-10 sm:mt-16 relative"
          >
            <div className="relative mx-auto max-w-5xl">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-3xl rounded-3xl" />
              <div className="relative bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/20 dark:border-slate-700/50 p-4 sm:p-8 shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                  {/* Mock Interview Interface */}
                  <div className="min-w-0 space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                        <Bot className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">Interview AI</p>
                        <p className="text-sm text-slate-500">AI Interviewer</p>
                      </div>
                    </div>
                    <div className="bg-slate-100 dark:bg-slate-700 rounded-2xl p-4">
                      <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200">
                        "Can you explain the difference between let, const, and var in JavaScript?"
                      </p>
                    </div>
                  </div>

                  {/* Code Editor */}
                  <div className="min-w-0 bg-slate-900 rounded-2xl p-4 text-green-400 font-mono text-sm overflow-hidden">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-slate-400">solution.js</span>
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>
                    <pre className="text-xs overflow-x-auto pb-1">
{`// Explain scope differences
let x = 10; // Block scope
const y = 20; // Block scope, immutable
var z = 30; // Function scope

function example() {
  if (true) {
    let x = 100; // Only accessible here
    var z = 300; // Accessible throughout function
  }
  console.log(z); // 300
  // console.log(x); // ReferenceError
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Everything You Need to Succeed
            </h2>
            <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Comprehensive tools and AI-powered features to help you prepare for any interview scenario.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-large transition-all duration-300 hover:-translate-y-1 group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-14"
          >
            <Badge variant="indigo" className="mb-5">
              Built for repeated practice
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Practice, improve, repeat
            </h2>
            <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              A simple flow that takes you from setup to actionable feedback without checkout distractions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workflowSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <Card className="h-full border-slate-200/80 bg-white/80 shadow-soft backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
                  <CardContent className="p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/25">
                      {step.icon}
                    </div>
                    <div className="mb-3 text-sm font-semibold text-indigo-600 dark:text-indigo-300">
                      Step {index + 1}
                    </div>
                    <h3 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button
              size="lg"
              className="group"
              onClick={() => navigate(token ? '/interview' : '/register')}
            >
              <PlayCircle className="mr-2 h-5 w-5" />
              Start Practicing
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Ace Your Next Interview?
            </h2>
            <p className="text-base sm:text-xl text-indigo-100 mb-6 sm:mb-8">
              Start practicing and build a more consistent interview preparation routine.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md sm:max-w-none mx-auto">
              <Button
                size="xl"
                variant="secondary"
                className="bg-white text-indigo-600 hover:bg-slate-50 w-full sm:w-auto"
                onClick={() => navigate('/register')}
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="xl"
                variant="secondary"
                className="bg-white text-indigo-600 hover:bg-slate-50 w-full sm:w-auto"
                onClick={() => navigate('/demo')}
              >
                Watch Demo
                <PlayCircle className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="mb-4">
                <Logo />
              </div>
              <p className="text-slate-400">
                AI-assisted interview practice with question generation, feedback, and coding challenges.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#workflow" className="hover:text-white transition-colors">How It Works</a></li>
                <li><button onClick={() => navigate('/demo')} className="hover:text-white transition-colors">Demo</button></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2026 PrepVerse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
