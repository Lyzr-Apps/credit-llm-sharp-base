'use client'

import { useState, useCallback } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  DollarSign,
  Loader2,
  RefreshCw,
  TrendingUp,
  Zap,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// ============================================================================
// AGENT CONFIGURATION
// ============================================================================
const AGENT_ID = '69453ac78c35493b7de6ebfc'

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface ComponentBreakdown {
  count?: number
  monthlyCount?: number
  unitCost: number
  totalCost: number
  description: string
  creationCost?: number
  monthlyRetrievals?: number
  retrievalUnitCost?: number
  enabled?: boolean
}

interface ComponentsData {
  agents: ComponentBreakdown
  sessions: ComponentBreakdown
  knowledgeBases: ComponentBreakdown
  tools: ComponentBreakdown
  rai: ComponentBreakdown
}

interface TokenData {
  model: string
  inputTokensPerQuery: number
  outputTokensPerQuery: number
  monthlyQueries: number
  estimatedTotalInputTokens: number
  estimatedTotalOutputTokens: number
  inputTokenUnitCost: number
  outputTokenUnitCost: number
  totalTokenCost: number
  description: string
}

interface CostsBreakdown {
  creationCosts: number
  usageCosts: number
  tokenCosts: number
}

interface CostsData {
  oneTimeSetupCost: number
  monthlyCost: number
  totalAnnualCost: number
  breakdown: CostsBreakdown
  costPerQuery: number
}

interface Agent {
  name: string
  role: string
  components: string[]
}

interface ArchitectureData {
  type: string
  agents: Agent[]
  description: string
}

interface CostEstimatorResponse {
  architecture: ArchitectureData
  components: ComponentsData
  tokens: TokenData
  costs: CostsData
  recommendations: string[]
}

interface APIResponse {
  success: boolean
  response: CostEstimatorResponse
  raw_response?: string
  agent_id: string
  user_id: string
  session_id: string
  timestamp: string
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value)
}

const formatNumber = (value: number): string => {
  if (value >= 1000000) {
    return (value / 1000000).toFixed(1) + 'M'
  }
  if (value >= 1000) {
    return (value / 1000).toFixed(1) + 'K'
  }
  return value.toFixed(0)
}

const SAMPLE_PROBLEM = `Build a customer support chatbot that:
- Answers questions from product documentation
- Handles ticket creation in Zendesk
- Supports 5,000 queries per month
- Uses retrieval-augmented generation for accuracy`

// ============================================================================
// SAMPLE DATA (DEFAULT STATE)
// ============================================================================

const SAMPLE_RESPONSE: CostEstimatorResponse = {
  architecture: {
    type: 'Single Agent',
    agents: [
      {
        name: 'Customer Support Chatbot',
        role: 'Handles customer queries, retrieves information from product documentation, and creates support tickets in Zendesk when required.',
        components: [
          'Product Documentation Knowledge Base',
          'Zendesk Integration',
        ],
      },
    ],
    description:
      'A single agent serves as the customer support interface, leveraging a knowledge base containing product documentation for answering queries and integrating with Zendesk to create tickets for escalated issues.',
  },
  components: {
    agents: {
      count: 1,
      unitCost: 0.05,
      totalCost: 0.05,
      description: 'One agent for customer support chatbot.',
    },
    sessions: {
      monthlyCount: 5000,
      unitCost: 0.05,
      totalCost: 250,
      description: 'Each customer query initiates a session. Estimated 5000 sessions monthly.',
    },
    knowledgeBases: {
      count: 1,
      creationCost: 1.0,
      monthlyRetrievals: 5000,
      retrievalUnitCost: 0.05,
      totalCost: 251.0,
      description:
        'One-time creation for product documentation KB; each query triggers a KB retrieval (5000/month).',
    },
    tools: {
      count: 1,
      unitCost: 0.1,
      totalCost: 0.1,
      description: 'Integration with Zendesk for ticket creation.',
    },
    rai: {
      enabled: true,
      monthlyCount: 5000,
      unitCost: 0.01,
      totalCost: 50,
      description:
        'RAI (Retrieval Augmented Indexing) enabled for better KB retrieval accuracy; applied at each query.',
    },
  },
  tokens: {
    model: 'gpt-5-mini',
    inputTokensPerQuery: 2000,
    outputTokensPerQuery: 1000,
    monthlyQueries: 5000,
    estimatedTotalInputTokens: 10000000,
    estimatedTotalOutputTokens: 5000000,
    inputTokenUnitCost: 2e-05,
    outputTokenUnitCost: 4e-05,
    totalTokenCost: 400,
    description:
      'Estimated per-query token usage for medium-complexity knowledge-based support: 2000 input & 1000 output tokens. Applied across 5000 queries per month.',
  },
  costs: {
    oneTimeSetupCost: 1.15,
    monthlyCost: 951,
    totalAnnualCost: 11413.15,
    breakdown: {
      creationCosts: 1.15,
      usageCosts: 551,
      tokenCosts: 400,
    },
    costPerQuery: 0.1902,
  },
  recommendations: [
    'If response quality remains acceptable, consider using GPT-5 Nano to further reduce token costs.',
    'Reduce KB retrievals by implementing basic intent filtering—if some queries don\'t require documentation lookup.',
    'Monitor Zendesk ticket creation volume; reducing unnecessary ticketing can save integration/API and organizational costs.',
    'Review monthly query and token usage after launch to fine-tune architecture and manage costs.',
  ],
}

