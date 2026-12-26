import { motion } from "framer-motion"
import { useState, useEffect, useRef } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Play,
  RotateCcw,
  Code,
  Terminal,
  CheckCircle,
  XCircle,
  Zap,
  ArrowLeft,
  Loader2,
  Shuffle,
} from "lucide-react"
import Editor from "@monaco-editor/react"
import { codingAPI, CodingChallenge, CodingTestResult } from "../services/api"
import { runJavaScriptLocally } from "../lib/browserCodeRunner"

export default function LiveCodingEditor() {
  const navigate = useNavigate()
  const location = useLocation()
  const challengeId = location.state?.challengeId || null
  const languagePref = location.state?.language || null

  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isChangingChallenge, setIsChangingChallenge] = useState(false)
  const [language, setLanguage] = useState(languagePref || 'javascript')
  const [testResults, setTestResults] = useState<Array<{ passed: boolean; input: string; expected: string; actual: string }>>([])

  const [session, setSession] = useState<{ id: string; challenge: CodingChallenge; language: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const editorRef = useRef<any>(null)

  useEffect(() => {
    let cancelled = false
    const init = async () => {
      try {
        const res = await codingAPI.start(challengeId || undefined, languagePref || undefined)
        if (cancelled) return
        const data = res.data.codingSession
        setSession(data)
        setLanguage(data.language || languagePref || 'javascript')
        const codes = data.challenge.starterCodes || {};
        setCode(codes[languagePref || 'javascript'] || data.challenge.starterCode || '// Start coding here')
      } catch (err: any) {
        if (cancelled) return
        setError(err?.response?.data?.message || 'Failed to start coding session')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    init()
    return () => {
      cancelled = true
    }
  }, [challengeId, languagePref])

  const challenge = session?.challenge

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value
    setLanguage(newLang)
    setOutput('')
    setTestResults([])
    setError(null)
    const codes = challenge?.starterCodes || {}
    if (codes[newLang]) {
      setCode(codes[newLang])
    } else {
      setCode('// Start coding here')
    }
  }

  const nextRandomChallenge = async () => {
    if (isChangingChallenge || isRunning || isSubmitting || loading) return
    setIsChangingChallenge(true)
    setError(null)
    try {
      const res = await codingAPI.start(undefined, language)
      const data = res.data.codingSession
      setSession(data)
      const codes = data.challenge.starterCodes || {};
      setCode(codes[language] || data.challenge.starterCode || '// Start coding here')
      setOutput('✨ New Random Challenge Loaded!\n')
      setTestResults([])
    } catch (err: any) {
      setOutput(`Error: ${err?.response?.data?.message || 'Failed to load challenge'}\n`)
    } finally {
      setIsChangingChallenge(false)
    }
  }

  const runCode = async () => {
    if (!session || isRunning || isSubmitting || isChangingChallenge) return
    setIsRunning(true)
    setOutput('Running tests...\n')
    setError(null)

    try {
      let results: CodingTestResult[]
      let method: string
      if (language === 'javascript') {
        if (!challenge) throw new Error('No challenge loaded')
        results = await runJavaScriptLocally(code, challenge)
        method = 'Browser JavaScript runner (no AI key required)'
      } else {
        const res = await codingAPI.run(session.id, code, language)
        results = res.data.results
        method = 'Isolated compiler runner (no AI key required)'
      }
      const passedCount = results.filter(result => result.passed).length
      const totalCount = results.length

      let out = ''
      results.forEach((r, index) => {
        out += `Test ${index + 1}: ${r.passed ? 'PASS' : 'FAIL'}\n`
      })
      out += `\n${passedCount}/${totalCount} cases passed. ${method}.\n`
      setOutput(out)
      setTestResults(results)
    } catch (err: any) {
      setOutput(`Error: ${err?.response?.data?.message || err?.message || 'Unable to run code'}\n`)
      setTestResults([])
    } finally {
      setIsRunning(false)
    }
  }

  const handleSubmit = async () => {
    if (isSubmitting || isRunning || isChangingChallenge || !session) return
    setIsSubmitting(true)
    setError(null)
    try {
      let browserResults: CodingTestResult[] | undefined
      if (language === 'javascript') {
        if (!challenge) throw new Error('No challenge loaded')
        browserResults = await runJavaScriptLocally(code, challenge)
        setTestResults(browserResults)
      }
      await codingAPI.submit(session.id, code, language, browserResults)
      navigate(`/interview-result/${session.id}`)
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || 'Unable to submit coding challenge')
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetCode = () => {
    const codes = challenge?.starterCodes || {}
    setCode(codes[language] || challenge?.starterCode || '// Start coding here')
    setOutput('')
    setTestResults([])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 p-3 sm:p-4"
      >
        <div className="w-full max-w-[1840px] mx-auto flex flex-wrap justify-between items-center gap-3 px-1 sm:px-3">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0 flex-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => navigate('/coding')}
              className="flex items-center gap-1 shrink-0 px-2 sm:px-3"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </Button>
            <div className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Code className="h-5 w-5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent truncate">
                Coding Practice
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 truncate">
                {challenge?.title || 'Loading...'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto justify-end">
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={!session || loading || isSubmitting || isRunning || isChangingChallenge}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Solution'}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={nextRandomChallenge}
              disabled={loading || isChangingChallenge || isSubmitting || isRunning}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-none"
            >
              {isChangingChallenge ? <Loader2 className="h-4 w-4 animate-spin" /> : <Shuffle className="h-4 w-4" />}
              <span>{isChangingChallenge ? 'Loading...' : 'Next Random'}</span>
            </Button>
            <Badge variant="secondary" className="bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 shadow-sm">
              {challenge?.difficulty || '...'}
            </Badge>
          </div>
        </div>
      </motion.header>

      {error && (
        <div className="w-full max-w-[1840px] mx-auto px-3 sm:px-5 pt-4">
          <div role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 font-medium">
            {error}
          </div>
        </div>
      )}

      {loading ? (
        <div className="w-full max-w-[1840px] mx-auto p-5 flex items-center justify-center min-h-[calc(100vh-120px)]">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-indigo-500 mx-auto mb-4" />
            <p className="text-slate-600 dark:text-slate-300">Starting coding session...</p>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-[1840px] mx-auto px-3 sm:px-5 lg:px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.4fr)] 2xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.5fr)] gap-4 lg:gap-5 items-start">
          {/* Problem Statement */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-w-0 lg:col-start-1"
          >
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-2xl">
                  <Zap className="h-5 w-5 text-indigo-600 shrink-0" />
                  Problem Statement
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4 break-words">
                  {challenge?.description || 'No description available.'}
                </p>

                {challenge?.testCases && challenge.testCases.length > 0 && (
                  <div className="bg-slate-100 dark:bg-slate-800 p-3 sm:p-4 rounded-lg mb-4 overflow-x-auto">
                    <h4 className="font-semibold mb-2 text-slate-900 dark:text-slate-100 text-sm sm:text-base">Example:</h4>
                    <div className="font-mono text-xs sm:text-sm space-y-1 break-words">
                      <div><span className="text-blue-600">Input:</span> {challenge.testCases[0].input}</div>
                      <div><span className="text-green-600">Output:</span> {challenge.testCases[0].expectedOutput}</div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400 capitalize">{challenge?.difficulty}</div>
                    <div className="text-xs sm:text-sm text-blue-700 dark:text-blue-300">Difficulty</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 dark:bg-purple-950 rounded-lg">
                    <div className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{challenge?.testCases?.length || 0}</div>
                    <div className="text-xs sm:text-sm text-purple-700 dark:text-purple-300">Test Cases</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Code Editor (2nd on mobile for easy access, right column on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-3 space-y-4"
          >
            <Card className="overflow-hidden">
              <CardHeader className="p-4 sm:p-6 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-2xl">
                    <Code className="h-5 w-5 shrink-0" />
                    Code Editor
                  </CardTitle>
                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    <select
                      value={language}
                      onChange={handleLanguageChange}
                      disabled={isRunning || isSubmitting || isChangingChallenge}
                      className="flex-1 sm:flex-none text-sm rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
                    >
                      <option value="javascript">JavaScript</option>
                      <option value="python">Python</option>
                      <option value="java">Java</option>
                      <option value="cpp">C++</option>
                      <option value="c">C</option>
                    </select>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={resetCode}
                      disabled={isRunning || isSubmitting || isChangingChallenge}
                      className="flex items-center gap-1.5"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset
                    </Button>
                    <Button
                      size="sm"
                      onClick={runCode}
                      disabled={!session || isRunning || isSubmitting || isChangingChallenge}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      {isRunning ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                      {isRunning ? 'Running...' : 'Run Tests'}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <div className="px-4 pb-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {language === 'javascript'
                  ? 'JavaScript tests run locally in your browser. No Gemini or OpenAI key needed.'
                  : 'Runs through an isolated compiler service, not Gemini. Backend requires a working Judge0 endpoint.'}
              </div>
              <CardContent className="p-0">
                <div className="h-[340px] sm:h-[440px] lg:h-[min(64vh,720px)] lg:min-h-[420px] overflow-hidden">
                  <Editor
                    height="100%"
                    language={language}
                    value={code}
                    onChange={(value) => setCode(value || '')}
                    onMount={(editor) => {
                      editorRef.current = editor
                    }}
                    theme="vs-dark"
                    options={{
                      readOnly: isRunning || isSubmitting || isChangingChallenge,
                      minimap: { enabled: false },
                      fontSize: 14,
                      lineNumbers: 'on',
                      roundedSelection: false,
                      scrollBeyondLastLine: false,
                      automaticLayout: true,
                      tabSize: 2,
                      wordWrap: 'on'
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Output Console & Test Results */}
          <div className="min-w-0 lg:col-start-1 space-y-4">
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-2xl">
                  <Terminal className="h-5 w-5 shrink-0" />
                  Console Output
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
                <Textarea
                  value={output}
                  readOnly
                  className="h-32 font-mono text-xs sm:text-sm bg-slate-900 text-green-400 border-slate-700"
                  placeholder="JavaScript runs locally; Python, Java, C++ and C use a configured isolated compiler."
                />
              </CardContent>
            </Card>

            {testResults.length > 0 && (
              <Card>
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-2xl">
                    <Terminal className="h-5 w-5 shrink-0" />
                    {language === 'javascript' ? 'Browser Test Results' : 'Compiler Test Results'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
                  <div className="space-y-3">
                    {testResults.map((result, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${
                          result.passed
                            ? 'bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800'
                            : 'bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm sm:text-base">Test Case {index + 1}</span>
                          {result.passed ? (
                            <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600 shrink-0" />
                          )}
                        </div>
                        <div className="text-xs sm:text-sm space-y-1 break-words font-mono">
                          <div><span className="font-medium">Input:</span> {result.input}</div>
                          <div><span className="font-medium">Expected:</span> {result.expected}</div>
                          {!result.passed && (
                            <div><span className="font-medium">Actual:</span> {result.actual}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    )}
  </div>
  )
}
