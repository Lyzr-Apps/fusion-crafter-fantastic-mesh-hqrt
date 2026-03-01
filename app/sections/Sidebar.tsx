'use client'

import React from 'react'
import { HiOutlineViewColumns, HiOutlinePlusCircle, HiOutlineClipboardDocumentList, HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi2'
import { cn } from '@/lib/utils'
import type { ViewType } from './types'

interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  reportCount: number;
}

const NAV_ITEMS: { id: ViewType; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: HiOutlineViewColumns },
  { id: 'new-fusion', label: 'New Fusion', icon: HiOutlinePlusCircle },
  { id: 'history', label: 'Report History', icon: HiOutlineClipboardDocumentList },
]

export default function Sidebar({ currentView, onNavigate, collapsed, onToggleCollapse, reportCount }: SidebarProps) {
  return (
    <aside
      className={cn(
        'flex flex-col h-screen border-r transition-all duration-300 flex-shrink-0',
        collapsed ? 'w-16' : 'w-60'
      )}
      style={{
        backgroundColor: 'hsl(20 28% 6%)',
        borderColor: 'hsl(20 18% 12%)',
        color: 'hsl(35 20% 90%)',
      }}
    >
      <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'hsl(20 18% 12%)' }}>
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-serif font-semibold text-sm"
              style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}
            >
              GF
            </div>
            <span className="font-serif font-semibold text-base tracking-wide">GameFusion Lab</span>
          </div>
        )}
        {collapsed && (
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-serif font-semibold text-sm mx-auto"
            style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}
          >
            GF
          </div>
        )}
      </div>

      <nav className="flex-1 py-4 space-y-1 px-2">
        {NAV_ITEMS.map((item) => {
          const isActive = currentView === item.id
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                'flex items-center gap-3 w-full rounded-lg transition-all duration-200 text-sm font-sans',
                collapsed ? 'justify-center px-2 py-3' : 'px-3 py-2.5',
                isActive ? 'font-medium' : 'hover:opacity-80'
              )}
              style={{
                backgroundColor: isActive ? 'hsl(20 18% 12%)' : 'transparent',
                color: isActive ? 'hsl(36 60% 31%)' : 'hsl(35 15% 55%)',
                borderLeft: isActive ? '3px solid hsl(36 60% 31%)' : '3px solid transparent',
              }}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && item.id === 'history' && reportCount > 0 && (
                <span
                  className="ml-auto text-xs px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}
                >
                  {reportCount}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      <div className="p-2 border-t" style={{ borderColor: 'hsl(20 18% 12%)' }}>
        <button
          onClick={onToggleCollapse}
          className="flex items-center justify-center w-full py-2 rounded-lg transition-colors hover:opacity-80"
          style={{ color: 'hsl(35 15% 55%)' }}
        >
          {collapsed ? <HiOutlineChevronRight className="w-5 h-5" /> : <HiOutlineChevronLeft className="w-5 h-5" />}
          {!collapsed && <span className="ml-2 text-sm">Collapse</span>}
        </button>
      </div>
    </aside>
  )
}
