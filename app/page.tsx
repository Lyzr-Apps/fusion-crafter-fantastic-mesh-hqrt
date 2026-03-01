'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import Sidebar from './sections/Sidebar'
import Dashboard from './sections/Dashboard'
import NewFusion, { type FusionFormData } from './sections/NewFusion'
import ReportView from './sections/ReportView'
import ReportHistory from './sections/ReportHistory'
import type { FusionReport, ViewType } from './sections/types'
import { HiOutlineCpuChip } from 'react-icons/hi2'

const MANAGER_AGENT_ID = '69a3f6363a50b2789216cb0b'
const STORAGE_KEY = 'gamefusion_reports'

const THEME_VARS = {
  '--background': '20 30% 4%',
  '--foreground': '35 20% 90%',
  '--card': '20 25% 7%',
  '--card-foreground': '35 20% 90%',
  '--popover': '20 25% 10%',
  '--popover-foreground': '35 20% 90%',
  '--primary': '35 20% 90%',
  '--primary-foreground': '20 30% 8%',
  '--secondary': '20 20% 12%',
  '--secondary-foreground': '35 20% 90%',
  '--accent': '36 60% 31%',
  '--accent-foreground': '35 20% 95%',
  '--destructive': '0 63% 31%',
  '--muted': '20 18% 15%',
  '--muted-foreground': '35 15% 55%',
  '--border': '20 18% 16%',
  '--input': '20 20% 20%',
  '--ring': '36 60% 31%',
  '--radius': '0.5rem',
} as React.CSSProperties

