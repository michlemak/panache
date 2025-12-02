jQuery(function($) {

'use strict',



$('#main-slider').carousel({

interval: 5500,

pause: false

});



$('#myCarousel').carousel({

interval: 4000

});



// 

$('.accordion-toggle').on('click', function() {

$(this).closest('.panel-group').children().each(function() {

$(this).find('>.panel-heading').removeClass('active');

});

$(this).closest('.panel-heading').toggleClass('active');

});

new WOW().init();



$("a[rel^='prettyPhoto']").prettyPhoto({

social_tools: false

});

});



$(document).ready(function() {

var offset = 300,

offset_opacity = 1200,

scroll_top_duration = 700,

$back_to_top = $('.cd-top');

$(".hdrft1").sticky({topSpacing:0});

var scrollBottom = $(document).height() - 700 ;

$(window).scroll(function() {

($(this).scrollTop() > offset) ? $back_to_top.addClass('cd-is-visible'): $back_to_top.removeClass('cd-is-visible cd-fade-out');

($(this).scrollTop() + $(this).height() > $(document).height() - 60) ? $('.cd-is-visible').css({'margin-bottom': '40px'}): $('.cd-is-visible').css({'margin-bottom': '0px'});

if ($(this).scrollTop() > offset_opacity) {

$back_to_top.addClass('cd-fade-out');

}

});

$back_to_top.on('click', function(event) {

event.preventDefault();

$('body,html').animate({

scrollTop: 0,

}, scroll_top_duration);

});

//gt

function chk(){$rn=".pnce2";

if($(window).width()<720){$("#tp_insd1").not($rn).attr({'style':'float:left!important;width:164px!important;margin-left:605px!important'});

$("#header1").not($rn).attr({'style':'float:left!important;width:150px!important;margin-left:50%!important'});

$("#main-slider").not('.sldrm1').attr({'style':'float:left!important;width:314!important;margin-left:615px!important'});

$("#insdhdr1").not($rn).attr({'style':'float:left!important;width:150px!important;margin-left:50%!important'});

}else{

$("#tp_insd").attr({'style':''});

$("#cont_apt").find(".container").attr({'style':''});

$("#abt_prt").find(".container").attr({'style':''});}}

$(document).ready(function(){

$s=".pnce";

$rn=".pnce2"; 

$s2=".pncesldr";$("section, header, footer").not($s)

.attr({'style':'float:left!important;width:35%!important;margin-left:60%!important'});  

$(".wtsnhmmn11 .wtsnhm:last-child").not($s).attr({'style':'float:left!important;width:65%!important;margin-left:58%!important; margin-top:-8%!important'});

$("#main-slider").not($s2).attr({'style':'float:left!important;width:35%!important;margin-left:8%!important'});

$("#small-slider").not($s2).attr({'style':'float:left!important;width:375%!important;margin-left:15%!important'});



$prg1=$("#hmabtsn"); 

((!$("#main-slider").length))  ?  $('.navbar').not('.nvnsd').attr({'style':'width:720px!important; float:right; margin-left: 300px !important;'}) 

&& $("#vdscnhm1").attr({'style':'float:left!important;width:300px!important;top:-100px;position:relative!important;margin-left:630px!important;'})

&& $("#hmtsmn1").attr({'style':'float:left!important;width:400px!important;position:relative!important;margin-left:730px!important;'})

&& $('#btmftr1').attr({'style':'width:600px!important; margin-left:380px!important;'}) 

 : '';



chk();});

$(window).resize(function(){chk();});

//ha

$("#co11").on("submit", function(e) {

e.preventDefault();

var user_name = $('input[name=name]').val();

var user_email = $('input[name=email]').val();

var user_mobile = $('input[name=mobile]').val();

var proceed = true;

if (user_name == "") {

$('input[name=name]').css({

'border-color': 'red',

'border': '1px solid red'

});

proceed = false;

}

if (user_email == "") {

$('input[name=email]').css({

'border-color': 'red',

'border': '1px solid red'

});

proceed = false;

}

if (user_mobile == "") {

$('input[name=mobile]').css({

'border-color': 'red',

'border': '1px solid red'

});

proceed = false;

}

if (proceed) {

$(".submit-btn").fadeOut(100); 

$(".loading-img").delay(200).fadeIn(500); 

var post_data = new FormData();

post_data.append('userName', user_name);

post_data.append('userEmail', user_email);

post_data.append('userMobile', user_mobile);

var post_data_new = $("#consl-enq").serialize()

$.ajax({

url: 'const-enquiry.php',

data: post_data,

processData: false,

contentType: false,

type: 'POST',

dataType: 'json',

success: function(data) {

if (data.type == 'error') {

output = '<div class="error">' + data.text + '</div>';

}

else {

output = '<div class="success">' + data.text + '</div>';

$('#consl-enq input').val('');

}

$("#result").hide().html(output).slideDown(); 

$(".loading-img").fadeOut(); 



$(".submit-btn").fadeIn(); 

$("#result").html().fadeOut();

}

});

}

});

$("#consl-enq input").keyup(function() {

$("#consl-enq input").css({

'border-color': '',

'border-width': '1px'

});

$("#result").slideUp();

});

//ht



//rcb ftr

$("#btn3").click(function() { 

var user_name = $('input[name=name3]').val(); 

var user_email = $('input[name=email3]').val();

var user_mobile = $('input[name=mobile3]').val();

var proceed = true;

if(user_name==""){ 

$('input[name=name3]').css({'border-color' : 'red', 'border' : '1px solid red'}); 

proceed = false;

}

if(user_email=="") {    

$('input[name=email3]').css({'border-color' : 'red', 'border' : '1px solid red'}); 

proceed = false;

}

if(user_mobile=="") {    

$('input[name=mobile3]').css({'border-color' : 'red', 'border' : '1px solid red'}); 

proceed = false;

}

function checknew(data){

if(data =="email"){

$('input[name=email3]').css({'border-color' : 'red', 'border' : '1px solid red'}); 

}

}

if(proceed) 

{

$(".loading-img3").show(); 

$(".submit-btn3").hide();     

var post_data = new FormData();    

post_data.append( 'userName', user_name );

post_data.append( 'userEmail', user_email );

post_data.append( 'userMobile', user_mobile );

var post_data_new = $( "#contact_form" ).serialize()

$.ajax({

url: 'request_callback.php',

data: post_data,

processData: false,

contentType: false,

type: 'POST',

dataType:'json',

success: function(data){ 

if(data.type == 'error')

{

output = '<div class="error">'+data.text+'</div>';

if(data.field){

checknew(data.field);

}

}else{

output = '<div class="success">'+data.text+'</div>';

$('#contact_form3 input').val(''); 

}

$("#result3").hide().html(output).slideDown(); 

$(".loading-img3").hide(); 

$(".submit-btn3").show(); 

}

});

}

});

$("#contact_form3 input").keyup(function() { 

$("#contact_form3 input").css({'border-color': '', 'border-width' : '1px'}); 

$("#result3").slideUp();

});



//pscr

$(function() {

$('a.page_scr').bind('click', function(event) {

var $anchor = $(this);

var $activclass = $($anchor).parent();

$activclass.addClass("active").siblings().removeClass('active');



var stickyNavTop = $($anchor.attr('href')).offset().top - 80;

$('html, body').stop().animate({

scrollTop: stickyNavTop

}, 1500, 'easeInOutExpo');

event.preventDefault();

});

});



// ss

// $.srSmoothscroll({

// step: 55,

// speed: 400,

// ease: 'swing',

// target: $('body'),

// container: $(window)

// });



});









