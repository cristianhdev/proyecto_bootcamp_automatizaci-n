# language: es

Característica: Transferencia internacional a destinatario guardado
    Como cliente de BBVA Net con servicio de giros internacionales activo  
    Quiero enviar una transferencia internacional a un destinatario guardado y firmarla con mi Tarjeta de Coordenadas
    Para realizar el envío de forma segura

Antecedentes: 
    Dado que el usuario inicia sesión en BBVA Net con su documento y contraseña válidos     
    Y se encuentra en la pantalla principal "Mis productos"

    @CaminoFeliz @GiroExterior  
    Escenario: Envío exitoso de transferencia internacional a destinatario guardado con firma por coordenadas    
    Dado que inicia una "Nueva Transferencia" internacional    
    Cuando selecciona Estados Unidos, la cuenta origen, el monto y acepta los términos    
    Y selecciona un destinatario guardado, completa los detalles y firma con la coordenada solicitada    
    Entonces el sistema genera el comprobante con el importe y su equivalente en COP    
    Y muestra el número de operación en estado "En proceso por BBVA" y permite descargar el comprobante.

     @ValidacionCoordenadas @Negativo  
    Escenario: Bloqueo de envío internacional por coordenada inválida o vacía    
    Cuando el usuario completa una transferencia internacional    
    Y en el paso de confirmación intenta confirmar sin ingresar la coordenada o con un código erróneo    
    Entonces el sistema impide finalizar la transferencia al exterior    
    Y mantiene la operación sin procesar notificando el error de validación de seguridad