import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { timeout } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

interface AiProviderSettings {
  provider: string;
  baseUrl: string;
  chatModel: string;
  embeddingModel: string;
  apiKeyConfigured: boolean;
}

interface AiProviderUpdate {
  name: string;
  baseUrl: string;
  chatModel: string;
  embeddingModel: string;
}

interface AiCatalogProvider {
  id: string;
  name: string;
  vendor: string;
  baseUrl: string;
  description: string;
}

interface AiCatalogModel {
  id: string;
  name: string;
  supportsChat: boolean;
  supportsEmbedding: boolean;
}

@Component({
  selector: 'app-ai-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-settings.component.html',
  styleUrl: './ai-settings.component.scss'
})
export class AiSettingsComponent implements OnInit {
  private readonly endpoint = `${environment.apiUrl}/api/ai/provider`;

  settings: AiProviderUpdate = {
    name: '',
    baseUrl: '',
    chatModel: '',
    embeddingModel: ''
  };
  apiKeyConfigured = false;
  providers: AiCatalogProvider[] = [];
  models: AiCatalogModel[] = [];
  selectedProviderId = '';
  loading = true;
  saving = false;
  errorMessage = '';
  successMessage = '';

  constructor(private readonly http: HttpClient) {}

  get chatModels(): AiCatalogModel[] {
    return this.models.filter(model => model.supportsChat);
  }

  get embeddingModels(): AiCatalogModel[] {
    return this.models.filter(model => model.supportsEmbedding);
  }

  get currentChatModelIsRegistered(): boolean {
    return this.chatModels.some(model => model.id === this.settings.chatModel);
  }

  get currentEmbeddingModelIsRegistered(): boolean {
    return this.embeddingModels.some(model => model.id === this.settings.embeddingModel);
  }

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    this.loading = true;
    this.errorMessage = '';
    this.http.get<AiProviderSettings>(this.endpoint).pipe(timeout(15000)).subscribe({
      next: response => {
        this.settings = {
          name: response.provider,
          baseUrl: response.baseUrl,
          chatModel: response.chatModel,
          embeddingModel: response.embeddingModel
        };
        this.apiKeyConfigured = response.apiKeyConfigured;
        this.loading = false;
        this.loadProviders();
      },
      error: () => {
        this.errorMessage = 'Could not load AI provider settings. Check your connection and administrator access.';
        this.loading = false;
      }
    });
  }

  loadProviders(): void {
    this.http.get<AiCatalogProvider[]>(`${environment.apiUrl}/api/ai/providers`).pipe(timeout(15000)).subscribe({
      next: providers => {
        this.providers = providers;
        const activeProvider = providers.find(provider =>
          provider.baseUrl.replace(/\/+$/, '') === this.settings.baseUrl.replace(/\/+$/, '')
        );
        if (activeProvider) {
          this.selectedProviderId = activeProvider.id;
          this.loadModels(activeProvider.id);
        }
      },
      error: error => {
        this.errorMessage = this.errorText(error, 'Could not load the provider catalog.');
      }
    });
  }

  selectProvider(providerId: string): void {
    this.selectedProviderId = providerId;
    const provider = this.providers.find(candidate => candidate.id === providerId);
    if (!provider) return;
    this.settings.name = provider.name;
    this.settings.baseUrl = provider.baseUrl;
    this.loadModels(providerId, true);
  }

  private loadModels(providerId: string, selectDefaults = false): void {
    this.models = [];
    this.http.get<AiCatalogModel[]>(`${environment.apiUrl}/api/ai/providers/${encodeURIComponent(providerId)}/models`)
      .pipe(timeout(15000)).subscribe({
        next: models => {
          this.models = models;
          const chatModels = models.filter(model => model.supportsChat);
          const embeddingModels = models.filter(model => model.supportsEmbedding);
          if (selectDefaults && chatModels.length && !chatModels.some(model => model.id === this.settings.chatModel)) {
            this.settings.chatModel = chatModels[0].id;
          }
          if (selectDefaults && embeddingModels.length && !embeddingModels.some(model => model.id === this.settings.embeddingModel)) {
            this.settings.embeddingModel = embeddingModels[0].id;
          }
        },
        error: error => {
          this.errorMessage = this.errorText(error, 'Could not load models for this provider.');
        }
      });
  }

  private errorText(error: HttpErrorResponse, fallback: string): string {
    return error.error?.message || error.error?.error || fallback;
  }

  saveSettings(): void {
    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.http.put<AiProviderSettings>(this.endpoint, this.settings).pipe(timeout(15000)).subscribe({
      next: response => {
        this.settings = {
          name: response.provider,
          baseUrl: response.baseUrl,
          chatModel: response.chatModel,
          embeddingModel: response.embeddingModel
        };
        this.apiKeyConfigured = response.apiKeyConfigured;
        this.successMessage = 'AI provider settings saved and applied.';
        this.saving = false;
      },
      error: () => {
        this.errorMessage = 'Settings could not be saved. Check the values and try again.';
        this.saving = false;
      }
    });
  }
}
