// ===== EDITA SOLO ESTA PARTE =====
const DOMINIO = 'Agencia de encomiendas';
const CARACTERISTICAS = [
  'Rastrear la encomienda en línea con un código de guía',
  'Recibir un aviso en el celular cuando la encomienda llega',
  'Calcular el costo del envío antes de ir a la agencia',
  'Solicitar que recojan el paquete a domicilio',
  'Pagar el envío con transferencia o billetera digital',
  'Confirmar la entrega con firma o código del destinatario',
  'Registrar un reclamo en línea por pérdida o daño',
  'Consultar el historial de envíos anteriores'
];
// =================================

function crearCuestionarioKano() {
  if (DOMINIO.startsWith('ESCRIBE') || CARACTERISTICAS.some(c => c.startsWith('CARACTERISTICA '))) {
    throw new Error('Primero escribe tu dominio y las 8 características.');
  }

  const form = FormApp.create('Cuestionario Kano - ' + DOMINIO);
  form.setDescription(
    'Encuesta académica sobre un posible sistema. No se pide tu nombre ni datos personales. ' +
    'En cada característica responde cómo te sentirías si el sistema LA TIENE y si NO LA TIENE.'
  );

  form.addMultipleChoiceItem()
    .setTitle('¿Aceptas que tus respuestas anónimas se usen en este trabajo académico?')
    .setChoiceValues(['Sí, acepto'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('¿Qué relación tienes con este lugar o servicio? (cliente, empleado, dueño...)')
    .setRequired(true);

  const opciones = [
    'Me gusta',
    'Es lo que espero',
    'Me da igual',
    'Puedo tolerarlo',
    'No me gusta'
  ];

  CARACTERISTICAS.forEach(function (c, i) {
    const n = i + 1;
    form.addPageBreakItem().setTitle('Característica ' + n + ' de ' + CARACTERISTICAS.length + ': ' + c);

    form.addMultipleChoiceItem()
      .setTitle('C' + n + ' Funcional: ¿Cómo te sentirías si el sistema TIENE esto: ' + c + '?')
      .setChoiceValues(opciones)
      .setRequired(true);

    form.addMultipleChoiceItem()
      .setTitle('C' + n + ' Disfuncional: ¿Cómo te sentirías si el sistema NO TIENE esto: ' + c + '?')
      .setChoiceValues(opciones)
      .setRequired(true);
  });

  const hoja = SpreadsheetApp.create('Respuestas Kano - ' + DOMINIO);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());

  Logger.log('Enlace para enviar: ' + form.getPublishedUrl());
  Logger.log('Enlace para editar: ' + form.getEditUrl());
  Logger.log('Hoja de respuestas: ' + hoja.getUrl());
}
