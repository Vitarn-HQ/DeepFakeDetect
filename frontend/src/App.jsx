import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Upload, AlertTriangle, CheckCircle, Activity, Eye, Zap } from 'lucide-react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'

function App() {
  const [file, setFile] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const [stats, setStats] = useState(null)

  const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0]
    if (!selectedFile) return

    setFile(selectedFile)
    setAnalyzing(true)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('file', selectedFile)

      const response = await axios.post(`${API_URL}/analyze`, formData)
      setResult(response.data)
    } catch (error) {
      console.error('Analysis failed:', error)
    } finally {
      setAnalyzing(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/stats`)
      setStats(response.data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  React.useEffect(() => {
    fetchStats()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-cyan-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-cyan-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              DeepFakeDetect
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Activity className="w-4 h-4 text-green-400" />
            <span>AI-Powered Forensics</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
          >
            <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Eye className="w-5 h-5 text-cyan-400" />
                <span className="text-gray-400 text-sm">Analyses</span>
              </div>
              <p className="text-3xl font-bold text-cyan-400">{stats.total_analyses}</p>
            </div>
            <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <span className="text-gray-400 text-sm">DeepFakes Detected</span>
              </div>
              <p className="text-3xl font-bold text-red-400">{stats.deepfakes_detected}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-400 text-sm">Authentic</span>
              </div>
              <p className="text-3xl font-bold text-green-400">{stats.authentic_media}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Zap className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400 text-sm">Accuracy</span>
              </div>
              <p className="text-3xl font-bold text-purple-400">{stats.accuracy}%</p>
            </div>
          </motion.div>
        )}

        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-cyan-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-cyan-400">Media Analysis</h2>
          
          <div className="border-2 border-dashed border-cyan-500/30 rounded-xl p-12 text-center hover:border-cyan-500/60 transition-colors">
            <Upload className="w-16 h-16 mx-auto mb-4 text-cyan-400" />
            <p className="text-gray-400 mb-4">Upload video or audio file for deepfake detection</p>
            <input
              type="file"
              accept="video/*,audio/*"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="inline-block px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold cursor-pointer hover:opacity-90 transition-opacity"
            >
              Select File
            </label>
          </div>

          {analyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 text-center"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                <Activity className="w-5 h-5 text-cyan-400 animate-pulse" />
                <span className="text-cyan-400">Analyzing media with AI forensics...</span>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Results Section */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-gradient-to-br ${result.is_deepfake ? 'from-red-500/10 to-red-500/5 border-red-500/20' : 'from-green-500/10 to-green-500/5 border-green-500/20'} border rounded-2xl p-8`}
          >
            <div className="flex items-center gap-4 mb-6">
              {result.is_deepfake ? (
                <AlertTriangle className="w-8 h-8 text-red-400" />
              ) : (
                <CheckCircle className="w-8 h-8 text-green-400" />
              )}
              <h2 className={`text-2xl font-bold ${result.is_deepfake ? 'text-red-400' : 'text-green-400'}`}>
                {result.is_deepfake ? 'DeepFake Detected' : 'Authentic Media'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">Confidence Score</p>
                <p className="text-2xl font-bold text-white">{result.confidence}%</p>
              </div>
              <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">Manipulation Type</p>
                <p className="text-2xl font-bold text-white">{result.manipulation_type}</p>
              </div>
              <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">Processing Time</p>
                <p className="text-2xl font-bold text-white">{result.processing_time}s</p>
              </div>
            </div>

            <div className="mt-6 bg-[#0a0a0f]/50 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-2">Analysis Details</p>
              <p className="text-gray-300">{result.analysis_details}</p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  )
}

export default App
