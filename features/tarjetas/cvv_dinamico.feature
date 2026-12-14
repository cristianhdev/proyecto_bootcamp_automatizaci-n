# language: es

@Tarjetas @CVVDinamico @TarjetaCoordenadas @E2E
Característica: Generación de CVV dinámico para tarjetas de crédito
    Como titular de una tarjeta de crédito BBVA
    Quiero generar un código CVV dinámico validando mi identidad con Tarjeta de Coordenadas
    Para realizar compras en línea de forma segura

Antecedentes:
    Dado que el usuario inicia sesión en BBVA Net con credenciales válidas
    Y posee al menos una tarjeta de crédito activa en "Mis productos"

@CaminoFeliz @CVV
Escenario: Generación exitosa de CVV dinámico mediante Tarjeta de Coordenadas
    Dado que abre el detalle de una tarjeta de crédito y selecciona "Ver CVV"
    Cuando genera el CVV dinámico e ingresa la coordenada solicitada
    Y confirma la operación
    Entonces el sistema muestra el CVV de 3 dígitos con una vigencia de 3 minutos
    Y habilita las opciones "Copiar número de tarjeta" y "Generar nuevo CVV"

@ValidacionCoordenadas @Negativo
Escenario: Error al generar CVV dinámico con coordenada incorrecta
    Cuando solicita generar un CVV dinámico para su tarjeta de crédito
    Y digita una coordenada incorrecta en el campo "Ingrese las coordenadas"
    Y hace clic en "Confirmar"
    Entonces el sistema no revela el código CVV dinámico
    Y muestra una alerta de validación de coordenada inválida
