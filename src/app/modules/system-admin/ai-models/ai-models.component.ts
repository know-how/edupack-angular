import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TimeoutError, finalize, timeout } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

interface AiProvider {
  id: string;
  name: string;
  vendor: string;
  baseUrl: string;
  description: string;
}

interface AiModel {
  id: string;
  name: string;
  contextWindow: number;
  supportsChat: boolean;
  supportsEmbedding: boolean;
  supportsVision: boolean;
  supportsTools: boolean;
  supportsReasoning: boolean;
}

type ModelForm = AiModel;

@Component({
  selector: 'app-ai-models',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './ai-models.component.html',
  styleUrl: './ai-models.component.scss'
})
export class AiModelsComponent implements OnInit {
  private readonly providersEndpoint = `${environment.apiUrl}/api/ai/providers`;

  providers: AiProvider[] = [];
  models: AiModel[] = [];
  selectedProviderId = '';
  formOpen = false;
  editingModelId: string | null = null;
  loadingProviders = true;
  loadingModels = false;
  saving = false;
  errorMessage = '';
  successMessage = '';
  form: ModelForm = this.emptyForm();

  constructor(private readonly http: HttpClient, private readonly route: ActivatedRoute) {}

  ngOnInit(): void {
    const requestedProvider = this.route.snapshot.queryParamMap.get('provider');
    this.http.get<AiProvider[]>(this.providersEndpoint).pipe(timeout(15000)).subscribe({
      next: providers => {
        this.providers = providers;
        this.loadingProviders = false;
        if (providers.length) {
          this.selectedProviderId = providers.some(provider => provider.id === requestedProvider)
            ? requestedProvider!
            : providers[0].id;
          this.loadModels();
        }
      },
      error: error => {
        this.errorMessage = this.errorText(error, 'Could not load providers.');
        this.loadingProviders = false;
      }
    });
  }

  loadModels(): void {
    if (!this.selectedProviderId) {
      this.models = [];
      return;
    }
    this.loadingModels = true;
    this.errorMessage = '';
    this.http.get<AiModel[]>(this.modelsEndpoint).pipe(timeout(15000)).subscribe({
      next: models => {
        this.models = models;
        this.loadingModels = false;
      },
      error: error => {
        this.errorMessage = this.errorText(error, 'Could not load the model catalog.');
        this.loadingModels = false;
      }
    });
  }

  openCreateForm(): void {
    this.editingModelId = null;
    this.form = this.emptyForm();
    this.formOpen = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  openEditForm(model: AiModel): void {
    this.editingModelId = model.id;
    this.form = { ...model };
    this.formOpen = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  saveModel(): void {
    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';
    const url = this.modelsEndpoint;
    const request = this.editingModelId
      ? this.http.put<AiModel>(`${url}/${encodeURIComponent(this.editingModelId)}`, this.form)
      : this.http.post<AiModel>(url, this.form);

    request.pipe(
      timeout(15000),
      finalize(() => this.saving = false)
    ).subscribe({
      next: () => {
        this.formOpen = false;
        this.successMessage = this.editingModelId ? 'Model updated.' : 'Model added.';
        this.loadModels();
      },
      error: error => {
        this.errorMessage = this.errorText(error, 'Could not save this model.');
      }
    });
  }

  deleteModel(model: AiModel): void {
    if (!window.confirm(`Delete model "${model.name}" (${model.id})?`)) return;
    this.errorMessage = '';
    this.successMessage = '';
    this.http.delete<void>(`${this.modelsEndpoint}/${encodeURIComponent(model.id)}`).subscribe({
      next: () => {
        this.successMessage = 'Model deleted.';
        this.loadModels();
      },
      error: error => {
        this.errorMessage = this.errorText(error, 'Could not delete this model.');
      }
    });
  }

  get selectedProvider(): AiProvider | undefined {
    return this.providers.find(provider => provider.id === this.selectedProviderId);
  }

  cancelForm(): void {
    this.formOpen = false;
  }

  private get modelsEndpoint(): string {
    return `${this.providersEndpoint}/${encodeURIComponent(this.selectedProviderId)}/models`;
  }

  private emptyForm(): ModelForm {
    return {
      id: '',
      name: '',
      contextWindow: 4096,
      supportsChat: true,
      supportsEmbedding: false,
      supportsVision: false,
      supportsTools: false,
      supportsReasoning: false
    };
  }

  private errorText(error: unknown, fallback: string): string {
    if (error instanceof TimeoutError) {
      return 'Saving the model took too long. Check the backend connection and try again.';
    }
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'Could not reach the backend. Check that Edupack is running and try again.';
      }
      return error.error?.message || error.error?.error || fallback;
    }
    return fallback;
  }
}
