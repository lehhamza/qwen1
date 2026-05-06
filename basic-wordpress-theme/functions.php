<?php
/**
 * Functions and definitions for the Basic WordPress Theme
 *
 * @package Basic_WordPress_Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

/**
 * Set up theme defaults and register support for various WordPress features.
 */
function basic_wordpress_theme_setup() {
    // Add default posts and comments RSS feed links to head.
    add_theme_support( 'automatic-feed-links' );

    // Let WordPress manage the document title.
    add_theme_support( 'title-tag' );

    // Enable support for Post Thumbnails on posts and pages.
    add_theme_support( 'post-thumbnails' );

    // Register navigation menus.
    register_nav_menus( array(
        'menu-1' => esc_html__( 'Primary', 'basic-wordpress-theme' ),
    ) );

    // Switch default core markup for search form, comment form, and comments to output valid HTML5.
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ) );

    // Add theme support for selective refresh for widgets.
    add_theme_support( 'customize-selective-refresh-widgets' );

    // Add support for custom logo.
    add_theme_support( 'custom-logo', array(
        'height'      => 250,
        'width'       => 250,
        'flex-width'  => true,
        'flex-height' => true,
    ) );
}
add_action( 'after_setup_theme', 'basic_wordpress_theme_setup' );

/**
 * Set the content width in pixels.
 */
function basic_wordpress_theme_content_width() {
    $GLOBALS['content_width'] = apply_filters( 'basic_wordpress_theme_content_width', 800 );
}
add_action( 'after_setup_theme', 'basic_wordpress_theme_content_width', 0 );

/**
 * Register widget area.
 */
function basic_wordpress_theme_widgets_init() {
    register_sidebar( array(
        'name'          => esc_html__( 'Sidebar', 'basic-wordpress-theme' ),
        'id'            => 'sidebar-1',
        'description'   => esc_html__( 'Add widgets here.', 'basic-wordpress-theme' ),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h2 class="widget-title">',
        'after_title'   => '</h2>',
    ) );
}
add_action( 'widgets_init', 'basic_wordpress_theme_widgets_init' );

/**
 * Enqueue scripts and styles.
 */
function basic_wordpress_theme_scripts() {
    wp_enqueue_style( 'basic-wordpress-theme-style', get_stylesheet_uri(), array(), '1.0.0' );

    if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
        wp_enqueue_script( 'comment-reply' );
    }
}
add_action( 'wp_enqueue_scripts', 'basic_wordpress_theme_scripts' );
