<?php

namespace Database\Seeders;

use App\Models\Gaji;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class GajiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
{
    $faker = \Faker\Factory::create('id_ID');

    foreach (range(1, 10) as $index) {
        Gaji::create([
            'karyawan_id' => rand(1, 10), // Sesuaikan dengan ID karyawan yang ada
            'bulan' => $faker->monthName(), // Nama bulan secara acak
            'gaji_pokok' => $faker->randomFloat(2, 3000000, 15000000), // Angka gaji pokok antara 3 juta hingga 15 juta
            'tunjangan' => $faker->randomFloat(2, 500000, 5000000), // Angka tunjangan
            'potongan' => $faker->randomFloat(2, 100000, 1000000), // Angka potongan
            'total_gaji' => $faker->randomFloat(2, 3000000, 20000000), // Total gaji
        ]);
    }
}

}
