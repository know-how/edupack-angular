import { CommonModule } from '@angular/common';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { timeout } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

interface ProviderHealth {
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

interface HealthView {
  status: string;
  provider: string;
  baseUrl: string;
  chatModel: string;
  embeddingModel: string;
  apiKeyConfigured: boolean;
  taskRoutingConfigured: boolean;
  ragEnabled: boolean;
  toolsEnabled: boolean;
  documents: number;
  chunks: number;
  interactions24h: number;
  successRate: number;
  providers: ProviderHealth[];
}

interface InteractionEntry {
  id: number;
  type: string;
  actor: string | null;
  question: string | null;
  answer: string | null;
  provider: string | null;
  model: string | null;
  toolName: string | null;
  toolArguments: string | null;
  citations: number | null;
  confidence: number | null;
  latencyMs: number | null;
  success: boolean;
  error: string | null;
  createdAt: string;
}

interface TypeStat {
  type: string;
  total: number;
  successes: number;
  avgLatencyMs: number | null;
}

interface ModelStat {
  provider: string;
  model: string;
  total: number;
}

interface InteractionStats {
  total: number;
  successes: number;
  successRate: number;
  avgLatencyMs: number | null;
  last24h: number;
  byType: TypeStat[];
  byModel: ModelStat[];
}

@Component({
  selector: 'app-ai-observability',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-observability.component.html',
  styleUrl: './ai-observability.component.scss',
})
export class AiObservabilityComponent implements OnInit {
  private readonly adminBase = `${environment.apiUrl}/api/admin/ai`;

  health: HealthView | null = null;
  stats: InteractionStats | null = null;
  interactions: InteractionEntry[] = [];

  loading = true;
  errorMessage = '';

  typeFilter = '';
  successFilter = '';
  actorFilter = '';
  days = 7;
  limit = 50;

  readonly types = ['', 'SEARCH', 'TOOL_CHAT', 'RAG_ASK'];

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.loadHealth();
    this.loadStats();
    this.loadInteractions();
  }

  loadHealth(): void {
    this.loading = true;
    this.errorMessage = '';
    this.http.get<HealthView>(`${environment.apiUrl}/api/ai/health`).pipe(timeout(15000)).subscribe({
      next: health => {
        this.health = health;
        this.loading = false;
      },
      error: err => {
        this.errorMessage = err?.error?.message || 'Could not load AI health.';
        this.loading = false;
      },
    });
  }

  loadStats(): void {
    this.http.get<InteractionStats>(`${this.adminBase}/interactions/stats?days=${this.days}`)
      .pipe(timeout(15000)).subscribe({
        next: stats => this.stats = stats,
        error: () => this.stats = null,
      });
  }

  loadInteractions(): void {
    let params = new HttpParams().set('limit', this.limit.toString());
    if (this.typeFilter) {
      params = params.set('type', this.typeFilter);
    }
    if (this.successFilter) {
      params = params.set('success', this.successFilter);
    }
    if (this.actorFilter.trim()) {
      params = params.set('actor', this.actorFilter.trim());
    }
    this.http.get<InteractionEntry[]>(`${this.adminBase}/interactions`, { params })
      .pipe(timeout(15000)).subscribe({
        next: entries => this.interactions = entries ?? [],
        error: () => this.interactions = [],
      });
  }

  percent(rate: number | null | undefined): string {
    return rate == null ? '—' : `${Math.round(rate * 100)}%`;
  }

  confidenceLabel(value: number | null): string {
    return value == null ? '—' : `${Math.round(value * 100)}%`;
  }

  short(text: string | null, limit = 110): string {
    if (!text) {
      return '—';
    }
    return text.length <= limit ? text : `${text.slice(0, limit)}…`;
  }

  typeClass(type: string): string {
    switch (type) {
      case 'RAG_ASK': return 'type-rag';
      case 'TOOL_CHAT': return 'type-tool';
      default: return 'type-search';
    }
  }
}
