import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { timeout } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

interface ModuleSummary {
  module: string;
  entities: number;
  readable: boolean;
}

interface EntitySummary {
  name: string;
  entity: string;
  module: string;
  fields: number;
  readable: boolean;
}

interface EntityField {
  name: string;
  type: string;
  association: boolean;
  sensitive: boolean;
  queryable: boolean;
}

interface SystemOverview {
  modules: ModuleSummary[];
  entities: EntitySummary[];
}

interface ToolResult {
  tool: string;
  success: boolean;
  data: any;
  notes: string[];
}

interface ChatToolTrace {
  tool: string;
  arguments: Record<string, unknown>;
  success: boolean;
  note: string | null;
}

interface ChatAnswer {
  answer: string;
  provider: string;
  model: string;
  toolCalls: ChatToolTrace[];
}

interface FilterRow {
  field: string;
  operator: string;
  value: string;
}

interface MetricRow {
  function: string;
  field: string;
}

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-assistant.component.html',
  styleUrl: './ai-assistant.component.scss',
})
export class AiAssistantComponent implements OnInit {
  private readonly base = `${environment.apiUrl}/api/ai/tools`;

  readonly operators = [
    'EQUALS', 'NOT_EQUALS', 'CONTAINS', 'STARTS_WITH',
    'GREATER_THAN', 'GREATER_OR_EQUAL', 'LESS_THAN', 'LESS_OR_EQUAL', 'IN', 'IS_NULL',
  ];
  readonly functions = ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'];

  modules: ModuleSummary[] = [];
  entities: EntitySummary[] = [];
  fields: EntityField[] = [];

  selectedEntity = '';
  selectedFields: string[] = [];
  mode: 'records' | 'report' = 'records';
  filters: FilterRow[] = [];
  sortField = '';
  sortDesc = true;
  limit = 25;
  groupBy = '';
  metrics: MetricRow[] = [{ function: 'COUNT', field: '' }];

  loadingSystem = false;
  loadingFields = false;
  running = false;
  errorMessage = '';
  resultColumns: string[] = [];
  resultRows: Record<string, unknown>[] = [];
  resultSummary = '';