const SAMPLE_REPORTS: FusionReport[] = [
  {
    id: 'sample1',
    fusion_name: 'ChessRoyale Rush',
    elevator_pitch: 'Chess meets battle royale in a fast-paced strategic showdown.',
    fusion_concept_overview: 'A competitive multiplayer game combining chess strategy with battle royale elimination mechanics. Players start on a shrinking board where strategic positioning is key to survival.',
    gameplay_mechanics: '- Turn-based movement with real-time shrinking zones\n- Each piece has unique abilities beyond standard chess moves\n- Last player standing wins the round\n- Power-ups scattered across the board',
    development_feasibility: { complexity: 'Medium-High', team_size: '8-12 developers', timeline: '12-18 months', tech_stack: 'Unity, Photon Networking, Firebase', key_challenges: '- Balancing chess depth with BR pacing\n- Netcode for real-time multiplayer\n- Matchmaking system' },
    monetization_strategy: 'Free-to-play with cosmetic chess piece skins, battle passes, and seasonal tournaments with prize pools.',
    market_comparison: 'Combines the strategic depth of Chess.com with the excitement of Fortnite-style elimination. Unique in the market.',
    research_data: { games_analyzed: [{ game_name: 'Chess', core_mechanics: 'Turn-based strategy', engagement_hooks: 'Ranking system, puzzles', monetization_model: 'Freemium', popularity_data: '100M+ players worldwide' }, { game_name: 'Fortnite', core_mechanics: 'Battle royale shooter', engagement_hooks: 'Battle pass, live events', monetization_model: 'F2P with cosmetics', popularity_data: '350M+ registered players' }], existing_fusions: 'Auto Chess genre exists but lacks BR elements', market_insights: 'Growing demand for strategic mobile games with competitive elements' },
    target_audience_fit: 'Mid-core gamers who enjoy both strategy and competitive play.',
    report_format: 'Detailed Analysis',
    games_input: 'Chess + Fortnite',
    target_audience: 'Mid-core',
    monetization_goals: ['IAP', 'Ads'],
    created_at: '2025-01-15T10:30:00Z',
  },
  {
    id: 'sample2',
    fusion_name: 'PuzzleQuest Legends',
    elevator_pitch: 'Match-3 puzzles power RPG combat in an epic adventure.',
    fusion_concept_overview: 'An RPG where combat is resolved through match-3 puzzle mechanics. Each gem color corresponds to a different ability type.',
    gameplay_mechanics: '- Match-3 puzzle combat system\n- Character leveling and equipment\n- Story-driven quests with branching paths',
    development_feasibility: { complexity: 'Medium', team_size: '5-8 developers', timeline: '9-12 months', tech_stack: 'Unity, PlayFab', key_challenges: '- Puzzle balance across difficulty levels\n- Content pipeline for quests' },
    monetization_strategy: 'Energy system with IAP for premium currency, character gacha, and ad-skip options.',
    market_comparison: 'Similar to Puzzle & Dragons but with deeper RPG narrative and Western art style.',
    research_data: { games_analyzed: [{ game_name: 'Candy Crush', core_mechanics: 'Match-3', engagement_hooks: 'Daily rewards, level progression', monetization_model: 'F2P with IAP', popularity_data: '250M+ monthly active users' }], existing_fusions: 'Puzzle & Dragons, Gems of War', market_insights: 'Match-3 RPG hybrids consistently top-grossing on mobile' },
    target_audience_fit: 'Casual to mid-core players who enjoy puzzle games with progression.',
    report_format: 'Quick Overview',
    games_input: 'Candy Crush + Final Fantasy',
    target_audience: 'Casual',
    monetization_goals: ['IAP', 'Ads', 'Premium'],
    created_at: '2025-02-20T14:15:00Z',
  },
  {
    id: 'sample3',
    fusion_name: 'SnakeCraft Builder',
    elevator_pitch: 'Navigate a growing snake while crafting and building in a sandbox world.',
    fusion_concept_overview: 'Players control a snake that grows by consuming resources, which are then used to build structures in a shared sandbox environment.',
    gameplay_mechanics: '- Classic snake movement with resource collection\n- Crafting system using collected materials\n- Multiplayer sandbox building zones',
    development_feasibility: { complexity: 'Low-Medium', team_size: '4-6 developers', timeline: '6-9 months', tech_stack: 'Godot, Nakama', key_challenges: '- Multiplayer synchronization\n- Balancing snake growth with building mechanics' },
    monetization_strategy: 'Premium purchase with optional cosmetic DLC packs for snake skins and building themes.',
    market_comparison: 'Blends Slither.io simplicity with Minecraft creativity. No direct competitor exists.',
    research_data: { games_analyzed: [{ game_name: 'Slither.io', core_mechanics: 'Snake growth, competitive eating', engagement_hooks: 'Leaderboards, simple mechanics', monetization_model: 'Ad-supported', popularity_data: '50M+ downloads' }], existing_fusions: 'No direct snake-builder hybrids exist in the market', market_insights: 'Sandbox games maintain strong player retention rates' },
    target_audience_fit: 'Kids and casual gamers who enjoy creative sandbox play.',
    report_format: 'Technical Blueprint',
    games_input: 'Snake + Minecraft',
    target_audience: 'Kids',
    monetization_goals: ['Premium'],
    created_at: '2025-03-01T09:00:00Z',
  },
]

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'hsl(20 30% 4%)', color: 'hsl(35 20% 90%)' }}>
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-sm mb-4" style={{ color: 'hsl(35 15% 55%)' }}>{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 rounded-md text-sm"
              style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export default function Page() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [sampleMode, setSampleMode] = useState(false)
  const [reports, setReports] = useState<FusionReport[]>([])
  const [currentReport, setCurrentReport] = useState<FusionReport | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const [lastFormData, setLastFormData] = useState<FusionFormData | null>(null)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) setReports(parsed)
      }
    } catch {
      /* ignore parse errors */
    }
  }, [])

  const saveReports = useCallback((updated: FusionReport[]) => {
    setReports(updated)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      /* ignore storage errors */
    }
  }, [])

  const displayReports = sampleMode ? [...SAMPLE_REPORTS, ...reports] : reports

  const handleSubmitFusion = useCallback(async (formData: FusionFormData) => {
    setLoading(true)
    setError('')
    setActiveAgentId(MANAGER_AGENT_ID)
    setLastFormData(formData)
    setCurrentView('new-fusion')

    const message = [
      `Games to Combine: ${formData.games}`,
      formData.mechanics ? `Mechanics Vision: ${formData.mechanics}` : '',
      `Target Audience: ${formData.audience}`,
      formData.monetization.length > 0 ? `Monetization Goals: ${formData.monetization.join(', ')}` : '',
      `Report Format: ${formData.format}`,
    ].filter(Boolean).join('\n')

    try {
      const result = await callAIAgent(message, MANAGER_AGENT_ID)
      setActiveAgentId(null)

      if (result.success) {
        const data = result?.response?.result
        const report: FusionReport = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2),
          fusion_name: data?.fusion_name ?? 'Untitled Fusion',
          elevator_pitch: data?.elevator_pitch ?? '',
          fusion_concept_overview: data?.fusion_concept_overview ?? '',
          gameplay_mechanics: data?.gameplay_mechanics ?? '',
          development_feasibility: {
            complexity: data?.development_feasibility?.complexity ?? '',
            team_size: data?.development_feasibility?.team_size ?? '',
            timeline: data?.development_feasibility?.timeline ?? '',
            tech_stack: data?.development_feasibility?.tech_stack ?? '',
            key_challenges: data?.development_feasibility?.key_challenges ?? '',
          },
          monetization_strategy: data?.monetization_strategy ?? '',
          market_comparison: data?.market_comparison ?? '',
          research_data: {
            games_analyzed: Array.isArray(data?.research_data?.games_analyzed) ? data.research_data.games_analyzed : [],
            existing_fusions: data?.research_data?.existing_fusions ?? '',
            market_insights: data?.research_data?.market_insights ?? '',
          },
          target_audience_fit: data?.target_audience_fit ?? '',
          report_format: data?.report_format ?? formData.format,
          games_input: formData.games,
          target_audience: formData.audience,
          monetization_goals: formData.monetization,
          created_at: new Date().toISOString(),
        }
        setCurrentReport(report)
        setCurrentView('report')
      } else {
        setError(result?.error ?? 'Failed to generate fusion report. Please try again.')
      }
    } catch {
      setError('An unexpected error occurred. Please try again.')
      setActiveAgentId(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleSaveReport = useCallback(() => {
    if (!currentReport) return
    const exists = reports.some((r) => r.id === currentReport.id)
    if (!exists) {
      saveReports([currentReport, ...reports])
    }
  }, [currentReport, reports, saveReports])

  const handleDeleteReport = useCallback((id: string) => {
    const isSample = SAMPLE_REPORTS.some((s) => s.id === id)
    if (isSample) return
    saveReports(reports.filter((r) => r.id !== id))
    if (currentReport?.id === id) {
      setCurrentReport(null)
      setCurrentView('dashboard')
    }
  }, [reports, currentReport, saveReports])

  const handleViewReport = useCallback((report: FusionReport) => {
    setCurrentReport(report)
    setCurrentView('report')
  }, [])

  const handleRegenerate = useCallback(() => {
    if (lastFormData) {
      handleSubmitFusion(lastFormData)
    }
  }, [lastFormData, handleSubmitFusion])

  const isSaved = currentReport ? reports.some((r) => r.id === currentReport.id) : false

  return (
    <ErrorBoundary>
      <div style={THEME_VARS} className="min-h-screen flex">
        <div style={{ backgroundColor: 'hsl(20 30% 4%)', color: 'hsl(35 20% 90%)' }} className="min-h-screen flex w-full">
          <Sidebar
            currentView={currentView}
            onNavigate={setCurrentView}
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed((p) => !p)}
            reportCount={reports.length}
          />

          <main className="flex-1 overflow-y-auto min-h-screen flex flex-col">
            <div className="flex items-center justify-between px-6 py-3 border-b flex-shrink-0" style={{ borderColor: 'hsl(20 18% 16%)' }}>
              <div className="flex items-center gap-2">
                {activeAgentId && (
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'hsl(36 60% 31%)' }}>
                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'hsl(36 60% 31%)' }} />
                    <span className="font-sans">Agent processing...</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Label htmlFor="sample-toggle" className="text-xs font-sans" style={{ color: 'hsl(35 15% 55%)' }}>
                  Sample Data
                </Label>
                <Switch
                  id="sample-toggle"
                  checked={sampleMode}
                  onCheckedChange={setSampleMode}
                />
              </div>
            </div>

            <div className="flex-1">
              {currentView === 'dashboard' && (
                <Dashboard
                  reports={displayReports}
                  onNewFusion={() => setCurrentView('new-fusion')}
                  onViewReport={handleViewReport}
                  onDeleteReport={handleDeleteReport}
                  sampleMode={sampleMode}
                />
              )}

              {currentView === 'new-fusion' && (
                <NewFusion
                  onSubmit={handleSubmitFusion}
                  loading={loading}
                  error={error}
                />
              )}

              {currentView === 'report' && currentReport && (
                <ReportView
                  report={currentReport}
                  onSave={handleSaveReport}
                  onRegenerate={handleRegenerate}
                  onNewFusion={() => setCurrentView('new-fusion')}
                  isSaved={isSaved}
                />
              )}

              {currentView === 'history' && (
                <ReportHistory
                  reports={displayReports}
                  onViewReport={handleViewReport}
                  onDeleteReport={handleDeleteReport}
                  onNewFusion={() => setCurrentView('new-fusion')}
                />
              )}
            </div>

            <div className="border-t px-6 py-3 flex-shrink-0" style={{ borderColor: 'hsl(20 18% 16%)' }}>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <HiOutlineCpuChip className="w-4 h-4" style={{ color: 'hsl(36 60% 31%)' }} />
                  <span className="text-xs font-sans font-medium" style={{ color: 'hsl(35 15% 55%)' }}>Powered by AI Agents</span>
                </div>
                <div className="flex items-center gap-3 text-xs" style={{ color: 'hsl(35 15% 55%)' }}>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeAgentId === MANAGER_AGENT_ID ? 'hsl(36 60% 31%)' : 'hsl(20 18% 15%)' }} />
                    Game Fusion Manager
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'hsl(20 18% 15%)' }} />
                    Game Research Agent
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'hsl(20 18% 15%)' }} />
                    Fusion Analyst Agent
                  </span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}
