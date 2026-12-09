# Constitución del proyecto

Estos principios se aplican a todos los cambios. Cada uno puede comprobarse al revisar requisitos, código o verificación.

1. **La spec define el alcance.** Cada cambio de comportamiento satisface criterios de una spec activa o se aclara antes de implementarse.
2. **Las responsabilidades están separadas.** Interfaz, lógica de aplicación y acceso a datos tienen límites reconocibles; el cambio queda en el módulo apropiado.
3. **La solución conserva simplicidad.** Reutiliza stack y convenciones existentes; cualquier dependencia o cambio arquitectónico se consulta primero.
4. **Los datos y secretos están protegidos.** No se exponen secretos ni se debilitan controles de acceso; los datos guardados no se alteran sin necesidad autorizada.
5. **La interfaz es utilizable.** Se puede navegar con teclado, el foco es visible, el contraste es legible y los estados se entienden en tamaños de pantalla pertinentes.
6. **La verificación es real.** Se ejecutan las comprobaciones relevantes y se informa su resultado; no se atribuye cobertura a pruebas no ejecutadas.
7. **El contexto perdura.** Las decisiones vigentes quedan documentadas y la memoria se actualiza al cambiar el estado o la deuda.
8. **Los cambios son revisables.** Se limitan al alcance acordado y no se borran archivos sin consultar.

Modifica esta constitución solo con aprobación del usuario.
