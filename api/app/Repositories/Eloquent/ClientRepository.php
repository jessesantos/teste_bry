<?php

namespace App\Repositories\Eloquent;

use App\Models\Client;
use App\Repositories\Interfaces\ClientRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

class ClientRepository implements ClientRepositoryInterface
{
    public function all(): Collection
    {
        return Client::with(['companies' => function ($query) {
            $query->select('companies.id');
        }])->get();
    }

    public function find(int $id): ?Model
    {
        \Log::info('Fetching client with ID: ' . $id);
        return Client::with(['companies' => function ($query) {
            $query->select('companies.id');
        }])->find($id);
    }

    public function create(array $data): Model
    {
        return Client::create($data);
    }

    public function update(int $id, array $data): bool
    {
        $client = Client::find($id);
        if (!$client) {
            return false;
        }
        return $client->update($data);
    }

    public function delete(int $id): bool
    {
        $client = Client::find($id);
        if (!$client) {
            return false;
        }
        return $client->delete();
    }

    public function attachCompanies(int $id, array $companyIds): void
    {
        $client = Client::find($id);
        if ($client) {
            $client->companies()->syncWithoutDetaching($companyIds);
        }
    }
}