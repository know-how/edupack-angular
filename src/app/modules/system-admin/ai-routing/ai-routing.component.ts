import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { timeout } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

interface TaskMapping {
  taskType: string;
  providerId: string;
  providerName: string;
  modelId: string;
  modelName: string;
  active: boolean;
}

interface ModelOption {
  providerId: string;
  providerName: string;
  modelId: string;
  displayName: string;
  state: string;
  supportsChat: boolean;
  supportsEmbedding: boolean;
  supportsVision: boolean;
  visibleToUsers: boolean;
  isDefault: boolean;
  allowedRoles: string;
}

interface HealthSummary {
  providerId: string;
  providerName: string;
  connected: boolean;
  lastStatus: string;
  latencyMs: number | null;
  successRate: number | null;
  samples: number;
  lastChecked: string | null;
  lastError: string | null;
}

interface RoutingView {
  mappings: TaskMapping[];
  models: ModelOption[];
  health: HealthSummary[];
}

@Component({
  selector: 'app-ai-routing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-routing.component.html',
  styleUrl: './ai-routing.component.scss',
})
export class AiRoutingComponent implements OnInit {
  private readonly base = `${environment.apiUrl}/api/admin/ai`;

  readonly taskTypes = ['CHAT', 'EMBEDDING', 'VISION'];
  readonly states = ['ACTIVE', 'INACTIVE', 'MAINTENANCE'];

  view: RoutingView = { mappings: [], models: [], health: [] };
  selections: Record<string, string> = {};
  pingInFlight: Record<string, boolean> = {};

  loading = true;
  busy = false;
  errorMessage = '';
  successMessage = '';

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';
    this.http.get<RoutingView>(`${this.base}/routing`).pipe(timeout(15000)).subscribe({
      next: view => {
        this.view = view ?? { mappings: [], models: [], health: [] };
        this.syncSelections();
        this.loading = false;
      },
      error: err => {
        this.errorMessage = err?.error?.message || 'Could not load AI routing and health.';
        this.loading = false;
      },
    });
  }

  mappingFor(taskType: string): TaskMapping | undefined {
    return this.view.mappings.find(mapping => mapping.taskType === taskType);
  }

  modelsForTask(taskType: string): ModelOption[] {
    return this.view.models.filter(model => {
      if (model.state !== 'ACTIVE') {
        return false;
      }
      switch (taskType) {
        case 'CHAT': return model.supportsChat;
        case 'EMBEDDING': return model.supportsEmbedding;
        case 'VISION': return model.supportsVision;
        default: return false;
      }
    });
  }

  capabilityLabel(taskType: string): string {
    switch (taskType) {
      case 'CHAT': return 'Chat completions';
      case 'EMBEDDING': return 'Embeddings';
      case 'VISION': return 'Vision';
      default: return taskType;
    }
  }

  saveTask(taskType: string): void {
    const selection = this.selections[taskType];
    if (!selection) {
      this.errorMessage = `Select a model for ${taskType}.`;
      return;
    }
    const [providerId, modelId] = selection.split('|');
    this.busy = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.http.put(`${this.base}/routing/${taskType}`, { providerId, modelId })
      .pipe(timeout(15000)).subscribe({
        next: () => {
          this.busy = false;
          this.successMessage = `${taskType} routing saved.`;
          this.load();
        },
        error: err => {
          this.busy = false;
          this.errorMessage = err?.error?.message || `Could not save ${taskType} routing.`;
        },
      });
  }

  clearTask(taskType: string): void {
    this.busy = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.http.delete(`${this.base}/routing/${taskType}`).pipe(timeout(15000)).subscribe({
      next: () => {
        this.busy = false;
        this.successMessage = `${taskType} routing cleared; the fallback chain applies.`;
        this.load();
      },
      error: err => {
        this.busy = false;
        this.errorMessage = err?.error?.message || `Could not clear ${taskType} routing.`;
      },
    });
  }

  ping(providerId: string): void {
    this.pingInFlight[providerId] = true;
    this.errorMessage = '';
    this.http.post<HealthSummary>(`${this.base}/health/ping/${encodeURIComponent(providerId)}`, {})
      .pipe(timeout(30000)).subscribe({
        next: summary => {
          this.pingInFlight[providerId] = false;
          this.view.health = this.view.health.map(row =>
            row.providerId === summary.providerId ? summary : row);
        },
        error: err => {
          this.pingInFlight[providerId] = false;
          this.errorMessage = err?.error?.message || `Could not ping ${providerId}.`;
        },
      });
  }

  saveModel(model: ModelOption): void {
    this.busy = true;
    this.errorMessage = '';
    this.successMessage = '';
    const body = {
      state: model.state,
      visibleToUsers: model.visibleToUsers,
      isDefault: model.isDefault,
      allowedRoles: model.allowedRoles,
    };
    this.http.put(`${this.base}/models/${encodeURIComponent(model.providerId)}/${encodeURIComponent(model.modelId)}/settings`, body)
      .pipe(timeout(15000)).subscribe({
        next: () => {
          this.busy = false;
          this.successMessage = `Model ${model.displayName} updated.`;
          this.load();
        },
        error: err => {
          this.busy = false;
          this.errorMessage = err?.error?.message || 'Could not update the model.';
        },
      });
  }

  successRateLabel(rate: number | null): string {
    return rate == null ? '—' : `${Math.round(rate * 100)}%`;
  }

  stateClass(state: string): string {
    switch (state) {
      case 'ACTIVE': return 'state-active';
      case 'MAINTENANCE': return 'state-maintenance';
      default: return 'state-inactive';
    }
  }

  private syncSelections(): void {
    for (const taskType of this.taskTypes) {
      const mapping = this.mappingFor(taskType);
      this.selections[taskType] = mapping ? `${mapping.providerId}|${mapping.modelId}` : '';
    }
  }
}