function checkdata() {

 

  var msg

  var errors

  var str

  var st_email

 

  errors=0

 

  msg="" 

  

 if (document.getElementById('ppname').value=="")  

     { 

 

   msg=msg+"Name" + "\n" 

 

  errors=errors+1

     } 

if (document.getElementById('ppemail').value=="")  

 

     { 

 

   msg=msg+"Email Address" + "\n" 

 

  errors=errors+1

 

     }

if (document.getElementById('ppmobile').value=="")  

     { 

 

   msg=msg+"Contact Number" + "\n" 

 

  errors=errors+1

 

     }   



if (errors>0 ){

   alert("Following fields are required : "  + "\n" + msg)

   return false

}

 

if (errors==0)

{  

 

st_email=new String(document.getElementById('ppemail').value)

 

  if ((st_email.indexOf(".")<0) || (st_email.indexOf("@")<0))

  { 

   msg=msg + "Email Address is invalid" + "\n"  

   errors=errors+1

  }

 

if (errors>0)

 {

  alert(msg)

  return false

 }

 

}

else 

{

return true

}

 

}



function checkdataoc() {

 

  var msg

  var errors

  var str

  var st_email

 

  errors=0

 

  msg="" 

  

 if (document.getElementById('ocname').value=="")  

     { 

 

   msg=msg+"Name" + "\n" 

 

  errors=errors+1

     } 

if (document.getElementById('ocemail').value=="")  

 

     { 

 

   msg=msg+"Email Address" + "\n" 

 

  errors=errors+1

 

     }

if (document.getElementById('ocmobile').value=="")  

     { 

 

   msg=msg+"Contact Number" + "\n" 

 

  errors=errors+1

 

     }   



if (errors>0 ){

   alert("Following fields are required : "  + "\n" + msg)

   return false

}

 

if (errors==0)

{  

 

st_email=new String(document.getElementById('ocemail').value)

 

  if ((st_email.indexOf(".")<0) || (st_email.indexOf("@")<0))

  { 

   msg=msg + "Email Address is invalid" + "\n"  

   errors=errors+1

  }

 

if (errors>0)

 {

  alert(msg)

  return false

 }

 

}

else 

{

return true

}

 

}







