import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { checks, getScore, getGrade, getCategoryScores, scanMeta } from '@/data/mock'
import { Download, FileText, Printer } from 'lucide-react'

const score = getScore()
const grade = getGrade(score)
const categoryScores = getCategoryScores()
const failedChecks = checks.filter(c => c.status === 'fail')

export default function Report() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Security Posture Report</h1>
          <p className="text-muted-foreground text-sm mt-1">Exportable report preview</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="h-4 w-4 mr-1.5" /> Print
          </Button>
          <Button size="sm">
            <Download className="h-4 w-4 mr-1.5" /> Export PDF
          </Button>
        </div>
      </div>

      {/* Report Preview */}
      <Card className="print:shadow-none" id="report">
        <CardContent className="p-8 space-y-8">
          {/* Header */}
          <div className="text-center border-b border-border pb-6">
            <h2 className="text-xl font-bold">{scanMeta.orgName} — Security Posture Report</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Generated {new Date(scanMeta.scanDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <p className="text-sm text-muted-foreground">Prepared by Security Auditor Lite</p>
          </div>

          {/* Executive Summary */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Executive Summary</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="border border-border rounded-lg p-4">
                <div className="text-4xl font-black text-primary">{grade}</div>
                <div className="text-sm text-muted-foreground mt-1">Overall Grade</div>
              </div>
              <div className="border border-border rounded-lg p-4">
                <div className="text-4xl font-bold">{score}<span className="text-lg text-muted-foreground">/100</span></div>
                <div className="text-sm text-muted-foreground mt-1">Security Score</div>
              </div>
              <div className="border border-border rounded-lg p-4">
                <div className="text-4xl font-bold text-danger">{failedChecks.length}</div>
                <div className="text-sm text-muted-foreground mt-1">Issues Found</div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Category Scores */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Category Scores</h3>
            <div className="space-y-3">
              {categoryScores.map(({ category, passed, total, score: s }) => (
                <div key={category} className="flex items-center justify-between border border-border rounded-lg px-4 py-3">
                  <span className="font-medium">{category}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">{passed}/{total} passed</span>
                    <Badge variant={s >= 80 ? 'default' : s >= 50 ? 'secondary' : 'destructive'}>
                      {s}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Findings */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Key Findings</h3>
            <div className="space-y-3">
              {failedChecks.map(check => (
                <div key={check.id} className="border border-border rounded-lg px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">{check.id}</span>
                      <span className="font-medium text-sm">{check.title}</span>
                    </div>
                    <Badge variant={check.severity === 'critical' ? 'destructive' : 'secondary'} className="text-xs">
                      {check.severity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{check.description}</p>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Insurance Readiness */}
          <div>
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <FileText className="h-5 w-5" /> Cyber Insurance Readiness
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { q: 'MFA enabled for all users?', a: false },
                { q: 'Encryption at rest enabled?', a: true },
                { q: 'Backup & recovery plan?', a: false },
                { q: 'Security logging enabled?', a: true },
                { q: 'Endpoint protection deployed?', a: false },
                { q: 'Incident response plan?', a: false },
              ].map(({ q, a }) => (
                <div key={q} className="flex items-center gap-2 text-sm border border-border rounded px-3 py-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${a ? 'bg-success' : 'bg-danger'}`} />
                  {q}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
