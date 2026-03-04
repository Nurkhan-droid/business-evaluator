export type BusinessStage = 'idea' | 'mvp' | 'active'
export type RiskTolerance = 'low' | 'medium' | 'high'
export type TimeHorizon = 3 | 6 | 12 | 24
export type BusinessModel = 'b2b' | 'b2c' | 'marketplace' | 'subscription'
export type Currency = 'KZT' | 'USD'

export interface BusinessBasics {
  businessName: string
  industry: string
  targetCountry: string
  stage: BusinessStage
  problemStatement: string
  customerSegment: string
  uniqueValueProposition: string
}

export interface CriteriaWeights {
  marketSize: number
  marketGrowth: number
  customerPain: number
  competitionIntensity: number
  differentiation: number
  pricingPower: number
  distributionChannels: number
  teamStrength: number
  executionCapability: number
  costStructure: number
  fundingAvailability: number
  regulatoryRisk: number
  operationalRisk: number
}

export interface CriteriaScores extends CriteriaWeights {}

export interface FinancialInputs {
  currency: Currency
  initialInvestment: number
  monthlyFixedCosts: number
  unitCostCogs: number
  pricePerUnit: number
  expectedMonthlySales: number
  growthRateMonthly: number
  traffic?: number
  conversionRate?: number
}

export interface Preferences {
  riskTolerance: RiskTolerance
  timeHorizon: TimeHorizon
  businessModel: BusinessModel
}

export interface EvaluatorState {
  step: number
  basics: BusinessBasics
  criteria: CriteriaScores
  financials: FinancialInputs
  preferences: Preferences
}

export interface SuccessBreakdown {
  market: number
  product: number
  team: number
  finance: number
  competition: number
  risks: number
}

export interface EvaluationResults {
  successRate: number
  breakdown: SuccessBreakdown
  confidence: 'low' | 'medium' | 'high'
  topStrengths: string[]
  topRisks: string[]
  roi: number
  breakEvenMonth: number
  breakEvenRevenue: number
  paybackMonths: number
  monthlyProjections: { month: number; profit: number; cumulative: number }[]
  sensitivity: { scenario: string; roi: number; breakEvenMonth: number }[]
  roadmap: RoadmapPhase[]
}

export interface RoadmapPhase {
  title: string
  period: string
  items: string[]
}