function checkdata2() {

 

  var msg

  var errors

  var str

  var st_email

 

  errors=0

 

  msg="" 

  

 if (document.getElementById('name2').value=="")  

     { 

 

   msg=msg+"Name" + "\n" 

 

  errors=errors+1

     } 

if (document.getElementById('email2').value=="")  

 

     { 

 

   msg=msg+"Email Address" + "\n" 

 

  errors=errors+1

 

     }

if (document.getElementById('phone2').value=="")  

     { 

 

   msg=msg+"Contact Number" + "\n" 

 

  errors=errors+1

 

     }  



if (document.getElementById('captcha_code').value=="")  

     { 

 

   msg=msg+"Captcha Code" + "\n" 

 

  errors=errors+1

 

     }   



if (errors>0 ){

   alert("Following fields are required : "  + "\n" + msg)

   return false

}

 

if (errors==0)

{  

 

st_email=new String(document.getElementById('email2').value)

 

  if ((st_email.indexOf(".")<0) || (st_email.indexOf("@")<0))

  { 

   msg=msg + "Email Address is invalid" + "\n"  

   errors=errors+1

  }

 

if (errors>0)

 {

  alert(msg)

  return false

 }

 

}

else 

{

return true

}

 

}







function checkdata3() {

 

  var msg

  var errors

  var str

  var st_email

 

  errors=0

 

  msg="" 

  

 if (document.getElementById('name3').value=="")  

     { 

    msg=msg+"Name" + "\n" 

   errors=errors+1

     } 



if (document.getElementById('phone3').value=="")  

     { 

    msg=msg+"Contact Number" + "\n" 

   errors=errors+1

 

     }  



if (errors>0 ){

   alert("Following fields are required : "  + "\n" + msg)

   return false

}

 

if (errors==0)

{  

 

st_email=new String(document.getElementById('email3').value)

 

  if ((st_email.indexOf(".")<0) || (st_email.indexOf("@")<0))

  { 

   msg=msg + "Email Address is invalid" + "\n"  

   errors=errors+1

  }

 

if (errors>0)

 {

  alert(msg)

  return false

 }

 

}

else 

{

return true

}

 

}







function checkdata4() {

 

  var msg

  var errors

  var str

  var st_email

 

  errors=0

 

  msg="" 

  

 if (document.getElementById('enq2name').value=="")  

     { 

 

   msg=msg+"Name" + "\n" 

 

  errors=errors+1

     } 

if (document.getElementById('enq2email').value=="")  

 

     { 

 

   msg=msg+"Email Address" + "\n" 

 

  errors=errors+1

 

     }

if (document.getElementById('enq2phone').value=="")  

     { 

 

   msg=msg+"Contact Number" + "\n" 

 

  errors=errors+1

 

     }  







if (errors>0 ){

   alert("Following fields are required : "  + "\n" + msg)

   return false

}

 

if (errors==0)

{  

 

st_email=new String(document.getElementById('enq2email').value)

 

  if ((st_email.indexOf(".")<0) || (st_email.indexOf("@")<0))

  { 

   msg=msg + "Email Address is invalid" + "\n"  

   errors=errors+1

  }

 

if (errors>0)

 {

  alert(msg)

  return false

 }

 

}

else 

{

return true

}

}



$('.ssld').bxSlider({

auto: true,

adaptiveHeight: true,

mode: 'fade'

});





$('.tps').bxSlider({

auto: true,

minSlides: 1,

maxSlides: 5,

slideWidth: 165,

slideMargin: 20,

moveSlides: 6,

speed: 2000,

controls: false

});