<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/estados', 'App\Http\Controllers\EstadoController@index');
Route::post('/estados', 'App\Http\Controllers\EstadoController@store');
Route::get('/estados/{id}', 'App\Http\Controllers\EstadoController@show');
Route::put('/estados/{id}', 'App\Http\Controllers\EstadoController@update');
Route::patch('/estados/{id}', 'App\Http\Controllers\EstadoController@edit');
Route::delete('/estados/{id}', 'App\Http\Controllers\EstadoController@destroy');