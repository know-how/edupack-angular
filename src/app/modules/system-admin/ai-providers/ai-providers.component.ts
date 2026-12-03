import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TimeoutError, finalize, timeout } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

interface AiProvider {
  id: string;
  name: string;
  vendor: string;
  baseUrl: string;
  description: string;
}

type ProviderForm = Omit<AiProvider, 'id'> & { id: string };

@Component({
  selector: 'app-ai-providers',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './ai-providers.component.html',
  styleUrl: './ai-providers.component.scss'
})
export class AiProvidersComponent implements OnInit {
  private readonly endpoint = `${environment.apiUrl}/api/ai/providers`;

  providers: AiProvider[] = [];
  form: ProviderForm = this.emptyForm();
  loading = true;
  saving = false;
  formOpen = false;
  selectedTemplate = '';
  editingId: string | null = null;
  errorMessage = '';
  successMessage = '';

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.loadProviders();
  }

  loadProviders(): void {
    this.loading = true;
    this.errorMessage = '';
    this.http.get<AiProvider[]>(this.endpoint).pipe(timeout(15000)).subscribe({
      next: providers => {
        this.providers = providers;
        this.loading = false;
      },
      error: error => {
        this.errorMessage = this.errorText(error, 'Could not load providers.');
        this.loading = false;
      }
    });
  }

  openCreateForm(): void {
    this.editingId = null;
    this.selectedTemplate = '';
    this.form = this.emptyForm();
    this.formOpen = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  openEditForm(provider: AiProvider): void {
    this.editingId = provider.id;
    this.selectedTemplate = '';
    this.form = { ...provider };
    this.formOpen = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  applyTemplate(template: string): void {
    const templates: Record<string, ProviderForm> = {
      openai: {
        id: 'openai',
        name: 'OpenAI',
        vendor: 'OpenAI',
        baseUrl: 'https://api.openai.com/v1',
        description: 'OpenAI API and compatible chat/embedding models'
      },
      opencode: {
        id: 'opencode-zen',
        name: 'OpenCode Zen',
        vendor: 'OpenCode',
        baseUrl: 'https://opencode.ai/zen/v1',
        description: 'OpenCode OpenAI-compatible API'
      },
      ollama: {
        id: 'ollama',
        name: 'Ollama',
        vendor: 'Ollama',
        baseUrl: 'http://localhost:11434/v1',
        description: 'Local Ollama OpenAI-compatible API'
      }
    };
    const selected = templates[template];
    if (selected) this.form = { ...selected };
  }

  saveProvider(): void {
    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';
    const request = this.editingId
      ? this.http.put<AiProvider>(`${this.endpoint}/${encodeURIComponent(this.editingId)}`, this.form)
      : this.http.post<AiProvider>(this.endpoint, this.form);

    request.pipe(
      timeout(15000),
      finalize(() => this.saving = false)
    ).subscribe({
      next: () => {
        this.formOpen = false;
        this.successMessage = this.editingId ? 'Provider updated.' : 'Provider added.';
        this.loadProviders();
      },
      error: error => {
        this.errorMessage = this.errorText(error, 'Could not save this provider.');
      }
    });
  }

  deleteProvider(provider: AiProvider): void {
    if (!window.confirm(`Delete ${provider.name} and its registered models?`)) return;
    this.errorMessage = '';
    this.successMessage = '';
    this.http.delete<void>(`${this.endpoint}/${encodeURIComponent(provider.id)}`).subscribe({
      next: () => {
        this.successMessage = 'Provider deleted.';
        this.loadProviders();
      },
      error: error => {
        this.errorMessage = this.errorText(error, 'Could not delete this provider.');
      }
    });
  }

  cancelForm(): void {
    this.formOpen = false;
  }

  private emptyForm(): ProviderForm {
    return { id: '', name: '', vendor: '', baseUrl: '', description: '' };
  }

  private errorText(error: unknown, fallback: string): string {
    if (error instanceof TimeoutError) {
      return 'Saving the provider took too long. Check the backend connection and try again.';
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
