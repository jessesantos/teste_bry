import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { Company } from '../../../models/models';

@Component({
  selector: 'app-company-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container mx-auto p-4">
      <h1 class="text-2xl font-bold mb-4 text-bry-dark-gray">{{ isEdit ? 'Editar Empresa' : 'Nova Empresa' }}</h1>
      <form #companyForm="ngForm" (ngSubmit)="onSubmit(companyForm)" class="space-y-4 bg-bry-white p-6 rounded-lg shadow-md">
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">Nome</label>
          <input [(ngModel)]="company.name" #name="ngModel" name="name" 
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary" 
                 required maxlength="255">
          <div *ngIf="name.invalid && (name.dirty || name.touched)" class="text-red-500 text-sm">
            <div *ngIf="name.errors?.['required']">Nome é obrigatório.</div>
            <div *ngIf="name.errors?.['maxlength']">O nome deve ter no máximo 255 caracteres.</div>
          </div>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">CNPJ</label>
          <input [(ngModel)]="company.cnpj" #cnpj="ngModel" name="cnpj" 
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary" 
                 required 
                 pattern="[0-9]{14}"
                 minlength="14"
                 maxlength="14"
                 (input)="onCnpjInput($event)"
                 placeholder="Digite apenas números (14 dígitos)">
          <div *ngIf="cnpj.invalid && (cnpj.dirty || cnpj.touched)" class="text-red-500 text-sm">
            <div *ngIf="cnpj.errors?.['required']">CNPJ é obrigatório.</div>
            <div *ngIf="cnpj.errors?.['pattern'] || cnpj.errors?.['minlength'] || cnpj.errors?.['maxlength']">
              O CNPJ deve conter exatamente 14 dígitos numéricos.
            </div>
          </div>
          <small class="text-gray-500">Digite apenas números (14 dígitos). Atual: {{ company.cnpj?.length || 0 }}/14</small>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">Endereço</label>
          <input [(ngModel)]="company.address" #address="ngModel" name="address" 
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary" 
                 required maxlength="255">
          <div *ngIf="address.invalid && (address.dirty || address.touched)" class="text-red-500 text-sm">
            <div *ngIf="address.errors?.['required']">Endereço é obrigatório.</div>
            <div *ngIf="address.errors?.['maxlength']">O endereço deve ter no máximo 255 caracteres.</div>
          </div>
        </div>
        
        <div *ngIf="submitError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {{ submitError }}
        </div>
        
        <div *ngIf="successMessage" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          {{ successMessage }}
        </div>
        
        <!-- Debug info - remova em produção -->
        <div class="bg-gray-100 p-2 rounded text-xs">
          <strong>Debug:</strong> 
          Form Valid: {{ companyForm.valid }}, 
          CNPJ Length: {{ company.cnpj?.length || 0 }}, 
          CNPJ: "{{ company.cnpj }}", 
          Mode: {{ isEdit ? 'Edit' : 'Create' }},
          ID: {{ company.id }}
        </div>
        
        <div class="flex space-x-2">
          <button type="submit" 
                  [disabled]="companyForm.invalid || isSubmitting"
                  class="bg-bry-primary text-bry-white px-4 py-2 rounded-md hover:bg-bry-secondary transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
            {{ isSubmitting ? 'Processando...' : (isEdit ? 'Atualizar' : 'Salvar') }}
          </button>
          <a routerLink="/companies" 
             class="bg-gray-400 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-500 transition-colors">
            Cancelar
          </a>
        </div>
      </form>
    </div>
  `,
  styles: []
})
export class CompanyFormComponent implements OnInit {
  company: Company = { 
    id: 0, 
    name: '', 
    cnpj: '', 
    address: '', 
    employee_ids: [], 
    client_ids: [] 
  };
  submitError: string | null = null;
  successMessage: string | null = null;
  isEdit = false;
  isSubmitting = false;

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.apiService.getCompany(+id).subscribe({
        next: (data: Company) => {
          this.company = { ...data };
          // Garantir que o CNPJ seja uma string
          if (this.company.cnpj) {
            this.company.cnpj = String(this.company.cnpj).replace(/\D/g, '');
          }
          console.log('Empresa carregada:', this.company);
        },
        error: (error) => {
          console.error('Erro ao carregar empresa:', error);
          this.submitError = 'Erro ao carregar dados da empresa.';
        }
      });
    }
  }

  onCnpjInput(event: any): void {
    // Remove caracteres não numéricos
    let value = event.target.value.replace(/\D/g, '');
    
    // Limita a 14 dígitos
    if (value.length > 14) {
      value = value.substring(0, 14);
    }
    
    // Atualiza o modelo e o input
    this.company.cnpj = value;
    event.target.value = value;
    
    console.log('CNPJ atualizado:', value, 'Length:', value.length);
  }

  onSubmit(form: NgForm): void {
    console.log('=== INÍCIO DO SUBMIT ===');
    console.log('Tentativa de submit - Form válido:', form.valid);
    console.log('Dados da empresa:', this.company);
    console.log('Modo:', this.isEdit ? 'Edição' : 'Criação');
    console.log('ID da empresa:', this.company.id);

    // Reset messages
    this.submitError = null;
    this.successMessage = null;

    // Validações básicas
    if (form.invalid) {
      // Marca todos os campos como tocados para mostrar erros
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      this.submitError = 'Por favor, corrija os erros no formulário.';
      return;
    }

    // Validação extra do CNPJ
    if (!this.company.cnpj || this.company.cnpj.length !== 14 || !/^\d{14}$/.test(this.company.cnpj)) {
      this.submitError = 'CNPJ deve ter exatamente 14 dígitos numéricos.';
      return;
    }

    this.isSubmitting = true;

    // Preparar dados como JSON (igual ao Postman)
    const requestData = {
      name: this.company.name?.trim() || '',
      cnpj: this.company.cnpj,
      address: this.company.address?.trim() || ''
    };

    console.log('Dados que serão enviados para API:', requestData);
    console.log('URL que será chamada:', this.isEdit ? `companies/${this.company.id}` : 'companies');

    const request = this.isEdit 
      ? this.apiService.updateCompany(this.company.id, requestData)
      : this.apiService.createCompany(requestData);

    request.subscribe({
      next: (response) => {
        console.log('=== SUCESSO NA API ===');
        console.log('Resposta da API:', response);
        this.isSubmitting = false;
        this.successMessage = this.isEdit ? 'Empresa atualizada com sucesso!' : 'Empresa criada com sucesso!';
        
        // Aguarda um pouco para mostrar a mensagem antes de redirecionar
        setTimeout(() => {
          this.router.navigate(['/companies']);
        }, 1500);
      },
      error: (error) => {
        console.log('=== ERRO NA API ===');
        console.error('Erro completo:', error);
        console.error('Status:', error.status);
        console.error('Error body:', error.error);
        
        this.isSubmitting = false;
        
        if (error.status === 422) {
          this.submitError = 'Dados inválidos: ';
          if (error.error && error.error.errors) {
            console.error('Erros de validação:', error.error.errors);
            const errorMessages = Object.values(error.error.errors).flat();
            this.submitError += errorMessages.join(', ');
          } else if (error.error && error.error.message) {
            this.submitError += error.error.message;
          } else {
            this.submitError += 'Verifique os campos e tente novamente.';
          }
        } else if (error.status === 0) {
          this.submitError = 'Erro de conexão. Verifique se a API está funcionando e as configurações de CORS.';
        } else if (error.status === 500) {
          this.submitError = 'Erro interno do servidor. Verifique os logs do backend.';
        } else if (error.status === 404) {
          this.submitError = 'Empresa não encontrada. Pode ter sido removida.';
        } else {
          this.submitError = `Erro ${error.status}: ${error.message || 'Tente novamente.'}`;
        }
      }
    });
  }
}