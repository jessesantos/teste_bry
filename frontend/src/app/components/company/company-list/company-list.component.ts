import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { Company } from '../../../models/models';

@Component({
  selector: 'app-company-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto p-4">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-bry-dark-gray">Empresas</h1>
        <a routerLink="/companies/new" 
           class="bg-bry-primary text-bry-white px-4 py-2 rounded-md hover:bg-bry-secondary transition-colors">
          Nova Empresa
        </a>
      </div>
      
      <div class="bg-bry-white rounded-lg shadow-md overflow-hidden">
        <table class="min-w-full">
          <thead class="bg-bry-light-gray">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">Nome</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">CNPJ</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">Endereço</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody class="bg-bry-white divide-y divide-gray-200">
            <tr *ngFor="let company of companies" class="hover:bg-bry-light-gray">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ company.id }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-bry-dark-gray">{{ company.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ company.cnpj }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ company.address }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div class="flex space-x-2">
                  <a [routerLink]="['/companies/edit', company.id]" 
                     class="text-bry-primary hover:text-bry-secondary">Editar</a>
                  <button (click)="deleteCompany(company.id)" 
                          class="text-red-600 hover:text-red-900">Excluir</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div *ngIf="companies.length === 0" class="text-center py-8 text-bry-dark-gray">
          Nenhuma empresa encontrada.
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CompanyListComponent implements OnInit {
  companies: Company[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadCompanies();
  }

  loadCompanies(): void {
    this.apiService.getCompanies().subscribe((data: Company[]) => {
      this.companies = data;
    });
  }

  deleteCompany(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta empresa?')) {
      this.apiService.deleteCompany(id).subscribe(() => {
        this.loadCompanies();
      });
    }
  }
}
