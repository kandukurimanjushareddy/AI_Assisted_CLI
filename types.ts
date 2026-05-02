
export enum CommandStatus {
  SUCCESS = 'Success',
  BLOCKED = 'Blocked',
  FAILED = 'Failed',
  PENDING = 'Pending'
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface Activity {
  id: string;
  command: string;
  status: CommandStatus;
  time: string;
  risk: RiskLevel;
}

export interface CommandAIResponse {
  command: string;
  explanation: string;
  riskLevel: RiskLevel;
  potentialImpact: string;
}

export type ViewType = 'dashboard' | 'terminal' | 'history' | 'alerts' | 'architecture' | 'settings';