  chatMessage = '';
  chatLoading = false;
  chatAnswer: ChatAnswer | null = null;
  chatError = '';

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.loadSystem();
  }

  get entityOptions(): EntitySummary[] {
    return this.entities.filter(entity => entity.readable);
  }

  get fieldOptions(): EntityField[] {
    return this.fields.filter(field => field.queryable);
  }

  get selectedEntitySummary(): EntitySummary | undefined {
    return this.entities.find(entity => entity.name === this.selectedEntity);
  }

  loadSystem(): void {
    this.loadingSystem = true;
    this.errorMessage = '';
    this.http.get<SystemOverview>(`${this.base}/system`).pipe(timeout(15000)).subscribe({
      next: overview => {
        this.modules = overview.modules ?? [];
        this.entities = overview.entities ?? [];
        this.loadingSystem = false;
        const first = this.entityOptions[0];
        if (first && !this.selectedEntity) {
          this.selectEntity(first.name);
        }
      },
      error: () => {
        this.errorMessage = 'Could not load the AI system catalogue. Check your permissions and connection.';
        this.loadingSystem = false;
      },
    });
  }

  selectEntity(name: string): void {
    this.selectedEntity = name;
    this.selectedFields = [];
    this.filters = [];
    this.sortField = '';
    this.groupBy = '';
    this.metrics = [{ function: 'COUNT', field: '' }];
    this.fields = [];
    this.loadingFields = true;
    this.http.get<EntityField[]>(`${this.base}/entities/${encodeURIComponent(name)}`)
      .pipe(timeout(15000)).subscribe({
        next: fields => {
          this.fields = fields ?? [];
          this.loadingFields = false;
          const firstText = this.fieldOptions.find(field => field.type === 'String');
          this.sortField = this.fieldOptions.some(field => field.name === 'createdDate')
            ? 'createdDate'
            : (this.fieldOptions[0]?.name ?? '');
          this.filters = [{
            field: firstText?.name ?? this.fieldOptions[0]?.name ?? '',
            operator: firstText ? 'CONTAINS' : 'EQUALS',
            value: '',
          }];
        },
        error: () => {
          this.errorMessage = 'Could not load fields for the selected entity.';
          this.loadingFields = false;
        },
      });
  }

  onEntityChange(name: string): void {
    this.selectEntity(name);
  }

  toggleField(name: string, checked: boolean): void {
    if (checked) {
      if (!this.selectedFields.includes(name)) {
        this.selectedFields.push(name);
      }
    } else {
      this.selectedFields = this.selectedFields.filter(field => field !== name);
    }
  }

  addFilter(): void {
    this.filters.push({
      field: this.fieldOptions[0]?.name ?? '',
      operator: 'EQUALS',
      value: '',
    });
  }

  removeFilter(index: number): void {
    this.filters.splice(index, 1);
  }

  addMetric(): void {
    this.metrics.push({ function: 'COUNT', field: '' });
  }

  removeMetric(index: number): void {
    if (this.metrics.length > 1) {
      this.metrics.splice(index, 1);
    }
  }

  run(): void {
    if (!this.selectedEntity) {
      this.errorMessage = 'Select an entity first.';
      return;
    }
    this.running = true;
    this.errorMessage = '';
    this.resultSummary = '';

    const activeFilters = this.filters
      .filter(row => row.field && (row.value !== '' || row.operator === 'IS_NULL'))
      .map(row => ({ field: row.field, operator: row.operator, value: row.value }));

    const arguments_: Record<string, unknown> = {
      entity: this.selectedEntity,
      limit: Number(this.limit) || 25,
    };
    if (activeFilters.length) {
      arguments_['filters'] = activeFilters;
    }

    const tool = this.mode === 'report' ? 'aggregate_records' : 'query_records';
    if (this.mode === 'report') {
      if (this.groupBy) {
        arguments_['groupBy'] = this.groupBy;
      }
      arguments_['metrics'] = this.metrics.map(metric => ({
        function: metric.function,
        field: metric.field || undefined,
      }));
    } else {
      if (this.selectedFields.length) {
        arguments_['fields'] = this.selectedFields;
      }
      if (this.sortField) {
        arguments_['sort'] = (this.sortDesc ? '-' : '') + this.sortField;
      }
    }

    this.http.post<ToolResult>(`${this.base}/invoke`, { tool, arguments: arguments_ })
      .pipe(timeout(30000)).subscribe({
        next: result => {
          this.running = false;
          if (!result.success) {
            this.errorMessage = result.notes?.join('; ') || 'The report could not be generated.';
            return;
          }
          const rows = Array.isArray(result.data) ? result.data as Record<string, unknown>[] : [];
          this.resultRows = rows;
          this.resultColumns = this.columnsOf(rows);
          this.resultSummary = rows.length
            ? `${rows.length} row${rows.length === 1 ? '' : 's'} returned`
            : 'No matching records. Adjust the filters and try again.';
        },
        error: err => {
          this.running = false;
          this.errorMessage = err?.error?.message || 'Could not run the report.';
        },
      });
  }

  ask(): void {
    const message = this.chatMessage.trim();
    if (!message) {
      return;
    }
    this.chatLoading = true;
    this.chatError = '';
    this.chatAnswer = null;
    this.http.post<ChatAnswer>(`${this.base}/chat`, { message })
      .pipe(timeout(120000)).subscribe({
        next: answer => {
          this.chatAnswer = answer;
          this.chatLoading = false;
        },
        error: err => {
          this.chatError = err?.error?.message || 'The assistant could not answer right now.';
          this.chatLoading = false;
        },
      });
  }

  displayValue(value: unknown): string {
    if (value === null || value === undefined) {
      return '—';
    }
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    return String(value);
  }

  private columnsOf(rows: Record<string, unknown>[]): string[] {
    const columns: string[] = [];
    for (const row of rows) {
      for (const key of Object.keys(row)) {
        if (!columns.includes(key)) {
          columns.push(key);
        }
      }
    }
    return columns;
  }
}
