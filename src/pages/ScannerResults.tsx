import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { checks, type Check, type Category, type Severity } from '@/data/mock'
import { ChevronDown, ChevronRight } from 'lucide-react'

function severityBadge(s: Severity) {
  const map: Record<Severity, string> = {
    critical: 'bg-red-100 text-red-800 border-red-200',
    high: 'bg-orange-100 text-orange-800 border-orange-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-blue-100 text-blue-800 border-blue-200',
    passed: 'bg-green-100 text-green-800 border-green-200',
  }
  return <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${map[s]}`}>{s}</span>
}

function statusIcon(status: string) {
  if (status === 'pass') return <span className="w-2.5 h-2.5 rounded-full bg-success inline-block" />
  if (status === 'fail') return <span className="w-2.5 h-2.5 rounded-full bg-danger inline-block" />
  return <span className="w-2.5 h-2.5 rounded-full bg-warning inline-block" />
}

function CheckRow({ check }: { check: Check }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-border rounded-lg">
      <button
        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-muted/50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        {open ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        {statusIcon(check.status)}
        <span className="font-mono text-xs text-muted-foreground w-16">{check.id}</span>
        <span className="flex-1 text-sm font-medium">{check.title}</span>
        {severityBadge(check.severity)}
        <Badge variant="outline" className="text-xs">{check.provider}</Badge>
      </button>
      {open && (
        <div className="px-4 pb-4 pt-1 border-t border-border bg-muted/20">
          <p className="text-sm text-muted-foreground mb-2">{check.description}</p>
          {check.remediation && (
            <div className="mt-2 text-sm">
              <span className="font-medium">Remediation:</span>
              <pre className="mt-1 whitespace-pre-wrap text-xs bg-card p-3 rounded border border-border">{check.remediation}</pre>
            </div>
          )}
          {check.estimatedFix && (
            <p className="text-xs text-muted-foreground mt-2">Estimated fix time: {check.estimatedFix}</p>
          )}
        </div>
      )}
    </div>
  )
}

const categories: Category[] = ['Identity', 'Infrastructure', 'Data', 'Application', 'Operational']

export default function ScannerResults() {
  const [filter, setFilter] = useState<'all' | 'fail' | 'pass'>('all')

  const filtered = checks.filter(c => {
    if (filter === 'fail') return c.status === 'fail'
    if (filter === 'pass') return c.status === 'pass'
    return true
  })

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Scanner Results</h1>
          <p className="text-muted-foreground text-sm mt-1">{checks.length} checks across {new Set(checks.map(c => c.provider)).size} providers</p>
        </div>
        <div className="flex gap-2">
          <Button variant={filter === 'all' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('all')}>All</Button>
          <Button variant={filter === 'fail' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('fail')}>Failed</Button>
          <Button variant={filter === 'pass' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('pass')}>Passed</Button>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Categories</TabsTrigger>
          {categories.map(c => (
            <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="space-y-2 mt-4">
          {filtered.map(c => <CheckRow key={c.id} check={c} />)}
        </TabsContent>
        {categories.map(cat => (
          <TabsContent key={cat} value={cat} className="space-y-2 mt-4">
            {filtered.filter(c => c.category === cat).map(c => <CheckRow key={c.id} check={c} />)}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
