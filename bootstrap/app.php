<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Inertia\Inertia;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        $exceptions->respond(function (Response $response, Throwable $exception, Request $request) {

            // Ambil status code
            $status = $response->getStatusCode();

            // Daftar error yang mau kita handle dengan Inertia
            // 404: Not Found, 403: Forbidden, 500: Server Error, 503: Maintenance
            if (in_array($status, [403, 404, 500, 503])) {

                // PENTING: Jangan render Inertia kalau request bukan dari browser (misal API)
                // Tapi untuk project ini, kita anggap aman.

                return Inertia::render('Error', [
                    'status' => $status
                ])
                    ->toResponse($request)
                    ->setStatusCode($status);
            }

            return $response;
        });
    })->create();
