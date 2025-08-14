<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEmployeeRequest;
use App\Http\Requests\UpdateEmployeeRequest;
use App\Http\Resources\EmployeeResource;
use App\Repositories\Interfaces\EmployeeRepositoryInterface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class EmployeeController extends Controller
{
    protected $repository;

    public function __construct(EmployeeRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    /**
     * Display a listing of the employees.
     */
    public function index()
    {
        return EmployeeResource::collection($this->repository->all());
    }

    /**
     * Store a newly created employee in storage.
     */
    public function store(StoreEmployeeRequest $request)
    {
        $data = $request->validated();
        $data['password'] = bcrypt($data['password']);
        
        if ($request->hasFile('document')) {
            $path = $request->file('document')->store('documents', 'public');
            $data['document_path'] = $path;
        }

        $employee = $this->repository->create($data);
        
        if (isset($data['company_ids']) && is_array($data['company_ids'])) {
            $this->repository->attachCompanies($employee->id, $data['company_ids']);
        }

        return new EmployeeResource($employee->load('companies'));
    }

    /**
     * Display the specified employee.
     */
    public function show(string $id)
    {
        $employee = $this->repository->find($id);
        if (!$employee) {
            return response()->json(['message' => 'Employee not found'], 404);
        }
        return new EmployeeResource($employee);
    }

    /**
     * Update the specified employee in storage.
     */
    public function update(UpdateEmployeeRequest $request, string $id)
    {
        $data = $request->validated();
        
        if (isset($data['password'])) {
            $data['password'] = bcrypt($data['password']);
        }
        
        if ($request->hasFile('document')) {
            $employee = $this->repository->find($id);
            if ($employee && $employee->document_path) {
                Storage::disk('public')->delete($employee->document_path);
            }
            $path = $request->file('document')->store('documents', 'public');
            $data['document_path'] = $path;
        }

        $updated = $this->repository->update($id, $data);
        if (!$updated) {
            return response()->json(['message' => 'Employee not found'], 404);
        }

        if (isset($data['company_ids']) && is_array($data['company_ids'])) {
            $this->repository->attachCompanies($id, $data['company_ids']);
        }

        return response()->json(['message' => 'Employee updated'], 200);
    }

    /**
     * Remove the specified employee from storage.
     */
    public function destroy(string $id)
    {
        $employee = $this->repository->find($id);
        if (!$employee) {
            return response()->json(['message' => 'Employee not found'], 404);
        }
        
        if ($employee->document_path) {
            Storage::disk('public')->delete($employee->document_path);
        }
        
        $this->repository->delete($id);
        return response()->json(['message' => 'Employee deleted'], 204);
    }
}