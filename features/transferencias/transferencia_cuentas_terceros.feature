# language: es

@Transfiere @TransferenciaCuentas @TarjetaCoordenadas @E2E
Característica: Transferencia de dinero a cuentas de terceros (BBVA y otros bancos)
    Como cliente de BBVA Net
    Quiero transferir dinero desde mi cuenta BBVA hacia una cuenta inscrita firmando con Tarjeta de Coordenadas
    Para enviar fondos de forma electrónica

Antecedentes:
    Dado que el usuario inicia sesión en BBVA Net con credenciales válidas
    Y selecciona la opción "Transfiere" en acciones destacadas

@CaminoFeliz @TransferenciaInterbancaria
Escenario: Transferencia exitosa a cuenta de otro banco firmada con Tarjeta de Coordenadas
    Dado que selecciona una cuenta de otro banco y configura la transferencia
    Cuando confirma la operación con la coordenada solicitada
    Entonces el sistema muestra "Operación en proceso"
    Y presenta el comprobante con el importe, las cuentas y la opción "Imprimir comprobante"

@ValidacionCoordenadas @Negativo
Escenario: Rechazo de transferencia a cuenta por coordenada de seguridad inválida
    Dado que el usuario configura una transferencia a una cuenta
    Cuando confirma la operación con una coordenada inválida
    Entonces el sistema rechaza la transacción
    Y muestra un mensaje de error de validación sin debitar el saldo de la cuenta origen