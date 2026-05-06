<?php
/**
 * The template for displaying search results
 *
 * @package Basic_WordPress_Theme
 */
?>

<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
    <header class="entry-header">
        <?php the_title( sprintf( '<h2 class="entry-title"><a href="%s" rel="bookmark">', esc_url( get_permalink() ) ), '</a></h2>' ); ?>
    </header><!-- .entry-header -->

    <div class="entry-summary">
        <?php the_excerpt(); ?>
    </div><!-- .entry-summary -->

    <footer class="entry-footer">
        <span class="posted-on"><?php echo get_the_date(); ?></span>
        <span class="byline"> <?php echo get_the_author(); ?></span>
    </footer><!-- .entry-footer -->
</article><!-- #post-<?php the_ID(); ?> -->
