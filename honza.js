$(document).ready(function() {
    $(window).scroll(function() {
      if ($(document).scrollTop() > 50) {
        $(".zmena").addClass("backgr");
        $(".text").addClass("textbarva");
      } else {
        $(".zmena").removeClass("backgr");
        $(".text").removeClass("textbarva");
      }
    });
  });

  $(document).ready(function(){
    // Add smooth scrolling to all links
    $(".pomaly").on('click', function(event) {
  
      // Make sure this.hash has a value before overriding default behavior
      if (this.hash !== "") {
        // Prevent default anchor click behavior
        event.preventDefault();
  
        // Store hash
        var hash = this.hash;
  
        // Using jQuery's animate() method to add smooth page scroll
        // The optional number (800) specifies the number of milliseconds it takes to scroll to the specified area
        $('html, body').animate({
          scrollTop: $(hash).offset().top
        }, 1000, function(){
     
          // Add hash (#) to URL when done scrolling (default click behavior)
          window.location.hash = hash;
        });
      } // End if
    });
  });

  function isElementVisible(elementToBeChecked) {
    var TopView = $(window).scrollTop();
    var BotView = TopView + $(window).height();
    var TopElement = $(elementToBeChecked).offset().top;
    var BotElement = TopElement + $(elementToBeChecked).height();
    return ((BotElement <= BotView) && (TopElement >= TopView));
}

$(window).scroll(function () {
    var home = isElementVisible("#flex2");
    var aboutus = isElementVisible("#flex3");
    var services = isElementVisible("#flex4");
    var portfolio = isElementVisible("#flex6");
    var blog = isElementVisible("#flex8");

    if (home) {$("#home").css("color", "red")} else {$("#home").css("color", "black")};
    if (aboutus) {$("#aboutus").css("color", "red")} else if (home) {$("#about_us").css("color", "yellow")} else {$("#about_us").css("color", "black")};
    if (services) {$("#services").css("color", "red")} else if (home) {$("#services").css("color", "yellow")} else {$("#services").css("color", "black")};
    if (portfolio) {$("#portfolio").css("color", "red")} else if (home) {$("#portfolio").css("color", "yellow")} else {$("#portfolio").css("color", "black")};
    if (blog) {$("#blog").css("color", "red")} else if (home) {$("#blog").css("color", "yellow")} else {$("#blog").css("color", "black")};
});

function isOnScreen(elem) {
	// if the element doesn't exist, abort
	if( elem.length == 0 ) {
		return;
	}
	var $window = jQuery(window)
	var viewport_top = $window.scrollTop()
	var viewport_height = $window.height()
	var viewport_bottom = viewport_top + viewport_height
	var $elem = jQuery(elem)
	var top = $elem.offset().top
	var height = $elem.height()
	var bottom = top + height

	return (top >= viewport_top && top < viewport_bottom) ||
	(bottom > viewport_top && bottom <= viewport_bottom) ||
	(height > viewport_height && top <= viewport_top && bottom >= viewport_bottom)
}

jQuery( document ).ready( function() {
	window.addEventListener('scroll', function(e) {
    if(isOnScreen(jQuery("#flex2"))) {$("#home").css("color", "red");}	
    else {$("#portfolio").css("color", "black")};

    if(isOnScreen(jQuery("#flex3"))) {$("#aboutus").css("color", "red");}	
    else if(isOnScreen(jQuery("#flex2"))) {$("#aboutus").css("color", "yellow");}	
    else {$("#aboutus").css("color", "black")};

    if(isOnScreen(jQuery("#flex4"))) {$("#services").css("color", "red");}	
    else if(isOnScreen(jQuery("#flex2"))) {$("#services").css("color", "yellow");}	
    else {$("#services").css("color", "black")};

    if(isOnScreen(jQuery("#flex6"))) {$("#portfolio").css("color", "red");}	
    else if(isOnScreen(jQuery("#flex2"))) {$("#portfolio").css("color", "yellow");}	
    else {$("#portfolio").css("color", "black")};

    if(isOnScreen(jQuery("#flex8"))) {$("#blog").css("color", "red");}	
    else if(isOnScreen(jQuery("#flex2"))) {$("#blog").css("color", "yellow");}	
    else {$("#blog").css("color", "black")};

    if(isOnScreen(jQuery("#flex9"))) {$("#contact").css("color", "red");}	
    else if(isOnScreen(jQuery("#flex2"))) {$("#contact").css("color", "yellow");}	
    else {$("#contact").css("color", "black")};
	});
});

