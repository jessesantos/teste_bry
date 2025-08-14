<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Company;
use App\Models\Employee;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Criar 10 empresas
        $companies = Company::factory()->count(10)->create();

        // Criar 20 funcionários
        $employees = Employee::factory()->count(20)->create();

        // Criar 20 clientes
        $clients = Client::factory()->count(20)->create();

        // Vincular funcionários e clientes às empresas (many-to-many)
        foreach ($employees as $employee) {
            // Cada funcionário é vinculado a 1-3 empresas aleatoriamente
            $employee->companies()->attach(
                $companies->random(rand(1, 3))->pluck('id')->toArray()
            );
        }

        foreach ($clients as $client) {
            // Cada cliente é vinculado a 1-3 empresas aleatoriamente
            $client->companies()->attach(
                $companies->random(rand(1, 3))->pluck('id')->toArray()
            );
        }
    }
}