<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'thumbnail',
        'category',
        'excerpt',
        'content',
        'is_published',
        'author_id'
    ];

    // Relasi ke User (Penulis)
    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }
}
