window.addEventListener("load", function () {
  $("input,textarea").jqBootstrapValidation({
    preventSubmit: true,
    submitError: function ($form, event, errors) {
      // mensajes de error o eventos adicionales
    },
    submitSuccess: function ($form, event) {
      event.preventDefault(); // evitar el comportamiento de envío predeterminado
      // obtener valores de FORM
      const name = $("input#name").val()?.trim();
      let phone = $("input#phone").val()?.trim();
      const email = $("input#email").val()?.trim();
      const message = $("textarea#message").val()?.trim();

      if (!name || !phone || !message || !email) {
        swal(
          "¡Verifique su información!",
          "Todos los campos son obligatorios.",
          "warning",
          {
            button: "Aceptar",
          }
        );
        return;
      }

      // const regex = /^\d+$/;
      phone = phone.replaceAll(" ", "");
      const regex = /^[+-]?\d+(\.\d+)?$/;
      const isPhoneValid = regex.test(phone);

      const validateEmail = (email) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
      };

      if (!isPhoneValid || phone.length > 10) {
        swal(
          "¡Número de teléfono inválido!",
          "Debe ingresar un número de teléfono válido",
          "warning",
          {
            button: "Aceptar",
          }
        );

        return;
      }

      if (!validateEmail(email)) {
        swal(
          "¡Correo electrónico inválido!",
          "Debe ingresar un correo electrónico válido",
          "warning",
          {
            button: "Aceptar",
          }
        );

        return;
      }

      $.ajax({
        url: "../mail/contact_me.php",
        type: "POST",
        data: {
          name: name,
          phone: phone,
          message: message,
          email: email,
        },
        cache: false,
        success: function () {
          swal(
            "¡Mensaje enviado!",
            "En breve nuestro equipo se pondrá en contacto con usted.",
            "success",
            {
              button: "Aceptar",
            }
          );

          //limpia todos los campos
          $("#contactForm").trigger("reset");
        },
        error: function () {
          swal(
            "Ocurrió un error",
            "¡Por favor, inténtalo de nuevo más tarde!",
            "error",
            {
              button: "Aceptar",
            }
          );
          //Limpia todos los campos
          $("#contactForm").trigger("reset");
        },
      });
    },
    filter: function () {
      return $(this).is(":visible");
    },
  });
});
