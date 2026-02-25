import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { checks, getScore, getGrade, getCategoryScores, scanMeta } from '@/data/mock'
import { ShieldCheck, ShieldAlert, ShieldX, Clock, Cloud } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const score = getScore()
const grade = getGrade(score)
const categoryScores = getCategoryScores()

const severityCounts = {
  critical: checks.filter(c => c.severity === 'critical').length,
  high: checks.filter(c => c.severity === 'high').length,
  medium: checks.filter(c => c.severity === 'medium').length,
  low: checks.filter(c => c.severity === 'low').length,
}

const pieData = [
  { name: 'Passed', value: checks.filter(c => c.status === 'pass').length, color: '#22c55e' },
  { name: 'Failed', value: checks.filter(c => c.status === 'fail').length, color: '#ef4444' },
  { name: 'Warning', value: checks.filter(c => c.status === 'warn').length, color: '#f59e0b' },
]

function gradeColor(g: string) {
  if (g === 'A') return 'text-success'
  if (g === 'B') return 'text-success'
  if (g === 'C') return 'text-warning'
  return 'text-danger'
}

export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Security Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Last scan: {new Date(scanMeta.scanDate).toLocaleDateString()} • {scanMeta.duration} • {scanMeta.totalChecks} checks
        </p>
      </div>

      {/* Score + Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="md:col-span-1 flex flex-col items-center justify-center py-6">
          <div className={`text-6xl font-black ${gradeColor(grade)}`}>{grade}</div>
          <div className="text-3xl font-bold mt-1">{score}/100</div>
          <p className="text-sm text-muted-foreground mt-1">Security Score</p>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2"><ShieldX className="h-4 w-4 text-danger" /> Critical</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold text-danger">{severityCounts.critical}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2"><ShieldAlert className="h-4 w-4 text-warning" /> High</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold text-warning">{severityCounts.high}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-success" /> Passed</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold text-success">{checks.filter(c => c.status === 'pass').length}</div></CardContent>
        </Card>
      </div>

      {/* Chart + Category Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader><CardTitle className="text-sm">Check Results</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  {d.name} ({d.value})
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader><CardTitle className="text-sm">Category Breakdown</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {categoryScores.map(({ category, passed, total, score: catScore }) => (
              <div key={category}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">{category}</span>
                  <span className="text-muted-foreground">{passed}/{total} passed • {catScore}%</span>
                </div>
                <Progress value={catScore} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Connected Providers */}
      <Card>
        <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Cloud className="h-4 w-4" /> Connected Providers</CardTitle></CardHeader>
        <CardContent className="flex gap-3">
          {scanMeta.providers.map(p => (
            <Badge key={p} variant="secondary" className="flex items-center gap-1.5 px-3 py-1.5">
              <span className="w-2 h-2 rounded-full bg-success" />
              {p}
            </Badge>
          ))}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <Badge className="cursor-pointer flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground">
          <Clock className="h-3.5 w-3.5" /> Run New Scan
        </Badge>
      </div>
    </div>
  )
}
