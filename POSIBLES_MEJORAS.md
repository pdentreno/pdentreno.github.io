# Posibles mejoras

Ideas para evolucionar PD Timer. Son propuestas, no funcionalidades ya implementadas. La web ya incluye reloj, Intervalos, Por tiempo / AMRAP y Cronómetro; pantalla completa, avisos de audio, temas visuales y persistencia local de varias configuraciones.

## Mejoras funcionales

- **Mantener la pantalla activa** mientras corre un temporizador, con Screen Wake Lock cuando el navegador lo permita. Liberar el bloqueo al pausar o terminar.
- **Presets de entrenamiento** para Intervalos y AMRAP: guardar, nombrar, duplicar, editar y eliminar configuraciones.
- **Compartir presets** mediante un enlace o exportarlos e importarlos como archivo JSON.
- **Constructor de sesiones** para encadenar varios bloques —por ejemplo, calentamiento, intervalos y vuelta a la calma— sin volver a la portada.
- **Nombre y notas de la sesión** visibles durante el temporizador, como “EMOM 12′ — 10 burpees”.
- **Historial local de sesiones** con fecha, modo, configuración y resultado. Permitir exportarlo y borrar los datos desde la interfaz.
- **Recuperación ante recargas o cierres accidentales**: advertir antes de abandonar una sesión activa y ofrecer reanudarla en pausa.
- **Controles rápidos** para pausar, reanudar, reiniciar, saltar una fase o añadir tiempo, con confirmación antes de acciones que puedan borrar el progreso.
- **Atajos de teclado configurables o visibles** para los controles principales, evitando interferir con campos de texto.
- **Vista de control separada de la pantalla de presentación**, para manejar el temporizador desde un móvil mientras se muestra en una pantalla grande.

## Ideas por modo

### Reloj

- Elegir formato de 12 o 24 horas y mostrar u ocultar segundos y fecha.
- Ofrecer una vista minimalista de reloj para pantallas grandes.
- Permitir elegir una zona horaria cuando se use para coordinar sesiones remotas.

### Intervalos

- Mostrar ronda, serie, fase actual y progreso total con indicadores fáciles de leer.
- Configurar avisos previos al cambio de fase y decidir si las fases siguientes empiezan automáticamente.
- Añadir acciones rápidas para saltar una fase o ajustar su duración durante la sesión.
- Permitir crear bloques con duraciones distintas en una misma rutina, además de rondas repetidas.

### Por tiempo / AMRAP

- Ofrecer una opción para contar hacia arriba en vez de cuenta atrás, o mostrar ambas referencias.
- Añadir un contador manual de rondas y repeticiones, con controles grandes para usar durante el ejercicio.
- Permitir sumar tiempo o extender el límite sin reiniciar la sesión.

### Cronómetro

- Registrar **vueltas y parciales**, mostrando duración y tiempo acumulado de cada vuelta.
- Marcar la vuelta más rápida y la más lenta, y permitir copiar o exportar los resultados.
- Añadir una cuenta atrás previa al inicio y controles para marcar una vuelta desde teclado o pantalla táctil.

### Nuevos modos posibles

- **EMOM:** inicio automático de cada minuto durante un número configurable de minutos.
- **Circuito:** secuencia de ejercicios con duración, repeticiones o descanso por bloque.
- **Pirámide o intervalos variables:** bloques que aumentan o disminuyen de duración.
- **Cuenta atrás con límite y prolongación:** avisar al llegar al límite sin detener necesariamente el cronómetro.

## Audio, avisos y feedback

- Controles de volumen, silencio y prueba de sonido antes de empezar.
- Elegir qué avisos se reproducen: inicio, últimos segundos, cambio de fase y final.
- Permitir distintos sonidos para trabajo, descanso y finalización.
- Añadir vibración cuando el dispositivo y el navegador la admitan, siempre con una opción para desactivarla.
- Ofrecer avisos de voz opcionales para anunciar fases, rondas o tiempo restante.
- Mostrar un destello o cambio visual breve al cambiar de fase, sin depender solo del sonido.

## Mejoras visuales y de uso

- Añadir un **modo de presentación** con dígitos grandes, información esencial y controles menos prominentes.
- Hacer que el tamaño del temporizador se adapte mejor a distintas relaciones de aspecto, orientación y distancia de visualización.
- Incorporar una barra, anillo o segmentos de progreso para ver cuánto queda de una fase o de la sesión.
- Diferenciar trabajo, descanso y pausa con texto e iconos además del color.
- Revisar contraste de texto, estados de foco y colores de cada tema en pantallas con brillo bajo.
- Ofrecer opciones para reducir decoración, animaciones o elementos en pantalla durante el entrenamiento.
- Mostrar un resumen claro de la configuración antes de empezar, con una forma rápida de corregirla.
- Añadir favoritos y búsqueda si la portada incorpora muchos presets o modos.
- Unificar estados, tamaños y ubicación de controles entre las pantallas de los distintos modos.
- Comprobar el diseño en móvil estrecho, tablet, orientación horizontal y con zoom del navegador.

## Accesibilidad

- Anunciar a lectores de pantalla los cambios de fase y el final, evitando leer cada actualización del contador.
- Asegurar que todas las acciones funcionen con teclado y que el foco sea visible y predecible.
- Mantener objetivos táctiles cómodos y separados para poder usar los controles en movimiento.
- No comunicar estados únicamente mediante color; acompañarlos de texto, forma o icono.
- Permitir texto ampliado y comprobar el diseño con zoom elevado.
- Respetar `prefers-reduced-motion` en todas las animaciones y ofrecer controles propios para los efectos visuales.
- Hacer configurables las señales sonoras y visuales para no depender de una única forma de aviso.

## Fiabilidad, instalación y privacidad

- Convertir la web en una **PWA instalable** y almacenar en caché páginas, estilos, scripts e imágenes para uso sin conexión.
- Revisar temporizadores cuando la pestaña queda en segundo plano: calcular el tiempo transcurrido con marcas de tiempo, no depender solo de intervalos de JavaScript.
- Gestionar con claridad permisos, restricciones de reproducción automática y fallos de audio, con una opción para probar el sonido.
- Comprobar compatibilidad y comportamiento en navegadores móviles y de escritorio.
- Mantener los datos en el dispositivo por defecto; explicar qué se guarda y ofrecer controles para exportar o borrar la información.
- Añadir pruebas para límites de duración, pausas, reanudaciones, cambios de fase y configuraciones guardadas.

## Orden sugerido

1. Mantener la pantalla activa durante una sesión y mejorar los controles de sonido.
2. Añadir vueltas al cronómetro y presets reutilizables para Intervalos y AMRAP.
3. Mejorar el modo de presentación, el progreso visual y los avisos accesibles.
4. Añadir instalación y funcionamiento sin conexión.
5. Explorar el constructor de sesiones y el historial local.

El orden puede cambiar según el uso real: las mejoras más valiosas serán las que faciliten ver, oír y controlar el temporizador mientras se está entrenando.
