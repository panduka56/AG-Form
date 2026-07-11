<?php
/**
 * Plugin Name: AG Stockist Form
 * Description: Adams Gas stockist registration form and admin panel — standalone page templates.
 * Version: 1.0.0
 * Author: Adams Gas
 * License: Proprietary
 */

if (!defined('ABSPATH')) exit;

define('AGSF_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('AGSF_PLUGIN_URL', plugin_dir_url(__FILE__));

/**
 * Register custom page templates that appear in the WP page editor dropdown.
 */
add_filter('theme_page_templates', function ($templates) {
    $templates['agsf-register'] = 'AG Stockist — Registration Form';
    $templates['agsf-admin']    = 'AG Stockist — Admin Panel';
    return $templates;
});

/**
 * When a page uses one of our templates, load the plugin template file
 * instead of the theme's default. This outputs a full HTML document,
 * so no theme header/footer/styles interfere.
 */
add_filter('template_include', function ($template) {
    if (!is_page()) return $template;

    $slug = get_page_template_slug();

    if ($slug === 'agsf-register') {
        return AGSF_PLUGIN_DIR . 'templates/page-ag-register.php';
    }

    if ($slug === 'agsf-admin') {
        return AGSF_PLUGIN_DIR . 'templates/page-ag-admin.php';
    }

    return $template;
});
