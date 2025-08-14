<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class CompanyFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => $this->faker->company,
            'cnpj' => $this->faker->unique()->numerify('##############'), // 14 dígitos
            'address' => $this->faker->address,
        ];
    }
}