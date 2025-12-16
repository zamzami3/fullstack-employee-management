<?php

use App\Http\Controllers\DepartemenController;
use App\Http\Controllers\JabatanController;
use App\Http\Controllers\KaryawanController;
use App\Http\Controllers\GajiController;
use App\Http\Controllers\AbsensiController;
use App\Http\Controllers\CutiController;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Routes for Departemen
Route::get('/departemen', [DepartemenController::class, 'index']);
Route::post('/departemen', [DepartemenController::class, 'store']);
Route::get('/departemen/{id}', [DepartemenController::class, 'show']);
Route::put('/departemen/{id}', [DepartemenController::class, 'update']);
Route::delete('/departemen/{id}', [DepartemenController::class, 'destroy']);

// Routes for Jabatan
Route::get('/jabatan', [JabatanController::class, 'index']);
Route::post('/jabatan', [JabatanController::class, 'store']);
Route::get('/jabatan/{id}', [JabatanController::class, 'show']);
Route::put('/jabatan/{id}', [JabatanController::class, 'update']);
Route::delete('/jabatan/{id}', [JabatanController::class, 'destroy']);

// Routes for Karyawan
Route::get('/karyawan', [KaryawanController::class, 'index']);
Route::post('/karyawan', [KaryawanController::class, 'store']);
Route::get('/karyawan/{id}', [KaryawanController::class, 'show']);
Route::put('/karyawan/{id}', [KaryawanController::class, 'update']);
Route::delete('/karyawan/{id}', [KaryawanController::class, 'destroy']);

// Routes for Gaji
Route::get('/gaji', [GajiController::class, 'index']);
Route::post('/gaji', [GajiController::class, 'store']);
Route::get('/gaji/{id}', [GajiController::class, 'show']);
Route::put('/gaji/{id}', [GajiController::class, 'update']);
Route::delete('/gaji/{id}', [GajiController::class, 'destroy']);

// Routes for Absensi
Route::get('/absensi', [AbsensiController::class, 'index']);
Route::post('/absensi', [AbsensiController::class, 'store']);
Route::get('/absensi/{id}', [AbsensiController::class, 'show']);
Route::put('/absensi/{id}', [AbsensiController::class, 'update']);
Route::delete('/absensi/{id}', [AbsensiController::class, 'destroy']);

// Route for Cuti
Route::get('/cuti', [CutiController::class, 'index']);
Route::post('/cuti', [CutiController::class, 'store']);
Route::get('/cuti/{id}', [CutiController::class, 'show']);
Route::put('/cuti/{id}', [CutiController::class, 'update']);
Route::delete('/cuti/{id}', [CutiController::class, 'destroy']);