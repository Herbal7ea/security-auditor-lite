import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { checks, type Check, type Severity } from '@/data/mock'
import { CheckCircle2, Clock, AlertTriangle, ChevronRight } from 'lucide-react'

const failedChecks = checks
  .filter(c => c.status === 'fail')
  .sort((a, b) => {
    const order: Record<Severity, number> = { critical: 0, high: 1, medium: 2, low: 3, passed: 4 }
    return order[a.severity] - order[b.severity]
  })

function severityColor(s: Severity) {
  const map: Record<string, string> = {
    critical: 'border-l-red-500 bg-red-50',
    high: 'border-l-orange-500 bg-orange-50',
    medium: 'border-l-yellow-500 bg-yellow-50',
    low: 'border-l-blue-500 bg-blue-50',
  }
  return map[s] || ''
}

function severityBadgeColor(s: Severity) {
  const map: Record<string, string> = {
    critical: 'bg-red-100 text-red-800',
    high: 'bg-orange-100 text-orange-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-blue-100 text-blue-800',
  }
  return map[s] || ''
}

export default function Remediation() {
  const [selected, setSelected] = useState<Check | null>(failedChecks[0] || null)
  const [completed, setCompleted] = useState<Set<string>>(new Set())

  const toggleComplete = (id: string) => {
    setCompleted(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Remediation Guidance</h1>
        <p className="text-muted-foreground text-sm mt-1">
          {failedChecks.length} issues to resolve • {completed.size} marked complete
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Issue list */}
        <div className="md:col-span-2 space-y-2">
          {failedChecks.map(check => (
            <button
              key={check.id}
              onClick={() => setSelected(check)}
              className={`w-full text-left rounded-lg border-l-4 p-3 transition-colors ${severityColor(check.severity)} ${
                selected?.id === check.id ? 'ring-2 ring-primary' : ''
              } ${completed.has(check.id) ? 'opacity-50' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {completed.has(check.id) ? (
                    <CheckCircle2 className="h-4 w-4 text-success" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                  )}
                  <span className="text-sm font-medium">{check.title}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2 mt-1.5 ml-6">
                <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${severityBadgeColor(check.severity)}`}>
                  {check.severity}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {check.estimatedFix}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <Card className="md:col-span-3">
          {selected ? (
            <>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xs text-muted-foreground">{selected.id}</span>
                    <CardTitle className="mt-1">{selected.title}</CardTitle>
                  </div>
                  <Badge variant="outline">{selected.provider}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Description</h4>
                  <p className="text-sm text-muted-foreground">{selected.description}</p>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-semibold mb-2">Step-by-Step Remediation</h4>
                  <div className="space-y-2">
                    {selected.remediation.split('\n').filter(Boolean).map((step, i) => (
                      <div key={i} className="flex gap-3 text-sm">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium">
                          {i + 1}
                        </span>
                        <span className="pt-0.5">{step.replace(/^\d+\.\s*/, '')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {selected.estimatedFix}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${severityBadgeColor(selected.severity)}`}>
                      {selected.severity} priority
                    </span>
                  </div>
                  <Button
                    size="sm"
                    variant={completed.has(selected.id) ? 'outline' : 'default'}
                    onClick={() => toggleComplete(selected.id)}
                  >
                    {completed.has(selected.id) ? 'Mark Incomplete' : 'Mark Complete'}
                  </Button>
                </div>
              </CardContent>
            </>
          ) : (
            <CardContent className="flex items-center justify-center h-64 text-muted-foreground">
              Select an issue to view remediation guidance
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  )
}
