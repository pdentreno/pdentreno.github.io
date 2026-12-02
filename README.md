# PD Timer

Aplicación web de entrenamiento para mostrar la hora y dirigir sesiones con temporizadores. Está hecha con HTML, CSS y JavaScript, y se adapta a pantallas de escritorio y móviles.

## Modos

- **Reloj:** muestra la hora local y se actualiza cada segundo.
- **Intervalos:** configura trabajo, descanso, rondas, series y descanso entre series. Incluye avisos de audio, pausa y reanudación, y permite editar la configuración durante la sesión.
- **Por tiempo / AMRAP:** cuenta atrás desde una duración configurable, precedida por una cuenta inicial. Permite pausar, reanudar y cambiar el tiempo durante la sesión; incluye avisos de audio.
- **Cronómetro:** mide el tiempo transcurrido con milisegundos; se inicia o pausa pulsando la pantalla o la barra espaciadora y se reinicia con el botón.

Las pantallas de temporizador incluyen un control para entrar en pantalla completa. Los valores de configuración de Intervalos y Por tiempo se guardan en el almacenamiento local del navegador.

## Temas visuales

Se puede cambiar el tema desde el botón flotante de paleta, disponible en la portada y en las pantallas de los modos. Al abrirlo, las opciones se muestran como texto:

- **Normal:** aspecto habitual.
- **Navidad:** tonos invernales, luces, árbol, campanas, estrellas y nieve animada.
- **Halloween:** ambiente morado y naranja con decoración y murciélagos animados.
- **Carnaval:** colores vivos y confeti animado.

La selección se guarda en `localStorage` con la clave `pd-timer-theme` y se conserva entre páginas y visitas del mismo navegador. Las animaciones decorativas quedan detrás del contenido y se desactivan o reducen cuando el sistema tiene activa la opción `prefers-reduced-motion`.

## Ejecutar en local

No hay dependencias ni paso de compilación. Desde la carpeta raíz del proyecto, inicia un servidor estático:

```bash
python3 -m http.server 8000
```

Abre <http://localhost:8000/> en el navegador. La ruta raíz carga `index.html`, que contiene la estructura de la aplicación; `home.html` es la portada con los accesos a los modos. Para detener el servidor, pulsa `Ctrl+C` en la terminal.

## Estructura del proyecto

- `index.html`: estructura de entrada de la aplicación.
- `home.html`: portada y selección del modo.
- `pages/`: pantallas del reloj, intervalos, AMRAP y cronómetro.
- `scripts/`: lógica compartida y lógica específica de cada modo.
- `styles/`: estilos compartidos, temas visuales y estilos por pantalla.
- `images/`: imágenes de marca e icono del sitio.
- `sounds/`: avisos de audio de los temporizadores.
