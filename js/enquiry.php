<?php
   if($_POST){

error_reporting(0);

// $recipient = 'aman@amsinformatics.com';
$recipient = '';

$subject = 'form submitted at ';

$from = "no-reply@";

$bcc = "";
// $bcc = "info@amsinformatics.com";


$headers = 'From: '.$from.'' . "\r\n" .
    'Bcc: ' . $bcc . "\r\n" . 
    'X-Mailer: PHP/' . phpversion();

$msg = " " .


"\r\n Email address : ". stripslashes($_POST['enq1email']).

"\r\n Name : " . stripslashes($_POST['enq1name']) .

"\r\n Phone Number : " . stripslashes($_POST['enq1phone']).

"\r\n Message : " . stripslashes($_POST['enq1msg']);




    // $captcha_match=false;
    // require_once('securimage/securimage.php');
    // $image = new Securimage();
    // if ($image->check($_POST['captcha_code']) == true) {
    //     $captcha_match=true;    
    // }else{
    //     echo '  <html>
    //         <body>
    //         Captacha failure. 
    //         <br /><br />
    //         <a href="javascript:window.history.back()">Cick here</a> to go back
    //         </body>
    //         </html>     
    //     ';
    //     exit;
    // }   


    // if($captcha_match && (mail($recipient, $subject, $msg, $headers)))
    if(mail($recipient, $subject, $msg, $headers))
    {
		echo '  <html>
                <body>
                    <br /><br />
                    <h2>Thanks for your interest.
                    <br> We will get in touch with you shortly.</h2>
                    <a href="index.html">Cick here</a> to go back
                </body>
                </html>     
            ';
      }

      else
        echo "Message failed to send";


}





?>
<script language="javascript">

//window.location.href="index.php";

</script>