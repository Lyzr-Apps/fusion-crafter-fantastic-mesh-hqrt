'use client'

import React, { useState, useMemo } from 'react'
import { HiOutlinePlusCircle, HiOutlineTrash, HiOutlineMagnifyingGlass, HiOutlineBeaker } from 'react-icons/hi2'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import type { FusionReport } from './types'

interface DashboardProps {
  reports: FusionReport[];
  onNewFusion: () => void;
  onViewReport: (report: FusionReport) => void;
  onDeleteReport: (id: string) => void;
  sampleMode: boolean;
}

export default function Dashboard({ reports, onNewFusion, onViewReport, onDeleteReport, sampleMode }: DashboardProps) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return reports
    const q = search.toLowerCase()
    return reports.filter(
      (r) =>
        (r.fusion_name ?? '').toLowerCase().includes(q) ||
        (r.games_input ?? '').toLowerCase().includes(q)
    )
  }, [reports, search])

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="font-serif text-2xl md:text-3xl font-semibold mb-2" style={{ color: 'hsl(35 20% 90%)' }}>
          Welcome to GameFusion Lab
        </h1>
        <p className="text-sm" style={{ color: 'hsl(35 15% 55%)', lineHeight: '1.65' }}>
          Combine existing games into innovative new concepts with AI-powered analysis.
        </p>
      </div>

      <Button
        onClick={onNewFusion}
        className="mb-8 rounded-lg font-sans font-medium text-sm px-6 py-5"
        style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}
      >
        <HiOutlinePlusCircle className="w-5 h-5 mr-2" />
        New Fusion Report
      </Button>

      {reports.length > 0 && (
        <div className="relative mb-6 max-w-sm">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(35 15% 55%)' }} />
          <Input
            placeholder="Search reports..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 border rounded-lg text-sm"
            style={{
              backgroundColor: 'hsl(20 20% 20%)',
              borderColor: 'hsl(20 18% 16%)',
              color: 'hsl(35 20% 90%)',
            }}
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <div
          className="rounded-lg border p-12 flex flex-col items-center justify-center text-center"
          style={{ backgroundColor: 'hsl(20 25% 7%)', borderColor: 'hsl(20 18% 16%)' }}
        >
          <HiOutlineBeaker className="w-12 h-12 mb-4" style={{ color: 'hsl(35 15% 55%)' }} />
          <h3 className="font-serif text-lg font-semibold mb-2" style={{ color: 'hsl(35 20% 90%)' }}>
            {reports.length === 0 ? 'Create your first game fusion' : 'No matching reports'}
          </h3>
          <p className="text-sm mb-6 max-w-md" style={{ color: 'hsl(35 15% 55%)', lineHeight: '1.65' }}>
            {reports.length === 0
              ? 'Combine two or more games to generate a detailed fusion concept report with gameplay mechanics, monetization strategies, and development estimates.'
              : 'Try adjusting your search query.'}
          </p>
          {reports.length === 0 && (
            <Button
              onClick={onNewFusion}
              className="rounded-lg font-sans font-medium text-sm px-6 py-2"
              style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}
            >
              Get Started
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((report) => (
            <div
              key={report.id}
              className="rounded-lg border p-5 cursor-pointer transition-all duration-200 hover:shadow-lg group relative"
              style={{
                backgroundColor: 'hsl(20 25% 7%)',
                borderColor: 'hsl(20 18% 16%)',
              }}
              onClick={() => onViewReport(report)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteReport(report.id)
                }}
                className="absolute top-3 right-3 p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: 'hsl(0 63% 31%)' }}
                title="Delete report"
              >
                <HiOutlineTrash className="w-4 h-4" />
              </button>

              <h3 className="font-serif font-semibold text-base mb-1 pr-8" style={{ color: 'hsl(35 20% 90%)' }}>
                {report.fusion_name ?? 'Untitled Fusion'}
              </h3>
              <p className="text-xs mb-3 line-clamp-2" style={{ color: 'hsl(35 15% 55%)', lineHeight: '1.65' }}>
                {report.elevator_pitch ?? ''}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {(report.games_input ?? '').split(/[+,&]/).filter(Boolean).map((g, i) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="text-xs rounded-md font-sans"
                    style={{ backgroundColor: 'hsl(20 18% 15%)', color: 'hsl(35 15% 55%)' }}
                  >
                    {g.trim()}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <Badge
                  className="text-xs rounded-md font-sans"
                  style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}
                >
                  {report.report_format ?? 'Report'}
                </Badge>
                <span className="text-xs" style={{ color: 'hsl(35 15% 55%)' }}>
                  {report.created_at ? new Date(report.created_at).toLocaleDateString() : ''}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
