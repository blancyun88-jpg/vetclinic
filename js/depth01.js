
/* reviewSlide */
function reviewSlide(){
	$('.v_slide').slick({
		dots: false,
		arrows: false,
		//infinite: false,
		speed: 300,
		slidesToShow: 3,
		variableWidth: true,
		responsive: [
			{
				breakpoint: 1023,
				settings: {
					//slidesToShow: 2,
				}
			}
		]
	});
	$('.v_control .btn_prev').click(function(){
		$('.v_slide').slick('slickPrev');
	});
	$('.v_control .btn_next').click(function(){
		$('.v_slide').slick('slickNext');
	});
}


$(document).ready(function(){
	reviewSlide();

});