<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Karyawan extends Model
{
    use HasFactory;

    protected $table = 'karyawan';

    protected $fillable = [
        'nama_lengkap',
        'email',
        'nomor_telepon',
        'tanggal_lahir',
        'alamat',
        'tanggal_masuk',
        'departemen_id',
        'jabatan_id',
        'status',
    ];

    // Relasi ke departemen (Many-to-One)
    public function departemen()
    {
        return $this->belongsTo(Departemen::class, 'departemen_id');
    }

    // Relasi ke jabatan (Many-to-One)
    public function jabatan()
    {
        return $this->belongsTo(Jabatan::class, 'jabatan_id');
    }

    // Relasi ke absensi (One-to-Many)
    public function absensi()
    {
        return $this->hasMany(Absensi::class);
    }

    // Relasi ke gaji (One-to-Many)
    public function gaji()
    {
        return $this->hasMany(Gaji::class);
    }
}
