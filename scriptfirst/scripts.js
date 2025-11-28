$(document).ready(function() {
    $("#BurG").hide();
    $(".mobile-close").hide();
    $(".burger-menu").click(function() {
        $("#BurG").slideDown(600);
        $(this).hide();
        $(".mobile-close").show();
    });
    $(".mobile-close").click(function() {
        $("#BurG").slideUp(600);
        $(this).hide();
        $(".burger-menu").show();
    });
    $(".mobile-menushka a").click(function() {
        $("#BurG").slideUp(600);
        $(".mobile-close").hide();
        $(".burger-menu").show();
    });
});