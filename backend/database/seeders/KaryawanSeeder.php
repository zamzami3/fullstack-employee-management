<?php

namespace Database\Seeders;

use App\Models\Karyawan;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class KaryawanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = \Faker\Factory::create('id_ID');

        foreach (range(1, 10) as $index) {
            Karyawan::create([
                'nama_lengkap' => $faker->name,
                'email' => $faker->unique()->safeEmail,
                'nomor_telepon' => $faker->phoneNumber,
                'tanggal_lahir' => $faker->date(),
                'alamat' => $faker->address,
                'tanggal_masuk' => $faker->date(),
                'departemen_id' => rand(1, 5), // Sesuaikan dengan jumlah departemen yang ada
                'jabatan_id' => rand(1, 5), // Sesuaikan dengan jumlah jabatan yang ada
                'status' => $faker->randomElement(['aktif', 'nonaktif']),
            ]);
        }
    }
}
