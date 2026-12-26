<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="icon" type="image/svg+xml" href="/favicon.svg">
        <title>{{ config('app.name') }}</title>

        {{-- The React app: CSS + resources/js/app.jsx, built by Vite --}}
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body>
        {{-- Inertia puts the current React page here --}}
        @inertia
    </body>
</html>
