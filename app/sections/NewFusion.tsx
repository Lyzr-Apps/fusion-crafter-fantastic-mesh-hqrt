'use client'

import React, { useState } from 'react'
import { HiOutlineSparkles } from 'react-icons/hi2'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

interface NewFusionProps {
  onSubmit: (formData: FusionFormData) => void;
  loading: boolean;
  error: string;
}

export interface FusionFormData {
  games: string;
  mechanics: string;
  audience: string;
  monetization: string[];
  format: string;
}

const AUDIENCES = ['Casual', 'Mid-core', 'Hardcore', 'Kids', 'All Ages']
const MONETIZATION_OPTIONS = ['Ads', 'IAP', 'Premium', 'Subscription', 'Hybrid']
const REPORT_FORMATS = [
  { value: 'Quick Overview', desc: 'High-level summary of the fusion concept' },
  { value: 'Detailed Analysis', desc: 'Comprehensive breakdown of all aspects' },
  { value: 'Technical Blueprint', desc: 'Development-focused with tech stack details' },
  { value: 'Investor Pitch', desc: 'Business-oriented with market data' },
]

export default function NewFusion({ onSubmit, loading, error }: NewFusionProps) {
  const [formData, setFormData] = useState<FusionFormData>({
    games: '',
    mechanics: '',
    audience: 'Casual',
    monetization: [],
    format: 'Detailed Analysis',
  })
  const [validationErrors, setValidationErrors] = useState<Record<string, boolean>>({})

  const toggleMonetization = (option: string) => {
    setFormData((prev) => ({
      ...prev,
      monetization: prev.monetization.includes(option)
        ? prev.monetization.filter((m) => m !== option)
        : [...prev.monetization, option],
    }))
  }

  const handleSubmit = () => {
    const errors: Record<string, boolean> = {}
    if (!formData.games.trim()) errors.games = true
    if (!formData.format) errors.format = true
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors)
      return
    }
    setValidationErrors({})
    onSubmit(formData)
  }

  if (loading) {
    return (
      <div className="p-6 md:p-8 max-w-[640px] mx-auto w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg mb-4" style={{ backgroundColor: 'hsl(20 25% 7%)' }}>
            <HiOutlineSparkles className="w-5 h-5 animate-pulse" style={{ color: 'hsl(36 60% 31%)' }} />
            <span className="text-sm font-sans" style={{ color: 'hsl(36 60% 31%)' }}>Researching games & crafting fusion...</span>
          </div>
        </div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="rounded-lg border p-5" style={{ backgroundColor: 'hsl(20 25% 7%)', borderColor: 'hsl(20 18% 16%)' }}>
              <Skeleton className="h-5 w-1/3 mb-3 rounded" style={{ backgroundColor: 'hsl(20 18% 15%)' }} />
              <Skeleton className="h-4 w-full mb-2 rounded" style={{ backgroundColor: 'hsl(20 18% 15%)' }} />
              <Skeleton className="h-4 w-4/5 rounded" style={{ backgroundColor: 'hsl(20 18% 15%)' }} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 md:p-8 max-w-[640px] mx-auto w-full">
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-semibold mb-2" style={{ color: 'hsl(35 20% 90%)' }}>
          Create New Fusion
        </h2>
        <p className="text-sm" style={{ color: 'hsl(35 15% 55%)', lineHeight: '1.65' }}>
          Enter the games you want to combine and customize your fusion report.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border p-4 mb-6" style={{ backgroundColor: 'hsl(0 63% 31% / 0.1)', borderColor: 'hsl(0 63% 31% / 0.3)', color: 'hsl(0 63% 60%)' }}>
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="space-y-6">
        <div>
          <Label className="text-sm font-sans font-medium mb-2 block" style={{ color: 'hsl(35 20% 90%)' }}>
            Games to Combine <span style={{ color: 'hsl(0 63% 31%)' }}>*</span>
          </Label>
          <Input
            placeholder="e.g., Ludo + Snake & Ladders + Candy Crush"
            value={formData.games}
            onChange={(e) => setFormData((prev) => ({ ...prev, games: e.target.value }))}
            className={cn('rounded-lg text-sm', validationErrors.games && 'ring-2')}
            style={{
              backgroundColor: 'hsl(20 20% 20%)',
              borderColor: validationErrors.games ? 'hsl(0 63% 31%)' : 'hsl(20 18% 16%)',
              color: 'hsl(35 20% 90%)',
              ringColor: validationErrors.games ? 'hsl(0 63% 31%)' : undefined,
            }}
          />
          {validationErrors.games && (
            <p className="text-xs mt-1" style={{ color: 'hsl(0 63% 31%)' }}>Please enter the games you want to combine.</p>
          )}
        </div>

        <div>
          <Label className="text-sm font-sans font-medium mb-2 block" style={{ color: 'hsl(35 20% 90%)' }}>
            Your Mechanics Vision
          </Label>
          <Textarea
            placeholder="Describe any specific mechanics you envision..."
            value={formData.mechanics}
            onChange={(e) => setFormData((prev) => ({ ...prev, mechanics: e.target.value }))}
            rows={4}
            className="rounded-lg text-sm resize-none"
            style={{
              backgroundColor: 'hsl(20 20% 20%)',
              borderColor: 'hsl(20 18% 16%)',
              color: 'hsl(35 20% 90%)',
            }}
          />
        </div>

        <div>
          <Label className="text-sm font-sans font-medium mb-2 block" style={{ color: 'hsl(35 20% 90%)' }}>
            Target Audience
          </Label>
          <Select value={formData.audience} onValueChange={(v) => setFormData((prev) => ({ ...prev, audience: v }))}>
            <SelectTrigger
              className="rounded-lg text-sm"
              style={{
                backgroundColor: 'hsl(20 20% 20%)',
                borderColor: 'hsl(20 18% 16%)',
                color: 'hsl(35 20% 90%)',
              }}
            >
              <SelectValue placeholder="Select audience" />
            </SelectTrigger>
            <SelectContent style={{ backgroundColor: 'hsl(20 25% 10%)', borderColor: 'hsl(20 18% 16%)' }}>
              {AUDIENCES.map((a) => (
                <SelectItem key={a} value={a} className="text-sm" style={{ color: 'hsl(35 20% 90%)' }}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-sans font-medium mb-2 block" style={{ color: 'hsl(35 20% 90%)' }}>
            Monetization Goals
          </Label>
          <div className="flex flex-wrap gap-2">
            {MONETIZATION_OPTIONS.map((opt) => {
              const isSelected = formData.monetization.includes(opt)
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleMonetization(opt)}
                  className="px-3 py-1.5 rounded-lg text-sm font-sans transition-all duration-200 border"
                  style={{
                    backgroundColor: isSelected ? 'hsl(36 60% 31%)' : 'transparent',
                    borderColor: isSelected ? 'hsl(36 60% 31%)' : 'hsl(20 18% 16%)',
                    color: isSelected ? 'hsl(35 20% 95%)' : 'hsl(35 15% 55%)',
                  }}
                >
                  {opt}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <Label className="text-sm font-sans font-medium mb-3 block" style={{ color: 'hsl(35 20% 90%)' }}>
            Report Format <span style={{ color: 'hsl(0 63% 31%)' }}>*</span>
          </Label>
          <RadioGroup value={formData.format} onValueChange={(v) => setFormData((prev) => ({ ...prev, format: v }))}>
            <div className="space-y-2">
              {REPORT_FORMATS.map((rf) => (
                <label
                  key={rf.value}
                  className="flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-200"
                  style={{
                    backgroundColor: formData.format === rf.value ? 'hsl(20 18% 12%)' : 'hsl(20 25% 7%)',
                    borderColor: formData.format === rf.value ? 'hsl(36 60% 31%)' : 'hsl(20 18% 16%)',
                  }}
                >
                  <RadioGroupItem value={rf.value} className="mt-0.5" style={{ borderColor: 'hsl(36 60% 31%)' }} />
                  <div>
                    <div className="text-sm font-medium" style={{ color: 'hsl(35 20% 90%)' }}>{rf.value}</div>
                    <div className="text-xs" style={{ color: 'hsl(35 15% 55%)' }}>{rf.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </RadioGroup>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full rounded-lg font-sans font-medium text-sm py-5 transition-all duration-200"
          style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}
        >
          <HiOutlineSparkles className="w-5 h-5 mr-2" />
          Generate Fusion Report
        </Button>
      </div>
    </div>
  )
}
