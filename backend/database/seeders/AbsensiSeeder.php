<?php

namespace Database\Seeders;

use App\Models\Absensi;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AbsensiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = \Faker\Factory::create('id_ID');

        foreach (range(1, 10) as $index) {
            Absensi::create([
                'karyawan_id' => rand(1, 10), // Sesuaikan dengan ID karyawan yang ada
                'tanggal_absen' => $faker->date(),
                'status' => $faker->randomElement(['hadir', 'tidak hadir', 'izin']),
            ]);
        }
    }
}
