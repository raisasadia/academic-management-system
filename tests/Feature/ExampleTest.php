<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * There is no login yet, so the home page sends you to the admin portal.
     */
    public function test_the_home_page_redirects_to_the_admin_portal(): void
    {
        $response = $this->get('/');

        $response->assertRedirect('/admin');
    }
}
