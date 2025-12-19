import { NextRequest, NextResponse } from 'next/server'

interface EstimateRequest {
  problem_statement: string
  model: string
  monthly_queries: number
  rai_enabled: boolean
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as EstimateRequest

    // Validate request
    if (!body.problem_statement || !body.model) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Build the message to send to the agent
    const agentMessage = `
Problem Statement: ${body.problem_statement}

Please analyze this architecture use case and provide:
1. Recommended agent architecture
2. Component breakdown with costs
3. Token usage estimates (using ${body.model} model)
4. Total cost projections for ${body.monthly_queries} monthly queries
${body.rai_enabled ? '5. Enable RAI (Retrieval Augmented Indexing) for better accuracy' : ''}

Provide detailed cost analysis including setup costs, monthly recurring costs, and optimization recommendations.
    `.trim()

    // Call the existing /api/agent endpoint
    const agentResponse = await fetch(`${process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : 'http://localhost:3000'}/api/agent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agent_id: '69453ac78c35493b7de6ebfc',
        message: agentMessage,
      }),
    })

    if (!agentResponse.ok) {
      return NextResponse.json(
        { success: false, error: 'Failed to call agent API' },
        { status: 500 }
      )
    }

    const agentData = await agentResponse.json()

    // Return the agent response
    return NextResponse.json({
      success: agentData.success,
      response: agentData.response,
      raw_response: agentData.raw_response,
      agent_id: agentData.agent_id,
      user_id: agentData.user_id,
      session_id: agentData.session_id,
      timestamp: agentData.timestamp,
    })
  } catch (error) {
    console.error('Error in /api/estimate:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
