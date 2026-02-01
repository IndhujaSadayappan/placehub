'use client';

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { profileAPI } from '../services/api'

function HomePage() {
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await profileAPI.get()
        if (response.data.success) {
          setProfile(response.data.profile)
        }
      } catch (error) {
        console.error('Failed to fetch profile:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userId')
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-300 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-primary">PlaceHub</h1>
            <p className="text-gray-600 text-sm">Welcome back!</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-2.5 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
              <div className="text-center mb-6">
                {profile?.profilePicture ? (
                  <img
                    src={profile.profilePicture || "/placeholder.svg"}
                    alt={profile.fullName}
                    className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-4 border-primary"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full mx-auto mb-4 bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold">
                    {profile?.fullName?.charAt(0) || 'U'}
                  </div>
                )}
                <h2 className="text-2xl font-bold text-gray-800">{profile?.fullName}</h2>
                <p className="text-accent font-semibold">{profile?.branch}</p>
                <p className="text-gray-600 text-sm">{profile?.rollNumber}</p>
              </div>

              <div className="space-y-3 border-t border-gray-200 pt-4">
                <div>
                  <p className="text-xs text-gray-600 font-semibold uppercase">Placement Status</p>
                  <p
                    className={`text-sm font-bold mt-1 ${
                      profile?.placementStatus === 'placed' ? 'text-green-600' : 'text-orange-600'
                    }`}
                  >
                    {profile?.placementStatus === 'placed' ? 'Placed' : 'Not Placed'}
                  </p>
                </div>

                {profile?.placementStatus === 'placed' && (
                  <>
                    <div>
                      <p className="text-xs text-gray-600 font-semibold uppercase">Company</p>
                      <p className="text-sm font-semibold mt-1">{profile?.company}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-semibold uppercase">Role</p>
                      <p className="text-sm font-semibold mt-1">{profile?.role}</p>
                    </div>
                  </>
                )}

                <div>
                  <p className="text-xs text-gray-600 font-semibold uppercase">Batch</p>
                  <p className="text-sm font-semibold mt-1">{profile?.batch}</p>
                </div>
              </div>

              <button className="w-full mt-6 px-4 py-2.5 rounded-lg bg-secondary text-white font-semibold hover:bg-opacity-90 transition">
                Edit Profile
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="md:col-span-2 space-y-6">
            {/* Skills Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-primary mb-4">Your Skills</h3>
              <div className="flex flex-wrap gap-2">
                {profile?.skills && profile.skills.length > 0 ? (
                  profile.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full text-sm font-semibold"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-600 text-sm">No skills added yet</p>
                )}
              </div>
            </div>

            {/* Links Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-primary mb-4">Your Links</h3>
              <div className="space-y-3">
                {profile?.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition"
                  >
                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M19.5 0h-19C.674 0 0 .675 0 1.5v17C0 19.325.673 20 1.5 20h19c.826 0 1.5-.675 1.5-1.5v-17C21 .675 20.325 0 19.5 0zm-13.5 17H2V7.5h4V17zm-2-11.5c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm13 11.5h-4V12c0-1.5-.5-2.5-2-2.5-1 0-1.5.7-1.5 1.5V17h-4V7.5h4v1c.5-.7 1.3-1.7 3-1.7 2.3 0 4 1.5 4 4.7V17z" />
                    </svg>
                    <span className="text-blue-600 font-semibold hover:underline">LinkedIn Profile</span>
                  </a>
                )}
                {profile?.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition"
                  >
                    <svg className="w-6 h-6 text-gray-800" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 0C4.477 0 0 4.477 0 10c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.547 2.914 1.186.092-.923.35-1.547.636-1.903-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.722c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.137 18.167 20 14.42 20 10c0-5.523-4.477-10-10-10z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-800 font-semibold hover:underline">GitHub Profile</span>
                  </a>
                )}
                {!profile?.linkedinUrl && !profile?.githubUrl && (
                  <p className="text-gray-600 text-sm">No links added yet</p>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <p className="text-3xl font-bold text-primary">{profile?.skills?.length || 0}</p>
                <p className="text-gray-600 text-sm mt-2">Skills Added</p>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <p className="text-3xl font-bold text-secondary">
                  {profile?.placementStatus === 'placed' ? '✓' : '○'}
                </p>
                <p className="text-gray-600 text-sm mt-2">Placement Status</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default HomePage
