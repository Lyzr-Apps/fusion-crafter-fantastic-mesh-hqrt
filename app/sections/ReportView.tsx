'use client'

import React, { useState } from 'react'
import { HiOutlineChevronDown, HiOutlineChevronUp, HiOutlineBookmark, HiOutlineArrowPath, HiOutlinePlusCircle } from 'react-icons/hi2'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { FusionReport } from './types'

interface ReportViewProps {
  report: FusionReport;
  onSave: () => void;
  onRegenerate: () => void;
  onNewFusion: () => void;
  isSaved: boolean;
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return <h4 key={i} className="font-semibold text-sm mt-3 mb-1" style={{ color: 'hsl(35 20% 90%)' }}>{line.slice(4)}</h4>
        if (line.startsWith('## '))
          return <h3 key={i} className="font-semibold text-base mt-3 mb-1" style={{ color: 'hsl(35 20% 90%)' }}>{line.slice(3)}</h3>
        if (line.startsWith('# '))
          return <h2 key={i} className="font-bold text-lg mt-4 mb-2" style={{ color: 'hsl(35 20% 90%)' }}>{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* '))
          return <li key={i} className="ml-4 list-disc text-sm" style={{ color: 'hsl(35 15% 55%)', lineHeight: '1.65' }}>{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line))
          return <li key={i} className="ml-4 list-decimal text-sm" style={{ color: 'hsl(35 15% 55%)', lineHeight: '1.65' }}>{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm" style={{ color: 'hsl(35 15% 55%)', lineHeight: '1.65' }}>{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold" style={{ color: 'hsl(35 20% 90%)' }}>{part}</strong> : part
  )
}

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function SectionCard({ title, children, defaultOpen = true }: SectionCardProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div
      className="rounded-lg border overflow-hidden"
      style={{
        backgroundColor: 'hsl(20 25% 7%)',
        borderColor: 'hsl(20 18% 16%)',
        borderLeftWidth: '3px',
        borderLeftColor: 'hsl(36 60% 31%)',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4 text-left transition-colors"
        style={{ color: 'hsl(35 20% 90%)' }}
      >
        <span className="font-serif font-semibold text-base">{title}</span>
        {open ? <HiOutlineChevronUp className="w-4 h-4 flex-shrink-0" /> : <HiOutlineChevronDown className="w-4 h-4 flex-shrink-0" />}
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </div>
  )
}

export default function ReportView({ report, onSave, onRegenerate, onNewFusion, isSaved }: ReportViewProps) {
  const gamesList = (report.games_input ?? '').split(/[+,&]/).filter(Boolean).map((g) => g.trim())
  const gamesAnalyzed = Array.isArray(report.research_data?.games_analyzed) ? report.research_data.games_analyzed : []
  const devFeas = report.development_feasibility

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto w-full">
      <div className="mb-6 rounded-lg border p-6" style={{ backgroundColor: 'hsl(20 25% 7%)', borderColor: 'hsl(20 18% 16%)' }}>
        <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
          <div>
            <h1 className="font-serif text-2xl md:text-3xl font-semibold mb-2" style={{ color: 'hsl(35 20% 90%)' }}>
              {report.fusion_name ?? 'Untitled Fusion'}
            </h1>
            <p className="text-sm italic" style={{ color: 'hsl(36 60% 31%)', lineHeight: '1.65' }}>
              {report.elevator_pitch ?? ''}
            </p>
          </div>
          <Badge className="rounded-md text-xs font-sans flex-shrink-0" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}>
            {report.report_format ?? 'Report'}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {gamesList.map((g, i) => (
            <Badge key={i} variant="secondary" className="text-xs rounded-md font-sans" style={{ backgroundColor: 'hsl(20 18% 15%)', color: 'hsl(35 15% 55%)' }}>
              {g}
            </Badge>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs" style={{ color: 'hsl(35 15% 55%)' }}>
          <span>Target: {report.target_audience ?? 'N/A'}</span>
          <span>|</span>
          <span>{report.created_at ? new Date(report.created_at).toLocaleDateString() : ''}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <Button
          onClick={onSave}
          disabled={isSaved}
          variant="outline"
          className="rounded-lg text-sm font-sans"
          style={{ borderColor: 'hsl(20 18% 16%)', color: isSaved ? 'hsl(35 15% 55%)' : 'hsl(35 20% 90%)', backgroundColor: 'transparent' }}
        >
          <HiOutlineBookmark className="w-4 h-4 mr-2" />
          {isSaved ? 'Saved' : 'Save to History'}
        </Button>
        <Button
          onClick={onRegenerate}
          variant="outline"
          className="rounded-lg text-sm font-sans"
          style={{ borderColor: 'hsl(20 18% 16%)', color: 'hsl(35 20% 90%)', backgroundColor: 'transparent' }}
        >
          <HiOutlineArrowPath className="w-4 h-4 mr-2" />
          Regenerate
        </Button>
        <Button
          onClick={onNewFusion}
          variant="outline"
          className="rounded-lg text-sm font-sans"
          style={{ borderColor: 'hsl(20 18% 16%)', color: 'hsl(35 20% 90%)', backgroundColor: 'transparent' }}
        >
          <HiOutlinePlusCircle className="w-4 h-4 mr-2" />
          New Fusion
        </Button>
      </div>

      <div className="space-y-4">
        <SectionCard title="Fusion Concept Overview">
          {renderMarkdown(report.fusion_concept_overview ?? '')}
        </SectionCard>

        <SectionCard title="Gameplay Mechanics Breakdown">
          {renderMarkdown(report.gameplay_mechanics ?? '')}
        </SectionCard>

        <SectionCard title="Development Feasibility & Effort Estimate">
          {devFeas ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'Complexity', value: devFeas?.complexity },
                  { label: 'Team Size', value: devFeas?.team_size },
                  { label: 'Timeline', value: devFeas?.timeline },
                  { label: 'Tech Stack', value: devFeas?.tech_stack },
                ].map((item) => (
                  <div key={item.label} className="rounded-lg p-3 border" style={{ backgroundColor: 'hsl(20 18% 15%)', borderColor: 'hsl(20 18% 16%)' }}>
                    <div className="text-xs font-medium mb-1" style={{ color: 'hsl(36 60% 31%)' }}>{item.label}</div>
                    <div className="text-sm" style={{ color: 'hsl(35 20% 90%)', lineHeight: '1.65' }}>{item.value ?? 'N/A'}</div>
                  </div>
                ))}
              </div>
              <div>
                <div className="text-xs font-medium mb-2" style={{ color: 'hsl(36 60% 31%)' }}>Key Challenges</div>
                {renderMarkdown(devFeas?.key_challenges ?? '')}
              </div>
            </div>
          ) : (
            <p className="text-sm" style={{ color: 'hsl(35 15% 55%)' }}>No feasibility data available.</p>
          )}
        </SectionCard>

        <SectionCard title="Monetization Strategy">
          {renderMarkdown(report.monetization_strategy ?? '')}
        </SectionCard>

        <SectionCard title="Target Audience Fit">
          {renderMarkdown(report.target_audience_fit ?? '')}
        </SectionCard>

        <SectionCard title="Market Comparison & Existing Similar Games">
          {renderMarkdown(report.market_comparison ?? '')}
          {gamesAnalyzed.length > 0 && (
            <div className="mt-4">
              <div className="text-xs font-medium mb-3" style={{ color: 'hsl(36 60% 31%)' }}>Games Analyzed</div>
              <div className="space-y-3">
                {gamesAnalyzed.map((game, idx) => (
                  <div key={idx} className="rounded-lg p-4 border" style={{ backgroundColor: 'hsl(20 18% 15%)', borderColor: 'hsl(20 18% 16%)' }}>
                    <div className="font-medium text-sm mb-2" style={{ color: 'hsl(35 20% 90%)' }}>{game?.game_name ?? 'Unknown'}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs" style={{ lineHeight: '1.65' }}>
                      <div>
                        <span style={{ color: 'hsl(36 60% 31%)' }}>Mechanics: </span>
                        <span style={{ color: 'hsl(35 15% 55%)' }}>{game?.core_mechanics ?? 'N/A'}</span>
                      </div>
                      <div>
                        <span style={{ color: 'hsl(36 60% 31%)' }}>Engagement: </span>
                        <span style={{ color: 'hsl(35 15% 55%)' }}>{game?.engagement_hooks ?? 'N/A'}</span>
                      </div>
                      <div>
                        <span style={{ color: 'hsl(36 60% 31%)' }}>Monetization: </span>
                        <span style={{ color: 'hsl(35 15% 55%)' }}>{game?.monetization_model ?? 'N/A'}</span>
                      </div>
                      <div>
                        <span style={{ color: 'hsl(36 60% 31%)' }}>Popularity: </span>
                        <span style={{ color: 'hsl(35 15% 55%)' }}>{game?.popularity_data ?? 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {(report.research_data?.existing_fusions || report.research_data?.market_insights) && (
            <div className="mt-4 space-y-3">
              {report.research_data?.existing_fusions && (
                <div>
                  <div className="text-xs font-medium mb-2" style={{ color: 'hsl(36 60% 31%)' }}>Existing Fusions</div>
                  {renderMarkdown(report.research_data.existing_fusions)}
                </div>
              )}
              {report.research_data?.market_insights && (
                <div>
                  <div className="text-xs font-medium mb-2" style={{ color: 'hsl(36 60% 31%)' }}>Market Insights</div>
                  {renderMarkdown(report.research_data.market_insights)}
                </div>
              )}
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  )
}
