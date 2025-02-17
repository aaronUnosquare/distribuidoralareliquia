<?php
// Esto es para activar la visualización de errores en el servidor, por si los hubiese
// error_reporting(-1);
// ini_set('display_errors', 'On');
// set_error_handler("var_dump");

// Valida si los campos están vacios
if(empty($_POST['name']) ||
  empty($_POST['phone']) ||
  empty($_POST['message']) ||
  empty($_POST['email'])) {
    echo "Sin argumentos";
	  return false;
}
	
$name = $_POST['name'];
$phone = $_POST['phone'];
$message = $_POST['message'];
$email = $_POST['email'];
	
// Crea el correo electrónico y envía el mensaje
$to = 'ventasdistribuidorareliquia@gmail.com'; // Agregua tu dirección de correo electrónico entre el "" reemplazando msevillab@gmail.com - Aquí es donde el formulario enviará un mensaje.
$email_subject = "Nuevo Formulario de Contacto Distribuidora la Reliquia";
$email_body = "Ha recibido un nuevo mensaje del formulario de contacto de su sitio web.\n\n"."Estos son los detalles:\n\nNombre: $name\nNúmero de teléfono: $phone\nMensaje: $message\nCorreo Electrónico: $email";
$headers = "Desde: hola@distribuidoralareliquia.com.mx\n"; // This is the email address the generated message will be from. We recommend using something like noreply@yourdomain.com.
$headers .= "Responder a: $phone";	

if (mail($to, $email_subject, $email_body, $headers)) {
  echo "mail enviado";
} else {
  $errorMessage = error_get_last()['msg'];
	echo $errorMessage;
}

return true;		
	
?>