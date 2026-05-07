<?php

namespace App\Http\Controllers;
use App\Models\Estado;
use Illuminate\Http\Request;


class EstadoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
        $estados = Estado::all();
        return $estados;
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $estado = new Estado();
        $estado->value = $request->value;
        $estado->save();
        return $estado;
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $estados = Estado::findOrFail($id);
        return $estados;
    }

    /**
     * Update the specified resource in storage.
     */
    public function edit(Request $request)
    {
        //
        $estado = Estado::findOrFail($request->id);
        $estado->update($request->all());
        return $estado;
    }

    public function update(Request $request)
    {
        //
        $estado = Estado::findOrFail($request->id);
        $estado->value = $request->value;
        $estado->save();
        return $estado;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request)
    {
        //
        $estado = Estado::destroy($request->id);
        return $estado;
    }
}