// ============================================================================
// COMPONENTS
// ============================================================================

function ArchitectureDiagram({ data }: { data: ArchitectureData }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-600" />
          Architecture Overview
        </CardTitle>
        <CardDescription>{data.type}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">{data.description}</p>

          <div className="space-y-3">
            {data.agents.map((agent, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                <div className="flex items-start gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{agent.name}</h4>
                    <p className="text-xs text-gray-600 mt-1">{agent.role}</p>
                  </div>
                </div>

                {agent.components.length > 0 && (
                  <div className="ml-4 mt-2 space-y-1">
                    <p className="text-xs font-medium text-gray-600">Components:</p>
                    {agent.components.map((comp, cidx) => (
                      <div key={cidx} className="text-xs text-gray-700 ml-2">
                        • {comp}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ComponentsTable({ data }: { data: ComponentsData }) {
  const components = [
    { name: 'Agents', key: 'agents', icon: '🤖' },
    { name: 'Sessions', key: 'sessions', icon: '💬' },
    { name: 'Knowledge Bases', key: 'knowledgeBases', icon: '📚' },
    { name: 'Tools', key: 'tools', icon: '🔧' },
    { name: 'RAI (Retrieval Augmented Indexing)', key: 'rai', icon: '⚡' },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          Components Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead className="text-gray-700 font-semibold">Component</TableHead>
                <TableHead className="text-gray-700 font-semibold text-right">Qty</TableHead>
                <TableHead className="text-gray-700 font-semibold text-right">Unit Price</TableHead>
                <TableHead className="text-gray-700 font-semibold text-right">Subtotal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {components.map((comp, idx) => {
                const compData = data[comp.key as keyof ComponentsData]
                const quantity = (compData as any).count ?? (compData as any).monthlyCount ?? 1
                const unitPrice = (compData as any).unitCost ?? (compData as any).retrievalUnitCost ?? 0

                return (
                  <TableRow
                    key={idx}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50 hover:bg-gray-50'}
                  >
                    <TableCell>
                      <div className="font-medium text-gray-900">{comp.name}</div>
                      <div className="text-xs text-gray-600 mt-1">
                        {compData.description}
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-gray-700 font-medium">
                      {formatNumber(quantity)}
                    </TableCell>
                    <TableCell className="text-right text-gray-700">
                      {formatCurrency(unitPrice)}
                    </TableCell>
                    <TableCell className="text-right font-semibold text-gray-900">
                      {formatCurrency(compData.totalCost)}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

function TokenEstimation({ data }: { data: TokenData }) {
  const inputCost = data.estimatedTotalInputTokens * data.inputTokenUnitCost
  const outputCost = data.estimatedTotalOutputTokens * data.outputTokenUnitCost

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-600" />
          Token Estimation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
              <div className="text-xs text-gray-600 font-medium mb-1">Model</div>
              <div className="font-semibold text-gray-900">{data.model}</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
              <div className="text-xs text-gray-600 font-medium mb-1">Monthly Queries</div>
              <div className="font-semibold text-gray-900">{formatNumber(data.monthlyQueries)}</div>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Input Tokens/Query</span>
              <span className="font-medium text-gray-900">
                {formatNumber(data.inputTokensPerQuery)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Output Tokens/Query</span>
              <span className="font-medium text-gray-900">
                {formatNumber(data.outputTokensPerQuery)}
              </span>
            </div>

            <Separator />

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Input Tokens</span>
              <span className="font-medium text-gray-900">
                {formatNumber(data.estimatedTotalInputTokens)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Output Tokens</span>
              <span className="font-medium text-gray-900">
                {formatNumber(data.estimatedTotalOutputTokens)}
              </span>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                <div className="text-xs text-gray-600 font-medium mb-1">Input Cost</div>
                <div className="font-semibold text-gray-900">{formatCurrency(inputCost)}</div>
              </div>
              <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                <div className="text-xs text-gray-600 font-medium mb-1">Output Cost</div>
                <div className="font-semibold text-gray-900">{formatCurrency(outputCost)}</div>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-600 mt-4">{data.description}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function CostSummary({ data }: { data: CostsData }) {
  return (
    <Card className="border-2 border-blue-600">
      <CardHeader className="bg-blue-50">
        <CardTitle className="text-gray-900">Cost Summary</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="text-sm text-gray-600 font-medium mb-2">Monthly Cost</div>
            <div className="text-4xl font-bold text-blue-600">
              {formatCurrency(data.monthlyCost)}
            </div>
            <div className="text-xs text-gray-600 mt-3">
              {formatCurrency(data.costPerQuery)} per query
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="border border-gray-200 rounded-lg p-3">
              <div className="text-xs text-gray-600 font-medium mb-1">Setup (One-Time)</div>
              <div className="font-semibold text-gray-900">
                {formatCurrency(data.oneTimeSetupCost)}
              </div>
            </div>
            <div className="border border-gray-200 rounded-lg p-3">
              <div className="text-xs text-gray-600 font-medium mb-1">Annual</div>
              <div className="font-semibold text-gray-900">
                {formatCurrency(data.totalAnnualCost)}
              </div>
            </div>
            <div className="border border-gray-200 rounded-lg p-3">
              <div className="text-xs text-gray-600 font-medium mb-1">Daily Average</div>
              <div className="font-semibold text-gray-900">
                {formatCurrency(data.monthlyCost / 30)}
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900 text-sm">Cost Breakdown</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Creation Costs</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(data.breakdown.creationCosts)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Usage Costs (Monthly)</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(data.breakdown.usageCosts)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Token Costs (Monthly)</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(data.breakdown.tokenCosts)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function Recommendations({ recommendations }: { recommendations: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-blue-600" />
          Optimization Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
              <p className="text-sm text-gray-700">{rec}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function ResultsPanel({ response }: { response: CostEstimatorResponse | null }) {
  if (!response) {
    return null
  }

  return (
    <div className="space-y-6">
      <ArchitectureDiagram data={response.architecture} />
      <ComponentsTable data={response.components} />
      <TokenEstimation data={response.tokens} />
      <CostSummary data={response.costs} />
      <Recommendations recommendations={response.recommendations} />
    </div>
  )
}

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function HomePage() {
  const [problemStatement, setProblemStatement] = useState(SAMPLE_PROBLEM)
  const [selectedModel, setSelectedModel] = useState('gpt-5-mini')
  const [monthlyQueries, setMonthlyQueries] = useState(5000)
  const [monthlyQueriesInput, setMonthlyQueriesInput] = useState('5000')
  const [raiEnabled, setRaiEnabled] = useState(true)
  const [response, setResponse] = useState<CostEstimatorResponse | null>(SAMPLE_RESPONSE)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSliderChange = (value: number[]) => {
    setMonthlyQueries(value[0])
    setMonthlyQueriesInput(value[0].toString())
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setMonthlyQueriesInput(value)

    const numValue = parseInt(value, 10)
    if (!isNaN(numValue) && numValue >= 100 && numValue <= 100000) {
      setMonthlyQueries(numValue)
    }
  }

  const handleCalculate = useCallback(async () => {
    if (!problemStatement.trim()) {
      setError('Please enter a problem statement')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problem_statement: problemStatement,
          model: selectedModel,
          monthly_queries: monthlyQueries,
          rai_enabled: raiEnabled,
        }),
      })

      const data: APIResponse = await res.json()

      if (data.success && data.response) {
        setResponse(data.response)
        setError(null)
      } else {
        setError(data.response ? 'Failed to analyze architecture' : 'No response from server')
        setResponse(null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setResponse(null)
    } finally {
      setLoading(false)
    }
  }, [problemStatement, selectedModel, monthlyQueries, raiEnabled])

  const handleReset = () => {
    setProblemStatement(SAMPLE_PROBLEM)
    setSelectedModel('gpt-5-mini')
    setMonthlyQueries(5000)
    setMonthlyQueriesInput('5000')
    setRaiEnabled(true)
    setResponse(SAMPLE_RESPONSE)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Cost Estimator</h1>
              <p className="text-sm text-gray-600">
                Architecture Cost Analyzer for Lyzr Agent Framework
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-5 gap-8">
          {/* LEFT PANEL (40%) */}
          <div className="col-span-2">
            <div className="space-y-6">
              {/* Problem Statement */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Problem Statement</CardTitle>
                  <CardDescription>Describe your use case</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={problemStatement}
                    onChange={(e) => setProblemStatement(e.target.value)}
                    placeholder="Enter your problem statement..."
                    className="min-h-[120px] text-sm"
                    maxLength={500}
                  />
                  <div className="text-xs text-gray-600 mt-2">
                    {problemStatement.length}/500 characters
                  </div>
                </CardContent>
              </Card>

              {/* Configuration */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Model Selector */}
                  <div className="space-y-2">
                    <Label htmlFor="model" className="text-sm font-medium">
                      Select Model
                    </Label>
                    <Select value={selectedModel} onValueChange={setSelectedModel}>
                      <SelectTrigger id="model">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gpt-5">GPT-5</SelectItem>
                        <SelectItem value="gpt-5-mini">GPT-5 Mini</SelectItem>
                        <SelectItem value="gpt-5-nano">GPT-5 Nano</SelectItem>
                        <SelectItem value="gpt-4.1">GPT-4.1</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Monthly Queries */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      Monthly Queries: {formatNumber(monthlyQueries)}
                    </Label>
                    <Slider
                      value={[monthlyQueries]}
                      onValueChange={handleSliderChange}
                      min={100}
                      max={100000}
                      step={100}
                      className="w-full"
                    />
                    <Input
                      type="number"
                      value={monthlyQueriesInput}
                      onChange={handleInputChange}
                      min={100}
                      max={100000}
                      className="text-sm"
                      placeholder="Enter number..."
                    />
                    <div className="text-xs text-gray-600">100 - 100,000</div>
                  </div>

                  {/* RAI Toggle */}
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Retrieval Augmented Indexing
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Enable for improved accuracy with knowledge bases
                      </p>
                    </div>
                    <Switch checked={raiEnabled} onCheckedChange={setRaiEnabled} />
                  </div>
                </CardContent>
              </Card>

              {/* Error Message */}
              {error && (
                <div className="flex gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={handleCalculate}
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white h-10"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Calculate Estimate'
                  )}
                </Button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="flex-1 h-10"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL (60%) */}
          <div className="col-span-3">
            {response ? (
              <ScrollArea className="h-[calc(100vh-200px)]">
                <div className="pr-4">
                  <ResultsPanel response={response} />
                </div>
              </ScrollArea>
            ) : (
              <Card className="h-full flex items-center justify-center min-h-[600px]">
                <CardContent className="text-center">
                  <Zap className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 text-sm">
                    {loading ? 'Analyzing your architecture...' : 'Results will appear here'}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
