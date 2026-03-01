export interface GameAnalyzed {
  game_name: string;
  core_mechanics: string;
  engagement_hooks: string;
  monetization_model: string;
  popularity_data: string;
}

export interface DevelopmentFeasibility {
  complexity: string;
  team_size: string;
  timeline: string;
  tech_stack: string;
  key_challenges: string;
}

export interface ResearchData {
  games_analyzed: GameAnalyzed[];
  existing_fusions: string;
  market_insights: string;
}

export interface FusionReport {
  id: string;
  fusion_name: string;
  elevator_pitch: string;
  fusion_concept_overview: string;
  gameplay_mechanics: string;
  development_feasibility: DevelopmentFeasibility;
  monetization_strategy: string;
  market_comparison: string;
  research_data: ResearchData;
  target_audience_fit: string;
  report_format: string;
  games_input: string;
  target_audience: string;
  monetization_goals: string[];
  created_at: string;
}

export type ViewType = 'dashboard' | 'new-fusion' | 'report' | 'history';
