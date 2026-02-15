 
/* gnb fixed */
function gnbSub(){
$(".gnb > ul").hover(function(){
	$('.gnb_sub').stop().slideDown(300);
	$('.depth2').stop().fadeIn(300);
	}, function(){
	$('.gnb_sub').stop().slideUp(500);
	$('.depth2').stop().fadeOut(300);
	});
}

/* gnb fixed */
function headFix(){
	var gnbpos = $('body').offset().top;
	if($(window).scrollTop() >= gnbpos+38) { 
		$('header').addClass('fixed');
	}else{
		$('header').removeClass('fixed');
	}
}
 
/* headNav */
function headNav(){
	$('nav .btn_menu').on('click', function() {
		if ($(this).hasClass('active')) { 
			$(this).removeClass('active');
			$('nav aside').removeClass('on').animate( { right: '-100%' }, { queue: false, duration: 300 });
			$('body').removeClass('navOn');
		}else{
			$(this).addClass('active');
			$('nav aside').addClass('on').animate( { right: '0' }, { queue: false, duration: 300 });
			$('body').addClass('navOn');
		}
	});
}

/* navMenu */
function navMenu(){
	$('.m_menu > ul > li').each(function(){
		if($(this).children().hasClass('depth2') !== false){
			$(this).addClass('depthY');			
		}
	});
	/*
	for(i=0; i<50; i++){
		if(i==1){
			$(this).addClass('depthY');	
			return false;
		}		
		console.log(i)
	}
	*/
	$('.m_menu > ul > li > a').on('click', function(){
		if($(this).next().hasClass('depth2') !== false){
			$('.m_menu > ul > li > a').removeClass();
			$(this).addClass('on');
			var mNavDepth = $(this).closest('.m_menu .depth1 li').children('.m_menu .depth2');
			
			if(mNavDepth.filter(':visible').length == 0){
				mNavDepth.slideDown('fast');
			}else{
				mNavDepth.slideUp('fast');
				$(this).removeClass('on');
			}
			$('.m_menu .depth2').not(mNavDepth).slideUp('fast');
		}
	});
}
  
  
/* goTop */
function goTop(){
	
	var offset = 100;

	if($(this).scrollTop() > offset){
		$('.go_top').fadeIn(500);
	}else{
		$('.go_top').fadeOut(500);
	}

}
 

$(window).scroll(function(){

	headFix();
	goTop();

});

$(document).ready(function(){

	headFix();
	headNav();
	navMenu(); 
	gnbSub();  

/* go_top */
	$('.go_top').click(function(){
		$('html, body').animate({
			scrollTop:0
		},400);
			return false;
	});   

});