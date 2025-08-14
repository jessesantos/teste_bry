<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreClientRequest;
use App\Http\Requests\UpdateClientRequest;
use App\Http\Resources\ClientResource;
use App\Repositories\Interfaces\ClientRepositoryInterface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ClientController extends Controller
{
    protected $repository;

    public function __construct(ClientRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    /**
     * Display a listing of the clients.
     */
    public function index()
    {
        return ClientResource::collection($this->repository->all());
    }

    /**
     * Store a newly created client in storage.
     */
    public function store(StoreClientRequest $request)
    {
        $data = $request->validated();
        $data['password'] = bcrypt($data['password']);
        
        if ($request->hasFile('document')) {
            $path = $request->file('document')->store('documents', 'public');
            $data['document_path'] = $path;
        }

        $client = $this->repository->create($data);
        
        if (isset($data['company_ids']) && is_array($data['company_ids'])) {
            $this->repository->attachCompanies($client->id, $data['company_ids']);
        }

        return new ClientResource($client->load('companies'));
    }

    /**
     * Display the specified client.
     */
    public function show(string $id)
    {
        $client = $this->repository->find($id);
        if (!$client) {
            return response()->json(['message' => 'Client not found'], 404);
        }
        return new ClientResource($client);
    }

    /**
     * Update the specified client in storage.
     */
    public function update(UpdateClientRequest $request, string $id)
    {
        $data = $request->validated();
        
        if (isset($data['password'])) {
            $data['password'] = bcrypt($data['password']);
        }
        
        if ($request->hasFile('document')) {
            $client = $this->repository->find($id);
            if ($client && $client->document_path) {
                Storage::disk('public')->delete($client->document_path);
            }
            $path = $request->file('document')->store('documents', 'public');
            $data['document_path'] = $path;
        }

        $updated = $this->repository->update($id, $data);
        if (!$updated) {
            return response()->json(['message' => 'Client not found'], 404);
        }

        if (isset($data['company_ids']) && is_array($data['company_ids'])) {
            $this->repository->attachCompanies($id, $data['company_ids']);
        }

        // Carrega o cliente atualizado e retorna como resource
        $client = $this->repository->find($id);
        return new ClientResource($client->load('companies'));
    }

    /**
     * Remove the specified client from storage.
     */
    public function destroy(string $id)
    {
        $client = $this->repository->find($id);
        if (!$client) {
            return response()->json(['message' => 'Client not found'], 404);
        }
        
        if ($client->document_path) {
            Storage::disk('public')->delete($client->document_path);
        }
        
        $this->repository->delete($id);
        return response()->json(['message' => 'Client deleted'], 204);
    }
}