<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SettingController extends Controller
{
    public function index()
    {
        // Ubah format dari [ {key: 'a', value: 'b'} ] menjadi { a: 'b' } biar enak di frontend
        $settings = Setting::all()->pluck('value', 'key');

        return Inertia::render('Admin/Settings/Index', [
            'settings' => $settings
        ]);
    }

    public function update(Request $request)
    {
        $input = $request->all();

        foreach ($input as $key => $value) {
            // Skip jika null (kecuali file upload yang logic-nya beda)
            if ($key === 'site_logo' || $key === '_method') continue;

            Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        // Handle Logo Upload Terpisah
        if ($request->hasFile('site_logo')) {
            $path = $request->file('site_logo')->store('settings', 'public');
            Setting::updateOrCreate(['key' => 'site_logo'], ['value' => $path, 'type' => 'image']);
        }

        return redirect()->back()->with('message', 'Konfigurasi berhasil disimpan.');
    }
}
