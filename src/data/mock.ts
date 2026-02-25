export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'passed'
export type Category = 'Identity' | 'Infrastructure' | 'Data' | 'Application' | 'Operational'

export interface Check {
  id: string
  title: string
  description: string
  category: Category
  severity: Severity
  status: 'pass' | 'fail' | 'warn'
  provider: 'AWS' | 'GCP' | 'Azure' | 'GitHub' | 'Google Workspace'
  remediation: string
  estimatedFix: string
}

export const checks: Check[] = [
  {
    id: 'IAM-001',
    title: 'Root account MFA not enabled',
    description: 'The AWS root account does not have multi-factor authentication enabled, leaving it vulnerable to credential-based attacks.',
    category: 'Identity',
    severity: 'critical',
    status: 'fail',
    provider: 'AWS',
    remediation: '1. Sign in to the AWS Management Console as root.\n2. Navigate to IAM → Security Credentials.\n3. Under Multi-factor authentication (MFA), click "Activate MFA".\n4. Choose a virtual MFA device and scan the QR code with your authenticator app.\n5. Enter two consecutive codes and click "Assign MFA".',
    estimatedFix: '5 min',
  },
  {
    id: 'IAM-002',
    title: 'IAM users without MFA',
    description: '3 IAM users do not have MFA enabled on their accounts.',
    category: 'Identity',
    severity: 'high',
    status: 'fail',
    provider: 'AWS',
    remediation: '1. Go to IAM → Users.\n2. Select each user without MFA.\n3. Click Security Credentials → Assign MFA device.\n4. Have each user set up their authenticator app.',
    estimatedFix: '10 min',
  },
  {
    id: 'IAM-003',
    title: 'Unused IAM access keys (>90 days)',
    description: '2 access keys have not been used in over 90 days and should be rotated or removed.',
    category: 'Identity',
    severity: 'medium',
    status: 'fail',
    provider: 'AWS',
    remediation: '1. Go to IAM → Users → Security Credentials.\n2. Identify keys last used >90 days ago.\n3. Deactivate the key first, wait 24h to confirm no breakage.\n4. Delete the deactivated key.',
    estimatedFix: '15 min',
  },
  {
    id: 'INF-001',
    title: 'Public S3 buckets detected',
    description: '2 S3 buckets have public read access enabled, potentially exposing sensitive data.',
    category: 'Infrastructure',
    severity: 'critical',
    status: 'fail',
    provider: 'AWS',
    remediation: '1. Go to S3 → Select the bucket → Permissions.\n2. Under "Block public access", click Edit and enable all 4 settings.\n3. Review the bucket policy and remove any statements granting public access.\n4. Check ACLs and remove public grants.',
    estimatedFix: '10 min',
  },
  {
    id: 'INF-002',
    title: 'Security groups allow unrestricted SSH',
    description: 'Security group sg-0a1b2c3d allows SSH (port 22) from 0.0.0.0/0.',
    category: 'Infrastructure',
    severity: 'high',
    status: 'fail',
    provider: 'AWS',
    remediation: '1. Go to EC2 → Security Groups → Select the group.\n2. Edit inbound rules.\n3. Restrict SSH to your office IP or VPN CIDR block.\n4. Consider using AWS Systems Manager Session Manager instead of SSH.',
    estimatedFix: '5 min',
  },
  {
    id: 'INF-003',
    title: 'CloudTrail logging enabled',
    description: 'AWS CloudTrail is enabled and logging API calls across all regions.',
    category: 'Infrastructure',
    severity: 'passed',
    status: 'pass',
    provider: 'AWS',
    remediation: '',
    estimatedFix: '',
  },
  {
    id: 'DAT-001',
    title: 'RDS encryption at rest enabled',
    description: 'All RDS instances have encryption at rest enabled.',
    category: 'Data',
    severity: 'passed',
    status: 'pass',
    provider: 'AWS',
    remediation: '',
    estimatedFix: '',
  },
  {
    id: 'DAT-002',
    title: 'S3 default encryption not enabled',
    description: '1 S3 bucket does not have default encryption configured.',
    category: 'Data',
    severity: 'medium',
    status: 'fail',
    provider: 'AWS',
    remediation: '1. Go to S3 → Select the bucket → Properties.\n2. Under "Default encryption", click Edit.\n3. Enable SSE-S3 or SSE-KMS encryption.\n4. Click Save changes.',
    estimatedFix: '5 min',
  },
  {
    id: 'APP-001',
    title: 'GitHub branch protection on main',
    description: 'The main branch has branch protection rules with required reviews enabled.',
    category: 'Application',
    severity: 'passed',
    status: 'pass',
    provider: 'GitHub',
    remediation: '',
    estimatedFix: '',
  },
  {
    id: 'APP-002',
    title: 'Dependabot alerts unresolved',
    description: '7 Dependabot security alerts are open across 3 repositories.',
    category: 'Application',
    severity: 'high',
    status: 'fail',
    provider: 'GitHub',
    remediation: '1. Go to each repository → Security → Dependabot alerts.\n2. Review each alert and the suggested fix.\n3. Merge Dependabot PRs or manually update the dependency.\n4. Dismiss alerts only if the vulnerability is not exploitable in your context.',
    estimatedFix: '30 min',
  },
  {
    id: 'APP-003',
    title: 'Secret scanning enabled',
    description: 'GitHub secret scanning is enabled on all repositories.',
    category: 'Application',
    severity: 'passed',
    status: 'pass',
    provider: 'GitHub',
    remediation: '',
    estimatedFix: '',
  },
  {
    id: 'OPS-001',
    title: 'Google Workspace 2FA enforcement',
    description: 'Two-factor authentication is enforced for all users in the organization.',
    category: 'Operational',
    severity: 'passed',
    status: 'pass',
    provider: 'Google Workspace',
    remediation: '',
    estimatedFix: '',
  },
  {
    id: 'OPS-002',
    title: 'No password policy configured',
    description: 'Google Workspace does not enforce a minimum password length or complexity requirements.',
    category: 'Operational',
    severity: 'medium',
    status: 'fail',
    provider: 'AWS',
    remediation: '1. Go to Google Admin → Security → Authentication → Password management.\n2. Set minimum password length to 12+ characters.\n3. Enable password strength enforcement.\n4. Set password expiration to 90 days (optional but recommended for compliance).',
    estimatedFix: '5 min',
  },
  {
    id: 'OPS-003',
    title: 'Backup strategy documented',
    description: 'No documented backup and disaster recovery plan was found.',
    category: 'Operational',
    severity: 'high',
    status: 'fail',
    provider: 'AWS',
    remediation: '1. Document backup frequency, retention periods, and recovery procedures.\n2. Verify automated backups are enabled for all critical databases.\n3. Test restore procedures quarterly.\n4. Store documentation in an accessible, version-controlled location.',
    estimatedFix: '2 hours',
  },
]

export function getScore(): number {
  const total = checks.length
  const passed = checks.filter(c => c.status === 'pass').length
  return Math.round((passed / total) * 100)
}

export function getGrade(score: number): string {
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 70) return 'C'
  if (score >= 60) return 'D'
  return 'F'
}

export function getCategoryScores(): { category: Category; passed: number; total: number; score: number }[] {
  const categories: Category[] = ['Identity', 'Infrastructure', 'Data', 'Application', 'Operational']
  return categories.map(category => {
    const catChecks = checks.filter(c => c.category === category)
    const passed = catChecks.filter(c => c.status === 'pass').length
    return { category, passed, total: catChecks.length, score: Math.round((passed / catChecks.length) * 100) }
  })
}

export const scanMeta = {
  scanDate: '2026-02-25T08:00:00Z',
  duration: '2m 34s',
  providers: ['AWS', 'GitHub', 'Google Workspace'],
  totalChecks: checks.length,
  orgName: 'Acme Corp',
}
