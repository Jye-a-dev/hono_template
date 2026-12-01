export interface HealthStatus {
  status: 'ok';
  uptime: number;
  version: string;
  environment: string;
}
