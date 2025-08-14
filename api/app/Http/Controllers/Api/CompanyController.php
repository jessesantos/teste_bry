<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCompanyRequest;
use App\Http\Requests\UpdateCompanyRequest;
use App\Http\Resources\CompanyResource;
use App\Repositories\Interfaces\CompanyRepositoryInterface;
use Illuminate\Http\Request;

class CompanyController extends Controller
{
    protected $repository;

    public function __construct(CompanyRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function index()
    {
        return CompanyResource::collection($this->repository->all());
    }

    public function store(StoreCompanyRequest $request)
    {
        $data = $request->validated();
        $company = $this->repository->create($data);
        return new CompanyResource($company);
    }

    public function show(string $id)
    {
        $company = $this->repository->find($id);
        if (!$company) return response()->json(['message' => 'Not Found'], 404);
        return new CompanyResource($company);
    }

    public function update(UpdateCompanyRequest $request, string $id)
    {
        $data = $request->validated();
        if (!$this->repository->update($id, $data)) return response()->json(['message' => 'Not Found'], 404);
        return response()->json(['message' => 'Updated']);
    }

    public function destroy(string $id)
    {
        if (!$this->repository->delete($id)) return response()->json(['message' => 'Not Found'], 404);
        return response()->json(['message' => 'Deleted'], 204);
    }
}