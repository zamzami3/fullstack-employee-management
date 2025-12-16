<?php

namespace App\Http\Controllers;

use App\Models\Cuti;
use Illuminate\Http\Request;

class CutiController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // $data = Cuti::with('karyawan')->orderBy('tanggal_mulai', 'desc')->get();
        $data = Cuti::with('karyawan')->orderBy('id', 'desc')->get();

        if ($data->isEmpty()) {
            return response()->json([
                'status' => false,
                'message' => 'Data cuti tidak ditemukan',
                'data' => []
            ]);
        }

        return response()->json([
            'status' => true,
            'message' => 'Data cuti ditemukan',
            'data' => $data
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'karyawan_id' => 'required|exists:karyawan,id',
            'tanggal_mulai' => 'required|date',
            'tanggal_selesai' => 'required|date|after_or_equal:tanggal_mulai',
            'jenis_cuti' => 'required|string',
        ]);

        $cuti = Cuti::create($request->all());

        return response()->json([
            'status' => true,
            'message' => 'Cuti berhasil ditambahkan',
            'data' => $cuti
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $cuti = Cuti::with('karyawan')->findOrFail($id);

        return response()->json([
            'status' => true,
            'message' => 'Detail cuti ditemukan',
            'data' => $cuti
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $cuti = Cuti::findOrFail($id);

        $request->validate([
            'tanggal_mulai' => 'nullable|date',
            'tanggal_selesai' => 'nullable|date|after_or_equal:tanggal_mulai',
            'jenis_cuti' => 'nullable|string',
        ]);

        $cuti->update($request->all());

        return response()->json([
            'status' => true,
            'message' => 'Cuti berhasil diperbarui',
            'data' => $cuti
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $cuti = Cuti::findOrFail($id);
        $cuti->delete();

        return response()->json([
            'status' => true,
            'message' => 'Cuti berhasil dihapus'
        ]);
    }
}
