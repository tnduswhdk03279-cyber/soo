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
      slidesPerView: 2,
      spaceBetween: 0,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
       breakpoints: {
        
          780: {
            slidesPerView: 3,  //브라우저가 768보다 클 때
            spaceBetween: 0,
          }
        },
    });

    var swiper1 = new Swiper(".mySwiper1", {
      navigation: {
        nextEl: ".swiper-button-next1",
        prevEl: ".swiper-button-prev1",
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '">' +0+ (index + 1) + "</span>";
        },
      },
    });




});



