<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCompanyRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // Ajuste para lógica de autorização, se necessário
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'name' => ['sometimes', 'string', 'max:255'],
            'cnpj' => ['sometimes', 'string', 'regex:/^\d{14}$/', Rule::unique('companies')->ignore($this->company)], // CNPJ simples
            'address' => ['sometimes', 'string', 'max:255'],
        ];
    }

    /**
     * Get custom error messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'cnpj.regex' => 'The CNPJ must be exactly 14 digits.',
        ];
    }
}