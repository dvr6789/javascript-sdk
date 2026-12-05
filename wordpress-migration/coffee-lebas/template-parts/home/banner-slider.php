<?php
/**
 * Home banner slider — up to six banners managed in the Customizer.
 *
 * Sits between «انتخاب مشتریان» and «کالکشن جدید». Slides without an image are
 * skipped, and the whole section disappears when no banner is configured.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_slides = array();

for ( $cl_i = 1; $cl_i <= 6; $cl_i++ ) {
	$cl_image_id = (int) get_theme_mod( 'cl_banner_' . $cl_i . '_image', 0 );

	if ( ! $cl_image_id ) {
		continue;
	}

	$cl_slides[] = array(
		'id'    => $cl_image_id,
		'title' => (string) get_theme_mod( 'cl_banner_' . $cl_i . '_title', '' ),
		'link'  => (string) get_theme_mod( 'cl_banner_' . $cl_i . '_link', '' ),
	);
}

if ( ! $cl_slides ) {
	return;
}

$cl_count = count( $cl_slides );
?>
<section class="section section--banners" aria-label="<?php esc_attr_e( 'بنرهای ویژه', 'coffee-lebas' ); ?>">
	<div class="shell">
		<div class="banner-slider" data-banner-slider>
			<div
				class="banner-slider__viewport"
				data-slider-viewport
				role="group"
				aria-roledescription="carousel"
				aria-label="<?php esc_attr_e( 'بنرهای ویژه کافه لباس', 'coffee-lebas' ); ?>"
			>
				<ul class="banner-slider__track">
					<?php foreach ( $cl_slides as $cl_index => $cl_slide ) : ?>
						<li
							class="banner-slide"
							role="group"
							aria-roledescription="slide"
							aria-label="<?php echo esc_attr( sprintf( '%1$s / %2$s', cl_fa_digits( $cl_index + 1 ), cl_fa_digits( $cl_count ) ) ); ?>"
						>
							<?php if ( $cl_slide['link'] ) : ?>
								<a class="banner-slide__inner" href="<?php echo esc_url( $cl_slide['link'] ); ?>">
							<?php else : ?>
								<div class="banner-slide__inner">
							<?php endif; ?>
								<?php
								echo wp_get_attachment_image( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
									$cl_slide['id'],
									'cl-wide',
									false,
									array(
										'class'   => 'banner-slide__img',
										'alt'     => $cl_slide['title'] ? $cl_slide['title'] : __( 'بنر کافه لباس', 'coffee-lebas' ),
										'loading' => 0 === $cl_index ? 'eager' : 'lazy',
									)
								);
								?>
								<?php if ( $cl_slide['title'] ) : ?>
									<span class="banner-slide__caption"><?php echo esc_html( $cl_slide['title'] ); ?></span>
								<?php endif; ?>
							<?php echo $cl_slide['link'] ? '</a>' : '</div>'; ?>
						</li>
					<?php endforeach; ?>
				</ul>
			</div>

			<?php if ( $cl_count > 1 ) : ?>
				<button type="button" class="banner-slider__nav banner-slider__nav--prev" data-slider-prev aria-label="<?php esc_attr_e( 'بنر قبلی', 'coffee-lebas' ); ?>">
					<?php cl_icon( 'chevron-left', 18 ); ?>
				</button>
				<button type="button" class="banner-slider__nav banner-slider__nav--next" data-slider-next aria-label="<?php esc_attr_e( 'بنر بعدی', 'coffee-lebas' ); ?>">
					<?php cl_icon( 'chevron-left', 18 ); ?>
				</button>
				<div class="banner-slider__dots" data-slider-dots aria-hidden="true"></div>
			<?php endif; ?>
		</div>
	</div>
</section>
