/*-----------------------------------------------
# Preloader
-----------------------------------------------*/
$(window).on('load', function() {
	if ($('#preloader').length) {
		$('#preloader').delay(100).fadeOut('slow', function() {
			$(this).remove();
		});
	}
});
/*==================================================
    #Back to Top Button
==================================================*/
$(window).scroll(function() {
	if ($(this).scrollTop() > 100) {
		$('.backtotop').fadeIn(100);
	} else {
		$('.backtotop').fadeOut(100);
	}
});
$('.backtotop').click(function() {
	$("html, body").animate({
		scrollTop: 0
	}, 100);
	return false;
});

$(document).ready(function() {
	/* ==================================================
	    # Copyright year auto update
	================================================== */
	$('#copyright_year').html(new Date().getFullYear());
	/*==================================================
	    # Sticky Header
	==================================================*/
	function stickyHeader() {
		if ($(window).scrollTop() > 1) {
			$('header').addClass("sticky");
		} else {
			$('header').removeClass("sticky");
		}
	}
	stickyHeader();
	$(window).scroll(function() {
		stickyHeader();
	});
	/*==================================================
	    # Smooth Scroll
	==================================================*/
	if ($(".navbar-nav").length) {
		$(".navbar-nav a[href^='#']").on('click', function(event) {
			event.preventDefault();
			var $anchor = $(this);
			$('html, body').stop().animate({
				scrollTop: $($anchor.attr('href')).offset().top - 71
			}, 500);
		});
	}
	/*==================================================
	    # Collapse Navbar
	==================================================*/
	$('.navbar-nav a').on('click', function() {
		$('.navbar-collapse').collapse('hide');
	});
	/*==================================================
        Parallax
	==================================================*/
	if ($(".parallax").length) {
		$('.parallax').jarallax();
	}
	jQuery(window).scroll(function () {
	if (jQuery(this).scrollTop() > 150) {
		jQuery('.prodVarSection').addClass("active");
	} else {
		jQuery('.prodVarSection').removeClass("active");
	}
});	

jQuery(document).ready(function(){
	jQuery(".closeIcon").click(function(){
		jQuery(".prodVarSection").removeClass("active");
	});
});

jQuery(document).ready(function(){
	jQuery('.closeIcon').on('click', function(event) {        
		jQuery('.prodVarSection').slideToggle('slow');
	});
});

});