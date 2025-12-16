<?php

namespace Database\Seeders;

use App\Models\Jabatan;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class JabatanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = \Faker\Factory::create('id_ID');

        foreach (range(1, 5) as $index) {
            Jabatan::create([
                'nama_jabatan' => $faker->word, // Nama jabatan acak
            ]);
        }
    }
}
