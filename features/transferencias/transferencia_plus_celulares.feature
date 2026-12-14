# language: es

@Transfiere @TransferenciaCelulares @TransferenciaPlus @TarjetaCoordenadas @E2E
Característica: Transferencia a números de celular mediante Transferencia Plus
    Como cliente de BBVA Net
    Quiero transferir dinero a un número de celular de mis contactos firmando con Tarjeta de Coordenadas
    Para realizar envíos inmediatos sin comisiones bancarias

Antecedentes:
    Dado que el usuario inicia sesión en BBVA Net con credenciales válidas
    Y selecciona la opción "Transfiere" en acciones destacadas

@CaminoFeliz @TransferenciaCelular
Escenario: Transferencia Plus exitosa a celular firmada con Tarjeta de Coordenadas
    Dado que selecciona "Celulares" y elige un contacto válido
    Cuando configura la transferencia como "Transferencia Plus"
    Y confirma la operación con la coordenada solicitada
    Entonces el sistema muestra "Transferencia proceso" y "Tu transferencia se ha realizado con éxito"
    Y presenta el comprobante con el importe, la cuenta origen, el celular destino y el número de comprobante

@ValidacionCoordenadas @Negativo
Escenario: Fallo en transferencia a celular al ingresar coordenada incorrecta
    Cuando el usuario llega al paso de confirmación de "Transfiere a celulares"
    Y digita un valor incorrecto para la coordenada solicitada
    Y hace clic en "Confirmar y continuar"
    Entonces el sistema deniega la ejecución de la transferencia móvil
    Y muestra una notificación de error por coordenada inválida
