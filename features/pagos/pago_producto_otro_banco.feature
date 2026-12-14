# language: es

@Pagos @OtrosBancos @TarjetaCoordenadas @E2E
Característica: Inscripción y pago de productos de otros bancos
    Como cliente de BBVA Net
    Quiero inscribir un producto financiero de otro banco y realizar su pago validando ambas acciones con Tarjeta de Coordenadas
    Para cumplir con mis obligaciones financieras en otras entidades

Antecedentes:
    Dado que el usuario inicia sesión en BBVA Net con credenciales válidas
    Y accede a la opción "Paga" en acciones destacadas

@CaminoFeliz @OtrosBancos
Escenario: Inscripción y pago exitoso de tarjeta de crédito de otro banco con doble firma por coordenadas
    Dado que inscribe y configura el pago de un producto de otro banco
    Cuando confirma la inscripción y el pago con Tarjeta de Coordenadas
    Entonces el sistema muestra "Pago realizado correctamente" y el comprobante de la operación
    Y presenta el valor pagado, la cuenta origen, el producto destino y el número de operación

@ValidacionCoordenadas @Negativo
Escenario: Fallo en la inscripción de producto de otro banco por coordenada errónea
    Cuando diligencia los datos de inscripción de un producto de otro banco y acepta los términos
    Y digita una coordenada incorrecta en el modal "Tarjeta de coordenadas"
    Y hace clic en "Confirmar y continuar"
    Entonces el sistema bloquea la inscripción del producto
    Y notifica que la coordenada ingresada es incorrecta
