<?php

namespace App\Repositories\Eloquent;

use App\Models\Company;
use App\Repositories\Interfaces\CompanyRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

class CompanyRepository implements CompanyRepositoryInterface
{
    public function all(): Collection
    {
        return Company::with([
            'employees' => function ($query) {
                $query->select('employees.id');
            },
            'clients' => function ($query) {
                $query->select('clients.id');
            }
        ])->get();
    }

    public function find(int $id): ?Model
    {
        \Log::info('Fetching company with ID: ' . $id);
        return Company::with([
            'employees' => function ($query) {
                $query->select('employees.id');
            },
            'clients' => function ($query) {
                $query->select('clients.id');
            }
        ])->find($id);
    }

    public function create(array $data): Model
    {
        return Company::create($data);
    }

    public function update(int $id, array $data): bool
    {
        $company = Company::find($id);
        if (!$company) return false;
        return $company->update($data);
    }

    public function delete(int $id): bool
    {
        $company = Company::find($id);
        if (!$company) return false;
        return $company->delete();
    }
}