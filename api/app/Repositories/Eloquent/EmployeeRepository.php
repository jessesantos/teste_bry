<?php

namespace App\Repositories\Eloquent;

use App\Models\Employee;
use App\Repositories\Interfaces\EmployeeRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

class EmployeeRepository implements EmployeeRepositoryInterface
{
    public function all(): Collection
    {
        return Employee::with(['companies' => function ($query) {
            $query->select('companies.id');
        }])->get();
    }

    public function find(int $id): ?Model
    {
        \Log::info('Fetching employee with ID: ' . $id);
        return Employee::with(['companies' => function ($query) {
            $query->select('companies.id');
        }])->find($id);
    }

    public function create(array $data): Model
    {
        return Employee::create($data);
    }

    public function update(int $id, array $data): bool
    {
        $employee = Employee::find($id);
        if (!$employee) return false;
        return $employee->update($data);
    }

    public function delete(int $id): bool
    {
        $employee = Employee::find($id);
        if (!$employee) return false;
        return $employee->delete();
    }

    public function attachCompanies(int $id, array $companyIds): void
    {
        $employee = Employee::find($id);
        if ($employee) {
            $employee->companies()->syncWithoutDetaching($companyIds);
        }
    }
}