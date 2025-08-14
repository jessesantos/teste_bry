import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { Employee } from '../../../models/models';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto p-4">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-bry-dark-gray">Funcionários</h1>
        <a routerLink="/employees/new" 
           class="bg-bry-primary text-bry-white px-4 py-2 rounded-md hover:bg-bry-secondary transition-colors">
          Novo Funcionário
        </a>
      </div>
      
      <div class="bg-bry-white rounded-lg shadow-md overflow-hidden">
        <table class="min-w-full">
          <thead class="bg-bry-light-gray">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">Login</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">Nome</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">CPF</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-bry-dark-gray uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody class="bg-bry-white divide-y divide-gray-200">
            <tr *ngFor="let employee of employees" class="hover:bg-bry-light-gray">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ employee.id }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ employee.login }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-bry-dark-gray">{{ employee.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ employee.cpf }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ employee.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div class="flex space-x-2">
                  <a [routerLink]="['/employees/edit', employee.id]" 
                     class="text-bry-primary hover:text-bry-secondary">Editar</a>
                  <button (click)="deleteEmployee(employee.id)" 
                          class="text-red-600 hover:text-red-900">Excluir</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div *ngIf="employees.length === 0" class="text-center py-8 text-bry-dark-gray">
          Nenhum funcionário encontrado.
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.apiService.getEmployees().subscribe((data: Employee[]) => {
      this.employees = data;
    });
  }

  deleteEmployee(id: number): void {
    if (confirm('Tem certeza que deseja excluir este funcionário?')) {
      this.apiService.deleteEmployee(id).subscribe(() => {
        this.loadEmployees();
      });
    }
  }
}