<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreClientRequest extends FormRequest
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
            'login' => 'required|string|unique:clients,login|max:255|regex:/^[a-zA-Z0-9_]+$/u', // Sem acentuação
            'name' => 'required|string|max:255|regex:/^[a-zA-Z0-9 ]+$/u', // Sem acentuação
            'cpf' => 'required|string|unique:clients,cpf|regex:/^\d{11}$/', // CPF simples (11 dígitos)
            'email' => 'required|email|unique:clients,email|max:255',
            'address' => 'required|string|max:255',
            'password' => 'required|string|min:8',
            'document' => 'nullable|file|mimes:pdf,jpg,jpeg|max:2048', // Upload de PDF ou JPG, máx 2MB
            'company_ids' => 'nullable|array',
            'company_ids.*' => 'exists:companies,id', // Valida que cada ID de empresa existe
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