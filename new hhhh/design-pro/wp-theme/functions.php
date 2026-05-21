<?php

function design_pro_enqueue_assets() {
    // Enqueue the main style.css
    wp_enqueue_style('design-pro-style', get_stylesheet_uri());

    // Enqueue the React app CSS
    wp_enqueue_style('design-pro-main-css', get_template_directory_uri() . '/assets/index-fktQ-ycE.css');

    // Enqueue the React app JS
    wp_enqueue_script('design-pro-main-js', get_template_directory_uri() . '/assets/index-DhqK5guH.js', array(), null, true);
}
add_action('wp_enqueue_scripts', 'design_pro_enqueue_assets');

// Add type="module" to the React JS script tag
function design_pro_add_type_attribute($tag, $handle, $src) {
    if ('design-pro-main-js' !== $handle) {
        return $tag;
    }
    return '<script type="module" crossorigin src="' . esc_url($src) . '"></script>';
}
add_filter('script_loader_tag', 'design_pro_add_type_attribute', 10, 3);
