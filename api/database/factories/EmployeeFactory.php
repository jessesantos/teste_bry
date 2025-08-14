<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;

class EmployeeFactory extends Factory
{
    public function definition(): array
    {
        return [
            'login' => $this->faker->unique()->userName,
            'name' => $this->faker->name,
            'cpf' => $this->faker->unique()->numerify('###########'), // 11 dígitos
            'email' => $this->faker->unique()->safeEmail,
            'address' => $this->faker->address,
            'password' => Hash::make('password123'), // Senha padrão para testes
            'document_path' => null, // Pode ser populado manualmente ou via lógica de upload
        ];
    }
}