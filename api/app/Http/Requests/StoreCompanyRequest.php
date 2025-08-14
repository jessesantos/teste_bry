<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCompanyRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Ajuste para auth se necessário
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'cnpj' => 'required|string|unique:companies,cnpj|regex:/^\d{14}$/', // Exemplo simples para CNPJ (14 dígitos)
            'address' => 'required|string|max:255',
        ];
    }
}