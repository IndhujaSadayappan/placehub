'use client';

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MainLayout from '../components/MainLayout'
import { ChevronRight, Save, AlertCircle } from 'lucide-react'
import { experienceAPI } from '../services/api'

function ExperienceMetadataForm() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [autoSave, setAutoSave] = useState(true)

  const [formData, setFormData] = useState({
    companyName: '',
    roleAppliedFor: '',
    batch: new Date().getFullYear().toString(),
    package: '',
    placementSeason: 'on-campus',
    interviewYear: new Date().getFullYear().toString(),
    interviewMonth: (new Date().getMonth() + 1).toString().padStart(2, '0'),
    difficultyRating: '3',
    preparationTime: '',
    overallExperienceRating: '3',
    outcome: 'in-process',
  })

  const [companies] = useState([
    'Google',
    'Microsoft',
    'Amazon',
    'Meta',
    'Apple',
    'Goldman Sachs',
    'Morgan Stanley',
    'JP Morgan',
    'Flipkart',
    'Amazon',
  ])

  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false)

  // Auto-save draft
  useEffect(() => {
    if (!autoSave) return
    const timer = setTimeout(() => {
      saveDraft()
    }, 3000)
    return () => clearTimeout(timer)
  }, [formData, autoSave])

  // Load draft on mount
  useEffect(() => {
    loadDraft()
  }, [])

  const loadDraft = async () => {
    try {
      const response = await experienceAPI.getDraft()
      if (response.data.success && response.data.draft) {
        setFormData({
          ...formData,
          ...response.data.draft,
        })
      }
    } catch (err) {
      console.error('Failed to load draft:', err)
    }
  }

  const saveDraft = async () => {
    try {
      await experienceAPI.saveDraft(formData)
    } catch (err) {
      console.error('Failed to save draft:', err)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    // Validation
    if (!formData.companyName.trim()) {
      setError('Company name is required')
      setLoading(false)
      return
    }
    if (!formData.roleAppliedFor.trim()) {
      setError('Role is required')
      setLoading(false)
      return
    }
    if (!formData.batch) {
      setError('Batch year is required')
      setLoading(false)
      return
    }

    try {
      // Save metadata and move to next phase
      await saveDraft()
      setSuccess('Metadata saved! Proceeding to rounds...')
      setTimeout(() => {
        navigate('/share-experience/rounds')
      }, 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save metadata')
    } finally {
      setLoading(false)
    }
  }

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#472183] text-white flex items-center justify-center font-bold">
                1
              </div>
              <span className="font-semibold text-gray-800">Metadata</span>
            </div>
            <div className="h-1 flex-1 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-bold">
                2
              </div>
              <span className="text-gray-600">Rounds</span>
            </div>
            <div className="h-1 flex-1 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-bold">
                3
              </div>
              <span className="text-gray-600">Materials</span>
            </div>
          </div>
          <div className="w-1/3 h-1 bg-[#472183] rounded-full"></div>
        </div>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[#472183] mb-3">Phase 1: Experience Metadata</h1>
          <p className="text-gray-600 text-lg">
            Tell us about the company, position, and basic details of your placement experience.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg flex gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Success Alert */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
            <p className="text-green-700 font-semibold">{success}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Company Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Company Name <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={(e) => {
                  handleChange(e)
                  setShowCompanyDropdown(true)
                }}
                onFocus={() => setShowCompanyDropdown(true)}
                placeholder="Enter company name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#472183] focus:ring-2 focus:ring-[#472183] focus:ring-opacity-20"
              />
              {showCompanyDropdown && formData.companyName && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                  {companies
                    .filter((c) =>
                      c.toLowerCase().includes(formData.companyName.toLowerCase())
                    )
                    .map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, companyName: c }))
                          setShowCompanyDropdown(false)
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-gray-100 transition"
                      >
                        {c}
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Role Applied For */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Role Applied For <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="roleAppliedFor"
              value={formData.roleAppliedFor}
              onChange={handleChange}
              placeholder="e.g., Software Engineer, SDE Intern"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#472183] focus:ring-2 focus:ring-[#472183] focus:ring-opacity-20"
            />
          </div>

          {/* Batch (Graduation Year) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Batch (Graduation Year) <span className="text-red-600">*</span>
            </label>
            <select
              name="batch"
              value={formData.batch}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#472183] focus:ring-2 focus:ring-[#472183] focus:ring-opacity-20"
            >
              {[2024, 2025, 2026, 2027, 2028].map((year) => (
                <option key={year} value={year.toString()}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          {/* Package */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Package (LPA)
            </label>
            <input
              type="text"
              name="package"
              value={formData.package}
              onChange={handleChange}
              placeholder="e.g., 12.5, 15, 20"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#472183] focus:ring-2 focus:ring-[#472183] focus:ring-opacity-20"
            />
          </div>

          {/* Placement Season */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Placement Season
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="placementSeason"
                  value="on-campus"
                  checked={formData.placementSeason === 'on-campus'}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">On Campus</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="placementSeason"
                  value="off-campus"
                  checked={formData.placementSeason === 'off-campus'}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">Off Campus</span>
              </label>
            </div>
          </div>

          {/* Interview Date */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Interview Year
              </label>
              <select
                name="interviewYear"
                value={formData.interviewYear}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#472183] focus:ring-2 focus:ring-[#472183] focus:ring-opacity-20"
              >
                {[2023, 2024, 2025, 2026].map((year) => (
                  <option key={year} value={year.toString()}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Interview Month
              </label>
              <select
                name="interviewMonth"
                value={formData.interviewMonth}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#472183] focus:ring-2 focus:ring-[#472183] focus:ring-opacity-20"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                  <option key={month} value={month.toString().padStart(2, '0')}>
                    {new Date(2024, month - 1).toLocaleString('default', { month: 'long' })}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Difficulty Rating */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Difficulty Rating
            </label>
            <div className="flex gap-3">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, difficultyRating: rating.toString() }))}
                  className={`w-12 h-12 rounded-lg font-bold transition ${
                    formData.difficultyRating === rating.toString()
                      ? 'bg-[#472183] text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          </div>

          {/* Preparation Time */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Preparation Time (in weeks)
            </label>
            <input
              type="number"
              name="preparationTime"
              value={formData.preparationTime}
              onChange={handleChange}
              placeholder="e.g., 8, 12, 16"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#472183] focus:ring-2 focus:ring-[#472183] focus:ring-opacity-20"
            />
          </div>

          {/* Overall Experience Rating */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Overall Experience Rating
            </label>
            <div className="flex gap-3">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, overallExperienceRating: rating.toString() }))}
                  className={`w-12 h-12 rounded-lg font-bold transition ${
                    formData.overallExperienceRating === rating.toString()
                      ? 'bg-[#4B56D2] text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          </div>

          {/* Outcome */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Outcome <span className="text-red-600">*</span>
            </label>
            <select
              name="outcome"
              value={formData.outcome}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#472183] focus:ring-2 focus:ring-[#472183] focus:ring-opacity-20"
            >
              <option value="in-process">In Process</option>
              <option value="selected">Selected / Placed</option>
              <option value="not-selected">Not Selected / Rejected</option>
            </select>
          </div>

          {/* Auto-save Toggle */}
          <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
            <input
              type="checkbox"
              checked={autoSave}
              onChange={(e) => setAutoSave(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-blue-700 font-semibold">Auto-save draft enabled</span>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-6">
            <button
              type="button"
              onClick={saveDraft}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gray-200 text-gray-800 font-semibold hover:bg-gray-300 transition"
            >
              <Save size={20} />
              Save Draft
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#472183] text-white font-bold hover:bg-[#4B56D2] disabled:opacity-50 transition"
            >
              {loading ? 'Processing...' : (
                <>
                  Next: Add Rounds <ChevronRight size={20} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </MainLayout>
  )
}

export default ExperienceMetadataForm
