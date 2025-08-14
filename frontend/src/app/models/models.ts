export interface Company {
  id: number;
  name: string;
  cnpj: string;
  address: string;
  employee_ids: number[];
  client_ids: number[];
}

export interface Employee {
  id: number;
  login: string;
  name: string;
  cpf: string;
  email: string;
  address: string;
  document_path: string | null;
  company_ids: number[];
}

export interface Client {
  id: number;
  login: string;
  name: string;
  cpf: string;
  email: string;
  address: string;
  document_path: string | null;
  company_ids: number[];
}