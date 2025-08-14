import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { Client } from '../../../models/models';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container mx-auto p-4">
      <h1 class="text-2xl font-bold mb-4 text-bry-dark-gray">{{ isEdit ? 'Editar Cliente' : 'Novo Cliente' }}</h1>
      <form #clientForm="ngForm" (ngSubmit)="onSubmit(clientForm)" class="space-y-4 bg-bry-white p-6 rounded-lg shadow-md">
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">Login</label>
          <input [(ngModel)]="client.login" #login="ngModel" name="login" 
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary" 
                 required pattern="^[a-zA-Z0-9_]+$" maxlength="255">
          <div *ngIf="login.invalid && (login.dirty || login.touched)" class="text-red-500 text-sm">
            <div *ngIf="login.errors?.['required']">Login é obrigatório.</div>
            <div *ngIf="login.errors?.['pattern']">O login deve conter apenas letras, números e underscore (sem acentos ou caracteres especiais).</div>
            <div *ngIf="login.errors?.['maxlength']">O login deve ter no máximo 255 caracteres.</div>
          </div>
          <small class="text-gray-500">Apenas letras, números e underscore</small>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">Nome</label>
          <input [(ngModel)]="client.name" #name="ngModel" name="name" 
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary" 
                 required pattern="^[a-zA-Z0-9 ]+$" maxlength="255">
          <div *ngIf="name.invalid && (name.dirty || name.touched)" class="text-red-500 text-sm">
            <div *ngIf="name.errors?.['required']">Nome é obrigatório.</div>
            <div *ngIf="name.errors?.['pattern']">O nome deve conter apenas letras, números e espaços (sem acentos ou caracteres especiais).</div>
            <div *ngIf="name.errors?.['maxlength']">O nome deve ter no máximo 255 caracteres.</div>
          </div>
          <small class="text-gray-500">Apenas letras, números e espaços (sem acentos)</small>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">CPF</label>
          <input [(ngModel)]="client.cpf" 
                 #cpf="ngModel" 
                 name="cpf" 
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary" 
                 required 
                 pattern="[0-9]{11}"
                 minlength="11"
                 maxlength="11"
                 (input)="onCpfInput($event)"
                 placeholder="Digite apenas números (11 dígitos)">
          <div *ngIf="cpf.invalid && (cpf.dirty || cpf.touched)" class="text-red-500 text-sm">
            <div *ngIf="cpf.errors?.['required']">CPF é obrigatório.</div>
            <div *ngIf="cpf.errors?.['pattern'] || cpf.errors?.['minlength'] || cpf.errors?.['maxlength']">
              O CPF deve conter exatamente 11 dígitos numéricos.
            </div>
          </div>
          <small class="text-gray-500">Digite apenas números (11 dígitos). Atual: {{ client.cpf?.length || 0 }}/11</small>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">Email</label>
          <input [(ngModel)]="client.email" #email="ngModel" name="email" type="email"
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary" 
                 required maxlength="255">
          <div *ngIf="email.invalid && (email.dirty || email.touched)" class="text-red-500 text-sm">
            <div *ngIf="email.errors?.['required']">Email é obrigatório.</div>
            <div *ngIf="email.errors?.['email']">Por favor, insira um email válido.</div>
            <div *ngIf="email.errors?.['maxlength']">O email deve ter no máximo 255 caracteres.</div>
          </div>
        </div>
        
        <div *ngIf="!isEdit">
          <label class="block text-sm font-medium text-bry-dark-gray">Senha</label>
          <input [(ngModel)]="password" #password="ngModel" name="password" type="password"
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary" 
                 required minlength="8">
          <div *ngIf="password.invalid && (password.dirty || password.touched)" class="text-red-500 text-sm">
            <div *ngIf="password.errors?.['required']">Senha é obrigatória.</div>
            <div *ngIf="password.errors?.['minlength']">A senha deve ter pelo menos 8 caracteres.</div>
          </div>
          <small class="text-gray-500">Mínimo 8 caracteres</small>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">Endereço</label>
          <input [(ngModel)]="client.address" #address="ngModel" name="address" 
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary" 
                 required maxlength="255">
          <div *ngIf="address.invalid && (address.dirty || address.touched)" class="text-red-500 text-sm">
            <div *ngIf="address.errors?.['required']">Endereço é obrigatório.</div>
            <div *ngIf="address.errors?.['maxlength']">O endereço deve ter no máximo 255 caracteres.</div>
          </div>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">ID(s) da(s) Empresa(s)</label>
          <input [(ngModel)]="companyIds" #companyIdsInput="ngModel" name="companyIds" 
                 class="w-full border border-gray-300 rounded-md p-2 focus:border-bry-primary focus:ring-1 focus:ring-bry-primary"
                 (input)="onCompanyIdsInput($event)">
          <div *ngIf="!isCompanyIdsValid && (companyIdsInput.dirty || companyIdsInput.touched)" class="text-red-500 text-sm">
             Por favor, insira IDs válidos separados por vírgula (ex: 1, 2, 3).
          </div>
          <small class="text-gray-500">Exemplo: 1, 2, 3 ou deixe vazio</small>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-bry-dark-gray">Documento (PDF/JPG)</label>
          <input (change)="onFileChange($event)" type="file" name="document"
                 accept=".pdf,.jpg,.jpeg"
                 class="w-full border border-gray-300 rounded-md p-2">
          <div *ngIf="fileError" class="text-red-500 text-sm">{{ fileError }}</div>
          <small class="text-gray-500">Máximo 2MB - Formatos: PDF, JPG, JPEG (conforme Laravel validation)</small>
        </div>
        
        <div *ngIf="submitError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {{ submitError }}
        </div>

        <div *ngIf="successMessage" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          {{ successMessage }}
        </div>
        
        <div class="bg-gray-100 p-2 rounded text-xs">
          <strong>Debug:</strong> 
          Form Valid: {{ clientForm.valid }}, 
          isCompanyIdsValid: {{ isCompanyIdsValid }},
          Mode: {{ isEdit ? 'Edit' : 'Create' }},
          ID: {{ client.id }}
        </div>
        
        <div class="flex space-x-2">
          <button type="submit" 
                  [disabled]="clientForm.invalid || isSubmitting || !isCompanyIdsValid"
                  class="bg-bry-primary text-bry-white px-4 py-2 rounded-md hover:bg-bry-secondary transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
            {{ isSubmitting ? 'Processando...' : (isEdit ? 'Atualizar' : 'Salvar') }}
          </button>
          <a routerLink="/clients" 
             class="bg-gray-400 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-500 transition-colors">
            Cancelar
          </a>
        </div>
      </form>
    </div>
  `,
  styles: []
})
export class ClientFormComponent implements OnInit {
  @ViewChild('clientForm') clientForm!: NgForm;
  
  client: Client = { 
    id: 0, 
    login: '', 
    name: '', 
    cpf: '', 
    email: '', 
    address: '', 
    document_path: null, 
    company_ids: [] 
  };
  password = '';
  companyIds: string = '';
  isCompanyIdsValid = true;
  selectedFile: File | null = null;
  fileError: string | null = null;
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
      this.apiService.getClient(+id).subscribe({
        next: (data: Client) => {
          this.client = { ...data };
          this.companyIds = data.company_ids.join(', ');
          if (this.client.cpf) {
            this.client.cpf = String(this.client.cpf).replace(/\D/g, '');
          }
          console.log('Cliente carregado:', this.client);
          
          setTimeout(() => {
            if (this.clientForm) {
              this.clientForm.form.markAsPristine();
              this.clientForm.form.markAsUntouched();
              this.clientForm.form.updateValueAndValidity();
              this.validateCompanyIds();
            }
          });
        },
        error: (error) => {
          console.error('Erro ao carregar cliente:', error);
          this.submitError = 'Erro ao carregar dados do cliente.';
        }
      });
    }
  }

  onCpfInput(event: any): void {
    // Remove qualquer caractere não numérico
    let value = event.target.value.replace(/\D/g, '');
    
    // Limita a 11 dígitos
    if (value.length > 11) {
      value = value.substring(0, 11);
    }
    
    // Atualiza o valor do CPF no modelo
    this.client.cpf = value;
    
    // Atualiza o valor no input
    event.target.value = value;
  }

  onCompanyIdsInput(event: any): void {
    let value = event.target.value;
    this.companyIds = value;
    this.validateCompanyIds();
  }

  private validateCompanyIds(): void {
    const pattern = /^(\d+)(,\s*\d+)*$|^$/;
    this.isCompanyIdsValid = pattern.test(this.companyIds);
    console.log(`CompanyIds: "${this.companyIds}", Valid: ${this.isCompanyIdsValid}`);
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    this.fileError = null;
    this.selectedFile = null;

    if (file) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg'];
      if (!validTypes.includes(file.type)) {
        this.fileError = 'Tipo de arquivo inválido. Use PDF, JPG ou JPEG.';
        event.target.value = '';
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        this.fileError = 'O arquivo não pode exceder 2MB.';
        event.target.value = '';
        return;
      }

      this.selectedFile = file;
    }
  }

  private parseCompanyIds(): number[] {
    if (!this.companyIds.trim()) {
      return [];
    }
    
    return this.companyIds
      .split(',')
      .map(id => id.trim())
      .filter(id => id !== '')
      .map(id => parseInt(id, 10))
      .filter(id => !isNaN(id));
  }

  onSubmit(form: NgForm): void {
    console.log('=== INÍCIO DO SUBMIT CLIENT ===');
    console.log('Form válido:', form.valid);
    console.log('Dados do cliente:', this.client);
    console.log('Modo:', this.isEdit ? 'Edição' : 'Criação');

    this.submitError = null;
    this.successMessage = null;
    this.fileError = null;
    
    this.validateCompanyIds();

    // Remove a validação redundante do CPF aqui, pois já temos a validação no template
    if (form.invalid || !this.isCompanyIdsValid) {
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      this.submitError = 'Por favor, corrija os erros no formulário.';
      return;
    }

    if (this.fileError) {
      this.submitError = 'Por favor, corrija o erro no arquivo.';
      return;
    }

    this.isSubmitting = true;

    // Constrói o objeto de dados a ser enviado como JSON
    const requestData: any = {
      login: this.client.login?.trim() || '',
      name: this.client.name?.trim() || '',
      cpf: this.client.cpf || '',
      email: this.client.email?.trim() || '',
      address: this.client.address?.trim() || '',
      company_ids: this.parseCompanyIds()
    };

    if (!this.isEdit && this.password) {
      requestData.password = this.password;
    }

    console.log('Enviando dados para API:', requestData);
    
    // Se houver arquivo, usa FormData
    if (this.selectedFile) {
      const formData = new FormData();
      
      // Adiciona todos os campos do requestData ao FormData
      Object.keys(requestData).forEach(key => {
        if (key === 'company_ids') {
          requestData[key].forEach((id: number) => {
            formData.append('company_ids[]', id.toString());
          });
        } else {
          formData.append(key, requestData[key]);
        }
      });

      // Adiciona o arquivo
      formData.append('document', this.selectedFile);
      
      if (this.isEdit) {
        formData.append('_method', 'PUT');
      }

      const request = this.isEdit 
        ? this.apiService.updateClient(this.client.id, formData)
        : this.apiService.createClient(formData);

      request.subscribe({
        next: this.handleSuccess.bind(this),
        error: this.handleApiError.bind(this)
      });
    } else {
      // Se não houver arquivo, envia como JSON
      const request = this.isEdit 
        ? this.apiService.updateClient(this.client.id, requestData)
        : this.apiService.createClient(requestData);

      request.subscribe({
        next: this.handleSuccess.bind(this),
        error: this.handleApiError.bind(this)
      });
    }
  }

  private handleSuccess(response: any): void {
    console.log('=== SUCESSO NA API CLIENT ===');
    console.log('Resposta da API:', response);
    this.isSubmitting = false;
    this.successMessage = this.isEdit ? 'Cliente atualizado com sucesso!' : 'Cliente criado com sucesso!';
    
    setTimeout(() => {
      this.router.navigate(['/clients']);
    }, 1500);
  }

  private handleApiError(error: any): void {
    console.log('=== ERRO NA API CLIENT ===');
    console.error('Erro completo:', error);
    this.isSubmitting = false;
    
    if (error.status === 413) {
      this.submitError = 'Arquivo muito grande. Reduza o tamanho do arquivo.';
    } else if (error.status === 422) {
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
      this.submitError = 'Cliente não encontrado. Pode ter sido removido.';
    } else {
      this.submitError = `Erro ${error.status}: ${error.message || 'Tente novamente.'}`;
    }
  }
}