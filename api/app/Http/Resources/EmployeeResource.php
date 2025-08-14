<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EmployeeResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'login' => $this->login,
            'name' => $this->name,
            'cpf' => $this->cpf,
            'email' => $this->email,
            'address' => $this->address,
            'document_path' => $this->document_path ? url('storage/' . $this->document_path) : null,
            'company_ids' => $this->companies->pluck('id'), // Apenas IDs
        ];
    }
}