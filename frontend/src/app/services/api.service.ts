import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Company, Employee, Client } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost/api';

  constructor(private http: HttpClient) {}

  private handleError(error: HttpErrorResponse) {
    console.error('Erro da API:', error);
    return throwError(() => error);
  }

  // Companies
  getCompanies(): Observable<Company[]> {
    return this.http.get<{ data: Company[] }>(`${this.apiUrl}/companies`).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  getCompany(id: number): Observable<Company> {
    return this.http.get<{ data: Company }>(`${this.apiUrl}/companies/${id}`).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  createCompany(data: any): Observable<Company> {
    // Para CREATE, vamos usar JSON como no Postman
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    return this.http.post<{ data: Company }>(`${this.apiUrl}/companies`, data, { headers }).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  updateCompany(id: number, data: any): Observable<Company> {
    // Para UPDATE, vamos usar JSON como no Postman
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    return this.http.put<any>(`${this.apiUrl}/companies/${id}`, data, { headers }).pipe(
      map(response => {
        console.log('Resposta bruta do update:', response);
        
        // Se retornou apenas message, buscar a empresa atualizada
        if (response && response.message) {
          // Retornar os dados que foram enviados (como fallback)
          return { id: id, ...data } as Company;
        }
        
        // Se retornou dados diretos
        if (response && response.data) {
          return response.data;
        }
        
        // Se retornou o objeto direto
        return response as Company;
      }),
      catchError(this.handleError)
    );
  }

  deleteCompany(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/companies/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // Employees
  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[] | { data: Employee[] }>(`${this.apiUrl}/employees`).pipe(
      map(response => {
        // Verifica se a resposta tem a propriedade 'data' ou se é um array direto
        if (Array.isArray(response)) {
          return response;
        } else if (response && (response as any).data) {
          return (response as any).data;
        }
        return [];
      }),
      catchError(this.handleError)
    );
  }

  getEmployee(id: number): Observable<Employee> {
    return this.http.get<Employee | { data: Employee }>(`${this.apiUrl}/employees/${id}`).pipe(
      map(response => {
        // Verifica se a resposta tem a propriedade 'data' ou se é o objeto direto
        if (response && (response as any).data) {
          return (response as any).data;
        }
        return response as Employee;
      }),
      catchError(this.handleError)
    );
  }

  createEmployee(data: FormData): Observable<Employee> {
    return this.http.post<Employee | { data: Employee }>(`${this.apiUrl}/employees`, data).pipe(
      map(response => {
        // Verifica se a resposta tem a propriedade 'data' ou se é o objeto direto
        if (response && (response as any).data) {
          return (response as any).data;
        }
        return response as Employee;
      }),
      catchError(this.handleError)
    );
  }

  updateEmployee(id: number, data: FormData): Observable<Employee> {
    return this.http.put<Employee | { data: Employee } | { message: string }>(`${this.apiUrl}/employees/${id}`, data).pipe(
      map(response => {
        // Seu backend atual retorna { message: "Employee updated" } para update
        // Vamos simular um retorno de Employee para manter a consistência
        if (response && (response as any).data) {
          return (response as any).data;
        } else if (response && (response as any).message) {
          // Se for só uma mensagem, retorna um objeto Employee básico
          return { id: id } as Employee;
        }
        return response as Employee;
      }),
      catchError(this.handleError)
    );
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/employees/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // Clients - Corrigido para usar FormData como Employees
  getClients(): Observable<Client[]> {
    return this.http.get<Client[] | { data: Client[] }>(`${this.apiUrl}/clients`).pipe(
      map(response => {
        if (Array.isArray(response)) {
          return response;
        } else if (response && (response as any).data) {
          return (response as any).data;
        }
        return [];
      }),
      catchError(this.handleError)
    );
  }

  getClient(id: number): Observable<Client> {
    return this.http.get<Client | { data: Client }>(`${this.apiUrl}/clients/${id}`).pipe(
      map(response => {
        if (response && (response as any).data) {
          return (response as any).data;
        }
        return response as Client;
      }),
      catchError(this.handleError)
    );
  }

  createClient(data: FormData): Observable<Client> {
    return this.http.post<Client | { data: Client }>(`${this.apiUrl}/clients`, data).pipe(
      map(response => {
        if (response && (response as any).data) {
          return (response as any).data;
        }
        return response as Client;
      }),
      catchError(this.handleError)
    );
  }

  updateClient(id: number, data: FormData): Observable<Client> {
    return this.http.put<Client | { data: Client } | { message: string }>(`${this.apiUrl}/clients/${id}`, data).pipe(
      map(response => {
        if (response && (response as any).data) {
          return (response as any).data;
        } else if (response && (response as any).message) {
          return { id: id } as Client;
        }
        return response as Client;
      }),
      catchError(this.handleError)
    );
  }

  deleteClient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/clients/${id}`).pipe(
      catchError(this.handleError)
    );
  }
}