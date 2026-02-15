/* Sub Page Scripts */

$(document).ready(function(){

	/* Tab functionality */
	$('.tab-nav button').on('click', function(){
		var target = $(this).data('tab');
		$(this).closest('.tab-nav').find('button').removeClass('active');
		$(this).addClass('active');
		$(this).closest('.sub-section, .transport-tabs').find('.tab-content').removeClass('active');
		$('#' + target).addClass('active');
	});

	/* FAQ Accordion */
	$('.faq-question').on('click', function(){
		var item = $(this).closest('.faq-item');
		if(item.hasClass('active')){
			item.removeClass('active');
			item.find('.faq-answer').slideUp(300);
		} else {
			$('.faq-item').removeClass('active');
			$('.faq-answer').slideUp(300);
			item.addClass('active');
			item.find('.faq-answer').slideDown(300);
		}
	});

	/* Doctor Accordion */
	$('.accordion-header').on('click', function(){
		var item = $(this).closest('.accordion-item');
		if(item.hasClass('active')){
			item.removeClass('active');
			item.find('.accordion-body').slideUp(300);
		} else {
			$('.accordion-item').removeClass('active');
			$('.accordion-body').slideUp(300);
			item.addClass('active');
			item.find('.accordion-body').slideDown(300);
		}
	});

	/* Gallery Filter */
	$('.gallery-filter button').on('click', function(){
		var filter = $(this).data('filter');
		$('.gallery-filter button').removeClass('active');
		$(this).addClass('active');

		if(filter === 'all'){
			$('.gallery-item').fadeIn(300);
		} else {
			$('.gallery-item').hide();
			$('.gallery-item[data-category="' + filter + '"]').fadeIn(300);
		}
	});

	/* Profile scroll */
	$('.btn-profile').on('click', function(){
		var target = $(this).data('target');
		if(target){
			$('html, body').animate({
				scrollTop: $('#' + target).offset().top - 100
			}, 500);
			/* Open the accordion */
			var accItem = $('#' + target);
			if(!accItem.hasClass('active')){
				$('.accordion-item').removeClass('active');
				$('.accordion-body').slideUp(300);
				accItem.addClass('active');
				accItem.find('.accordion-body').slideDown(300);
			}
		}
	});

	/* Scroll Animation (fade-up, fade-left, fade-right) */
	function checkScroll(){
		$('.fade-up, .fade-left, .fade-right').each(function(){
			var top = $(this).offset().top;
			var bottom = $(window).scrollTop() + $(window).height();
			if(bottom > top + 60){
				$(this).addClass('visible');
			}
		});
	}
	checkScroll();
	$(window).on('scroll', checkScroll);

});
