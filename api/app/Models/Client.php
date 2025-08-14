<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    use HasFactory;

    protected $fillable = ['login', 'name', 'cpf', 'email', 'address', 'password', 'document_path'];

    protected $hidden = ['password'];

    public function companies()
    {
        return $this->belongsToMany(Company::class, 'company_client');
    }
}