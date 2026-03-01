'use client'

import React, { useState, useMemo } from 'react'
import { HiOutlineTrash, HiOutlineMagnifyingGlass, HiOutlineChevronUp, HiOutlineChevronDown, HiOutlineClipboardDocumentList } from 'react-icons/hi2'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { FusionReport } from './types'

interface ReportHistoryProps {
  reports: FusionReport[];
  onViewReport: (report: FusionReport) => void;
  onDeleteReport: (id: string) => void;
  onNewFusion: () => void;
}

type SortField = 'fusion_name' | 'created_at' | 'report_format'
type SortDir = 'asc' | 'desc'

export default function ReportHistory({ reports, onViewReport, onDeleteReport, onNewFusion }: ReportHistoryProps) {
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState<SortField>('created_at')
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDir('desc')
    }
  }

  const sorted = useMemo(() => {
    let items = [...reports]
    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(
        (r) =>
          (r.fusion_name ?? '').toLowerCase().includes(q) ||
          (r.games_input ?? '').toLowerCase().includes(q)
      )
    }
    items.sort((a, b) => {
      const aVal = (a[sortField] ?? '').toString().toLowerCase()
      const bVal = (b[sortField] ?? '').toString().toLowerCase()
      const cmp = aVal.localeCompare(bVal)
      return sortDir === 'asc' ? cmp : -cmp
    })
    return items
  }, [reports, search, sortField, sortDir])

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null
    return sortDir === 'asc' ? <HiOutlineChevronUp className="w-3 h-3 ml-1 inline" /> : <HiOutlineChevronDown className="w-3 h-3 ml-1 inline" />
  }

  if (reports.length === 0) {
    return (
      <div className="p-6 md:p-8 max-w-4xl mx-auto w-full">
        <h2 className="font-serif text-2xl font-semibold mb-6" style={{ color: 'hsl(35 20% 90%)' }}>Report History</h2>
        <div
          className="rounded-lg border p-12 flex flex-col items-center justify-center text-center"
          style={{ backgroundColor: 'hsl(20 25% 7%)', borderColor: 'hsl(20 18% 16%)' }}
        >
          <HiOutlineClipboardDocumentList className="w-12 h-12 mb-4" style={{ color: 'hsl(35 15% 55%)' }} />
          <h3 className="font-serif text-lg font-semibold mb-2" style={{ color: 'hsl(35 20% 90%)' }}>No reports yet</h3>
          <p className="text-sm mb-6" style={{ color: 'hsl(35 15% 55%)', lineHeight: '1.65' }}>
            Generate your first fusion report to see it here.
          </p>
          <Button
            onClick={onNewFusion}
            className="rounded-lg font-sans font-medium text-sm px-6 py-2"
            style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}
          >
            Create New Fusion
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <h2 className="font-serif text-2xl font-semibold" style={{ color: 'hsl(35 20% 90%)' }}>Report History</h2>
        <div className="relative max-w-xs w-full">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(35 15% 55%)' }} />
          <Input
            placeholder="Search reports..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 border rounded-lg text-sm"
            style={{ backgroundColor: 'hsl(20 20% 20%)', borderColor: 'hsl(20 18% 16%)', color: 'hsl(35 20% 90%)' }}
          />
        </div>
      </div>

      <div className="rounded-lg border overflow-hidden" style={{ backgroundColor: 'hsl(20 25% 7%)', borderColor: 'hsl(20 18% 16%)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'hsl(20 18% 12%)' }}>
                <th
                  className="text-left px-4 py-3 font-sans font-medium cursor-pointer select-none"
                  style={{ color: 'hsl(35 15% 55%)' }}
                  onClick={() => toggleSort('fusion_name')}
                >
                  Fusion Name <SortIcon field="fusion_name" />
                </th>
                <th className="text-left px-4 py-3 font-sans font-medium" style={{ color: 'hsl(35 15% 55%)' }}>
                  Games Combined
                </th>
                <th
                  className="text-left px-4 py-3 font-sans font-medium cursor-pointer select-none"
                  style={{ color: 'hsl(35 15% 55%)' }}
                  onClick={() => toggleSort('report_format')}
                >
                  Report Type <SortIcon field="report_format" />
                </th>
                <th
                  className="text-left px-4 py-3 font-sans font-medium cursor-pointer select-none"
                  style={{ color: 'hsl(35 15% 55%)' }}
                  onClick={() => toggleSort('created_at')}
                >
                  Date <SortIcon field="created_at" />
                </th>
                <th className="text-right px-4 py-3 font-sans font-medium" style={{ color: 'hsl(35 15% 55%)' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((report) => (
                <tr
                  key={report.id}
                  className="cursor-pointer transition-colors border-t"
                  style={{ borderColor: 'hsl(20 18% 16%)' }}
                  onClick={() => onViewReport(report)}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'hsl(20 18% 12%)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent' }}
                >
                  <td className="px-4 py-3 font-medium" style={{ color: 'hsl(35 20% 90%)' }}>
                    {report.fusion_name ?? 'Untitled'}
                  </td>
                  <td className="px-4 py-3" style={{ color: 'hsl(35 15% 55%)' }}>
                    {report.games_input ?? ''}
                  </td>
                  <td className="px-4 py-3">
                    <Badge className="text-xs rounded-md font-sans" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}>
                      {report.report_format ?? 'Report'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3" style={{ color: 'hsl(35 15% 55%)' }}>
                    {report.created_at ? new Date(report.created_at).toLocaleDateString() : ''}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteReport(report.id)
                      }}
                      className="p-1.5 rounded-md transition-opacity hover:opacity-80"
                      style={{ color: 'hsl(0 63% 31%)' }}
                      title="Delete report"
                    >
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 text-xs" style={{ color: 'hsl(35 15% 55%)' }}>
        Showing {sorted.length} of {reports.length} reports
      </div>
    </div>
  )
}
