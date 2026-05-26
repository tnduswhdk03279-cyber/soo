$(function(){

    let current = 0; // 현재 보여지는 이미지 index

    setInterval(function(){

        let next = (current + 1) % 3; // 다음 이미지 (0,1,2 반복)

        // 현재 이미지 위로 올리기
        $("#mainslider > ul > li").eq(current).animate({
            top: "-100%"
        }, 500);

        // 다음 이미지 아래에서 올라오기 준비
        $("#mainslider > ul > li").eq(next).css({
            top: "100%"
        }).animate({
            top: "0"
        }, 500);

        // 현재값 변경
        current = next;

    }, 3000);

    //팝업닫기
    $(".close").click(function(){
        $(".popup").hide();
    });
    $(".close").click(function(){
        $(".popup").show();
    });

});