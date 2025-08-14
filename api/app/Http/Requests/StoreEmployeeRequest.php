<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreEmployeeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'login' => 'required|string|unique:employees,login|max:255|regex:/^[a-zA-Z0-9_]+$/u', // Sem acentuação
            'name' => 'required|string|max:255|regex:/^[a-zA-Z0-9 ]+$/u', // Sem acentuação
            'cpf' => 'required|string|unique:employees,cpf|regex:/^\d{11}$/', // CPF simples (11 dígitos)
            'email' => 'required|email|unique:employees,email',
            'address' => 'required|string|max:255',
            'password' => 'required|string|min:8',
            'document' => 'nullable|file|mimes:pdf,jpg,jpeg|max:2048', // Upload
            'company_ids' => 'nullable|array',
            'company_ids.*' => 'exists:companies,id',
        ];
    }
}