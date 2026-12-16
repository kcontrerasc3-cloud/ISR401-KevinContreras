function crearVotacion() {
  const form = FormApp.create('Votación ponderada - Agencia de encomiendas');
  form.setDescription('Reparte exactamente 100 puntos entre los 20 requisitos. Más puntos = más importante. Pon 0 si no te importa. No se piden datos personales.');
  form.addTextItem().setTitle('Relación con el servicio (cliente, empleado, dueño)').setRequired(true);
  const req = [
    'RF01: registrar cada encomienda con remitente, destinatario, destino y un código de guía único',
    'RF02: permitir rastrear el estado de una encomienda en línea mediante su código de guía',
    'RF03: enviar un aviso al celular del destinatario cuando la encomienda llegue a la agencia de destino',
    'RF04: calcular el costo del envío según peso, dimensiones y destino',
    'RF05: permitir solicitar la recogida de un paquete a domicilio',
    'RF06: permitir pagar el envío mediante transferencia o billetera digital',
    'RF07: confirmar la entrega mediante firma o código del destinatario',
    'RF08: permitir registrar en línea un reclamo por pérdida o daño',
    'RF09: permitir consultar el historial de envíos del cliente',
    'RF10: permitir al empleado actualizar el estado de cada encomienda',
    'RF11: emitir un comprobante del envío con su código de guía',
    'RF12: generar un reporte diario de envíos, entregas e ingresos',
    'RC01: responder la consulta de rastreo en un máximo de 3 segundos en el 95 % de los casos',
    'RC02: estar disponible al menos el 99 % del horario de atención de cada mes',
    'RC03: permitir que al menos 4 de 5 usuarios nuevos rastreen un envío sin ayuda en menos de 1 minuto',
    'RC04: cifrar con TLS 1.2 o superior el 100 % de las comunicaciones',
    'RC05: bloquear una cuenta durante 15 minutos tras 5 intentos fallidos de acceso',
    'RC06: atender a 100 usuarios simultáneos con respuestas de máximo 5 segundos',
    'RC07: respaldar los datos cada 24 horas y restaurarlos en un máximo de 4 horas',
    'RC08: funcionar en las dos últimas versiones de Chrome y Firefox y en pantallas desde 360 px de ancho'
  ];
  const numero = FormApp.createTextValidation().requireNumberBetween(0, 100).build();
  req.forEach(function (r) {
    form.addTextItem().setTitle(r).setValidation(numero).setRequired(true);
  });
  const hoja = SpreadsheetApp.create('Respuestas votación - Encomiendas');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());
  Logger.log('Enviar: ' + form.getPublishedUrl());
  Logger.log('Hoja: ' + hoja.getUrl());
}
