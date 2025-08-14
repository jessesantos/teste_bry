import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { Client } from '../../../models/models';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto p-4">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-bry-dark-gray">Clientes</h1>
        <a routerLink="/clients/new" 
           class="bg-bry-primary text-bry-white px-4 py-2 rounded-md hover:bg-bry-secondary transition-colors">
          Novo Cliente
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
            <tr *ngFor="let client of clients" class="hover:bg-bry-light-gray">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ client.id }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ client.login }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-bry-dark-gray">{{ client.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ client.cpf }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-bry-dark-gray">{{ client.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div class="flex space-x-2">
                  <a [routerLink]="['/clients/edit', client.id]" 
                     class="text-bry-primary hover:text-bry-secondary">Editar</a>
                  <button (click)="deleteClient(client.id)" 
                          class="text-red-600 hover:text-red-900">Excluir</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div *ngIf="clients.length === 0" class="text-center py-8 text-bry-dark-gray">
          Nenhum cliente encontrado.
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.apiService.getClients().subscribe((data: Client[]) => {
      this.clients = data;
    });
  }

  deleteClient(id: number): void {
    if (confirm('Tem certeza que deseja excluir este cliente?')) {
      this.apiService.deleteClient(id).subscribe(() => {
        this.loadClients();
      });
    }
  }
}