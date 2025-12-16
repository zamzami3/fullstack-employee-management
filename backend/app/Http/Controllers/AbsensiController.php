<?php

namespace App\Http\Controllers;

use App\Models\Absensi;
use Illuminate\Http\Request;

class AbsensiController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // $data = Absensi::orderBy('tanggal', 'desc')->get();
        $data = Absensi::orderBy('id', 'desc')->get();

        if ($data->isEmpty()) {
            return response()->json([
                'status' => false,
                'message' => 'Data tidak ditemukan',
                'data' => []
            ]);
        }

        return response()->json(data: [
            'status' => true,
            'message' => 'Data ditemukan',
            'data' => $data
        ]);

    }

    /**
     * Store a newly created resource in storage.
     */
    // public function store(Request $request)

    public function store(Request $request)
    {
        $request->validate([
            'karyawan_id' => 'required',
        ]);

        $tanggal = now()->toDateString();
        $status_absensi = 'hadir'; 
        
        // Cari apakah sudah ada data absensi untuk karyawan pada tanggal tersebut
        $absensi = Absensi::where('karyawan_id', $request->karyawan_id)
            ->where('tanggal', $tanggal)
            ->first();

        if ($absensi) {
            // Jika sudah ada absensi, perbarui waktu_keluar menjadi waktu sekarang
            $absensi->update([
                'waktu_keluar' => now(),
            ]);

            return response()->json([
                'status' => true,
                'message' => 'Absensi berhasil diperbarui, waktu keluar diisi',
                'data' => $absensi
            ], 200);
        } else {
            // Jika tidak ada absensi, buat baru dengan waktu_masuk diisi waktu sekarang dan waktu_keluar null
            $absensi = Absensi::create([
                'karyawan_id' => $request->karyawan_id,
                'tanggal' => $tanggal, 
                'waktu_masuk' => now(), 
                'waktu_keluar' => null, 
                'status_absensi' => $status_absensi,
            ]);

            return response()->json([
                'status' => true,
                'message' => 'Absensi berhasil ditambahkan, waktu masuk diisi otomatis',
                'data' => $absensi
            ], 201);
        }
    }


    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $absensi = Absensi::findOrFail($id);
        return response()->json($absensi);
    }

    /**
     * Update the specified resource in storage.
     */
        public function update(Request $request, string $id_karyawan)
        {
            $tanggal = now()->toDateString();

            $absensi = Absensi::where('karyawan_id', $id_karyawan)
                ->where('tanggal', $tanggal)
                ->first();

            if (!$absensi) {
                return response()->json([
                    'status' => false,
                    'message' => 'Data absensi tidak ditemukan untuk karyawan ini pada tanggal hari ini',
                ], 404);
            }

            $absensi->update([
                'waktu_keluar' => now(),
            ]);

            return response()->json([
                'status' => true,
                'message' => 'Absensi keluar berhasil diperbarui',
                'data' => $absensi,
            ], 200);
        }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $absensi = Absensi::findOrFail($id);
        $absensi->delete();
        return response()->json(null, 204);
    }
}
