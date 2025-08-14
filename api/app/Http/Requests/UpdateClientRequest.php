<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateClientRequest extends FormRequest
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
            'login' => ['sometimes', 'string', 'max:255', 'regex:/^[a-zA-Z0-9_]+$/u', Rule::unique('clients')->ignore($this->client)], // Ignora o próprio ID
            'name' => ['sometimes', 'string', 'max:255', 'regex:/^[a-zA-Z0-9 ]+$/u'], // Sem acentuação
            'cpf' => ['sometimes', 'string', 'regex:/^\d{11}$/', Rule::unique('clients')->ignore($this->client)], // CPF simples
            'email' => ['sometimes', 'email', 'max:255', Rule::unique('clients')->ignore($this->client)],
            'address' => ['sometimes', 'string', 'max:255'],
            'password' => ['sometimes', 'string', 'min:8'],
            'document' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg', 'max:2048'], // Upload opcional
            'company_ids' => ['nullable', 'array'],
            'company_ids.*' => ['exists:companies,id'],
        ];
    }

    /**
     * Get custom error messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'login.regex' => 'The login field must not contain special characters or accents.',
            'name.regex' => 'The name field must not contain special characters or accents.',
            'cpf.regex' => 'The CPF must be exactly 11 digits.',
            'document.mimes' => 'The document must be a PDF or JPG file.',
            'document.max' => 'The document must not exceed 2MB.',
            'company_ids.*.exists' => 'One or more company IDs are invalid.',
        ];
    }
}