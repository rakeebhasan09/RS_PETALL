(function($){
	$(document).ready(function() {	

		// Scroll to Top
		jQuery('.scrolltotop').click(function(){
			jQuery('html').animate({'scrollTop' : '0px'}, 400);
			return false;
		});
		
		jQuery(window).scroll(function(){
			var upto = jQuery(window).scrollTop();
			if(upto > 500) {
				jQuery('.scrolltotop').fadeIn();
			} else {
				jQuery('.scrolltotop').fadeOut();
			}
		});

		//Mega Menu Activation Process
		jQuery('.mmenu-icon').click(function(){
			jQuery('.mega-menu-wrpper').toggleClass('active-mega-menu');
		});

		//REMOVE SEARCH BOX
		jQuery('.search-footer button').click(function(){
			jQuery('#searchModal').removeClass('show');
		});

		//Promotion Slider Activation
		jQuery('.promotions').owlCarousel({
			items:1,
			autoplay: true,
			autoplayTimeout: 3000,
			smartSpeed: 1000,
			loop: true,
			nav: true,
			navText: ['<i class="fa-solid fa-chevron-left"></i>','<i class="fa-solid fa-chevron-right"></i>'],
			margin: 30,
			responsive: {
				1200: {
					items: 2,
				}
			}

		});
		
		//Testimonial Slider Activation
		jQuery('.testimonial-slider').owlCarousel({
			items: 1,
			autoplay: true,
			autoplayTimeout: 3000,
			smartSpeed: 1000,
			loop: true,

		});

		//PAYMENT METHOD ACTIVATION
		jQuery(".accordion-content").css("display", "none");
		jQuery(".accordion-title").click(function () {
			jQuery(".accordion-title").not(this).removeClass("open");
			jQuery(".accordion-title").not(this).next().slideUp(300);
			jQuery(this).toggleClass("open");
			jQuery(this).next().slideToggle(300);
		});


		//PRODUCT TAB ACTIVATION
		jQuery('.tab-links a').on('click', function(e) {
			e.preventDefault();
			var target = jQuery(this).attr('href');
			// Remove active class from all tabs and links
			jQuery('.tab').removeClass('active');
			jQuery('.tab-links li').removeClass('active');
			// Add active class to the clicked tab and corresponding link
			jQuery(this).parent().addClass('active');
			jQuery(target).addClass('active');
		});


		//ANIMATION ACTIVATION
		new WOW().init();

		  


		

				
		
		
		
		
		
		
		
		
	});
})(jQuery);