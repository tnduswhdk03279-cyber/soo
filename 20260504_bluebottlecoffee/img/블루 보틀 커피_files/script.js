$(function(){
    $('.mobileicon').click(function(){
        $('nav>ul').css('display','flex').animate({left:0},500)
    });
    $('nav>ul').click(function(){
        $('nav>ul').animate({left:'-100%'},500, function(){
             $('nav>ul').css('display','none')
        })
    });




    //swiper
    var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
});



