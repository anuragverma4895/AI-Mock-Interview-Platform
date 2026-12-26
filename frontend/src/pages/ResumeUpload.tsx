import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeAPI } from '../services/api';

type Step = 'upload' | 'selectRole' | 'analyzing' | 'results' | 'startInterview';
type JobRole = 'frontend' | 'backend' | 'fullstack' | 'mern' | 'mevn' | 'mobile' | 'dse' | 'da' | 'ds' | 'devops' | 'qa';



interface AnalysisResult {
  suitabilityScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendations: string[];
}

export default function ResumeUpload() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [uploadedResumeId, setUploadedResumeId] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<JobRole | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const jobRoles: { id: JobRole; label: string; description: string }[] = [
    { id: 'frontend', label: 'Frontend Developer', description: 'React, Vue, Angular' },
    { id: 'backend', label: 'Backend Developer', description: 'Node, Python, Java' },
    { id: 'fullstack', label: 'Full Stack Developer', description: 'Frontend + Backend' },
    { id: 'mern', label: 'MERN Stack', description: 'MongoDB, Express, React, Node' },
    { id: 'mevn', label: 'MEVN Stack', description: 'MongoDB, Express, Vue, Node' },
    { id: 'mobile', label: 'Mobile Developer', description: 'React Native, Flutter' },
    { id: 'dse', label: 'Data Science Engineer', description: 'Python, ML, Analytics' },
    { id: 'da', label: 'Data Analyst', description: 'SQL, Analytics, BI Tools' },
    { id: 'ds', label: 'DevOps/SRE', description: 'Docker, K8s, Cloud' },
    { id: 'devops', label: 'Cloud Engineer', description: 'AWS, Azure, GCP' },
    { id: 'qa', label: 'QA Engineer', description: 'Testing, Automation' },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('resume', file);

      const response = await resumeAPI.upload(formData);
      setUploadedResumeId(response.data.resume.id);
      setStep('selectRole');
      setFile(null);
    } catch (error) {
      setMessage((error as any).response?.data?.message || 'Error uploading resume');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedRole || !uploadedResumeId) return;
    setLoading(true);
    setMessage('');
    setStep('analyzing');

    try {
      const response = await resumeAPI.analyze(uploadedResumeId, selectedRole);
      setAnalysisResult(response.data.analysis);
      setStep('results');
    } catch (error) {
      setMessage((error as any).response?.data?.message || 'Error analyzing resume');
      setStep('selectRole');
    } finally {
      setLoading(false);
    }
  };

  const handleStartWithResume = () => {
    navigate('/interview', { state: { resumeId: uploadedResumeId, jobRole: selectedRole } });
  };

  const handleStartWithoutResume = () => {
    navigate('/interview', { state: { jobRole: selectedRole } });
  };

  return (
    <div className="min-h-screen bg-gray-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <nav className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <div className="flex justify-between items-center h-16 gap-2">
            <h1 className="text-base sm:text-xl font-bold truncate">PrepVerse - Resume Analysis</h1>
            <button
              onClick={() => navigate('/')}
              className="text-xs sm:text-sm font-medium text-gray-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <span className="hidden sm:inline">Back to Dashboard</span>
              <span className="sm:hidden">Dashboard</span>
            </button>
          </div>
        </div>
      </nav>

      <div className={`w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 ${step === "selectRole" ? "max-w-6xl" : "max-w-3xl"}`}>
        <div className="bg-white dark:bg-slate-900 p-4 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg">

          {step === 'upload' && (
            <>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Upload Your Resume</h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 mb-6">
                Upload your resume (PDF or DOCX) to analyze it for specific job roles.
              </p>

              <div className="mb-6">
                <label htmlFor="resume-file" className="block text-gray-700 dark:text-slate-200 text-sm font-bold mb-2">
                  Select Resume File
                </label>
                <input
                  id="resume-file"
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleFileChange}
                  className="w-full border border-gray-300 dark:border-slate-700 rounded-lg p-2 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-blue-50 file:text-blue-700 dark:file:bg-slate-800 dark:file:text-blue-300"
                />
                <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 mt-1">Accepted formats: PDF, DOCX (Max 5MB)</p>
              </div>

              {file && (
                <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-950/50 rounded-lg">
                  <p className="text-blue-700 dark:text-blue-300 text-sm break-all">Selected: {file.name}</p>
                </div>
              )}

              {message && (
                <div className="mb-4 p-3 rounded bg-red-100 text-red-700">
                  {message}
                </div>
              )}

              <button
                onClick={handleUpload}
                disabled={!file || loading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Uploading...' : 'Upload Resume'}
              </button>
            </>
          )}

          {step === 'selectRole' && (
            <>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Select Role for Analysis</h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 mb-6">
                Choose the job role you want to analyze your resume for.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6">
                {jobRoles.map((role) => (
                  <button
                    type="button"
                    key={role.id}
                    aria-pressed={selectedRole === role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`w-full h-full text-left p-4 border-2 rounded-xl cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      selectedRole === role.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50'
                        : 'border-gray-300 dark:border-slate-700 hover:border-gray-400'
                    }`}
                  >
                    <h3 className="font-semibold">{role.label}</h3>
                    <p className="text-sm text-gray-600 dark:text-slate-400">{role.description}</p>
                  </button>
                ))}
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!selectedRole || loading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Analyze Resume'}
              </button>
            </>
          )}

          {step === 'analyzing' && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Analyzing your resume...</p>
            </div>
          )}

          {step === 'results' && analysisResult && (
            <>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Resume Analysis Results</h2>

              <div className="mb-6 p-4 bg-gray-50 dark:bg-slate-800/60 rounded-lg">
                <div className="text-center mb-4">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full text-white text-2xl font-bold ${
                    analysisResult.suitabilityScore >= 80 ? 'bg-green-500' :
                    analysisResult.suitabilityScore >= 60 ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}>
                    {analysisResult.suitabilityScore}%
                  </div>
                  <p className="mt-2 text-lg font-semibold">
                    Suitability for {jobRoles.find(r => r.id === selectedRole)?.label}
                  </p>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium mb-2">Matched Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysisResult.matchedSkills.map((skill, index) => (
                      <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {analysisResult.missingSkills.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-medium mb-2">Missing Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.missingSkills.map((skill, index) => (
                        <span key={index} className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {analysisResult.recommendations.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Recommendations:</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                      {analysisResult.recommendations.map((rec, index) => (
                        <li key={index}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Start Your Mock Interview</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <button
                    onClick={handleStartWithResume}
                    className="bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 font-medium"
                  >
                    With Resume
                  </button>
                  <button
                    onClick={handleStartWithoutResume}
                    className="bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 font-medium"
                  >
                    Without Resume
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}