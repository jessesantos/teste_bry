# API Fullstack PHP/Angular - Bry Tecnologia

Este projeto é uma API RESTful construída com Laravel (PHP) para gerenciar empresas, funcionários e clientes, com um frontend em Angular (não coberto neste README). A API suporta operações CRUD para `Empresas`, `Funcionários` e `Clientes`, com relacionamentos muitos-para-muitos entre `Empresas` e `Funcionários`/`Clientes`. O projeto usa Docker para desenvolvimento em contêineres, incluindo Laravel, Nginx, MySQL e phpMyAdmin.

## Índice
- [Pré-requisitos](#pré-requisitos)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Configuração do Banco de Dados](#configuração-do-banco-de-dados)
- [Executando a Aplicação](#executando-a-aplicação)
- [Endpoints da API](#endpoints-da-api)
- [Testando com Postman](#testando-com-postman)
- [Comandos Comuns](#comandos-comuns)
- [Solução de Problemas](#solução-de-problemas)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

## Pré-requisitos
- **Docker** e **Docker Compose** instalados.
- **PHP 8.2** (usado na imagem `bitnami/php-fpm:8.2-debian-12`).
- **Composer** (para gerenciamento de dependências dentro do contêiner).
- **Postman** (para testar os endpoints da API).
- Conhecimento básico de Laravel, MySQL e Docker.

## Estrutura do Projeto
```
raiz-do-projeto/
├── api/                    # Backend Laravel
│   ├── app/                # Código da aplicação Laravel (Modelos, Controladores, etc.)
│   ├── database/           # Migrações e seeders
│   ├── routes/             # Rotas da API
│   ├── storage/            # Armazenamento de arquivos (documentos)
│   └── ...
├── frontend/               # Frontend Angular
├── docker-compose.yml      # Configuração do Docker Compose
├── php.ini                 # Configuração personalizada do PHP
└── README.md               # Este arquivo
```

### Modelos e Relacionamentos
- **Empresa**: Representa uma empresa (`name`, `cnpj`, `address`). Possui relacionamentos muitos-para-muitos com `Funcionários` e `Clientes`.
- **Funcionário**: Representa um funcionário (`login`, `name`, `cpf`, `email`, `address`, `password`, `document_path`). Pertence a várias `Empresas`.
- **Cliente**: Representa um cliente (`login`, `name`, `cpf`, `email`, `address`, `password`, `document_path`). Pertence a várias `Empresas`.
- **Tabelas Pivot**:
  - `company_employee`: Relaciona `Empresas` e `Funcionários`.
  - `company_client`: Relaciona `Empresas` e `Clientes`.

## Instalação

### 1. Clonar o Repositório
```bash
git clone <url-do-repositório>
cd <diretório-do-projeto>
```

### 2. Configurar o Docker Compose
O projeto usa Docker para gerenciar os serviços: Laravel (PHP-FPM), Nginx, MySQL e phpMyAdmin. O arquivo `docker-compose.yml` está configurado assim:

```yaml
version: "3.8"
services:
  laravel_app:
    image: bitnami/php-fpm:8.2-debian-12
    volumes:
      - ./api:/var/www/html
      - ./php.ini:/usr/local/etc/php/conf.d/custom.ini
    depends_on:
      - db
  web:
    image: nginx:latest
    ports:
      - "80:80"
    volumes:
      - ./api:/var/www/html
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
    depends_on:
      - laravel_app
  db:
    image: mysql:8.0
    environment:
      - MYSQL_ROOT_PASSWORD=root
      - MYSQL_DATABASE=bry
      - MYSQL_USER=user
      - MYSQL_PASSWORD=secret
    volumes:
      - db_data:/var/lib/mysql
  phpmyadmin:
    image: phpmyadmin/phpmyadmin
    ports:
      - "8080:80"
    environment:
      - PMA_HOST=db
    depends_on:
      - db
volumes:
  db_data:
```

### 3. Criar Arquivos de Configuração
- **Criar `php.ini`**:
  ```ini
  memory_limit = 256M
  upload_max_filesize = 2M
  post_max_size = 8M
  ```
  Salve este arquivo na raiz do projeto (`./php.ini`).

- **Criar `nginx.conf`**:
  ```nginx
  server {
      listen 80;
      server_name localhost;
      root /var/www/html/public;
      index index.php;
      location / {
          try_files $uri $uri/ /index.php?$query_string;
      }
      location ~ \.php$ {
          fastcgi_pass laravel_app:9000;
          fastcgi_index index.php;
          include fastcgi_params;
          fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
      }
  }
  ```
  Salve este arquivo na raiz do projeto (`./nginx.conf`).

### 4. Instalar Dependências
- Inicie os contêineres Docker:
  ```bash
  docker-compose up -d
  ```
- Instale as dependências do Laravel:
  ```bash
  docker-compose exec laravel_app composer install
  ```

## Configuração
- **Copiar o arquivo `.env`**:
  ```bash
  docker-compose exec laravel_app cp .env.example .env
  ```
- **Atualizar o `.env`**:
  Edite `api/.env` para configurar a conexão com o banco de dados:
  ```env
  APP_NAME="Bry API"
  APP_ENV=local
  APP_KEY=
  APP_DEBUG=true
  APP_URL=http://localhost

  DB_CONNECTION=mysql
  DB_HOST=db
  DB_PORT=3306
  DB_DATABASE=bry
  DB_USERNAME=user
  DB_PASSWORD=secret
  ```
- **Gerar a chave da aplicação**:
  ```bash
  docker-compose exec laravel_app php artisan key:generate
  ```

## Configuração do Banco de Dados
- **Executar migrações**:
  ```bash
  docker-compose exec laravel_app php artisan migrate
  ```
- **Popular o banco com dados de teste (opcional)**:
  ```bash
  docker-compose exec laravel_app php artisan db:seed
  ```
  O seeder cria:
  - 5 empresas
  - 5 funcionários
  - 5 clientes
  - Associações aleatórias nas tabelas `company_employee` e `company_client`.

- **Verificar o banco de dados**:
  - Acesse o phpMyAdmin em `http://localhost:8080`.
  - Faça login com:
    - Usuário: `user`
    - Senha: `secret`
    - Banco: `bry`
  - Verifique as tabelas: `companies`, `employees`, `clients`, `company_employee`, `company_client`.

- **Criar link para armazenamento** (para upload de arquivos):
  ```bash
  docker-compose exec laravel_app php artisan storage:link
  ```

## Executando a Aplicação
- Inicie os contêineres Docker:
  ```bash
  docker-compose up -d
  ```
- Acesse a API em `http://localhost/api`.
- Acesse o phpMyAdmin em `http://localhost:8080`.

## Endpoints da API
A API oferece operações CRUD para `Empresas`, `Funcionários` e `Clientes`.

### Empresas
- **GET /api/companies**: Lista todas as empresas.
- **GET /api/companies/{id}**: Obtém uma empresa específica.
- **POST /api/companies**: Cria uma empresa.
  - Corpo: `{ "name": "TechCorp", "cnpj": "12345678901234", "address": "Rua Empresarial, 123" }`
- **PUT /api/companies/{id}**: Atualiza uma empresa.
  - Corpo: `{ "name": "TechCorp Atualizada", "cnpj": "12345678901234", "address": "Rua Empresarial, 456" }`
- **DELETE /api/companies/{id}**: Deleta uma empresa.

### Funcionários
- **GET /api/employees**: Lista todos os funcionários.
- **GET /api/employees/{id}**: Obtém um funcionário específico.
- **POST /api/employees**: Cria um funcionário (multipart/form-data).
  - Corpo: `{ "login": "john_doe", "name": "John Doe", "cpf": "12345678901", "email": "john.doe@example.com", "address": "Rua dos Trabalhadores, 789", "password": "password123", "company_ids[]": [1, 2], "document": <arquivo.pdf> }`
- **PUT /api/employees/{id}**: Atualiza um funcionário (multipart/form-data).
  - Corpo: Similar ao POST.
- **DELETE /api/employees/{id}**: Deleta um funcionário.

### Clientes
- **GET /api/clients**: Lista todos os clientes.
- **GET /api/clients/{id}**: Obtém um cliente específico.
- **POST /api/clients**: Cria um cliente (multipart/form-data).
  - Corpo: `{ "login": "jane_doe", "name": "Jane Doe", "cpf": "98765432109", "email": "jane.doe@example.com", "address": "Rua dos Clientes, 456", "password": "password123", "company_ids[]": [1, 2], "document": <arquivo.pdf> }`
- **PUT /api/clients/{id}**: Atualiza um cliente (multipart/form-data).
  - Corpo: Similar ao POST.
- **DELETE /api/clients/{id}**: Deleta um cliente.

## Testando com Postman
1. **Importar a coleção do Postman**:
   - Baixe o arquivo da coleção (`BryAPICollection.json`) da documentação do projeto ou crie com base nos endpoints acima.
   - Importe no Postman via **Arquivo > Importar**.
2. **Configurar o ambiente**:
   - Crie um ambiente no Postman chamado "Local".
   - Adicione uma variável `id` (ex.: `1`) para testar endpoints de recursos específicos.
3. **Testar endpoints**:
   - Use a coleção para testar todas as operações CRUD.
   - Para `POST`/`PUT` com upload de arquivos, selecione um arquivo PDF/JPG (máx. 2MB) no campo `document`.
   - Certifique-se de que o header `Accept: application/json` está definido para respostas em JSON.

## Comandos Comuns
- **Iniciar contêineres**:
  ```bash
  docker-compose up -d
  ```
- **Parar contêineres**:
  ```bash
  docker-compose down
  ```
- **Acessar o contêiner Laravel**:
  ```bash
  docker-compose exec laravel_app bash
  ```
- **Executar migrações**:
  ```bash
  docker-compose exec laravel_app php artisan migrate
  ```
- **Popular banco de dados**:
  ```bash
  docker-compose exec laravel_app php artisan db:seed
  ```
- **Limpar cache**:
  ```bash
  docker-compose exec laravel_app php artisan config:clear
  docker-compose exec laravel_app php artisan cache:clear
  ```
- **Reiniciar contêineres**:
  ```bash
  docker-compose restart
  ```
- **Instalar Debugbar (opcional)**:
  ```bash
  docker-compose exec laravel_app composer require barryvdh/laravel-debugbar
  ```

## Solução de Problemas
- **Erro: "Table 'bry.client_company' doesn't exist"**:
  - Certifique-se de que a tabela pivot é chamada `company_client` nas migrações e modelos.
  - Atualize `app/Models/Company.php`:
    ```php
    public function clients()
    {
        return $this->belongsToMany(Client::class, 'company_client');
    }
    ```
  - Execute `php artisan migrate:fresh`.

- **Erro: "Namespace declaration statement has to be the very first statement"**:
  - Remova espaços em branco ou linhas antes de `<?php` nos arquivos PHP (ex.: `ClientRepository.php`).
  - Exemplo:
    ```php
    <?php
    namespace App\Repositories\Eloquent;
    ```

- **Erro: "Allowed memory size exhausted"**:
  - Causado por loop infinito na serialização de recursos (ex.: `ClientResource` → `CompanyResource` → `ClientResource`).
  - Correção: Atualize os recursos para retornar apenas IDs:
    ```php
    'company_ids' => $this->companies->pluck('id')
    ```
  - Otimize queries nos repositórios:
    ```php
    Client::with(['companies' => function ($query) {
        $query->select('companies.id');
    }])
    ```
  - Aumente `memory_limit` no `php.ini`, se necessário:
    ```ini
    memory_limit = 256M
    ```

- **Verificar logs**:
  - Consulte os logs em `api/storage/logs/laravel.log`.
  - Adicione logs de depuração nos recursos ou repositórios:
    ```php
    \Log::debug('Serializando Cliente: ' . $this->id);
    ```

- **Verificar banco de dados**:
  - Use o phpMyAdmin (`http://localhost:8080`) para inspecionar tabelas e dados.
  - Execute SQL para verificar relacionamentos:
    ```sql
    SELECT COUNT(*) FROM company_client;
    SELECT COUNT(*) FROM company_employee;
    ```
