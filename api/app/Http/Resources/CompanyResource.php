<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CompanyResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        \Log::debug('Serializing Company: ' . $this->id);
        return [
            'id' => $this->id,
            'name' => $this->name,
            'cnpj' => $this->cnpj,
            'address' => $this->address,
            'employee_ids' => $this->employees->pluck('id'), // Apenas IDs
            'client_ids' => $this->clients->pluck('id'), // Apenas IDs
        ];
    }
}