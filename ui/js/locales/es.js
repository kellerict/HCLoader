/* HCLoader UI texts – Español.
   Guide: docs/TRANSLATING.md. Both arguments must stay strict JSON
   (double quotes, no comments, no trailing commas) – tests parse them with Python.
*/
HC.i18n.register({"code": "es", "name": "Español", "dir": "ltr", "intl": "es"}, {
  "app": {
    "title": "HCLoader",
    "tagline": "ARCHIVO DE MÚSICA DURA",
    "mock": "MODO SIMULADO"
  },
  "nav": {
    "discover": "Descubrir",
    "inbox": "Bandeja de entrada",
    "watchlist": "Lista de seguimiento",
    "downloads": "Descargas",
    "library": "Biblioteca",
    "log": "Registro",
    "settings": "Ajustes",
    "stats": "Estadísticas"
  },
  "common": {
    "ok": "OK",
    "cancel": "Cancelar",
    "save": "Guardar",
    "delete": "Eliminar",
    "edit": "Editar",
    "remove": "Quitar",
    "reset": "Restablecer",
    "on": "sí",
    "off": "no",
    "current": "actual",
    "loading": "cargando …",
    "add_chip": "+ añadir",
    "empty": "«vacío»",
    "empty_list": "«ninguno»",
    "undo": "Deshacer"
  },
  "fmt": {
    "today": "hoy",
    "yesterday": "ayer",
    "never": "nunca",
    "no_date": "Fecha desconocida",
    "just_now": "ahora mismo",
    "today_at": "hoy a las {t}",
    "tomorrow_at": "mañana a las {t}",
    "yesterday_at": "ayer a las {t}",
    "views": {
      "one": "{v} visualización",
      "other": "{v} visualizaciones"
    }
  },
  "unit": {
    "s": "s",
    "h": "h",
    "minutes": "minutos",
    "mbs": "MB/s",
    "bpm": "BPM",
    "chars": "caracteres",
    "results": "resultados",
    "entries": "entradas",
    "clock": "h",
    "req_h": "pet./h",
    "lufs": "LUFS",
    "db": "dB",
    "pct": "%"
  },
  "range": {
    "ge_sleep": "≥ mínimo",
    "ge_initial": "≥ valor inicial"
  },
  "status": {
    "new": "Nuevo",
    "inbox": "En la bandeja",
    "queued": "En cola",
    "downloading": "Descargando",
    "done": "Descargado",
    "ignored": "Ignorado",
    "failed": "Error"
  },
  "period": {
    "all": "Todo",
    "7d": "Últimos 7 días",
    "30d": "Últimos 30 días",
    "1y": "Últimos 12 meses",
    "year": "Año concreto",
    "custom": "Personalizado"
  },
  "source_type": {
    "channel": "Canal",
    "playlist": "Lista de reproducción",
    "search": "Búsqueda"
  },
  "platform": {
    "youtube": "YouTube",
    "soundcloud": "SoundCloud",
    "label": "Plataforma",
    "sc_off": "SoundCloud está desactivado: actívalo en Ajustes › SoundCloud.",
    "mixcloud": "Mixcloud",
    "hearthis": "hearthis.at",
    "p_off": "{p} está desactivado – actívalo en Ajustes › Más fuentes.",
    "all": "Todas",
    "local": "Archivo local",
    "local_short": "Local"
  },
  "genre": {
    "change": "Cambiar género",
    "manual": "Género definido manualmente",
    "change_manual": "Cambiar género (definido manualmente)"
  },
  "run_kind": {
    "watchlist": "Lista de seguimiento",
    "headless": "Programador de tareas",
    "manual": "Manual"
  },
  "phase": {
    "waiting": "En espera",
    "sleep": "Pausa hasta la siguiente descarga",
    "download": "Descargando",
    "convert": "Convirtiendo",
    "tag": "Etiquetando",
    "failed": "Fallido"
  },
  "po_mode": {
    "off": "No",
    "script": "Script",
    "http": "HTTP"
  },
  "po_mode_long": {
    "off": "No",
    "script": "Script (Deno)",
    "http": "Servidor HTTP (local)"
  },
  "statusbar": {
    "ok": "OK",
    "missing": "falta",
    "po": "PO token",
    "po_active": "activo ({mode})",
    "po_inactive": "inactivo",
    "po_error": "Error",
    "backoff": "Bloqueo temporal",
    "backoff_none": "ninguno",
    "backoff_until": "hasta las {t} · quedan {rest}",
    "queue": "Cola",
    "queue_empty": "vacía",
    "queue_active": "activa",
    "queue_paused": "en pausa",
    "today": "Hoy",
    "next": "Próx. revisión",
    "next_off": "no",
    "backoff_until_short": "hasta las {t}",
    "sc_backoff": "Bloqueo hasta las {t}",
    "sc_today": "{n} / {max}",
    "yt_tip": "YouTube · descargado hoy {day}/{day_max} · {s}/{s_max} búsquedas esta hora",
    "sc_tip": "SoundCloud · descargado hoy {day}/{day_max} · {s}/{s_max} búsquedas esta hora",
    "backoff_tip": "{p}: bloqueo temporal hasta las {t} (quedan {rest})",
    "p_tip": "{p} · descargado hoy {day}/{day_max} · {s}/{s_max} búsquedas esta hora",
    "system": "Sistema",
    "system_title": "Estado del sistema",
    "details_tip": "{n}/{max} consultas de detalles esta hora"
  },
  "schedule": {
    "due": "pendiente",
    "kind_app": "App",
    "kind_task": "Tarea",
    "tip_app": "Próxima revisión de la lista de seguimiento en la app: {t} (mientras HCLoader esté abierto).",
    "tip_task": "Próxima revisión de la lista de seguimiento con el Programador de tareas de Windows: {t}.",
    "tip_any": "Próxima revisión de la lista de seguimiento: {t}.",
    "tip_off": "Sin revisión automática: ni en la app ni con el Programador de tareas de Windows.",
    "tip_backoff": "No hay revisiones mientras el bloqueo temporal esté activo."
  },
  "card": {
    "source": "Encontrado en la fuente de seguimiento «{name}»",
    "select": "Solo suscriptores (Select)",
    "open": "Abrir en {p}",
    "ignore": "Ignorar",
    "unignore": "Dejar de ignorar",
    "more": "Más acciones",
    "download": "Descargar",
    "watch": "Añadir canal a la lista de seguimiento",
    "block": "Bloquear canal",
    "set_genre": "Definir género",
    "date_approx": "Fecha aproximada: la búsqueda de YouTube solo indica «hace X años»",
    "date_unknown": "Sin fecha de subida",
    "duplicate": "Probablemente ya descargado ({p})",
    "duplicate_title": "Título muy parecido y misma duración que «{title}» de {p}: ya descargado o en cola allí. Aun así puedes descargarlo.",
    "preview": "Solo vista previa (Go+): no se puede descargar",
    "preview_title": "SoundCloud solo ofrece una vista previa de 30 segundos (Go+) de esta pista. No se puede descargar.",
    "select_title": "Esta subida de Mixcloud solo está disponible para suscriptores del creador (Mixcloud Select). No se puede descargar.",
    "duration_unknown": "Duración desconocida",
    "duration_unknown_title": "La búsqueda no devolvió la duración de este vídeo. Revísala antes de descargar: la lista de seguimiento nunca descarga un resultado así automáticamente."
  },
  "discover": {
    "placeholder": "Buscar mix, live set, DJ, evento …",
    "search": "Buscar",
    "searching_btn": "Buscando …",
    "searching": "Buscando: consulta ligera, sin cargar YouTube …",
    "sort": "Orden",
    "sort_rel": "Relevancia",
    "sort_date": "Más recientes primero",
    "sort_dur": "Más largos primero",
    "sort_views": "Más vistos",
    "quota": "Búsquedas esta hora: {n} / {max}",
    "quota_sc": "Búsquedas en SoundCloud esta hora: {n} / {max}",
    "placeholder_sc": "Buscar en SoundCloud: mix, set, DJ, podcast …",
    "platform_title": "Dónde buscar",
    "searching_sc": "Buscando: consulta ligera, sin cargar SoundCloud …",
    "ready_text_sc": "Escribe un término y pulsa Intro para buscar en SoundCloud.",
    "previews": "{n} solo vista previa (Go+)",
    "previews_title": "Las vistas previas de Go+ nunca se pueden descargar. Visibles si «Ocultar descargados e ignorados» está desactivado.",
    "filters": "Filtros",
    "toggle_filters": "Mostrar/ocultar panel de filtros",
    "f_duration": "Duración (minutos)",
    "f_min": "Mínimo",
    "f_max": "Máximo (vacío = sin límite)",
    "f_max_ph": "máx.",
    "f_period": "Periodo de subida",
    "f_year": "Año",
    "f_year_prev": "Un año atrás",
    "f_year_next": "Un año adelante",
    "f_from": "Desde",
    "f_to": "Hasta",
    "f_hint_year": "La búsqueda de YouTube solo indica una fecha aproximada («hace 13 años»). Por eso cuenta ±1 año, y también cada mix con «{year}» en el título.",
    "f_hint_custom": "La búsqueda de YouTube solo indica una fecha aproximada. Con fechas aproximadas se aplica una tolerancia de ±1 año en ambos extremos.",
    "chip_title": "Clic: mostrar/ocultar género · Doble clic: solo este género (sus términos se añaden a la búsqueda)",
    "scope": "Búsqueda ampliada con",
    "scope_title": "La próxima búsqueda añade estos términos a tu texto.",
    "searched": "Buscado con",
    "stale": "Filtros cambiados desde",
    "re_search": "Buscar de nuevo",
    "re_search_title": "Los resultados son de la última búsqueda. Busca de nuevo para incluir género y año en el término (cuenta como una búsqueda).",
    "need_query": "Escribe primero un término de búsqueda.",
    "f_inc": "Palabras clave a incluir",
    "f_exc": "Palabras clave a excluir",
    "f_show": "Mostrar",
    "f_hide": "Ocultar descargados e ignorados",
    "f_blacklist": "Aplicar lista negra de canales",
    "selected": "{n} seleccionados",
    "select_all": "Seleccionar todo",
    "download_sel": "Descargar selección",
    "ready_title": "Listo",
    "ready_text": "Escribe un término de búsqueda y pulsa Intro.",
    "none_title": "No se encontró nada",
    "none_text": "Afloja los filtros o prueba otros términos.",
    "none_year": "Ningún resultado de {year}. Busca de nuevo para incluir el año en el término, o cambia el año.",
    "quota_p": "Búsquedas en {p} esta hora: {n} / {max}",
    "placeholder_p": "Buscar en {p}: mix, set, DJ, podcast …",
    "searching_p": "Buscando: consulta ligera, sin cargar {p} …",
    "ready_text_p": "Escribe un término y pulsa Intro para buscar en {p}.",
    "previews_mc": "{n} solo para suscriptores (Select)",
    "previews_mc_title": "Las subidas de Mixcloud Select son solo para suscriptores de pago y nunca se pueden descargar. Visibles cuando «Ocultar descargados e ignorados» está desactivado.",
    "placeholder_all": "Buscar en todas las plataformas: mix, live set, DJ, evento …",
    "searching_all": "Buscando en {p} ({i} de {n}) – una plataforma tras otra …",
    "ready_text_all": "Escribe un término y pulsa Intro – se busca en todas las plataformas activadas, una tras otra.",
    "quota_all": "Búsquedas esta hora: {list}",
    "platform_current": "Plataforma: {p}",
    "platform_all_title": "Busca en todas las plataformas activadas, una tras otra. Cada plataforma conserva sus propias pausas y su propio límite de «búsquedas por hora».",
    "platform_backoff": "{p}: backoff hasta las {t} – «Todas» la omite",
    "platform_backoff_short": "backoff",
    "skipped": "Omitidas: {list}",
    "skipped_title": "Esta vez no se buscó en estas plataformas.",
    "skip_backoff": "backoff hasta las {t}",
    "skip_error": "sin respuesta",
    "all_none": "No se pudo buscar en ninguna plataforma.",
    "kw_clear": "Quitar todas",
    "kw_cleared_inc": "Palabras clave de inclusión quitadas",
    "kw_cleared_exc": "Palabras clave de exclusión quitadas",
    "kw_sugg_title": "Volver a añadir (de los ajustes guardados)",
    "kw_sugg_label": "Sugerencias de los ajustes guardados",
    "kw_session_hint": "Solo vale para esta sesión – aquí no se guarda nada. Valores iniciales: Ajustes › Filtros y palabras clave.",
    "kw_group": "Palabras clave",
    "kw_count": "{inc} incl. · {exc} excl.",
    "kw_sum_inc": "+ {list}",
    "kw_sum_exc": "− {list}",
    "kw_sum_more": "{list} …",
    "kw_sum_line": "{label}: {list}",
    "shown": {
      "one": "{n} resultado",
      "other": "{n} resultados"
    },
    "filtered_out": {
      "one": "{n} filtrado",
      "other": "{n} filtrados"
    },
    "filtered_show": "Mostrar los resultados ocultos y el motivo",
    "filtered_title": "Filtrados",
    "filtered_hint": "Ocultos por tus filtros. Relaja un filtro a la izquierda para devolver un resultado a la cuadrícula. Si no está en esta lista, la búsqueda no lo devolvió.",
    "filtered_close": "Ocultar lista",
    "pace_more": "Ritmo: más",
    "pace_unlimited": "Ritmo: sin consideración",
    "pace_title": "El ritmo de YouTube no es «Suave» – haz clic para abrir Ajustes › Limitación",
    "why": {
      "live": "Directo",
      "geo": "No disponible en tu región",
      "select_only": "Solo suscriptores (Mixcloud Select)",
      "preview": "Solo vista previa (Go+)",
      "too_short": "Demasiado corto (menos de {min} min)",
      "too_long": "Demasiado largo (más de {max} min)",
      "date_unknown": "Fecha de subida desconocida",
      "outside_period": "Fuera del periodo de subida",
      "no_include": "Ninguna palabra clave incluida",
      "exclude_keyword": "Palabra clave excluida «{kw}»",
      "channel_blocked": "Canal en la lista negra",
      "downloaded": "Ya descargado",
      "ignored": "Ignorado",
      "duplicate": "Duplicado de otra plataforma ({p})",
      "genre": "Género no seleccionado ({genre})",
      "duration_unknown": "Duración desconocida"
    },
    "why_short": {
      "live": "Directo",
      "geo": "Región",
      "select_only": "Solo suscriptores",
      "preview": "Vista previa",
      "too_short": "Demasiado corto",
      "too_long": "Demasiado largo",
      "date_unknown": "Fecha desconocida",
      "outside_period": "Fuera del periodo",
      "no_include": "Sin palabra clave incluida",
      "exclude_keyword": "Palabra clave excluida",
      "channel_blocked": "Canal en lista negra",
      "downloaded": "Descargado",
      "ignored": "Ignorado",
      "duplicate": "Duplicado",
      "genre": "Género no seleccionado"
    },
    "details_loading": "Cargando detalles … {i} de {n}",
    "details_title": "Los resultados sin duración se completan uno a uno en segundo plano – a través de la limitación, con su propia cuota por hora. Pueden aparecer más resultados.",
    "details_stopped": "Carga de detalles detenida: {why}. Sin cargar: {n} (duración desconocida).",
    "details_why": {
      "backoff": "backoff activo",
      "limit": "límite de búsquedas por hora alcanzado",
      "rate_limited": "YouTube está bloqueando (429 / control de bots)",
      "busy": "hay otra búsqueda o una actualización en curso",
      "error": "error",
      "detail_limit": "límite por hora de consultas de detalles alcanzado"
    },
    "details_dismiss": "Ocultar",
    "quota_details": "Detalles esta hora: {n} / {max}",
    "quota_details_title": "Las consultas de detalles de resultados sin duración tienen su propia cuota por hora (Ajustes › Limitación); no cuentan como búsquedas."
  },
  "inbox": {
    "title": "Bandeja de entrada",
    "sub": "Nuevos resultados de la lista de seguimiento que pasan todos los filtros",
    "sub_n": {
      "one": "{n} nuevo resultado de la lista de seguimiento que pasa todos los filtros",
      "other": "{n} nuevos resultados de la lista de seguimiento que pasan todos los filtros"
    },
    "ignore_all": "Ignorar todo",
    "download_all": "Descargar todo",
    "ignore_sel": "Ignorar selección",
    "download_sel": "Descargar selección",
    "select_all": "Seleccionar todo",
    "select_none": "Quitar selección",
    "src_all": "Todas las fuentes",
    "src_none": "Sin fuente",
    "src_title": "Mostrar solo resultados de esta fuente",
    "count": {
      "one": "{n} resultado",
      "other": "{n} resultados"
    },
    "count_of": "{n} de {total} resultados",
    "selected": "{n} seleccionados",
    "empty_title": "Bandeja vacía",
    "empty_text": "La lista de seguimiento no ha encontrado mixes nuevos.",
    "empty_nosrc": "Aún no hay fuentes en la lista de seguimiento: añade un canal, una lista o una búsqueda y los mixes nuevos aparecerán aquí.",
    "empty_next": "Próxima revisión: {t}.",
    "to_watchlist": "Ir a la lista de seguimiento"
  },
  "watchlist": {
    "title": "Lista de seguimiento",
    "sub_n": {
      "one": "{n} fuente · {active} activa",
      "other": "{n} fuentes · {active} activas"
    },
    "sub_next": "próxima revisión {t}",
    "add": "Fuente",
    "check_all": "Revisar todo ahora",
    "check": "Revisar",
    "checking": "revisando …",
    "queued": "en espera …",
    "running": "Revisando …",
    "running_n": "Revisando {i} / {n} …",
    "col_active": "Activa",
    "col_name": "Nombre",
    "col_type": "Tipo",
    "col_genre": "Género",
    "col_auto": "Nuevos resultados",
    "col_max": "Máx.",
    "col_last": "Última revisión",
    "col_new": "Nuevos",
    "genre_auto": "automático",
    "genre_auto_long": "Automático (según palabras clave)",
    "auto_on": "descargar",
    "auto_off": "bandeja",
    "auto_title_on": "Los resultados nuevos se descargan automáticamente",
    "auto_title_off": "Los resultados nuevos solo van a la bandeja de entrada",
    "new_title": "Mostrar en la bandeja de entrada",
    "check_title": "Revisar esta fuente ahora",
    "why_off": "La fuente no está activa",
    "why_running": "Ya hay una revisión en curso",
    "why_backoff": "Bloqueo temporal activo: la revisión está bloqueada",
    "why_backoff_p": "Bloqueo temporal ({p}) activo: la revisión está bloqueada",
    "why_sc_off": "SoundCloud está desactivado",
    "error_title": "Falló la última revisión",
    "backoff": "<b>Bloqueo temporal activo hasta las {t}</b> (quedan {rest}). No se puede revisar la lista de seguimiento; las revisiones programadas también se pausan.",
    "backoff_p": "<b>Bloqueo temporal ({p}) activo hasta las {t}</b> (quedan {rest}). Hasta entonces se omiten las fuentes de {p}; {other} sigue funcionando.",
    "backoff_link_sc": "Abrir SoundCloud",
    "backoff_link": "Abrir Limitación",
    "none_active": "No hay ninguna fuente activa que revisar",
    "empty_title": "Sin fuentes",
    "empty_text": "Añade un canal, una lista de reproducción o una búsqueda guardada.",
    "add_title": "Añadir fuente",
    "edit_title": "Editar fuente",
    "f_type": "Tipo",
    "f_name": "Nombre",
    "f_url": "URL",
    "f_query": "Término de búsqueda",
    "f_genre": "Género predeterminado",
    "f_max": "Máx. entradas",
    "f_newest_last": "Lo más reciente está al final (leer la lista al revés)",
    "hint_newest_last": "En muchas listas YouTube añade los vídeos nuevos al final. Lee la lista completa (unas 1 petición por cada 100 vídeos, máx. 2000 entradas).",
    "rev_title": "Lo más reciente está al final: la lista se lee desde el final",
    "rev_short": "al revés",
    "f_enabled": "Activa: incluir en «Revisar todo» y en la programación",
    "f_hits": "Nuevos resultados",
    "hits_inbox": "A la bandeja de entrada",
    "hits_auto": "Descargar automáticamente",
    "hint_inbox": "Los resultados esperan en la bandeja hasta que los descargues o ignores.",
    "hint_auto": "Los resultados que pasan todos los filtros van directamente a la cola.",
    "hint_channel": "Canal de YouTube (…/@nombre o …/channel/UC…, opcionalmente /videos o /streams), perfil de SoundCloud (soundcloud.com/nombre), usuario de Mixcloud (mixcloud.com/nombre) o usuario de hearthis.at (hearthis.at/nombre).",
    "hint_playlist": "Lista de YouTube con «list=…», set de SoundCloud (soundcloud.com/nombre/sets/set), lista de Mixcloud (mixcloud.com/nombre/playlists/lista) o set de hearthis.at (hearthis.at/nombre/set/set). Se revisan las entradas más recientes.",
    "f_platform": "Buscar en",
    "detected": "detectado: {p} · {type}",
    "not_detected": "URL no reconocida",
    "suggested": "Sugerencia",
    "suggested_title": "Sugerido a partir de la URL. Si no lo cambias, la primera revisión lo sustituye por el nombre real; o simplemente sobrescríbelo.",
    "hint_name_auto": "Sugerido a partir de la URL; puedes cambiarlo. Si no lo cambias, la primera revisión pone el nombre real.",
    "hint_name_later": "El nombre lo pone la primera revisión, o escríbelo tú aquí.",
    "name_auto_title": "Nombre provisional: la próxima revisión pone el real",
    "hint_search": "Búsqueda guardada, como en «Descubrir»; cuenta como una búsqueda por revisión.",
    "hint_max": "por revisión",
    "max_default": "(predeterminado)",
    "max_default_title": "Sin valor propio: se aplica «Entradas por fuente» de Ajustes › Programación",
    "max_title": "Vacío = valor predeterminado de Ajustes › Programación. Como máximo 200, 100 en fuentes de búsqueda.",
    "ph_name": "p. ej. Gabber Vault",
    "ph_name_later": "lo pone la primera revisión",
    "ph_channel": "https://www.youtube.com/@canal  o  https://soundcloud.com/nombre",
    "ph_playlist": "https://www.youtube.com/playlist?list=…  o  https://soundcloud.com/nombre/sets/…",
    "ph_search": "p. ej. frenchcore liveset",
    "form_error": "No se pudo guardar la fuente.",
    "backoff_link_p": "Abrir {p}",
    "why_p_off": "{p} está desactivado"
  },
  "downloads": {
    "title": "Descargas",
    "sub": "Secuencial, una descarga a la vez",
    "pause": "Pausar",
    "resume": "Reanudar",
    "cancel": "Cancelar",
    "retry": "Reintentar",
    "remove": "Quitar",
    "up": "Subir",
    "down": "Bajar",
    "eta": "Tiempo restante",
    "position": "Posición {n}",
    "sleep_left": "continúa en",
    "sleep_why": "Limitación: pausa aleatoria de {min}–{max} s entre dos descargas",
    "next_up": "A continuación",
    "sleeping": "En pausa",
    "sleep_range": "de {min}–{max} s",
    "blocked_wait": "En espera: {why}",
    "why_backoff": "Bloqueo temporal",
    "why_day": "Límite diario",
    "why_run": "Límite por ejecución",
    "why_paused": "en pausa",
    "why_restart": "Reinicio necesario",
    "why_busy": "otra ejecución activa",
    "why_pot": "Servidor PO-Token no listo",
    "why_target": "Carpeta de destino inaccesible",
    "why_error": "Falta el módulo de descarga",
    "summary": "Hoy {day}/{day_max} · Ejecución {run}/{run_max}",
    "summary_sc": "SoundCloud {day}/{day_max}",
    "platform_blocked": "{reason}",
    "platform_other": "{p} sigue descargando.",
    "steps": "Descargar · Convertir · Etiquetar",
    "unlimited": "sin límite",
    "l_run": "Esta ejecución",
    "l_day": "Hoy",
    "l_rate": "Límite de velocidad",
    "l_sleep": "Pausa entre descargas",
    "sec_queue": "Cola",
    "sec_failed": "Fallidos",
    "empty_title": "Cola vacía",
    "empty_text": "Selecciona mixes en «Descubrir» o en la «Bandeja de entrada».",
    "paused": "<b>Cola en pausa.</b> La descarga actual se detiene hasta que reanudes.",
    "backoff": "<b>Bloqueo temporal activo hasta las {t}</b> (quedan {rest}). Descargas, búsqueda y lista de seguimiento bloqueadas.",
    "backoff_rest": {
      "one": "<b>Bloqueo temporal activo hasta las {t}</b> (quedan {rest}). Descargas, búsqueda y lista de seguimiento bloqueadas; {n} sigue en la cola.",
      "other": "<b>Bloqueo temporal activo hasta las {t}</b> (quedan {rest}). Descargas, búsqueda y lista de seguimiento bloqueadas; {n} siguen en la cola."
    },
    "limit_day": "<b>Límite diario alcanzado ({n}/{max}).</b> El resto sigue en la cola y continúa mañana.",
    "limit_day_rest": {
      "one": "<b>Límite diario alcanzado ({n}/{max}).</b> {rest} sigue en la cola y continúa mañana.",
      "other": "<b>Límite diario alcanzado ({n}/{max}).</b> {rest} siguen en la cola y continúan mañana."
    },
    "limit_run": "<b>Límite alcanzado: {max}/{max} en esta ejecución.</b> El resto sigue en la cola y continúa en la próxima ejecución.",
    "limit_run_rest": {
      "one": "<b>Límite alcanzado: {max}/{max} en esta ejecución.</b> {rest} sigue en la cola y continúa en la próxima ejecución.",
      "other": "<b>Límite alcanzado: {max}/{max} en esta ejecución.</b> {rest} siguen en la cola y continúan en la próxima ejecución."
    },
    "limits_link": "Cambiar límites",
    "new_run": "Iniciar nueva ejecución",
    "need_restart": "<b>Reinicio necesario.</b> yt-dlp se ha actualizado: reinicia HCLoader. La cola se conserva.",
    "busy": "Hay otra ejecución de descarga activa (p. ej. la revisión programada). La cola espera a que termine.",
    "local_pot": {
      "one": "<b>Servidor PO-Token no listo.</b> {rest} sigue en la cola y continúa en cuanto esté en marcha.",
      "other": "<b>Servidor PO-Token no listo.</b> {rest} siguen en la cola y continúan en cuanto esté en marcha."
    },
    "local_target": {
      "one": "<b>Carpeta de destino inaccesible o sin permiso de escritura.</b> {rest} sigue en la cola y continúa en cuanto vuelva a estar disponible.",
      "other": "<b>Carpeta de destino inaccesible o sin permiso de escritura.</b> {rest} siguen en la cola y continúan en cuanto vuelva a estar disponible."
    },
    "local_error": {
      "one": "<b>No se pudo cargar el módulo de descarga (yt-dlp).</b> {rest} sigue en la cola. Nuevo intento tras «Reanudar», nuevas entradas o al guardar los ajustes.",
      "other": "<b>No se pudo cargar el módulo de descarga (yt-dlp).</b> {rest} siguen en la cola. Nuevo intento tras «Reanudar», nuevas entradas o al guardar los ajustes."
    },
    "local_link_pot": "Ajustes de red",
    "local_link_target": "Cambiar ubicación de almacenamiento",
    "local_link_error": "Mantenimiento",
    "summary_p": "{p} {day}/{day_max}"
  },
  "library": {
    "title": "Biblioteca",
    "sub": {
      "one": "{n} mix",
      "other": "{n} mixes"
    },
    "sub_shown": "{n} de {total} mostrados",
    "search": "Título, canal o ruta …",
    "all_genres": "Todos los géneros",
    "all_channels": "Todos los canales",
    "all_years": "Todos los años",
    "f_genre": "Género",
    "f_channel": "Canal",
    "f_year": "Año",
    "f_sort": "Orden",
    "sort_newest": "Más recientes primero",
    "sort_title": "Título A–Z",
    "sort_channel": "Canal A–Z",
    "sort_duration": "Más largos primero",
    "view_list": "Lista",
    "view_grid": "Mosaico",
    "clear": "Restablecer filtros",
    "col_title": "Título",
    "col_channel": "Canal",
    "col_genre": "Género",
    "col_year": "Año",
    "col_duration": "Duración",
    "col_size": "Tamaño",
    "col_loaded": "Descargado",
    "play": "Reproducir",
    "pause": "Pausar",
    "play_external": "Abrir en el reproductor predeterminado",
    "play_internal": "Reproducir en el reproductor de la app",
    "play_missing": "Falta el archivo: no se puede reproducir",
    "more": "Mostrar {n} más",
    "now_playing": "En reproducción",
    "retag_short": "Re-etiquetar",
    "genre_working": "Definiendo género …",
    "open_folder": "Abrir carpeta",
    "retag": "Re-etiquetar (etiquetas, carátula y ubicación según los ajustes actuales)",
    "delete": "Eliminar archivo",
    "remove": "Quitar entrada",
    "retagging": "Re-etiquetando …",
    "cue_title": "Lista de pistas como archivo .cue junto al MP3",
    "missing": "Falta el archivo",
    "missing_title": "No se encontró el archivo en la ubicación guardada (¿movido o eliminado?)",
    "missing_chip": {
      "one": "{n} falta",
      "other": "{n} faltan"
    },
    "missing_chip_title": "Mostrar solo entradas cuyo archivo falta",
    "stat_count": "Mixes",
    "stat_duration": "Duración total",
    "stat_size": "Tamaño",
    "stat_genres": "Por género",
    "unit_h": "h",
    "unit_min": "min",
    "unit_gb": "GB",
    "unit_mb": "MB",
    "unit_kb": "KB",
    "group_meta": {
      "one": "{n} mix · {dur}",
      "other": "{n} mixes · {dur}"
    },
    "empty_title": "Aún no se ha descargado nada",
    "empty_text": "Cada mix aparece aquí en cuanto se descarga y etiqueta, con carátula, género y ubicación.",
    "empty_discover": "Descubrir mixes",
    "empty_watchlist": "Configurar lista de seguimiento",
    "target_down": "Carpeta de destino inaccesible: {path}",
    "target_down_hint": "Revisa la unidad o el recurso de red. Mientras falte, se desconoce el estado de los archivos: «Re-etiquetar» y «Quitar entrada» están desactivados.",
    "unknown_title": "Carpeta de destino inaccesible: estado del archivo desconocido",
    "none_title": "Sin resultados",
    "none_text": "Ninguna entrada coincide con la búsqueda y los filtros.",
    "group_by": "Agrupar por",
    "group_none": "Nada",
    "group_genre": "Género",
    "group_festival": "Festival",
    "group_artist": "Artista",
    "group_year": "Año",
    "group_unknown": "Desconocido",
    "continue": "Seguir escuchando",
    "continue_title": "Continuar «{title}» en {t}",
    "continue_left": "quedan {t}",
    "continue_forget": "Quitar de «Seguir escuchando»",
    "export": "M3U",
    "export_title": "Exportar lo que se muestra como playlist M3U8",
    "export_continue": "Exportar «Seguir escuchando» como playlist",
    "sections": "Secciones de la biblioteca",
    "bpm_none": "Aún no analizado (BPM y tonalidad se miden sin conexión tras la descarga)",
    "bpm_range": "{bpm} BPM (mediana, {min}–{max} en el mix)",
    "bpm_one": "{bpm} BPM",
    "key_title": "Tonalidad {key} ({camelot})",
    "bpm_unsure": "Medición incierta",
    "genre_hint_title": "{bpm} BPM sugiere {genre} – haz clic para asignar este género",
    "col_bpm": "BPM",
    "col_bpm_title": "Tempo (BPM mediano) y tonalidad (Camelot)",
    "all_keys": "Todas las tonalidades",
    "f_key": "Tonalidad",
    "f_bpm": "Rango de BPM",
    "f_bpm_title": "Solo mixes cuyo tempo mediano está en este rango",
    "bpm_from": "de",
    "bpm_to": "a",
    "bpm_min": "BPM mínimo",
    "bpm_max": "BPM máximo",
    "sort_bpm": "BPM ascendente",
    "sort_bpm_desc": "BPM descendente"
  },
  "player": {
    "label": "Minirreproductor",
    "play": "Reproducir (Espacio)",
    "pause": "Pausar (Espacio)",
    "back": "Retroceder 30 segundos",
    "fwd": "Avanzar 30 segundos",
    "prev": "Pista anterior",
    "next": "Pista siguiente",
    "seek": "Posición",
    "mute": "Silenciar",
    "unmute": "Activar sonido",
    "volume": "Volumen",
    "close": "Cerrar reproductor",
    "tracks": "Lista de pistas",
    "tracks_n": {
      "one": "{n} pista",
      "other": "{n} pistas"
    },
    "tracks_toggle": "Mostrar/ocultar lista de pistas",
    "no_tracks": "Este archivo no tiene capítulos",
    "total": "Duración total {t}",
    "keys": "Espacio: reproducir/pausar · ←/→: 10 s",
    "err_load": "No se puede reproducir",
    "err_src": "No se puede reproducir: dirección de archivo no válida",
    "err_play": "No se puede reproducir el archivo: {title}",
    "external": "Abriendo en el reproductor predeterminado …",
    "norm_title": "Volumen normalizado: {lufs} LUFS → objetivo {target} LUFS ({gain})",
    "norm_capped": "solo atenuado: amplificar requiere el motor de audio",
    "norm_fallback": "Normalización: el motor de audio no emite sonido aquí; se reproduce sin él (solo atenuar, sin amplificar)",
    "resume_q": "¿Continuar donde lo dejaste?",
    "resume_at": "en {t}",
    "resume": "Continuar",
    "restart": "Desde el principio",
    "resumed_at": "Continuado en {t}",
    "sleep": "Temporizador de apagado",
    "sleep_min": "{n} min",
    "sleep_end": "Final de este set",
    "sleep_end_short": "fin",
    "sleep_off": "Desactivar",
    "sleep_on": "Temporizador: se detiene en {t}",
    "sleep_end_on": "Temporizador: se detiene al final de este set",
    "sleep_done": "Temporizador: reproducción detenida",
    "queue_pos": "{i}/{n}",
    "queue_title": "Reproducir todo · {label}: set {i} de {n}"
  },
  "log": {
    "title": "Registro",
    "sub": "Registro en vivo e historial de ejecuciones",
    "live": "Registro en vivo",
    "history": "Historial de ejecuciones",
    "lvl_debug": "Debug",
    "lvl_info": "Info",
    "lvl_warn": "Aviso",
    "lvl_error": "Error",
    "lvl_title": "Mostrar/ocultar nivel «{lvl}»",
    "search": "Buscar en el registro …",
    "following": "En vivo",
    "paused": "En pausa",
    "follow_title": "Desplazarse automáticamente a la línea más reciente (se pausa al subir)",
    "jump": "Ir al final",
    "jump_new": {
      "one": "{n} línea nueva",
      "other": "{n} líneas nuevas"
    },
    "copy": "Copiar",
    "copy_title": "Copiar las líneas visibles al portapapeles",
    "open_logs": "Carpeta de registros",
    "open_logs_title": "Abrir la carpeta con los archivos de registro completos",
    "lines": {
      "one": "{n} línea",
      "other": "{n} líneas"
    },
    "lines_of": "{n} de {total} líneas",
    "empty": "No hay líneas para estos niveles.",
    "empty_search": "Ninguna línea contiene «{q}».",
    "no_runs": "Aún no hay ejecuciones.",
    "no_runs_kind": "No hay ejecuciones de este tipo.",
    "found": "encontrados",
    "downloaded": "descargados",
    "errors": "errores",
    "running": "en curso …",
    "kind_all": "Todas",
    "timeline": "Cronología",
    "table": "Tabla",
    "view_title": "Vista del historial de ejecuciones",
    "col_kind": "Tipo",
    "col_start": "Inicio",
    "col_duration": "Duración",
    "col_found": "Encontrados",
    "col_downloaded": "Descargados",
    "col_errors": "Errores",
    "col_note": "Nota",
    "backoff": "Bloqueo temporal",
    "runs_sum": {
      "one": "{n} ejecución · {dl} descargados · {err} errores",
      "other": "{n} ejecuciones · {dl} descargados · {err} errores"
    },
    "today": "Hoy",
    "yesterday": "Ayer"
  },
  "settings": {
    "title": "Ajustes",
    "sub": "Todo lo que hace la app se puede configurar aquí"
  },
  "tabs": {
    "general": "General",
    "filters": "Filtros y palabras clave",
    "genres": "Géneros",
    "download": "Descarga y calidad",
    "storage": "Almacenamiento y etiquetas",
    "throttle": "Limitación",
    "soundcloud": "SoundCloud",
    "network": "Red y PO-Token",
    "schedule": "Programación",
    "appearance": "Apariencia",
    "maintenance": "Mantenimiento",
    "festivals": "Festivales y series",
    "playback": "Reproducción",
    "notifications": "Notificaciones",
    "mediaserver": "Servidor multimedia",
    "sources": "Más fuentes",
    "reupload": "Resubidas",
    "recognition": "Reconocimiento de temas"
  },
  "tab_groups": {
    "app": "App",
    "find": "Buscar y ordenar",
    "download": "Descarga",
    "sources": "Fuentes y servidores",
    "system": "Sistema"
  },
  "tabs_hint": {
    "general": "Comportamiento básico de la app.",
    "filters": "Filtros predeterminados para la búsqueda y la lista de seguimiento. Se pueden cambiar temporalmente en el panel de filtros de «Descubrir».",
    "genres": "El orden es la prioridad. Gana el primer género cuya palabra clave aparece en el título. Los géneros definidos manualmente y el género predeterminado de una fuente tienen preferencia.",
    "download": "YouTube suele entregar Opus a unos 130–160 kbps. El MP3 es una conversión y no suena mejor que el original, pero se reproduce en todas partes.",
    "storage": "Dónde se guardan los archivos y cómo se nombran. La estructura está pensada para servidores multimedia como Plex o Jellyfin.",
    "throttle": "Limita la carga sobre YouTube. Estos valores se aplican en conjunto a la búsqueda, la lista de seguimiento y las descargas. SoundCloud tiene sus propios valores en la pestaña «SoundCloud». Mixcloud y hearthis.at tienen los suyos en «Más fuentes».",
    "soundcloud": "SoundCloud como segunda fuente para búsqueda, lista de seguimiento y descargas, con límites, contadores y bloqueo temporal propios, independientes de YouTube.",
    "network": "El PO-Token identifica las peticiones como de un navegador real y reduce el riesgo de bloqueos por bots.",
    "schedule": "Cuándo se revisa la lista de seguimiento automáticamente: en la app y con el Programador de tareas de Windows.",
    "appearance": "Aspecto y comportamiento. Los cambios se ven al instante y solo son permanentes tras guardar.",
    "maintenance": "Versiones, actualizaciones, base de datos.",
    "festivals": "Reconoce festival o serie, año, escenario y tipo de set a partir de los títulos guardados: sin conexión, sin una sola petición extra.",
    "playback": "Reproductor integrado, normalización de volumen, posiciones recordadas y el análisis sin conexión de tus archivos.",
    "notifications": "Notificaciones de Windows para sets nuevos en la bandeja y descargas terminadas o fallidas – agrupadas en un solo mensaje, nunca una avalancha. Un clic abre la app en la vista correcta.",
    "mediaserver": "Tras las descargas, pide a tu servidor Plex o Jellyfin que vuelva a escanear su biblioteca – agrupado, solo en la red local. El token se guarda en el Administrador de credenciales de Windows, nunca en config.yaml.",
    "sources": "Mixcloud y hearthis.at como fuentes adicionales para búsqueda, watchlist y descargas, cada una con sus propios límites, contadores y backoff, independientes de YouTube y SoundCloud.",
    "reupload": "Reconoce el mismo mix subido de nuevo (otro canal, otra plataforma, un id nuevo) mediante una huella de audio compacta, calculada sin conexión a partir de tus archivos.",
    "recognition": "Encuentra los temas que suenan en un mix: sin conexión con tus propios temas sueltos y, opcionalmente, con un servicio de reconocimiento para los huecos. Revisas cada propuesta antes de escribir nada."
  },
  "set": {
    "default": "Predeterminado",
    "range": "Rango",
    "browse": "Examinar",
    "not_set": "sin definir",
    "saving": "Guardando …",
    "discard": "Descartar",
    "tab_reset": "Restablecer pestaña",
    "tab_reset_title": "Restablece todos los campos de esta pestaña a sus valores predeterminados (solo se aplica tras «Guardar»)",
    "state_clean": "Todo guardado",
    "state_dirty": {
      "one": "{n} cambio sin guardar",
      "other": "{n} cambios sin guardar"
    },
    "state_errors": {
      "one": "{n} error: corrígelo",
      "other": "{n} errores: corrígelos"
    },
    "h": {
      "collector": "Colector de festivales",
      "search": "Búsqueda",
      "duration": "Duración y periodo",
      "keywords": "Palabras clave",
      "display": "Visualización",
      "cover": "Carátula",
      "chapters": "Capítulos y lista de pistas",
      "tags": "Etiquetas",
      "soundcloud": "SoundCloud",
      "playback": "Reproducción",
      "pauses": "Pausas y ancho de banda",
      "limits": "Límites",
      "backoff": "Bloqueo temporal al ser bloqueado",
      "po": "Proveedor de PO-Token",
      "fallback": "Soluciones alternativas",
      "in_app": "En la app",
      "task": "Programador de tareas de Windows",
      "updates": "Actualizaciones",
      "app_update": "Actualización de la app",
      "release_notes": "Notas de versión",
      "database": "Base de datos",
      "reset": "Restablecer",
      "detection": "Detección",
      "series": "Series",
      "backfill": "Leer todo (una vez)",
      "loudness": "Volumen",
      "memory": "Memoria y forma de onda",
      "analysis": "Análisis (sin conexión, ffmpeg)",
      "playlists": "Playlists (M3U8)",
      "notify_events": "Avisarme de",
      "quiet": "Horas de silencio",
      "ms_paths": "Rutas y momento",
      "more_sources": "Mixcloud & hearthis.at",
      "fingerprint": "Huella",
      "pace": "Ritmo de YouTube",
      "backup": "Copia de seguridad y restauración",
      "care": "Importar y revisar",
      "diagnostics": "Diagnóstico",
      "tempo": "BPM y tonalidad (sin conexión)",
      "setup": "Asistente de configuración",
      "dj_export": "Exportación DJ",
      "recog_index": "Tus temas",
      "recog_scan": "Análisis",
      "recog_service": "Servicio de reconocimiento (opcional)"
    },
    "general": {
      "language": {
        "label": "Idioma",
        "help": "Idioma de la interfaz y de los mensajes. «Automático» sigue el idioma de Windows (si no, inglés). La vista se reconstruye justo después de guardar."
      },
      "start_view": {
        "label": "Vista inicial",
        "help": "Qué vista se abre al iniciar."
      },
      "log_level": {
        "label": "Nivel de registro",
        "help": "Nivel de detalle del archivo de registro y del registro en vivo. DEBUG solo para depurar."
      },
      "confirm_delete": {
        "label": "Confirmar eliminación",
        "help": "Preguntar antes de eliminar un mix de la biblioteca (entrada + archivo)."
      }
    },
    "player": {
      "mode": {
        "label": "Reproducir con",
        "help": "Lo que usa ▶ en la biblioteca. El reproductor integrado muestra los capítulos como marcas de salto y sigue sonando al cambiar de vista. La otra opción está disponible por entrada en el menú."
      },
      "normalize": {
        "label": "Normalizar volumen",
        "help": "Reproduce cada set con el mismo volumen percibido (ReplayGain del análisis sin conexión o de etiquetas existentes). Nunca satura: la ganancia está limitada por el true peak medido."
      },
      "target_lufs": {
        "label": "Volumen objetivo",
        "help": "−18 LUFS es la referencia de ReplayGain 2.0. Más alto (p. ej. −14) = más fuerte, pero más sets alcanzan su límite de pico."
      },
      "resume": {
        "label": "Recordar posición",
        "help": "Por set, fuera de los primeros y últimos 30 segundos. «Preguntar» ofrece continuar, «Automático» continúa sin preguntar. La biblioteca muestra los últimos cinco sets sin terminar."
      },
      "waveform": {
        "label": "Forma de onda como barra de búsqueda",
        "help": "Muestra el set como forma de onda con las marcas de la tracklist. Se calcula una vez por archivo con ffmpeg (al reproducir por primera vez o en el análisis); si no, la barra simple."
      }
    },
    "search": {
      "results_count": {
        "label": "Resultados por búsqueda",
        "help": "Número de resultados que obtiene una búsqueda (ligera). Más resultados = más carga sobre YouTube."
      },
      "append_year": {
        "label": "Añadir el año a la búsqueda",
        "help": "Con el periodo de subida «Año concreto», el año se añade al término de búsqueda (p. ej. «hardcore liveset 2013»). Así YouTube encuentra más mixes de ese año."
      }
    },
    "filters": {
      "min_duration": {
        "label": "Duración mínima",
        "help": "Los vídeos más cortos nunca se consideran un mix."
      },
      "max_duration": {
        "label": "Duración máxima",
        "help": "0 = sin límite."
      },
      "upload_period": {
        "label": "Periodo de subida",
        "help": "Qué subidas se muestran por defecto. «Año concreto» solo muestra mixes de un año, «Personalizado» un intervalo desde/hasta."
      },
      "upload_year": {
        "label": "Año",
        "help": "Un mix cuenta si el año de subida coincide o el año aparece en el título. La búsqueda de YouTube solo indica una fecha aproximada: allí se aplica ±1 año."
      },
      "upload_from": {
        "label": "Desde",
        "help": "Fecha de subida más antigua. Vacío = sin límite."
      },
      "upload_to": {
        "label": "Hasta",
        "help": "Fecha de subida más reciente. Vacío = sin límite. Con fechas aproximadas se aplica una tolerancia de ±1 año en ambos extremos."
      },
      "include_keywords": {
        "label": "Palabras clave a incluir",
        "help": "Al menos una debe aparecer en el título. Vacío = permitir todo. Intro o coma la añade."
      },
      "exclude_keywords": {
        "label": "Palabras clave a excluir",
        "help": "Si alguna aparece en el título, el vídeo se descarta."
      },
      "match_description": {
        "label": "Buscar en la descripción",
        "help": "Comprobar también las palabras clave en la descripción del vídeo. Las consultas ligeras a menudo no la incluyen."
      },
      "hide_done_ignored": {
        "label": "Ocultar descargados e ignorados",
        "help": "Ocultar en los resultados los vídeos ya descargados e ignorados."
      },
      "apply_channel_blacklist": {
        "label": "Aplicar lista negra de canales",
        "help": "No mostrar nunca vídeos de canales bloqueados."
      },
      "hide_cross_platform_duplicates": {
        "label": "Ocultar duplicados entre plataformas",
        "help": "Oculta los resultados que probablemente ya se descargaron o están en cola desde la otra plataforma (YouTube o SoundCloud): misma duración (±5 s) y título muy parecido. Desactivado: aparecen con la nota «Probablemente ya descargado»."
      }
    },
    "blacklist": {
      "label": "Canales bloqueados",
      "help": "Los canales se bloquean desde el menú de una tarjeta. Aquí puedes desbloquearlos.",
      "none": "Ningún canal bloqueado",
      "unblock": "Desbloquear"
    },
    "genres": {
      "add": "Género",
      "up": "Mayor prioridad",
      "down": "Menor prioridad",
      "delete": "Eliminar género",
      "color": "Elegir color",
      "name_ph": "Nombre",
      "kw_ph": "+ palabra clave",
      "fallback": "Género de reserva: se aplica cuando ninguna palabra clave coincide. Siempre presente, siempre al final."
    },
    "download": {
      "audio_format": {
        "label": "Formato de salida",
        "help": "MP3, o conservar el original de YouTube sin conversión."
      },
      "mp3_quality": {
        "label": "Calidad MP3",
        "help": "320 kbps CBR es lo más compatible; V0 VBR ahorra un poco de espacio."
      },
      "embed_cover": {
        "label": "Incrustar carátula",
        "help": "Escribe la miniatura, recortada en cuadrado, en el archivo como carátula."
      },
      "write_cover_jpg": {
        "label": "Guardar también cover.jpg",
        "help": "Para servidores multimedia que leen la carátula de la carpeta."
      },
      "write_cue": {
        "label": "Escribir archivo .cue",
        "help": "Lista de pistas a partir de capítulos o marcas de tiempo de la descripción, junto al archivo de audio."
      },
      "write_id3_chapters": {
        "label": "Escribir capítulos ID3",
        "help": "Incrusta marcas de capítulo (CHAP/CTOC) directamente en el MP3."
      },
      "keep_original_soundcloud": {
        "label": "Conservar original de SoundCloud",
        "help": "Guarda el audio de SoundCloud sin cambios (AAC 160 kbps como .m4a, MP3 128 kbps como .mp3), sin una segunda conversión con pérdida. Desactivado: como «Formato de salida»."
      },
      "keep_original_mixcloud": {
        "label": "Conservar original de Mixcloud",
        "help": "Guardar el audio de Mixcloud sin cambios (AAC, normalmente 64–128 kbps, como .m4a), sin una segunda conversión con pérdida. Desactivado: como «Formato de salida»."
      },
      "keep_original_hearthis": {
        "label": "Conservar original de hearthis.at",
        "help": "Guardar el stream de hearthis.at sin cambios (MP3), sin una segunda conversión con pérdida. Desactivado: como «Formato de salida»."
      }
    },
    "storage": {
      "target_dir": {
        "label": "Carpeta de destino",
        "help": "Raíz del almacén de música. Los archivos temporales se guardan en «.tmp» dentro de ella. En la versión portátil, una ruta relativa como «.\\Music» se resuelve respecto a la carpeta de la app (p. ej. en una memoria USB)."
      },
      "path_template": {
        "label": "Patrón de ruta",
        "help": "Relativo a la carpeta de destino, sin extensión de archivo. «/» separa carpetas. Debe incluir {id} (en SoundCloud «sc-<id>»). {platform} se convierte en «YouTube» o «SoundCloud», p. ej. como carpeta superior para separar las fuentes."
      },
      "max_title_length": {
        "label": "Longitud máx. del título",
        "help": "Los títulos más largos se acortan en el nombre de archivo."
      },
      "max_path_length": {
        "label": "Longitud máx. de la ruta",
        "help": "Ruta completa incluida la carpeta de destino. Sin configuración adicional, Windows permite 259 caracteres."
      },
      "artist_from_title": {
        "label": "Leer artista del título",
        "help": "Reconoce los patrones «ARTISTA @ EVENTO» y «ARTISTA - TÍTULO»; si no, usa el nombre del canal."
      },
      "title_cleanup_patterns": {
        "label": "Limpiar título",
        "help": "Expresiones regulares cuyas coincidencias se eliminan del título. Intro añade.",
        "ph": "+ regex"
      },
      "album_from_edition": {
        "label": "Álbum = edición",
        "help": "Escribe la edición (p. ej. «Defqon.1 2024») como etiqueta de álbum, para que Plex y Jellyfin muestren todos los sets de un festival como un álbum. Desactivado: álbum = título, como antes."
      }
    },
    "path_preview": {
      "label": "Vista previa",
      "help": "Haz clic en los marcadores para insertarlos en el patrón de ruta.",
      "fest": "{festival}, {event_year} y {stage} solo se rellenan si hay un festival asignado. Si no, desaparecen junto con los separadores sobrantes y las carpetas vacías."
    },
    "throttle": {
      "sleep_requests": {
        "label": "Pausa entre peticiones",
        "help": "Tiempo de espera entre consultas de metadatos (búsqueda, lista de seguimiento)."
      },
      "sleep_interval": {
        "label": "Pausa de descarga: mínimo",
        "help": "Tras cada descarga sigue una pausa aleatoria entre el mínimo y el máximo."
      },
      "max_sleep_interval": {
        "label": "Pausa de descarga: máximo",
        "help": "Límite superior de la pausa aleatoria."
      },
      "limit_rate_mb": {
        "label": "Velocidad de descarga",
        "help": "Ancho de banda máximo. 0 = sin límite (no recomendado)."
      },
      "max_downloads_per_run": {
        "label": "Máx. descargas por ejecución",
        "help": "El resto sigue en la cola."
      },
      "max_downloads_per_day": {
        "label": "Máx. descargas por día",
        "help": "El contador incluye las descargas manuales y automáticas."
      },
      "max_searches_per_hour": {
        "label": "Máx. búsquedas por hora",
        "help": "Protege contra búsquedas continuas accidentales."
      },
      "backoff_initial_hours": {
        "label": "Bloqueo temporal: valor inicial",
        "help": "Tiempo de bloqueo tras un HTTP 429 o «confirma que no eres un bot»."
      },
      "backoff_max_hours": {
        "label": "Bloqueo temporal: máximo",
        "help": "El tiempo de bloqueo se duplica con cada nuevo bloqueo hasta este valor."
      },
      "pace": {
        "label": "Ritmo de YouTube",
        "help": "Cuánto puede exigir HCLoader a YouTube. Solo afecta a YouTube; las demás plataformas mantienen sus propios valores. Las solicitudes van siempre una tras otra y un HTTP 429 / control anti-bot siempre inicia el bloqueo temporal."
      },
      "resolve_missing_per_search": {
        "label": "Cargar detalles faltantes por búsqueda",
        "help": "Tras una búsqueda, los resultados de YouTube sin duración se cargan uno a uno en segundo plano (cuota propia por hora, ver abajo). Con «Suave» como máximo esta cantidad por búsqueda; «Más resultados y detalles» y «Sin consideración» los cargan todos. 0 = desactivado."
      },
      "max_details_per_hour": {
        "label": "Consultas de detalles por hora",
        "help": "Cuota propia por hora para completar resultados sin duración; las búsquedas mantienen su propio límite. 0 = sin consultas automáticas. «Más resultados y detalles» la sube a al menos 120, «Sin consideración» la elimina."
      }
    },
    "backoff": {
      "none": "Sin bloqueo temporal activo ({p})",
      "none_detail": "Se permiten búsqueda, lista de seguimiento y descargas de {p}.",
      "active": "Bloqueo temporal activo ({p})",
      "active_detail": "hasta las {t} · quedan {rest} · nivel {level}",
      "blocked": "{p} ha indicado un bloqueo. La búsqueda, la lista de seguimiento y las descargas de {p} quedan bloqueadas hasta que expire el plazo.",
      "clear": "Levantar manualmente",
      "sc_off": "SoundCloud está desactivado",
      "sc_off_detail": "Sin búsqueda en SoundCloud, sin revisiones de la lista de seguimiento y sin descargas de SoundCloud.",
      "p_off": "{p} está desactivado",
      "p_off_detail": "Sin búsqueda en {p}, sin revisiones de la lista de seguimiento y sin descargas de {p}."
    },
    "soundcloud": {
      "enabled": {
        "label": "Usar SoundCloud",
        "help": "Desactivado: sin búsqueda en SoundCloud, sin revisión de fuentes de SoundCloud y sin descargas de SoundCloud. Lo ya descargado permanece en la biblioteca."
      },
      "sleep_requests": {
        "label": "Pausa entre peticiones",
        "help": "Tiempo de espera entre consultas de metadatos a SoundCloud (búsqueda, lista de seguimiento)."
      },
      "sleep_interval": {
        "label": "Pausa de descarga: mínimo",
        "help": "Tras cada descarga de SoundCloud sigue una pausa aleatoria entre el mínimo y el máximo."
      },
      "max_sleep_interval": {
        "label": "Pausa de descarga: máximo",
        "help": "Límite superior de la pausa aleatoria."
      },
      "limit_rate_mb": {
        "label": "Velocidad de descarga",
        "help": "Ancho de banda máximo. 0 = sin límite (no recomendado)."
      },
      "max_downloads_per_run": {
        "label": "Máx. descargas por ejecución",
        "help": "Contador independiente para SoundCloud. El resto sigue en la cola."
      },
      "max_downloads_per_day": {
        "label": "Máx. descargas por día",
        "help": "Contador independiente para SoundCloud, descargas manuales y automáticas en conjunto."
      },
      "max_searches_per_hour": {
        "label": "Máx. búsquedas por hora",
        "help": "Contador independiente para SoundCloud."
      },
      "backoff_initial_hours": {
        "label": "Bloqueo temporal: valor inicial",
        "help": "Tiempo de bloqueo tras avisar SoundCloud de demasiadas peticiones (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Bloqueo temporal: máximo",
        "help": "El tiempo de bloqueo se duplica con cada nuevo bloqueo hasta este valor."
      }
    },
    "ladder": {
      "label": "Niveles",
      "help": "Cómo crece el tiempo de bloqueo con los valores actuales.",
      "reset": "Se restablece tras una ejecución correcta",
      "invalid": "Valores no válidos"
    },
    "network": {
      "po_token_mode": {
        "label": "Modo",
        "help": "Plugin bgutil para yt-dlp. Script inicia Deno cuando hace falta; HTTP mantiene un servidor local en marcha."
      },
      "po_token_port": {
        "label": "Puerto HTTP",
        "help": "Solo en modo HTTP. El servidor escucha en 127.0.0.1."
      },
      "po_token_ttl_hours": {
        "label": "Validez del token",
        "help": "Pasado este tiempo se genera un token nuevo. El valor se redondea a horas enteras (mínimo 1 h)."
      },
      "cookies_from_browser": {
        "label": "Cookies del navegador",
        "help": "Inicia sesión en yt-dlp con la sesión de tu navegador. Actívalo solo si ya no funciona sin ello."
      },
      "proxy": {
        "label": "Proxy",
        "help": "Opcional, p. ej. socks5://127.0.0.1:1080. Vacío = conexión directa.",
        "ph": "sin proxy"
      }
    },
    "po": {
      "active": "PO-Token activo",
      "inactive": "PO-Token inactivo",
      "error": "Error de PO-Token",
      "mode": "Modo",
      "test": "Probar",
      "testing": "Probando …",
      "test_ok": "Prueba superada.",
      "test_fail": "Prueba fallida.",
      "unsaved": "La prueba usa los ajustes guardados. Guarda antes tus cambios."
    },
    "cookies": {
      "warn_off": "<b>Recomendado: desactivado.</b> Combinar PO-Token y cookies del navegador puede causar problemas.",
      "warn_on": "<b>Solución alternativa activa.</b> Combinar PO-Token y cookies del navegador puede provocar errores o bloqueos, y para las peticiones se usa tu cuenta de YouTube. Desactívalo en cuanto funcione sin ellas. Las cookies nunca llegan al registro."
    },
    "schedule": {
      "in_app_check": {
        "label": "Revisar mientras la app esté abierta",
        "help": "La lista de seguimiento se revisa en el intervalo configurado mientras la ventana está abierta."
      },
      "watchlist_interval_hours": {
        "label": "Intervalo",
        "help": "Tiempo entre dos revisiones en la app."
      },
      "entries_per_source": {
        "label": "Entradas por fuente",
        "help": "Cuántas de las entradas más recientes se obtienen (ligero) en cada revisión (valor predeterminado para fuentes nuevas)."
      },
      "task_scheduler_enabled": {
        "label": "Usar el Programador de tareas",
        "help": "También revisa la lista de seguimiento con la app cerrada (headless). Se activa con «Crear tarea»."
      },
      "task_time": {
        "label": "Hora",
        "help": "Hora diaria de inicio de la tarea programada."
      }
    },
    "next": {
      "title": "Próxima revisión",
      "off": "Sin revisión automática",
      "off_detail": "Ni la revisión en la app ni la tarea de Windows están activas. La lista de seguimiento solo se revisa manualmente.",
      "app_detail": "En la app, cada {h} h, mientras HCLoader esté abierto.",
      "task_detail": "Con el Programador de tareas de Windows, a diario a las {time}, incluso con la app cerrada.",
      "any_detail": "La más próxima entre el intervalo de la app y la tarea de Windows.",
      "also_task": "Además: tarea de Windows a diario a las {time}.",
      "also_app": "Además, en la app cada {h} h.",
      "pending": "Aún sin programar",
      "pending_detail": "La app fija la próxima fecha en cuanto haya revisado la lista de seguimiento por primera vez.",
      "due": "Pendiente: empieza en breve",
      "backoff": "<b>Bloqueo temporal activo.</b> No hay revisiones hasta las {t}; después la fecha se recupera o se omite.",
      "unsaved": "Los cambios de programación sin guardar solo se aplican tras guardar."
    },
    "task": {
      "loading": "Consultando tarea …",
      "registered": "Tarea registrada",
      "registered_detail": "{name} · a diario a las {time} · próxima ejecución {next}",
      "none": "Ninguna tarea registrada",
      "none_detail": "Crea una tarea diaria de Windows a las {time} (schtasks).",
      "create": "Crear tarea",
      "remove": "Eliminar tarea",
      "moved": "Se movió la app: recrea la tarea",
      "moved_detail": "La tarea programada sigue iniciando {cmd}. Al recrearla se usa la carpeta actual de la app.",
      "recreate": "Recrear tarea",
      "unknown": "Estado de la tarea desconocido",
      "unknown_detail": "El Programador de tareas de Windows no respondió. El ajuste permanece sin cambios.",
      "recheck": "Comprobar de nuevo"
    },
    "appearance": {
      "reduce_effects": {
        "label": "Reducir efectos",
        "help": "Desactiva líneas de barrido, glitch y todas las animaciones."
      },
      "scanlines": {
        "label": "Líneas de barrido y ruido",
        "help": "Capa fina sobre toda la interfaz."
      },
      "pulse_bpm": {
        "label": "Pulso de bombo",
        "help": "El ritmo al que late la barra de progreso."
      }
    },
    "pulse_preview": {
      "label": "Vista previa",
      "help": "Así late una descarga en curso.",
      "off": "Efectos reducidos"
    },
    "versions": {
      "plugin": "Plugin de PO-Token",
      "was": "antes {v}"
    },
    "update": {
      "label": "yt-dlp y plugin",
      "help": "YouTube cambia constantemente. Si hay errores, actualiza primero (pip en el venv).",
      "button": "Actualizar yt-dlp y plugin",
      "running": "Actualizando …",
      "last_check": "Última comprobación",
      "restart": "<b>Reinicio necesario.</b> yt-dlp se ha actualizado. La búsqueda y las descargas quedan bloqueadas hasta reiniciar HCLoader; la cola se conserva.",
      "restart_title": "Reinicio necesario",
      "restart_text": "yt-dlp se ha actualizado. Cierra y reinicia HCLoader; hasta entonces la búsqueda y las descargas están bloqueadas, la cola se conserva.",
      "out_live": "Salida · en curso desde hace {t}",
      "out_done": "Salida · terminado tras {t}",
      "out_failed": "Salida · fallido",
      "out_last": "Salida",
      "waiting": "Iniciando pip …"
    },
    "maintenance": {
      "check_updates_on_start": {
        "label": "Buscar actualizaciones al iniciar",
        "help": "yt-dlp y plugin de PO-Token, como máximo una vez al día."
      },
      "check_app_updates_on_start": {
        "label": "Buscar actualizaciones de HCLoader al iniciar",
        "help": "Consulta GitHub una vez por inicio si hay una versión nueva. No se descarga nada hasta que hagas clic."
      },
      "apply_update_on_exit": {
        "label": "Instalar actualización al salir",
        "help": "Una actualización descargada se instala al cerrar HCLoader («Más tarde»). Desactivado: se ofrece de nuevo en el próximo inicio."
      },
      "update_repo": {
        "label": "Origen de actualizaciones (GitHub)",
        "help": "Repositorio con el formato «propietario/repo». Cámbialo solo para forks."
      },
      "import_fingerprint": {
        "label": "Importar: comparar por audio",
        "help": "Los archivos sin id se comparan por su huella de audio (requiere ffmpeg)."
      },
      "import_move": {
        "label": "Importar: mover a la carpeta de música",
        "help": "Valor por defecto para nuevas importaciones. Desactivado: los archivos se quedan donde están."
      },
      "backup_folder": {
        "label": "Carpeta de copias",
        "help": "Dónde se guardan las copias de seguridad. Vacío: «backups» en la carpeta de datos.",
        "ph": "vacío = carpeta de datos\\backups"
      }
    },
    "db": {
      "label": "Base de datos",
      "help": "Estado de todos los vídeos, fuentes y ejecuciones. Una copia de seguridad copia el archivo a la carpeta «backups».",
      "backup": "Crear copia de la BD",
      "backing_up": "Copiando …",
      "open": "Carpeta de datos",
      "open_logs": "Carpeta de registros",
      "open_title": "Abrir la carpeta con la base de datos, la configuración y las copias de seguridad",
      "open_logs_title": "Abrir la carpeta con los archivos de registro",
      "info": {
        "one": "{n} entrada · {mb} MB",
        "other": "{n} entradas · {mb} MB"
      },
      "last": "Última copia",
      "never": "ninguna aún",
      "keep": "Se conservan las 10 copias más recientes; las más antiguas se eliminan con la siguiente copia.",
      "backups": "Copias de seguridad",
      "backups_more": "+ {n} más antiguas en la carpeta «backups»",
      "fresh": "nueva"
    },
    "reset_all": {
      "label": "Todos los ajustes",
      "help": "Restablece todas las pestañas a sus valores predeterminados. La base de datos y los archivos de música no se tocan.",
      "button": "Restablecer todo"
    },
    "festivals": {
      "collector_searches_per_hour": {
        "label": "Búsquedas por hora",
        "help": "«Buscar sets que faltan» reparte sus búsquedas de forma uniforme (10 = una cada 6 min). Además se aplica el límite global de búsquedas por hora."
      },
      "collector_results_per_search": {
        "label": "Resultados por búsqueda",
        "help": "Cuántos resultados mira una búsqueda de un set que falta (una petición por búsqueda)."
      },
      "collector_auto_confirm": {
        "label": "Confirmar automáticamente desde",
        "help": "A partir de esta confianza un resultado vale sin tu confirmación – solo con DJ, festival y año en el título. Todo lo que queda por debajo espera un clic."
      },
      "detect": {
        "label": "Detectar automáticamente",
        "help": "Asigna festival o serie, año, escenario y tipo de set a los resultados y descargas nuevos. Los valores definidos a mano nunca se sobrescriben."
      },
      "min_confidence": {
        "label": "Umbral de detección",
        "help": "Certeza a partir de la cual se asigna una coincidencia. Por debajo solo aparece como sugerencia que puedes aceptar."
      },
      "year_from_upload_date": {
        "label": "Año de la fecha de subida",
        "help": "Si el título no contiene un año, se usa el año de subida (cuenta como menos seguro)."
      },
      "match_description": {
        "label": "Buscar también en la descripción",
        "help": "Busca los nombres de festivales también en la descripción guardada."
      },
      "extra_stages": {
        "label": "Escenarios adicionales",
        "help": "Nombres de escenario además de los incluidos (RED, BLUE, BLACK, UV, Mainstage …).",
        "ph": "+ escenario"
      }
    },
    "fest_types": {
      "label": "Términos propios de tipo de set",
      "help": "Palabras del título que indican un tipo de set. Se comprueban antes que los términos incluidos.",
      "ph": "Término en el título",
      "add": "Término"
    },
    "fest_test": {
      "label": "Probar un título",
      "help": "Muestra lo que la detección encuentra en un título. No se guarda nada; se aplican los ajustes guardados.",
      "ph": "p. ej. Defqon.1 2024 | RED | Closing Ceremony",
      "none": "Nada detectado",
      "assigned": "se asignaría",
      "suggested": "solo sugerencia"
    },
    "fest_status": {
      "title": "{assigned} de {total} mixes asignados",
      "last": "Última pasada",
      "help": "Se ejecuta sin conexión sobre la biblioteca existente. Los valores manuales se conservan; los archivos no se reetiquetan ni se mueven.",
      "button": "Asignar festivales ahora",
      "running": "Asignando … {done} / {total}"
    },
    "series": {
      "hint": "Festivales, programas de radio y pódcast conocidos. Los cambios en esta lista se guardan de inmediato.",
      "add": "Serie",
      "show_hidden": "Mostrar ocultas",
      "reset_all": "Restablecer series incluidas",
      "builtin": "incluida",
      "own": "propia",
      "modified": "modificada",
      "hidden": "oculta",
      "no_aliases": "sin alias",
      "enable": "Detectar esta serie",
      "hide": "Ocultar",
      "restore": "Restaurar",
      "new_title": "Nueva serie",
      "edit_title": "Editar serie",
      "name": "Nombre",
      "kind": "Tipo",
      "default_genre": "Género predeterminado",
      "aliases": "Alias",
      "aliases_help": "Otras grafías. Basta una coincidencia en el título.",
      "weak_aliases": "Alias débiles",
      "weak_help": "Palabras corrientes que solo cuentan junto con un año.",
      "variants": "Variantes",
      "variants_help": "Ediciones propias, p. ej. Australia o at Home.",
      "channels": "Canales del organizador",
      "channels_help": "Nombre, ID o URL del canal. Solo aumenta la certeza."
    },
    "watchlist": {
      "backfill_max_entries": {
        "label": "Máx. entradas por fuente",
        "help": "«Leer todo (una vez)» en la lista de seguimiento lee como máximo esta cantidad de entradas de un canal o una playlist."
      },
      "backfill_requests_per_hour": {
        "label": "Peticiones por hora",
        "help": "Las peticiones de páginas de «Leer todo» se reparten de forma uniforme (120 = una cada 30 s); también rigen el intervalo normal y el backoff. Una ejecución programada (Programador de tareas) continúa como máximo con esta cantidad de peticiones."
      }
    },
    "loudness": {
      "analyse_after_download": {
        "label": "Analizar tras cada descarga",
        "help": "Mide el volumen (EBU R128) y calcula la forma de onda justo después de una descarga: sin conexión, con baja prioridad, un archivo tras otro."
      },
      "write_tags": {
        "label": "Escribir etiquetas ReplayGain",
        "help": "Escribe REPLAYGAIN_TRACK_GAIN/PEAK (MP3, M4A) o R128_TRACK_GAIN (Opus) en el archivo para que otros reproductores también lo usen. El audio nunca se recodifica."
      },
      "waveforms": {
        "label": "Precalcular formas de onda",
        "help": "Calcula también las formas de onda durante el análisis. Desactivado: solo al reproducir un set por primera vez."
      }
    },
    "analysis": {
      "title": "{done} de {total} archivos analizados",
      "counts": "{tagged} etiquetados · {waves} formas de onda · {failed} con error",
      "help": "Se ejecuta sin conexión sobre la biblioteca, un archivo tras otro con baja prioridad: sin red, el audio queda intacto. Se puede cancelar en cualquier momento.",
      "button": "Analizar archivos nuevos",
      "button_n": "Analizar {n} nuevos",
      "all": "Volver a analizar todo",
      "all_title": "Medir de nuevo cada archivo (p. ej. tras reemplazar archivos fuera de la app)",
      "running": "Analizando … {done} / {total}",
      "no_ffmpeg_title": "Falta ffmpeg",
      "no_ffmpeg": "El volumen y las formas de onda necesitan ffmpeg (bin\\ffmpeg.exe, instalado por setup.ps1). Ajustes › Mantenimiento muestra su estado."
    },
    "playlists": {
      "folder": {
        "label": "Carpeta de playlists",
        "help": "Dónde se guardan las playlists exportadas. Vacío = «Playlists» dentro de la carpeta de destino.",
        "ph": "«Playlists» en la carpeta de destino"
      },
      "relative_paths": {
        "label": "Rutas relativas",
        "help": "Entradas relativas a la playlist, para que siga funcionando si la carpeta de música se mueve (p. ej. a un USB). Los archivos en otra unidad siempre llevan la ruta completa."
      },
      "sync_after_download": {
        "label": "Actualizar playlists guardadas tras las descargas",
        "help": "Las playlists exportadas con «Mantener al día» se reescriben tras cada descarga: solo en local, sin red."
      }
    },
    "playlists_saved": {
      "label": "Playlists guardadas",
      "help": "Aquí se recuerda cada exportación. «Mantener al día» la reescribe tras las descargas.",
      "none": "Aún no hay playlists exportadas: usa «M3U» en la biblioteca, en una página de DJ o en una checklist.",
      "gone": "falta el archivo",
      "sync": "Mantener al día",
      "sync_title": "Reescribir esta playlist tras las descargas",
      "forget": "Quitar de la lista (el archivo se queda)",
      "now": "Actualizar ahora"
    },
    "notifications": {
      "enabled": {
        "label": "Notificaciones de Windows",
        "help": "Mostrar una notificación en el centro de notificaciones de Windows – también tras una comprobación programada con la app cerrada."
      },
      "new_sets": {
        "label": "Sets nuevos en la bandeja",
        "help": "Una comprobación de la watchlist (en la app o programada) encontró sets nuevos."
      },
      "downloads_done": {
        "label": "Descargas terminadas",
        "help": "Un mensaje por ronda de descargas con el número de sets y sus títulos."
      },
      "downloads_failed": {
        "label": "Descargas fallidas",
        "help": "Un mensaje por ronda si falló una descarga. Los detalles siguen en Descargas."
      },
      "quiet_hours": {
        "label": "Horas de silencio",
        "help": "Sin notificaciones durante este tiempo. Lo que ocurra se muestra después como un único resumen."
      },
      "quiet_from": {
        "label": "Desde",
        "help": "Inicio de las horas de silencio (24 h)."
      },
      "quiet_to": {
        "label": "Hasta",
        "help": "Fin de las horas de silencio. Antes que el inicio = pasa la medianoche (p. ej. 22:00–07:00)."
      }
    },
    "notify": {
      "on": "Notificaciones activadas",
      "off": "Notificaciones desactivadas",
      "detail": "Se muestran mediante {backend}. Varios eventos seguidos se convierten en una sola notificación.",
      "backend_powershell": "Windows PowerShell (incluido en Windows)",
      "backend_winrt": "la API de notificaciones de Windows (pywinrt)",
      "test": "Enviar prueba",
      "testing": "Enviando …",
      "test_sent": "Notificación de prueba enviada – mira abajo a la derecha de la pantalla.",
      "unavailable": "Notificaciones de Windows no disponibles",
      "unavailable_detail": "Este sistema no puede mostrarlas (falta Windows PowerShell o está bloqueado). Los eventos solo se escriben en el registro."
    },
    "media_server": {
      "type": {
        "label": "Servidor multimedia",
        "help": "Qué servidor debe volver a escanear su biblioteca tras las descargas. Desactivado = HCLoader no contacta ningún servidor multimedia."
      },
      "url": {
        "label": "Dirección del servidor",
        "help": "Dirección en tu red local, p. ej. http://192.168.1.10:32400 (Plex) o http://nas:8096 (Jellyfin). Solo se contacta esta dirección.",
        "ph": "http://192.168.1.10:32400"
      },
      "server_root": {
        "label": "Carpeta en el servidor",
        "help": "Dónde ve el servidor tu carpeta de destino (NAS, Docker), p. ej. /data/music/HCLoader. Vacío = la misma ruta que aquí. Necesario para escanear solo las carpetas nuevas.",
        "ph": "misma ruta que la carpeta de destino"
      },
      "delay_seconds": {
        "label": "Esperar antes de escanear",
        "help": "Tras la última descarga, esperar este tiempo – así varias descargas se convierten en un solo escaneo."
      },
      "verify_tls": {
        "label": "Verificar certificado",
        "help": "Para direcciones https://. Desactívalo solo con un certificado autofirmado en tu red local."
      }
    },
    "ms": {
      "off": "Sin servidor multimedia",
      "off_detail": "Elige Plex o Jellyfin abajo para que su biblioteca se vuelva a escanear tras las descargas.",
      "unsaved": "Cambios sin guardar – el escaneo usa los ajustes guardados.",
      "on": "{server} se actualiza tras las descargas",
      "last_ok": "Último escaneo {t} ({n} archivos nuevos)",
      "last_fail": "Último escaneo {t} fallido",
      "never": "Aún sin escaneos",
      "all_libraries": "Todas las bibliotecas",
      "no_secret": "Aún no hay token / clave API guardado – introdúcelo abajo y prueba la conexión.",
      "scan_now": "Escanear ahora",
      "scanning": "Solicitando …",
      "scan_sent": "Escaneo solicitado – el servidor lee la biblioteca en segundo plano.",
      "secret_plex": {
        "label": "Token de Plex",
        "help": "Tu X-Plex-Token (Plex Web › cualquier elemento › Obtener información › Ver XML: «X-Plex-Token=» en la dirección). Se guarda en el Administrador de credenciales de Windows tras una prueba correcta – nunca en config.yaml ni en el registro."
      },
      "secret_jellyfin": {
        "label": "Clave API de Jellyfin",
        "help": "Panel › Claves API › «+». Se guarda en el Administrador de credenciales de Windows tras una prueba correcta – nunca en config.yaml ni en el registro."
      },
      "secret_ph": "pégalo aquí",
      "secret_kept": "guardado – déjalo vacío para conservarlo",
      "stored_short": "guardado",
      "stored_title": "Guardado en el Administrador de credenciales de Windows",
      "forget": "Quitar",
      "forgotten": "Token quitado del Administrador de credenciales de Windows",
      "connect": {
        "label": "Conexión",
        "help": "Comprueba la dirección y el token y carga la lista de bibliotecas. Dos peticiones cortas a tu servidor, nada más."
      },
      "test": "Probar conexión",
      "testing": "Probando …",
      "test_ok": "Conectado a {name} (versión {v}).",
      "test_libs": "{n} bibliotecas encontradas.",
      "stored": "Token guardado.",
      "library": {
        "label": "Biblioteca",
        "help": "Qué biblioteca escanear. «Todas las bibliotecas» lo escanea todo (más lento en servidores grandes)."
      },
      "lib_paths": "Carpetas en el servidor: {p}"
    },
    "platform": {
      "enabled": {
        "label": "Usar {p}",
        "help": "Desactivado: sin búsqueda en {p}, sin revisión de fuentes de {p} y sin descargas de {p}. Lo ya descargado permanece en la biblioteca."
      },
      "sleep_requests": {
        "label": "Pausa entre peticiones",
        "help": "Tiempo de espera entre consultas de metadatos a {p} (búsqueda, lista de seguimiento)."
      },
      "sleep_interval": {
        "label": "Pausa de descarga: mínimo",
        "help": "Tras cada descarga de {p} sigue una pausa aleatoria entre el mínimo y el máximo."
      },
      "max_sleep_interval": {
        "label": "Pausa de descarga: máximo",
        "help": "Límite superior de la pausa aleatoria."
      },
      "limit_rate_mb": {
        "label": "Velocidad de descarga",
        "help": "Ancho de banda máximo. 0 = sin límite (no recomendado)."
      },
      "max_downloads_per_run": {
        "label": "Máx. descargas por ejecución",
        "help": "Contador independiente para {p}. El resto sigue en la cola."
      },
      "max_downloads_per_day": {
        "label": "Máx. descargas por día",
        "help": "Contador independiente para {p}, descargas manuales y automáticas en conjunto."
      },
      "max_searches_per_hour": {
        "label": "Máx. búsquedas por hora",
        "help": "Contador independiente para {p}."
      },
      "backoff_initial_hours": {
        "label": "Bloqueo temporal: valor inicial",
        "help": "Tiempo de bloqueo tras avisar {p} de demasiadas peticiones (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Bloqueo temporal: máximo",
        "help": "El tiempo de bloqueo se duplica con cada nuevo bloqueo hasta este valor."
      }
    },
    "reupload": {
      "enabled": {
        "label": "Detectar resubidas",
        "help": "Calcula sin conexión con ffmpeg una huella de audio compacta por set y compara las nuevas descargas con tu biblioteca. Una coincidencia se marca como «Probable resubida de …»; nunca se borra nada automáticamente."
      },
      "fingerprint_after_download": {
        "label": "Huella tras cada descarga",
        "help": "Un archivo a la vez con prioridad baja, después del análisis de sonoridad. Desactivado: solo la comparación de la biblioteca de abajo."
      },
      "precheck": {
        "label": "Comprobar antes de descargar",
        "help": "Antes de una descarga compara también duración (±5 s) y título con la biblioteca en la misma plataforma, sin petición adicional. Las coincidencias van a la bandeja en lugar de la cola y muestran «Probablemente ya descargado»."
      },
      "head_minutes": {
        "label": "Minutos desde el inicio",
        "help": "Cuánto del comienzo entra en la huella. Más = más seguro con sets de intro larga e idéntica, algo más lento."
      },
      "windows": {
        "label": "Ventanas extra",
        "help": "Ventanas de 30 segundos en tiempos fijos: la mitad desde el inicio (5, 10, 15 … min), la mitad antes del final (2, 6, 12 … min), así una copia con intro u outro más larga sigue alineada. Distinguen dos sets distintos que empiezan con el mismo tema. 0 = solo el inicio."
      },
      "min_score": {
        "label": "Umbral de coincidencia",
        "help": "Proporción de hashes de huella coincidentes a partir de la cual un set cuenta como resubida. Más bajo = encuentra más, pero con más falsos positivos."
      },
      "title": "{done} de {total} archivos con huella",
      "marks": "{open} abiertas · {linked} vinculadas · {kept} conservadas",
      "help": "Recorre la biblioteca sin conexión, un archivo a la vez con prioridad baja; sin red, el audio queda intacto. Se puede cancelar en cualquier momento.",
      "button": "Comparar archivos nuevos",
      "button_n": "Comparar {n} nuevos",
      "all": "Comparar todo de nuevo",
      "all_title": "Volver a calcular todas las huellas (p. ej. tras cambiar las ventanas); tus decisiones se mantienen",
      "running": "Comparando … {done} / {total} · {found} encontradas",
      "show": "Mostrar {n} en la biblioteca",
      "no_ffmpeg": "Las huellas necesitan ffmpeg (bin\\ffmpeg.exe, instalado por setup.ps1). Ajustes › Mantenimiento muestra su estado."
    },
    "pace": {
      "desc_gentle": "Predeterminado. Las pausas y límites de abajo se aplican sin cambios.",
      "desc_more": "Hasta 100 resultados por búsqueda, duración/fecha exactas para los que no las tienen, como máximo 1 s entre solicitudes, 10–30 s entre descargas, al menos 60 búsquedas por hora. Sustituye los valores más estrictos de abajo.",
      "desc_unlimited": "Sin pausas entre solicitudes ni descargas, sin límite de búsquedas por hora, sin límite de velocidad, hasta 200 resultados por búsqueda. Los límites de descargas por ejecución y por día se mantienen.",
      "warn": "<b>YouTube puede bloquear con razón tu dirección IP, temporalmente o por más tiempo.</b> Úsalo bajo tu propio riesgo. El bloqueo temporal tras HTTP 429 / control anti-bot sigue activo para no insistir sobre un bloqueo."
    },
    "backup": {
      "label": "Archivo de copia",
      "help": "Un archivo con base de datos, ajustes (sin contraseñas ni tokens), archivo de descargas y metadatos – p. ej. para pasar a un PC nuevo.",
      "create": "Crear copia de seguridad",
      "creating": "Guardando …",
      "restore": "Restaurar …",
      "restoring": "Restaurando …",
      "open": "Carpeta de copias",
      "open_title": "Abrir la carpeta con las copias de seguridad",
      "note": "Antes de restaurar se guarda el estado actual como copia. Los archivos de música no forman parte de la copia.",
      "too_new": "Esta copia proviene de un HCLoader más reciente – actualiza primero."
    },
    "care": {
      "label": "Colección",
      "help": "Importa los mixes que ya tienes o revisa la biblioteca en busca de archivos que faltan y etiquetas dañadas.",
      "import": "Importar colección …",
      "check": "Revisar biblioteca …"
    },
    "diag": {
      "label": "Paquete de diagnóstico",
      "help": "Un ZIP con registros, versiones y ajustes para un informe de error.",
      "create": "Crear paquete de diagnóstico",
      "creating": "Recopilando …",
      "note": "Se eliminan contraseñas, tokens y cookies; tu nombre de usuario en las rutas se reemplaza. Sin música ni base de datos."
    },
    "tempo": {
      "analyse_after_download": {
        "label": "Analizar tras cada descarga",
        "help": "Mide tempo y tonalidad sin conexión con ffmpeg, con baja prioridad. Sin acceso a la red."
      },
      "write_tags": {
        "label": "Escribir etiquetas BPM/tonalidad",
        "help": "TBPM y TKEY en el archivo. «Archivos propios» solo toca archivos que HCLoader descargó, nunca los importados."
      },
      "genre_hint": {
        "label": "Sugerencia de género por BPM",
        "help": "Los mixes sin clasificar reciben una sugerencia (p. ej. 200 BPM → Uptempo). Solo una pista, nunca se aplica automáticamente."
      }
    },
    "tempo_status": {
      "title": "{done} de {total} archivos medidos",
      "counts": "{tagged} etiquetados · {failed} fallidos",
      "help": "Recorre la biblioteca sin conexión, un archivo cada vez con baja prioridad. Se puede cancelar en cualquier momento y continúa donde se quedó.",
      "button": "Medir archivos nuevos",
      "button_n": "Medir {n} nuevos",
      "all": "Medir todo de nuevo",
      "all_title": "Volver a medir cada archivo (p. ej. tras reemplazar archivos fuera de la app)",
      "running": "Midiendo … {done} / {total}",
      "no_numpy_title": "Falta numpy",
      "no_numpy": "La detección de BPM y tonalidad necesita el paquete de Python numpy. Ejecuta setup.ps1 de nuevo o actualiza la app.",
      "no_ffmpeg": "La detección de BPM y tonalidad necesita ffmpeg (bin\\ffmpeg.exe, instalado por setup.ps1). Ajustes › Mantenimiento muestra su estado."
    },
    "setup": {
      "label": "Asistente de configuración",
      "help": "Idioma, herramientas, carpeta de música, ritmo de YouTube, intereses, sugerencias de seguimiento y análisis – paso a paso.",
      "button": "Abrir asistente de configuración"
    },
    "dj_export_open": {
      "label": "Exportar para software DJ",
      "help": "XML de rekordbox, crates de Serato, M3U8 o CSV – solo en archivos que tú eliges.",
      "button": "Abrir exportación DJ"
    },
    "dj_export": {
      "folder": {
        "label": "Carpeta de exportación",
        "help": "Dónde van las exportaciones XML de rekordbox, CSV y M3U8. Vacío = «DJ export» en la carpeta de destino.",
        "ph": "«DJ export» en la carpeta de destino"
      },
      "serato_folder": {
        "label": "Carpeta de crates de Serato",
        "help": "Normalmente Música\\_Serato_\\Subcrates, o _Serato_\\Subcrates en una unidad externa. Vacío = esa carpeta si existe; si no, «Serato» en la carpeta de exportación.",
        "ph": "Música\\_Serato_\\Subcrates"
      },
      "memory_cues": {
        "label": "Memory cues",
        "help": "rekordbox: los inicios de pista de las tracklists se convierten en memory cues."
      },
      "hot_cues": {
        "label": "Hot cues",
        "help": "rekordbox: los ocho primeros inicios de pista también se convierten en hot cues A–H."
      },
      "beat_grid": {
        "label": "Beatgrid",
        "help": "rekordbox: escribir un beatgrid a partir del BPM medido, desde 0:00. Desactivado = lo analiza rekordbox."
      },
      "csv_delimiter": {
        "label": "Separador CSV",
        "help": "Punto y coma para Excel con configuración regional alemana o suiza."
      }
    },
    "recognition": {
      "include_library": {
        "label": "Usar temas de la biblioteca",
        "help": "Los archivos descargados hasta la duración indicada abajo cuentan como temas sueltos y entran en el índice. Los más largos son mixes."
      },
      "tracks_folder": {
        "label": "Carpeta adicional de temas",
        "help": "Una carpeta con tus propios temas sueltos (MP3, FLAC, WAV …), leída sin conexión con subcarpetas. Vacío = ninguna.",
        "ph": "p. ej. D:\\Música\\Temas"
      },
      "max_track_minutes": {
        "label": "Tema suelto más largo",
        "help": "Los archivos hasta esta duración cuentan como temas; los más largos se tratan como mixes y se omiten."
      },
      "pitch_range": {
        "label": "Tolerancia de tempo",
        "help": "Cuánto puede haber acelerado o ralentizado un DJ un tema (pitch ±). Más encuentra más, pero analiza más despacio. 0 = solo tempo original."
      },
      "key_lock": {
        "label": "También con key lock",
        "help": "Busca también temas cuyo tempo se cambió sin cambiar el tono (master tempo / key lock). Algo más lento."
      },
      "service": {
        "label": "Servicio de reconocimiento",
        "help": "Desactivado por defecto. AudD reconoce temas que no están en tu índice; necesita tu propia clave API y puede costar dinero."
      },
      "service_consent": {
        "label": "Permitir enviar fragmentos",
        "help": "Se envían fragmentos cortos de audio de los huecos no reconocidos al servicio externo. Sin este consentimiento no se envía nada."
      },
      "service_max_per_mix": {
        "label": "Consultas por mix",
        "help": "Como máximo tantos fragmentos por mix, primero los huecos más largos."
      },
      "service_max_per_hour": {
        "label": "Consultas por hora",
        "help": "Límite por hora para todos los mixes. Si el servicio rechaza (HTTP 429 o límite alcanzado), se pausa un tiempo, sin reintentos."
      },
      "snippet_seconds": {
        "label": "Duración del fragmento",
        "help": "Duración de cada fragmento enviado. Normalmente bastan 10–12 s."
      }
    },
    "recog_status": {
      "title": "{n} temas propios en el índice",
      "detail": "{size} MB · {folder} de la carpeta · {failed} ilegibles",
      "help": "Se crea sin conexión con ffmpeg, un archivo tras otro con baja prioridad. Los temas nuevos se añaden solos antes de cada análisis.",
      "button": "Actualizar índice",
      "all": "Reconstruir todo",
      "all_title": "Leer de nuevo todos los temas (p. ej. tras reemplazar archivos)",
      "running": "Indexando … {done} / {total}",
      "done": "Índice actualizado: {n} temas añadidos, {failed} ilegibles.",
      "cancelled": "Índice en pausa tras {n} temas; continúa la próxima vez.",
      "no_tools_title": "Reconocimiento no disponible",
      "no_numpy": "El reconocimiento de temas necesita el paquete de Python numpy. Vuelve a ejecutar setup.ps1 o actualiza la app.",
      "no_ffmpeg": "El reconocimiento de temas necesita ffmpeg (bin\\ffmpeg.exe, instalado por setup.ps1). Ajustes › Mantenimiento muestra su estado.",
      "ram": "{ram} MB de memoria al reconocer",
      "ram_high": "El índice necesita unos {ram} MB de memoria mientras se reconoce un mix (se liberan después). Un «Tema suelto más largo» menor o menos temas de carpeta lo reducen.",
      "stale": "La carpeta de temas no está accesible; sus temas siguen en el índice hasta que vuelva."
    },
    "recog_key": {
      "label": "Clave API",
      "help": "Tu propia clave del servicio. Se guarda en el Administrador de credenciales de Windows, nunca en config.yaml ni en el registro.",
      "ph": "Pegar clave API",
      "kept": "Guardada: escribe para reemplazarla",
      "save": "Guardar clave",
      "stored_short": "guardada",
      "stored_title": "Guardada en el Administrador de credenciales de Windows",
      "session_title": "Solo se conserva hasta cerrar la app (no hay Administrador de credenciales)",
      "forget": "Olvidar",
      "usage": "{hour} de {max} consultas esta hora · {month} este mes",
      "backoff": "El servicio rechazó consultas: en pausa hasta {time}.",
      "consent_needed": "No se envía nada hasta que permitas arriba enviar fragmentos.",
      "saved": "Clave API guardada.",
      "forgotten": "Clave API olvidada."
    }
  },
  "opt": {
    "general": {
      "log_level": {
        "DEBUG": "DEBUG",
        "INFO": "INFO",
        "WARNING": "WARNING",
        "ERROR": "ERROR"
      },
      "language": {
        "auto": "Automático (idioma del sistema)"
      }
    },
    "player": {
      "mode": {
        "internal": "Reproductor integrado (recomendado)",
        "external": "Reproductor predeterminado de Windows"
      },
      "resume": {
        "ask": "Preguntar",
        "auto": "Automático",
        "off": "Desactivado"
      }
    },
    "download": {
      "audio_format": {
        "mp3": "MP3",
        "original": "Original (Opus/M4A, sin conversión)"
      },
      "mp3_quality": {
        "320": "320 kbps CBR",
        "v0": "V0 VBR"
      }
    },
    "network": {
      "cookies_from_browser": {
        "none": "No",
        "edge": "Edge",
        "chrome": "Chrome",
        "firefox": "Firefox",
        "brave": "Brave"
      }
    },
    "media_server": {
      "type": {
        "off": "Desactivado",
        "plex": "Plex",
        "jellyfin": "Jellyfin"
      }
    },
    "throttle": {
      "pace": {
        "gentle": "Suave",
        "more": "Más resultados y detalles",
        "unlimited": "Sin consideración"
      }
    },
    "tempo": {
      "write_tags": {
        "off": "Desactivado",
        "own": "Archivos propios",
        "all": "Todos los archivos"
      }
    },
    "dj_export": {
      "csv_delimiter": {
        "comma": "Coma",
        "semicolon": "Punto y coma"
      }
    },
    "recognition": {
      "service": {
        "off": "Desactivado",
        "audd": "AudD"
      }
    }
  },
  "dlg": {
    "block": {
      "title": "Bloquear canal",
      "text": "Ya no se mostrarán vídeos de «{ch}». Se deshace en Ajustes › Filtros y palabras clave.",
      "ok": "Bloquear"
    },
    "ignore_all": {
      "title": "Ignorar resultados",
      "text": {
        "one": "¿Marcar {n} resultado de la bandeja como ignorado? No se descargará y dejará de aparecer en la bandeja.",
        "other": "¿Marcar {n} resultados de la bandeja como ignorados? No se descargarán y dejarán de aparecer en la bandeja."
      },
      "ok": "Ignorar"
    },
    "del_source": {
      "title": "Eliminar fuente",
      "text": "¿Quitar «{name}» de la lista de seguimiento? Los mixes ya descargados se conservan."
    },
    "del_mix": {
      "title": "Eliminar mix",
      "text": "«{title}» se quita de la biblioteca y el archivo se elimina del disco:",
      "ok": "Eliminar archivo",
      "warn": "<b>Esto no se puede deshacer.</b> Se eliminan el archivo de audio y el archivo .cue asociado. El mix se marca como «ignorado» y <b>no se volverá a descargar</b>.",
      "meta": "{dur} · {size}"
    },
    "outside_mix": {
      "title": "Quitar solo la entrada",
      "text": "El archivo de «{title}» está fuera de la carpeta de destino actual y por eso no se eliminará:",
      "ok": "Quitar solo la entrada",
      "warn": "El archivo permanece intacto donde está. La entrada desaparece de la biblioteca, el mix se marca como «ignorado» y <b>no se volverá a descargar</b>."
    },
    "remove_mix": {
      "title": "Quitar entrada",
      "text": "No se encontró el archivo de «{title}» en la ubicación guardada:",
      "ok": "Quitar entrada",
      "warn": "La entrada desaparece de la biblioteca. El mix se marca como «ignorado» y <b>no se volverá a descargar</b>. Si el archivo está en otro sitio, permanece intacto."
    },
    "backoff": {
      "title": "Levantar bloqueo temporal",
      "ok": "Levantar igualmente",
      "text": "El tiempo de bloqueo te protege: {p} ha indicado que llegaron demasiadas peticiones.",
      "warn": "<b>Levántalo solo si estás seguro de que el bloqueo ha terminado.</b> Si la app vuelve a acceder demasiado pronto, {p} podría restringir tu IP durante más tiempo o de forma permanente."
    },
    "reset_all": {
      "title": "Restablecer todo",
      "text": "Todos los ajustes de todas las pestañas se restablecen de inmediato a sus valores predeterminados y se guardan.",
      "ok": "Restablecer"
    },
    "series_delete": {
      "title": "¿Eliminar serie?",
      "text": "Se eliminan «{name}» y sus ediciones.",
      "warn": {
        "one": "{n} mix pierde su asignación.",
        "other": "{n} mixes pierden su asignación."
      }
    },
    "series_hide": {
      "title": "¿Ocultar serie?",
      "text": "«{name}» deja de detectarse. Puedes recuperarla con «Mostrar ocultas»."
    },
    "series_reset": {
      "title": "¿Restablecer las series incluidas?",
      "text": "Todas las series incluidas vuelven a su estado original y las ocultas reaparecen. Tus series propias se conservan.",
      "ok": "Restablecer"
    },
    "reupload_del": {
      "title": "¿Borrar la resubida?",
      "ok": "Borrar archivo",
      "text": "«{title}» es probablemente el mismo mix que «{of}». ¿Borrar este archivo más nuevo?",
      "note": "El original se queda. La entrada pasa a «ignorada» y no se vuelve a descargar."
    },
    "pace": {
      "title": "¿Cambiar a «Sin consideración»?",
      "text": "HCLoader enviará entonces sus solicitudes a YouTube sin ninguna pausa y sin límite por hora.",
      "ok": "Usar bajo mi riesgo"
    },
    "restore": {
      "title": "Restaurar copia de seguridad",
      "text": "Esto reemplaza la biblioteca, los ajustes y el archivo actuales por los de la copia.",
      "file": "Archivo",
      "created": "Creada",
      "version": "HCLoader",
      "library": "Contenido",
      "counts": {
        "one": "{n} set · {sources} fuentes · {playlists} listas",
        "other": "{n} sets · {sources} fuentes · {playlists} listas"
      },
      "migrate": "La copia es más antigua (base de datos versión {from}) y se actualiza a la versión {to}.",
      "stripped": "Las contraseñas no se guardaron en la copia – se conservan las actuales.",
      "warn": "Primero se guarda el estado actual como copia. Después la app se recarga.",
      "ok": "Restaurar"
    }
  },
  "toast": {
    "enqueued": {
      "one": "{n} mix añadido a la cola",
      "other": "{n} mixes añadidos a la cola"
    },
    "enqueued_none": "No se añadió nada: ya está en cola o descargado",
    "enqueued_skipped": "{n} omitidos",
    "queue_cancelled": "Cancelado: {title}",
    "queue_removed": "Quitado: {title}",
    "queue_retry": "De nuevo en cola: {title}",
    "queue_paused": "Cola en pausa",
    "queue_resumed": "Cola reanudada",
    "new_run": "Nueva ejecución iniciada",
    "ignored": "Ignorado: {title}",
    "unignored": "Visible de nuevo: {title}",
    "ignored_n": {
      "one": "{n} resultado ignorado",
      "other": "{n} resultados ignorados"
    },
    "opening": "Abriendo {p} en el navegador …",
    "watch_added": "Añadido a la lista de seguimiento: {ch}",
    "blocked": "Canal bloqueado: {ch}",
    "genre_set": "Género definido: {genre}",
    "done": "Descargado: {title}",
    "failed": "Fallido: {title} – {error}",
    "wl_started": {
      "one": "Revisando lista de seguimiento ({n} fuente, con limitación) …",
      "other": "Revisando lista de seguimiento ({n} fuentes, con limitación) …"
    },
    "wl_started_one": "Revisando «{name}» …",
    "wl_none": "Ninguna fuente activa: nada que revisar",
    "wl_done": {
      "one": "Fuente revisada: nada nuevo",
      "other": "Lista de seguimiento revisada: {n} fuentes, nada nuevo"
    },
    "wl_done_found": {
      "one": "Lista de seguimiento revisada: {n} nuevo resultado",
      "other": "Lista de seguimiento revisada: {n} nuevos resultados"
    },
    "wl_errors": {
      "one": "{n} fuente con errores",
      "other": "{n} fuentes con errores"
    },
    "source_added": "Fuente añadida: {name}",
    "source_saved": "Fuente guardada: {name}",
    "source_deleted": "Fuente eliminada: {name}",
    "retagged": "Re-etiquetado: {title}",
    "retagged_moved": "Re-etiquetado y movido: {title} → {path}",
    "deleted": "Eliminado: {title}",
    "removed": "Entrada quitada: {title}",
    "folder_opening": "Abriendo carpeta …",
    "copied": {
      "one": "{n} línea copiada",
      "other": "{n} líneas copiadas"
    },
    "copy_failed": "No se puede copiar",
    "copy_none": "No hay líneas visibles",
    "settings_saved": "Ajustes guardados",
    "settings_errors": {
      "one": "{n} entrada no es válida",
      "other": "{n} entradas no son válidas"
    },
    "backoff_cleared": "Bloqueo temporal ({p}) levantado manualmente",
    "genre_moved": "Género: {genre} – movido a {path}",
    "genre_retagged": "Género: {genre} – etiquetas actualizadas",
    "genre_entry_only": "Género: {genre} – solo se cambió la entrada, el archivo no está accesible",
    "genre_failed": "No se pudo definir el género: {error}",
    "task_created": "Tarea creada en el Programador de tareas de Windows",
    "task_removed": "Tarea eliminada",
    "updated": "Actualizado a yt-dlp {v}",
    "up_to_date": "Ya está al día (yt-dlp {v})",
    "update_failed": "Falló la actualización",
    "restart_required": "Actualizado: reinicia HCLoader para que la búsqueda y las descargas vuelvan a funcionar",
    "backup_done": "Copia de seguridad creada: {path}",
    "reset_all": "Todos los ajustes restablecidos",
    "festival_entry_only": "«{name}» guardado solo en la entrada: no se puede acceder al archivo",
    "series_saved": "Serie «{name}» guardada",
    "series_deleted": "Serie «{name}» eliminada",
    "series_hidden": "Serie «{name}» ocultada",
    "series_reset": "Series incluidas restauradas",
    "assign_done": "Festivales asignados: {assigned} nuevos, {suggested} sugerencias",
    "assign_cancelled": "Asignación cancelada: {assigned} nuevos, {suggested} sugerencias",
    "analysis_done": "Volumen analizado: {n} archivos ({failed} con error)",
    "analysis_cancelled": "Análisis cancelado tras {n} archivos",
    "fp_done": "Biblioteca comparada: {n} archivos, {found} probables resubidas",
    "fp_cancelled": "Comparación cancelada tras {n} archivos",
    "backup_file_done": "Copia guardada: {path}",
    "restored": "Copia restaurada",
    "restored_reload": "Copia restaurada – recargando …",
    "diag_done": "Paquete de diagnóstico guardado: {path}",
    "tempo_done": "BPM y tonalidad medidos: {n} archivos ({failed} fallidos)",
    "tempo_cancelled": "Medición de BPM cancelada tras {n} archivos"
  },
  "upd": {
    "available": "Versión {v} disponible",
    "available_sub": "Instalada: {cur}",
    "download": "Descargar",
    "notes": "Cambios",
    "later": "Más tarde",
    "close": "Cerrar",
    "cancel": "Cancelar",
    "retry": "Reintentar",
    "downloading": "Descargando la actualización {v}",
    "phase_download": "Descarga",
    "phase_verify": "Verificación",
    "phase_prepare": "Preparación",
    "ready": "Actualización {v} lista",
    "ready_sub": "Para instalarla, HCLoader se cierra un momento y se reinicia.",
    "restart_now": "Reiniciar ahora",
    "on_exit": "Al salir",
    "applying": "Instalando actualización …",
    "applying_sub": "HCLoader se cierra y se reinicia enseguida.",
    "error": "Falló la actualización de la app",
    "blocked": "Actualización automática no posible",
    "notes_title": "Cambios de la versión {v}",
    "notes_empty": "No hay notas de la versión.",
    "notes_link": "Versión en GitHub",
    "notes_all": "Mostrar todos los cambios",
    "notes_less": "Mostrar solo lo destacado",
    "confirm_title": "¿Reiniciar ahora?",
    "confirm_ok": "Reiniciar",
    "confirm_text": "HCLoader se cierra, se instala la actualización y la app se reinicia. Una descarga en curso se cancela y permanece en la cola. La música, los ajustes y la base de datos no cambian.",
    "on_exit_toast": "La actualización se instalará al salir de HCLoader.",
    "later_toast": "La actualización queda lista y se ofrecerá de nuevo en el próximo inicio.",
    "section_label": "Versión de HCLoader",
    "section_help": "Las versiones nuevas vienen de GitHub. Los datos, ajustes y música no se tocan con las actualizaciones; antes de una migración de la base de datos se crea una copia de seguridad automáticamente.",
    "current": "Instalada",
    "latest": "Última",
    "checked": "Última comprobación",
    "check_now": "Comprobar ahora",
    "checking": "Comprobando …",
    "st_idle": "Al día",
    "st_available": "Nueva versión disponible",
    "st_checking": "Comprobando …",
    "st_downloading": "Descargando …",
    "st_ready": "Lista para instalar",
    "st_applying": "Instalando …",
    "st_error": "Error",
    "st_unknown": "Aún sin comprobar",
    "up_to_date": "HCLoader está al día (v{v})",
    "portable": "Versión portátil",
    "installed": "Instalada (setup)",
    "git": "Checkout de Git",
    "from_repo": "de {repo} (no es la fuente oficial)",
    "unverified": "sin suma de comprobación (solo se verificó la integridad del ZIP)",
    "rn_label": "Notas de versión",
    "rn_help": "Qué cambió en cada versión, según las notas incluidas en esta copia (funciona sin conexión).",
    "rn_older": "Anterior",
    "rn_newer": "Más reciente",
    "rn_pos": "{i} de {n}",
    "rn_installed": "instalada",
    "rn_empty": "No se encontraron notas de versión.",
    "rn_version": "Versión",
    "notes_more": "más"
  },
  "err": {
    "generic": "Error desconocido",
    "bridge": "Error en «{name}»: {msg}",
    "boot": "Falló el inicio: {msg}",
    "no_backend": "Sin conexión con el backend"
  },
  "fatal": {
    "title": "Falló la conexión con el backend",
    "text": "La interfaz no recibió respuesta de la parte Python de HCLoader. No se muestra ni se guarda nada que no sea real.",
    "waiting": "Esperando todavía al backend …",
    "reload": "Recargar",
    "diag": "Paquete de diagnóstico",
    "diag_hint": "No es posible sin el backend. Inicia HCLoader con --diagnostics o adjunta los archivos de la carpeta «logs» en %APPDATA%\\HCLoader."
  },
  "fest": {
    "all": "Todas las series",
    "other": "Otros / sin asignar",
    "other_hint": "Sin festival",
    "sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "editions": {
      "one": "{n} edición",
      "other": "{n} ediciones"
    },
    "suggestions": {
      "one": "{n} sugerencia",
      "other": "{n} sugerencias"
    },
    "all_years": "Todos",
    "no_stage": "Sin escenario",
    "kind": {
      "festival": "Festival",
      "radio": "Programa de radio",
      "podcast": "Pódcast"
    },
    "set_type": {
      "live_set": "Set en vivo",
      "closing_ceremony": "Ceremonia de clausura",
      "opening": "Apertura",
      "endshow": "Endshow",
      "full_show": "Show completo",
      "warm_up": "Warm-up",
      "anthem": "Himno",
      "episode": "Episodio"
    },
    "change": "cambiar festival",
    "change_manual": "definido a mano, clic para cambiar",
    "add": "Asignar festival o serie",
    "suggested": "Sugerencia dudosa: {name}",
    "accept": "Aceptar sugerencia",
    "p_title": "Festival / serie",
    "p_search": "Buscar serie …",
    "p_none": "Sin festival",
    "p_no_match": "No se encontró ninguna serie",
    "p_year": "Año",
    "p_variant": "Variante",
    "p_stage": "Escenario",
    "p_type": "Tipo de set",
    "p_apply": "Aplicar",
    "p_auto": "Volver a automático"
  },
  "backfill": {
    "action": "Leer todo (una vez)",
    "action_title": "Leer una vez la lista completa de esta fuente, página a página – los resultados nuevos van a la bandeja de entrada",
    "again_title": "Volver a leer todo – solo se añaden las entradas aún desconocidas",
    "search_title": "No para búsquedas guardadas – una búsqueda devuelve como máximo 100 resultados",
    "why_open": "La lectura ya ha empezado – páusala o cancélala debajo del nombre",
    "st_pending": "En espera",
    "st_running": "Leyendo …",
    "st_paused": "En pausa",
    "progress": "{n} / ~{total}",
    "progress_cap": "{n} / máx. {cap}",
    "added": "+{n} en la bandeja",
    "done_short": "Todo leído {date}",
    "done_title": "Leído por completo: {date} · {n} entradas",
    "note_title": "Última interrupción",
    "pause": "Pausar",
    "resume": "Reanudar",
    "cancel": "Cancelar",
    "keep": "Seguir leyendo",
    "dlg_title": "¿Leer todo de «{name}»?",
    "dlg_text": "Lee una vez la lista completa de esta fuente, página a página – peticiones planas y baratas, a través del limitador; no se descarga nada. Los resultados que pasan tus filtros van a la <b>bandeja de entrada</b>, también en fuentes con descarga automática. Los vídeos que ya conoces nunca se añaden dos veces.",
    "dlg_requests": "peticiones",
    "dlg_time": "duración",
    "dlg_entries": "entradas",
    "dlg_known": "Conocido por la última comprobación: <b>{n}</b> entradas.",
    "dlg_unknown": "El tamaño es desconocido – estimación prudente para el máximo de {cap} entradas.",
    "dlg_capped": "Solo se leen las primeras {cap} entradas (Ajustes › Programación).",
    "dlg_resume": "Continúa tras {n} entradas ya leídas; primero se vuelven a pedir sus páginas.",
    "dlg_headless": "Demasiado grande para una ejecución programada ({n} solicitudes por hora): si se cierra la app antes de terminar, solo continúa en la app.",
    "dlg_pace": "Como máximo {n} peticiones por hora, repartidas de forma uniforme. Un backoff (HTTP 429 / comprobación anti-bot), cerrar la app o un error solo lo interrumpen – continúa automáticamente más tarde. Puedes pausarlo o cancelarlo en cualquier momento.",
    "dlg_ok": "Empezar a leer",
    "dlg_ok_resume": "Seguir leyendo",
    "dlg_cancel_title": "¿Cancelar la lectura?",
    "dlg_cancel_text": "La lectura de «{name}» se detiene y su progreso se descarta. Los resultados ya en la bandeja se quedan.",
    "toast_started": "Leyendo «{name}» por completo – en segundo plano",
    "toast_done": "«{name}» leído por completo – +{n} en la bandeja",
    "toast_paused": "«{name}» en pausa – continúa con «Reanudar»",
    "toast_cancelled": "Lectura de «{name}» cancelada"
  },
  "collector": {
    "nav": "Colector",
    "open_title": "Colector de festivales: reúne todos los sets de una edición con una lista de control",
    "title": "Colector de festivales",
    "sub": "Todos los sets de una edición de un festival – según su horario, con lista de control",
    "back_library": "Volver a la biblioteca",
    "back_list": "Todas las listas",
    "collect": "Reunir esta edición",
    "collect_title": "Lista de todos los sets de {name}: busca los que faltan y descárgalos",
    "open_checklist": "Lista {n} / {total}",
    "sets": "Sets",
    "lists": "Listas de control",
    "card_empty": "Aún sin sets",
    "new_title": "Nueva lista de control",
    "new_text": "Elige un festival y un año. Los sets salen de la playlist del organizador, de un horario pegado o de un archivo incluido.",
    "new_ok": "Abrir lista",
    "f_series": "Festival / serie",
    "f_series_ph": "Elegir …",
    "f_series_other": "Programas de radio y pódcast",
    "err_series": "Elige un festival o una serie.",
    "err_year": "Indica el año de la edición.",
    "empty_title": "Aún no hay listas",
    "empty_text": "Una lista de control muestra cada set de una edición de un festival y lo que ya tienes.",
    "step1": "Elige arriba el festival y el año.",
    "step2": "Importa la playlist del organizador o pega el horario.",
    "step3": "Desmarca lo que no quieras, busca los sets que faltan y descarga.",
    "delete": "Eliminar lista",
    "dlg_delete_title": "¿Eliminar la lista?",
    "dlg_delete_text": "Se elimina la lista de «{name}» con todas sus filas. Una búsqueda en curso se detiene.",
    "dlg_delete_keep": "Los archivos descargados, las entradas de la biblioteca y los resultados guardados se conservan.",
    "toast_deleted": "Lista «{name}» eliminada",
    "in_library": "{n} en la biblioteca",
    "show_library": "Mostrar en la biblioteca ({n})",
    "more": "Más",
    "st": {
      "found": "Encontrado",
      "queued": "En cola",
      "downloaded": "Descargado",
      "missing": "Falta",
      "ignored": "Ignorado"
    },
    "filter_status": "Mostrar solo: {name}",
    "sources": "Fuentes",
    "src_playlist": "Importar playlist del organizador",
    "src_paste": "Pegar horario",
    "files": "Horarios incluidos",
    "src_add": "Añadir fila",
    "all_stages": "Todos los escenarios",
    "all_days": "Todos los días",
    "no_day": "Sin día",
    "search": "Filtrar por DJ …",
    "col_dj": "DJ / set",
    "col_when": "Día / hora",
    "col_status": "Estado",
    "col_match": "Vídeo encontrado",
    "source": {
      "playlist": "Playlist",
      "timetable": "Horario",
      "file": "Archivo de horario",
      "manual": "Añadido a mano"
    },
    "edited": "Editado a mano – estos valores prevalecen sobre importaciones posteriores",
    "check_title": "Reunir este set",
    "all_title": "Seleccionar todo / nada (filas mostradas)",
    "m_none": "Aún no buscado",
    "m_searched": "Nada encontrado ({date})",
    "confirm": "Confirmar",
    "confirm_title": "Resultado dudoso – confirma que es el set correcto",
    "reject_title": "No es este vídeo – no volver a proponerlo para esta fila",
    "reject": "Descartar resultado",
    "candidates": "Otros resultados: {n}",
    "candidates_head": "Usar otro resultado",
    "ignore": "Ignorar este set",
    "unignore": "Dejar de ignorar",
    "delete_row": "Eliminar fila",
    "f_artist": "DJ / artista",
    "f_day": "Día",
    "f_start": "Inicio",
    "f_end": "Fin",
    "add_ok": "Añadir",
    "err_artist": "El DJ / artista es obligatorio.",
    "none_title": "Ninguna fila coincide",
    "none_text": "Ninguna fila encaja con los filtros actuales.",
    "rows_empty_title": "Esta lista está vacía",
    "rows_empty_text": "Empieza por la playlist oficial del organizador – un único listado plano suele cubrir casi todos los sets. O pega el horario como texto.",
    "checked_of": "de {total} marcados",
    "select_all": "Seleccionar todo",
    "select_none": "Nada",
    "shown": "{n} de {total} filas mostradas",
    "to_confirm": "Por confirmar: {n}",
    "to_confirm_title": "Los resultados dudosos esperan tu confirmación – clic para ver solo esos",
    "find": "Buscar sets que faltan ({n})",
    "find_again": "Buscar de nuevo ({n})",
    "find_title": "Busca los sets marcados sin resultado, uno a uno y con pausas – primero muestra una estimación",
    "find_again_title": "Ya se buscaron todos los sets – buscar de nuevo los que no tienen resultado",
    "find_none": "Nada que buscar – cada set marcado tiene un resultado",
    "find_running": "La búsqueda está en curso",
    "queue": "Descargar marcados ({n})",
    "queue_title": "Añadir todos los sets marcados y confirmados a la cola de descargas",
    "queue_none": "Nada que descargar – ningún set marcado con un resultado confirmado y aún sin descargar",
    "job_pending": "En espera",
    "job_running": "Buscando …",
    "job_paused": "En pausa",
    "job_hits": "Encontrados: {n}",
    "job_cancel": "Detener",
    "job_resume": "Reanudar",
    "imp_running": "Leyendo la playlist …",
    "imp_entries": "Entradas: {n}",
    "imp_hint": "listado plano, página a página",
    "imp_busy": "Ya se está leyendo una playlist",
    "imp_added": "nuevos: {n}",
    "imp_merged": "combinados: {n}",
    "imp_matched": "encontrados en la biblioteca: {n}",
    "imp_unchecked": "sin marcar (muy cortos / aftermovie): {n}",
    "imp_invalid": "no válidos: {n}",
    "pl_title": "Importar playlist del organizador",
    "pl_text": "La playlist oficial de livesets del organizador es la fuente más barata: un listado plano, no se descarga nada. Cada entrada pasa a ser una fila confirmada; DJ, escenario y tipo de set salen del título.",
    "pl_url": "Enlace de la playlist",
    "pl_hint": "Playlist de YouTube o set de SoundCloud. Las entradas demasiado cortas, los aftermovies y los tráileres se añaden sin marcar. Las filas de un horario reciben el vídeo que corresponde.",
    "pl_ok": "Importar",
    "pl_err_empty": "Pega el enlace de una playlist.",
    "toast_pl_started": "Leyendo la playlist – sigue en segundo plano",
    "toast_pl_done": "Playlist leída –",
    "toast_pl_cancelled": "Importación de la playlist detenida –",
    "tt_title": "Pegar horario – {name}",
    "tt_text": "Pega el horario como texto o tabla. La vista previa muestra cómo se leyó cada línea: ajusta la interpretación o líneas sueltas hasta que esté bien. No se guarda nada hasta importar.",
    "tt_input": "Horario",
    "tt_preview": "Vista previa",
    "tt_placeholder": "Saturday – RED\n18:00 – 19:00 Headhunterz\n19:00 – 20:00 Sub Zero Project (Live)\n\nBLUE\nRebelion | 21:00–22:00",
    "tt_empty": "Aquí aparecen los sets reconocidos.",
    "tt_nothing": "Aún no se reconoce ningún set.",
    "tt_sum": "Sets: {n}",
    "tt_days": "Días: {n}",
    "tt_stages": "Escenarios: {n}",
    "tt_skipped": "Líneas no entendidas: {n}",
    "tt_ok": "Importar ({n})",
    "tt_edit_hint": "Elige cómo se lee una línea, corrige celdas aquí mismo o ignora una línea. Si cambias el texto pegado, se vuelve a leer.",
    "tt_map": "Interpretación",
    "tt_map_empty": "Pega un horario: aquí aparecen las opciones de lectura.",
    "tt_read_as": "Leer como",
    "tt_mode_text": "Texto",
    "tt_mode_table": "Tabla",
    "tt_sep": "Separador",
    "tt_sep_tab": "Tabulador",
    "tt_sep_semicolon": "Punto y coma ;",
    "tt_sep_comma": "Coma ,",
    "tt_sep_pipe": "Barra vertical |",
    "tt_header": "La primera línea es un encabezado",
    "tt_columns": "Columnas",
    "tt_col": "Columna {n}",
    "tt_col_role": "Significado de la columna {n}",
    "tt_role_artist": "DJ / artista",
    "tt_role_stage": "Escenario",
    "tt_role_day": "Día",
    "tt_role_time": "Hora (inicio–fin)",
    "tt_role_start": "Inicio",
    "tt_role_end": "Fin",
    "tt_role_set_type": "Tipo de set",
    "tt_role_ignore": "Ignorar",
    "tt_stage_from": "Escenario desde",
    "tt_stage_auto": "Automático",
    "tt_stage_headings": "Líneas de encabezado",
    "tt_stage_prefix": "Inicio de línea (RED: …)",
    "tt_stage_none": "Sin escenario",
    "tt_times": "Las horas son",
    "tt_times_auto": "Automático",
    "tt_times_start": "Solo inicio",
    "tt_times_range": "Inicio–fin (fin del siguiente set)",
    "tt_times_none": "Ignoradas",
    "tt_tz": "Desfase horario (horas)",
    "tt_tz_hint": "Se suma a cada hora, p. ej. 1 o -6. 0 deja las horas como se pegaron.",
    "tt_join": "Unir líneas cortadas",
    "tt_timed_only": "Solo las líneas con hora son sets",
    "tt_credits": "Quitar créditos de MC",
    "tt_reset": "Restablecer",
    "tt_remembered": "Interpretación recordada para {name}",
    "tt_h_read": "Leer como",
    "tt_h_line": "Línea pegada",
    "tt_line_role": "Cómo se lee la línea {n}",
    "tt_kind_auto": "Auto: {kind}",
    "tt_kind_reset": "Automático",
    "tt_kind_set": "Set",
    "tt_kind_stage": "Encabezado de escenario",
    "tt_kind_day": "Encabezado de día",
    "tt_kind_ignore": "Ignorar",
    "tt_kind_skip": "No entendida",
    "tt_kind_info": "Parte de un set",
    "tt_kind_header": "Fila de encabezado",
    "tt_kind_joined": "Unida a la línea anterior",
    "tt_label": "Texto del encabezado",
    "tt_show_all": "Mostrar las {n} líneas",
    "tt_show_less": "Mostrar las primeras {n} líneas",
    "tt_dup": "duplicado – se importa una vez",
    "toast_tt": "Horario importado –",
    "files_text": "Horarios mantenidos en el repositorio de HCLoader y distribuidos con las actualizaciones. Al importar uno se crea la lista de su edición.",
    "files_empty_title": "Aún no se incluyen horarios",
    "files_empty": "Solo se distribuyen horarios comprobados – esta versión no trae ninguno. Pega el horario como texto en su lugar.",
    "files_how_title": "Aportar un horario",
    "files_how": "Un archivo JSON por edición con los sets (artista, escenario, día, inicio, fin) y un enlace al horario oficial como fuente. Envíalo como issue o pull request en GitHub; el README junto a los archivos describe el formato.",
    "files_meta": "Sets: {n} · actualizado {date}",
    "files_source": "fuente oficial",
    "files_import": "Importar",
    "files_broken": "Archivo no válido: {error}",
    "files_unknown": "Serie desconocida u oculta aquí",
    "est_title": "Buscar sets que faltan – {name}",
    "est_text": "Busca cada set marcado sin resultado, uno a uno: <b>DJ + festival + año</b> como búsqueda plana a través del limitador. No se descarga nada.",
    "est_requests": "búsquedas",
    "est_left": "libres en esta hora",
    "est_again": "Ya se buscaron todos los sets – ahora se buscan de nuevo los que no tienen resultado.",
    "est_offline": "Recién emparejados gratis con tu biblioteca: {n}.",
    "est_resume": "Continúa la búsqueda interrumpida.",
    "est_wait": "El límite de búsquedas de esta hora está agotado – la primera búsqueda empieza {t}.",
    "est_backoff": "Backoff activo hasta {t} – antes no puede empezar ninguna búsqueda.",
    "est_pace": "Como máximo {n} búsquedas por hora, repartidas de forma uniforme (aprox. una cada {min} min). Los resultados dudosos esperan tu confirmación. Un backoff, cerrar la app o un error solo interrumpen la búsqueda – continúa automáticamente.",
    "est_ok": "Iniciar búsqueda",
    "est_ok_resume": "Continuar búsqueda",
    "toast_find_started": "Buscando los sets que faltan de «{name}» – sigue en segundo plano",
    "toast_find_done": "Búsqueda terminada – encontrados {n} de {total}",
    "toast_find_cancelled": "Búsqueda detenida – «Buscar sets que faltan» la continúa",
    "toast_offline": "Emparejados con tu biblioteca: {n} – no hace falta buscar",
    "toast_confirmed": "«{name}» confirmado",
    "toast_rejected": "Resultado de «{name}» descartado",
    "toast_ignored": "«{name}» ignorado",
    "toast_unignored": "«{name}» se vuelve a reunir",
    "toast_row_added": "«{name}» añadido",
    "toast_row_added_hit": "«{name}» añadido – encontrado en la biblioteca",
    "toast_row_saved": "«{name}» guardado",
    "toast_row_retag": "«{name}» guardado – el archivo se vuelve a etiquetar",
    "toast_row_deleted": "Fila «{name}» eliminada",
    "q_none": "No se añadió nada a la cola",
    "q_unconfirmed": "sin confirmar: {n}",
    "q_missing": "sin resultado: {n}",
    "q_other": "no descargables: {n}",
    "q_retag": "reetiquetados: {n}",
    "export": "Playlist",
    "export_title": "Exportar los sets descargados de esta checklist como playlist M3U8"
  },
  "tracks": {
    "nav": "Temas",
    "open_title": "¿Qué sets tocan un tema? Buscar en las tracklists de la biblioteca",
    "title": "Temas",
    "sub": "¿Qué sets tocan este tema?",
    "back": "Volver a la biblioteca",
    "search": "Artista o título, p. ej. Dragonborn",
    "n_tracks": {
      "one": "{n} tema",
      "other": "{n} temas"
    },
    "n_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "status": "{tracks} en {sets}",
    "status_last": "Leído:",
    "scan": "Leer tracklists",
    "scan_title": "Leer las tracklists de todos los sets (sin conexión: capítulos, descripciones, archivos CUE)",
    "rescan": "Releer todo",
    "rescan_title": "Volver a leer las listas de temas de todos los sets",
    "scan_new": "Leer nuevos",
    "scan_new_title": "Leer solo los sets nuevos o cambiados desde la última pasada",
    "running": "Leyendo tracklists … {done} / {total}",
    "engine_like": "Búsqueda simple: este SQLite no tiene índice de texto completo",
    "top_title": "Temas más tocados",
    "top_sub": "en más sets",
    "top_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "top_find": "Mostrar los sets con este tema",
    "top_empty": "Ningún tema aparece todavía en más de un set.",
    "results": {
      "one": "{n} set con «{q}»",
      "other": "{n} sets con «{q}»"
    },
    "truncated": "los primeros {n}: afina la búsqueda",
    "more_hits": {
      "one": "+ {n} resultado más",
      "other": "+ {n} resultados más"
    },
    "no_results_title": "Ningún set toca «{q}»",
    "no_results_text": "Prueba con parte del artista o del título. Solo se encuentran sets con tracklist (capítulos, descripción, archivo CUE).",
    "empty_title": "Aún no hay tracklists",
    "empty_text": "HCLoader lee las tracklists de los capítulos, descripciones y archivos CUE de tus sets, sin conexión y sin preguntar a YouTube.",
    "empty_none_title": "Ninguno de tus sets tiene tracklist",
    "empty_none_text": "Las tracklists salen de capítulos, descripciones con marcas de tiempo y archivos CUE. Los sets sin ellas no se pueden buscar.",
    "library_empty": "Descarga primero algunos sets: sus tracklists aparecerán aquí.",
    "jump": "Reproducir desde {time}",
    "jump_external": "Abierto en el reproductor predeterminado: salta allí a {time}",
    "no_time": "Sin marca de tiempo en la tracklist",
    "tracklist": "Tracklist",
    "tracklist_title": "Mostrar la tracklist completa de este set",
    "panel_source": "Fuente: {source}",
    "source_chapters": "capítulos",
    "source_description": "descripción",
    "source_id3": "capítulos ID3",
    "source_cue": "archivo CUE",
    "source_none": "ninguna",
    "panel_empty": "Este set no tiene tracklist",
    "panel_empty_hint": "No se encontraron capítulos, ni descripción con tracklist, ni archivo CUE.",
    "close": "Cerrar",
    "id_track": "Tema inédito o no identificado (ID)",
    "play_set": "Reproducir el set desde el principio",
    "toast_done": "Tracklists leídas: {sets}, {tracks}",
    "toast_cancelled": "Lectura de tracklists cancelada",
    "source_recognised": "reconocida"
  },
  "pl": {
    "title": "Exportar playlist",
    "export": "Exportar",
    "overwrite": "Sobrescribir",
    "exists": "Ya existe una playlist con este nombre en la carpeta. «Sobrescribir» la reemplaza.",
    "nothing": "Nada que exportar: aquí no hay sets descargados.",
    "missing": "Faltan {n} archivos: se omiten",
    "name": "Nombre de archivo",
    "folder": "Carpeta",
    "browse": "Examinar …",
    "paths": "Rutas en la playlist",
    "relative": "Relativas",
    "absolute": "Absolutas",
    "relative_help": "Relativas a la playlist: sigue funcionando si mueves toda la carpeta de música. Los archivos en otra unidad se escriben con su ruta completa.",
    "absolute_help": "Rutas completas: la playlist puede estar en cualquier sitio, pero deja de funcionar si mueves la música.",
    "sync": "Mantener al día tras las descargas",
    "sync_help": "Se reescribe automáticamente tras cada descarga.",
    "sync_off": "Anotado: se aplica cuando «Actualizar playlists guardadas tras las descargas» está activado (Ajustes › Almacenamiento).",
    "done": "Playlist guardada ({sets}): {path}",
    "skipped": "{n} faltantes omitidos",
    "fallback": "{n} en otra unidad con ruta completa",
    "synced": "Playlists actualizadas: {n}",
    "sync_failed": "Playlists no actualizadas: {n} (ver registro)"
  },
  "djs": {
    "nav": "DJs",
    "open_title": "Páginas de DJ: todos los artistas de tu biblioteca, con alias y sets b2b",
    "title": "DJs",
    "sub": "Artistas de tu biblioteca",
    "back_library": "Volver a la biblioteca",
    "back": "Todos los DJs",
    "add": "Añadir DJ / proyecto",
    "search": "Buscar DJs o alias",
    "sort": "Ordenar",
    "sort_sets": "Sets",
    "sort_recent": "Recientes",
    "sort_name": "Nombre",
    "hidden_chip": "Ocultos: {n}",
    "n_festivals": "Festivales: {n}",
    "n_b2b": "b2b: {n}",
    "aka": "alias {names}",
    "unhide": "Mostrar de nuevo en la lista",
    "none_title": "No se encontró ningún DJ",
    "none_text": "Prueba con otro nombre o alias.",
    "empty_title": "Aún no hay DJs",
    "empty_text": "Los DJs se reconocen sin conexión a partir de los títulos de tus sets, de las checklists de festivales y de los canales de artistas.",
    "b2b_title": "Tocado juntos (b2b): el set cuenta para cada artista",
    "b2b_with": "b2b con {names}",
    "aliases": "Alias",
    "no_aliases": "Sin alias",
    "split_title": "Separar «{alias}»: contarlo como DJ propio",
    "play_all": "Reproducir todo",
    "export": "Exportar M3U",
    "export_title": "Exportar playlist: {name}",
    "watch": "Añadir a la lista de seguimiento",
    "discover": "Buscar en Descubrir",
    "stat_sets": "Sets",
    "stat_hours": "Horas",
    "stat_festivals": "Festivales",
    "stat_years": "Años",
    "stat_b2b": "b2b",
    "other_sets": "Otros sets · {year}",
    "tracks": "Lo más pinchado en sus sets",
    "track_sets": "{n}×",
    "tracks_none": "Aún no hay tracklists para estos sets: Biblioteca › Temas las lee sin conexión.",
    "play_all_external": "«Reproducir todo» necesita el reproductor integrado (Ajustes › Reproducción).",
    "watch_exists": "Ya está en la lista de seguimiento: {name}",
    "watch_title": "Seguir a {name}",
    "watch_ok": "Añadir a la lista de seguimiento",
    "watch_channel": "Los nuevos sets del canal propio de {name} llegarán a tu bandeja:",
    "watch_search": "No se conoce un canal propio: la lista de seguimiento buscará regularmente en YouTube:",
    "watch_note": "No se descarga nada automáticamente. Puedes cambiar o quitar la fuente en la lista de seguimiento cuando quieras.",
    "watch_added": "Añadido a la lista de seguimiento: {name}",
    "split_q_title": "Separar alias",
    "split_q": "¿Contar los sets acreditados como «{alias}» como un DJ aparte en lugar de {name}?",
    "split_ok": "Separar",
    "split_done": "«{alias}» vuelve a ser un DJ propio",
    "edit": "Editar nombre y alias",
    "edit_title": "Editar {name}",
    "add_title": "Añadir DJ o proyecto",
    "f_name": "Nombre",
    "f_aliases": "Alias",
    "f_aliases_help": "Otras grafías y nombres cortos (p. ej. «HH»). Los sets acreditados con un alias cuentan para este DJ.",
    "f_act_help": "Opcional. Un dúo con «&» en el nombre (p. ej. «D-Block & S-te-Fan») cuenta entonces como un solo proyecto y no como b2b.",
    "f_alias_add": "+ alias",
    "f_channel": "Canal propio (opcional)",
    "f_channel_help": "URL del canal de YouTube o SoundCloud: la usa «Añadir a la lista de seguimiento».",
    "saved": "Guardado",
    "merge": "Fusionar con otro DJ …",
    "merge_title": "Fusionar {name}",
    "merge_text": "Todos los sets y grafías de {name} contarán para el DJ que elijas. Puedes separarlo más tarde.",
    "merge_into": "Fusionar con",
    "merge_ok": "Fusionar",
    "merge_none": "No hay otro DJ con el que fusionar.",
    "merged": "{name} fusionado",
    "hide": "No es un DJ: ocultar",
    "hidden_done": "Oculto de la lista de DJs",
    "unhidden_done": "De nuevo en la lista de DJs",
    "sub_n": {
      "one": "{n} DJ",
      "other": "{n} DJs"
    }
  },
  "stats": {
    "title": "Estadísticas",
    "sub": "Tu biblioteca en cifras – sin conexión, desde la base de datos",
    "range": "Periodo",
    "p_all": "Todo",
    "p_12m": "12 meses",
    "p_30d": "30 días",
    "p_year": "Este año",
    "p_custom": "Personalizado",
    "from": "Desde",
    "to": "Hasta",
    "n_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "sets_word": {
      "one": "set",
      "other": "sets"
    },
    "k_sets": "Sets",
    "k_hours": "Duración total",
    "k_size": "En disco",
    "k_avg": "Set medio",
    "of_library": "de {n} en la biblioteca",
    "since": "desde {d}",
    "days_nonstop": "{n} días sin parar",
    "last_dl": "última descarga {d}",
    "avg_size": "{s} por set",
    "sizes_missing": {
      "one": "{n} archivo aún sin medir",
      "other": "{n} archivos aún sin medir"
    },
    "measuring": "Midiendo tamaños de archivo … {done} / {total}",
    "h_months": "Descargas por mes",
    "h_years_dl": "Descargas por año",
    "best_month": "Mejor: {m} ({n})",
    "h_genres": "Por género",
    "h_sources": "Fuentes",
    "h_festivals": "Festivales principales",
    "editions": {
      "one": "{n} edición",
      "other": "{n} ediciones"
    },
    "festivals_other": "+ {n} sets de {f} festivales más",
    "no_festivals": "Ningún set de festival en este periodo – Ajustes › Festivales y series los asigna.",
    "h_djs": "DJs principales",
    "open_dj": "Abrir la página de DJ de {name}",
    "no_djs": "No se reconocieron DJs en este periodo.",
    "h_years": "Por año del set",
    "year_unknown": "{n} sin año conocido",
    "h_tracks": "Temas más pinchados",
    "no_tracks": "Aún ningún tema aparece en dos sets – las tracklists vienen de capítulos y descripciones (Biblioteca › Temas).",
    "h_watchlist": "Actividad de la watchlist",
    "w_checks": "Comprobaciones",
    "w_scheduled": "de ellas programadas",
    "w_found": "Encontrados",
    "w_inbox": "En la bandeja",
    "w_library": "En la biblioteca",
    "w_source": "Fuente",
    "w_found_n": "{n} encontrados",
    "w_checks_n": "{n} comprobaciones",
    "w_last": "última comprobación {t}",
    "w_none_range": "Ninguna fuente encontró nada en este periodo.",
    "w_no_sources": "Aún no hay fuentes en la watchlist.",
    "none": "Nada en este periodo.",
    "range_empty": "No se descargó nada en este periodo – elige uno más largo.",
    "error": "Estadísticas no disponibles",
    "empty_title": "Aún no hay sets",
    "empty_text": "En cuanto haya sets en tu biblioteca, verás aquí lo que coleccionas – géneros, festivales, DJs, horas.",
    "empty_go": "Descubrir sets"
  },
  "reupload": {
    "tag": "¿Resubida?",
    "tag_title": "Probablemente una resubida de «{title}» ({p}, {score} % de coincidencia); haz clic para decidir",
    "linked": "Mismo mix",
    "linked_title": "Vinculado como el mismo mix que «{title}» ({p})",
    "chip": "Resubidas ({n})",
    "chip_title": "Mostrar solo sets marcados como probable resubida",
    "menu_head": "Probable resubida de «{title}» · {score} %",
    "menu_head_linked": "Mismo mix que «{title}»",
    "keep": "Conservar ambos",
    "link": "Vincular como el mismo mix",
    "undo": "Deshacer decisión",
    "show_original": "Mostrar el original",
    "delete_new": "Borrar este archivo más nuevo",
    "toast_keep": "Ambos conservados: la marca desapareció",
    "toast_link": "Vinculado como el mismo mix",
    "toast_open": "Decisión deshecha",
    "toast_found": "Probable resubida: «{title}» coincide con «{of}»; mira la biblioteca",
    "dl_notice": "Descargas recientes que probablemente son resubidas de sets que ya tienes ({n}):",
    "review": "Revisar en la biblioteca",
    "adopt": "Falta el original – conservar esta copia",
    "toast_adopt": "Esta copia sustituye ahora al original que falta",
    "original_missing_head": "Falta el archivo original – esta copia es la última y no se puede borrar aquí",
    "original_unknown_head": "Carpeta de destino no accesible – no se puede comprobar el original"
  },
  "catchup": {
    "cancel": "Detener la puesta al día en segundo plano",
    "tip": "Los elementos antiguos de la biblioteca se procesan sin conexión en segundo plano. Si lo detienes, continúa en el próximo inicio.",
    "step": {
      "festivals": "Asignando festivales",
      "tracklists": "Leyendo tracklists",
      "analysis": "Analizando volumen",
      "fingerprints": "Huellas",
      "tempo": "Midiendo BPM y tonalidad"
    }
  },
  "care": {
    "nav": "Importar y revisar",
    "open_title": "Importar una colección existente, revisar y reparar la biblioteca",
    "title": "Importar y revisar",
    "sub": "Sin conexión – tus archivos se quedan donde están",
    "back": "Volver a la biblioteca",
    "tab_import": "Importar",
    "tab_check": "Revisar biblioteca",
    "import_h": "Importar una colección existente",
    "import_lead": "HCLoader lee una carpeta con los mixes que ya tienes, los asocia a tu biblioteca y los recuerda para no descargarlos nunca otra vez.",
    "folder": "Carpeta",
    "folder_ph": "p. ej. D:\\Música\\Mixes antiguos",
    "opt_fp": "Comparar por audio los archivos sin id",
    "opt_fp_help": "Encuentra el mismo set con otro nombre. Más lento: unos segundos por archivo.",
    "opt_fp_off": "Requiere ffmpeg – no disponible, los archivos se comparan solo por etiquetas y nombres.",
    "opt_move": "Mover los archivos a la carpeta de música",
    "opt_move_help": "Desactivado: los archivos se quedan donde están y solo se vinculan. Activado: se mueven y renombran como las descargas.",
    "scan": "Leer carpeta",
    "safe_note": "Nada pasa por la red. Los archivos no se modifican.",
    "resume_text": "La lectura de {path} se pausó tras {n} de {total} archivos.",
    "resume": "Continuar",
    "discard": "Descartar",
    "pause": "Pausar",
    "listing": "Buscando archivos de audio …",
    "scanning": "Leyendo {done} de {total} archivos …",
    "scan_hint": "Puedes pausar en cualquier momento – la lectura continúa donde se detuvo.",
    "paused": "Lectura en pausa – continúa la próxima vez",
    "last": "Última importación {when}: {added} añadidos, {relinked} revinculados",
    "preview_h": "Vista previa",
    "filter": "Mostrar",
    "search": "Filtrar archivos …",
    "select_all": "Seleccionar todos los visibles",
    "select_none": "No seleccionar ninguno",
    "truncated": "Se muestran los primeros {n} de {total} archivos.",
    "col_include": "Añadir",
    "col_file": "Archivo",
    "col_cat": "Resultado",
    "col_why": "Motivo",
    "col_dur": "Duración",
    "col_size": "Tamaño",
    "include": "Añadir {name}",
    "cat": {
      "all": "Todos",
      "new": "Nuevo",
      "match": "Coincide con la biblioteca",
      "duplicate": "Duplicado",
      "unknown": "Desconocido"
    },
    "conf": {
      "strong": "seguro",
      "medium": "probable"
    },
    "via": {
      "tag": "Encontrado por el id en las etiquetas",
      "filename": "Encontrado por el id en el nombre del archivo",
      "url": "Encontrado por el enlace en el comentario",
      "title": "Encontrado por título, artista y duración",
      "fingerprint": "Encontrado por la huella de audio",
      "none": "Sin coincidencia",
      "local": "Archivo local (sin plataforma)",
      "filename_weak": "Solo un posible id en el nombre del archivo (sin confirmar)"
    },
    "reason": {
      "new": "Aún no está en la biblioteca – se añadirá",
      "in_queue": "Esperando en la cola de descargas – se añadirá en su lugar",
      "was_removed": "Eliminaste este set antes – ¿añadirlo de nuevo?",
      "downloading": "Se está descargando ahora mismo",
      "same_file": "Ya está en la biblioteca: {title}",
      "in_library": "Ya está en la biblioteca con su archivo: {title}",
      "file_missing": "Falta el archivo de la biblioteca – vincular este: {title}",
      "same_id_in_folder": "Mismo set que {path}",
      "same_audio_in_folder": "Mismo audio que {path}",
      "no_id": "Sin id ni coincidencia – no se puede añadir",
      "unreadable": "No es un archivo de audio legible",
      "local": "Sin id de plataforma – se añade como archivo local",
      "local_match": "Mismo audio que el archivo local {title} – se añade y se vincula con él",
      "weak_id": "El nombre parece un id de YouTube, pero nada lo confirma – márcalo para añadirlo de todos modos (sin línea de archivo)"
    },
    "empty_h": "Nada por aquí",
    "empty_filter": "Ningún archivo coincide con este filtro.",
    "empty_text": "No se encontraron archivos de audio en esta carpeta.",
    "chosen": {
      "one": "{n} archivo elegido",
      "other": "{n} archivos elegidos"
    },
    "commit": {
      "one": "Añadir {n} archivo",
      "other": "Añadir {n} archivos"
    },
    "commit_title": "Añadir a la biblioteca",
    "commit_text": {
      "one": "{n} archivo se añade a la biblioteca y al archivo de descargas. El archivo no se modifica.",
      "other": "{n} archivos se añaden a la biblioteca y al archivo de descargas. Los archivos no se modifican."
    },
    "commit_text_move": {
      "one": "{n} archivo se añade a la biblioteca y se mueve a la carpeta de música.",
      "other": "{n} archivos se añaden a la biblioteca y se mueven a la carpeta de música."
    },
    "committing": "Añadiendo {done} de {total} …",
    "committed": {
      "one": "{n} set está ahora en la biblioteca ({failed} fallidos)",
      "other": "{n} sets están ahora en la biblioteca ({failed} fallidos)"
    },
    "more": "Mostrar {n} más",
    "check_h": "Revisar la biblioteca",
    "check_lead": "Busca archivos que faltan, archivos de la carpeta de música que no están en la biblioteca, etiquetas dañadas y huecos en el archivo de descargas.",
    "opt_tags": "Revisar también las etiquetas (lee cada archivo)",
    "check": "Revisar biblioteca",
    "check_again": "Revisar de nuevo",
    "check_safe": "Sin conexión. Nunca se elimina ningún archivo.",
    "checked": "Revisado {when}",
    "check_files": "Recorriendo la carpeta de música …",
    "check_progress": "Revisando {done} de {total} entradas …",
    "repairing": "Reparando {done} de {total} …",
    "found": {
      "one": "{n} cosa por revisar",
      "other": "{n} cosas por revisar"
    },
    "all_good": "Todo está en orden.",
    "root_down": "La carpeta de música {path} no está accesible – sus archivos no se revisaron.",
    "fix_safe": {
      "one": "Reparar {n} segura",
      "other": "Reparar las {n} seguras"
    },
    "fix_safe_title": "Reparar las seguras",
    "fix_safe_text": {
      "one": "Se ejecuta {n} reparación: vincular un archivo encontrado, reetiquetar o añadir una línea al archivo. No se elimina nada.",
      "other": "Se ejecutan {n} reparaciones: vincular archivos encontrados, reetiquetar y añadir líneas al archivo. No se elimina nada."
    },
    "repaired": {
      "one": "{n} problema reparado ({failed} fallidos)",
      "other": "{n} problemas reparados ({failed} fallidos)"
    },
    "import_all": {
      "one": "Importar {n} archivo …",
      "other": "Importar {n} archivos …"
    },
    "capped": "Se muestran {n} de {total}.",
    "found_at": "Encontrado en {path}",
    "archive_status": "En el archivo, pero la entrada está «{status}» – se omitiría como ya descargada",
    "archive_no_row": "En el archivo, pero no en la base de datos",
    "kind": {
      "missing": "Archivos que faltan",
      "orphans": "Archivos fuera de la biblioteca",
      "tags": "Problemas de etiquetas",
      "archive_only": "Líneas de archivo sin entrada",
      "archive_missing": "Entradas sin línea de archivo"
    },
    "kind_help": {
      "missing": "La entrada apunta a un archivo que ya no existe",
      "orphans": "Audio en la carpeta de música que ninguna entrada conoce",
      "tags": "Etiquetas ilegibles o sin título/id",
      "archive_only": "Estos nunca se descargarían",
      "archive_missing": "Estos podrían descargarse otra vez"
    },
    "problem": {
      "unreadable": "ilegible",
      "no_tags": "sin etiquetas",
      "no_title": "sin título",
      "no_id": "falta la etiqueta id",
      "wrong_id": "otro id en las etiquetas"
    },
    "act": {
      "relink": "Vincular archivo encontrado",
      "forget": "Quitar entrada",
      "retag": "Reetiquetar",
      "archive_add": "Añadir línea de archivo",
      "archive_remove": "Quitar línea de archivo",
      "import": "Importar …"
    },
    "confirm": {
      "forget_title": "¿Quitar la entrada?",
      "forget": "La entrada sale de la biblioteca (no se elimina ningún archivo). Sigue en el archivo, así que no se vuelve a descargar.",
      "archive_remove_title": "¿Quitar la línea de archivo?",
      "archive_remove": "Sin la línea, el set puede descargarse otra vez.",
      "retag_title": "¿Reetiquetar un archivo de otro origen?",
      "retag_intro": "«{title}» no tiene etiqueta de id de HCLoader, así que probablemente no viene de HCLoader. Reetiquetar cambia este archivo:",
      "retag_tags": "Título, artista, artista del álbum, álbum, género, fecha, enlace e id se sobrescriben con los valores de la biblioteca",
      "retag_cover": "Se reemplazan la portada incrustada, las marcas de capítulo y el archivo .cue",
      "retag_move": "El archivo se renombra y se mueve al lugar que indica tu plantilla de carpetas",
      "retag_keep": "Las demás etiquetas (BPM, tonalidad, valoración, ReplayGain, letras) se mantienen. No se borra nada.",
      "retag_ok": "Reetiquetar este archivo"
    },
    "foreign": "no viene de HCLoader – reetiquetar uno por uno",
    "fix_safe_rename": "Solo se reetiquetan archivos con etiqueta de id de HCLoader; pueden renombrarse o moverse según tu plantilla de carpetas."
  },
  "smart": {
    "title": "Listas inteligentes",
    "sub": "Reglas en lugar de listas – se actualizan solas",
    "sub_n": {
      "one": "{n} lista inteligente",
      "other": "{n} listas inteligentes"
    },
    "new": "Nueva lista inteligente",
    "nav": "Listas",
    "open_title": "Listas inteligentes y sincronización con móvil o unidad USB",
    "empty_title": "Aún no hay listas inteligentes",
    "empty_text": "Combina género, BPM, tonalidad, DJ, festival o estado de escucha – la lista se mantiene al día sola.",
    "no_rules": "Todos los mixes",
    "no_rules_help": "Sin reglas, la lista contiene toda la biblioteca.",
    "or": "o",
    "max_n": "máx. {n}",
    "sort": {
      "newest": "Más recientes primero",
      "oldest": "Más antiguos primero",
      "title": "Título",
      "bpm": "BPM ascendente",
      "bpm_desc": "BPM descendente",
      "duration": "Más largos primero",
      "played": "Escuchados recientemente",
      "upload": "Fecha de subida"
    },
    "field": {
      "genre": "Género",
      "series": "Festival/serie",
      "dj": "DJ",
      "year": "Año",
      "uploaded": "Subido",
      "duration": "Duración",
      "bpm": "BPM",
      "key": "Tonalidad",
      "platform": "Plataforma",
      "played": "Escuchado",
      "added": "Añadido",
      "title": "Título"
    },
    "op": {
      "in": "es",
      "not_in": "no es",
      "between": "entre",
      "within": "en los últimos",
      "not_within": "no en los últimos",
      "is": "sí",
      "is_not": "no",
      "contains": "contiene",
      "not_contains": "no contiene",
      "compatible": "encaja armónicamente con"
    },
    "days": {
      "one": "{n} día",
      "other": "{n} días"
    },
    "days_label": "Número de días",
    "days_unit": "días",
    "from": "de",
    "to": "a",
    "dj_hint": "Nombres de DJ, separados por comas",
    "field_label": "Campo",
    "op_label": "Condición",
    "remove_rule": "Quitar regla",
    "name": "Nombre",
    "match": "Los mixes deben cumplir",
    "match_all": "todas las reglas",
    "match_any": "una regla",
    "add_rule": "Añadir regla",
    "sort_label": "Orden",
    "max": "Límite",
    "max_none": "sin límite",
    "edit_title": "Editar «{name}»",
    "new_title": "Nueva lista inteligente",
    "saved": "«{name}» guardada",
    "delete": "Eliminar lista inteligente",
    "delete_title": "¿Eliminar la lista inteligente?",
    "delete_text": "Se elimina «{name}». Los mixes permanecen en la biblioteca.",
    "deleted": "«{name}» eliminada",
    "export_title": "Exportar «{name}» como M3U"
  },
  "sync": {
    "title": "Sincronizar con móvil o unidad USB",
    "button": "Sincronizar",
    "button_long": "Sincronizar con dispositivo",
    "from_library_title": "Copiar la vista actual (o listas) a un móvil o unidad USB",
    "src_view": "Vista actual de la biblioteca",
    "n_files": {
      "one": "{n} archivo",
      "other": "{n} archivos"
    },
    "group_preset": "Desde la biblioteca",
    "group_smart": "Listas inteligentes",
    "group_saved": "Listas",
    "group_genre": "Géneros",
    "target": "Carpeta o unidad de destino",
    "target_hint": "p. ej. E:\\Musica",
    "sources": "Qué copiar",
    "limit": "Límite de tamaño",
    "limit_none": "sin límite",
    "strategy": "Si no cabe todo, preferir",
    "strategy_newest": "Más recientes",
    "strategy_newest_title": "Primero los mixes descargados más recientemente",
    "strategy_random": "Aleatorio",
    "strategy_random_title": "Una selección aleatoria que se mantiene mientras las fuentes no cambien",
    "strategy_played": "Escuchados recientemente",
    "strategy_played_title": "Primero los mixes escuchados más recientemente (HCLoader no tiene valoraciones)",
    "remove": "Quitar archivos deseleccionados",
    "remove_help": "Solo archivos que HCLoader copió allí (lista en el destino). Tus demás archivos no se tocan. Pregunta antes.",
    "m3u": "Escribir lista M3U",
    "m3u_help": "Una lista con rutas relativas junto a los archivos en el destino.",
    "will_copy": "Por copiar",
    "already": "Ya presentes",
    "will_delete": "Por quitar",
    "left_out": "Omitidos (límite)",
    "free": "{size} libres",
    "limit_is": "límite {size}",
    "too_large": "{n} archivos superan 4 GB y no caben en FAT32.",
    "kept": "Se conservan {n} archivos modificados en el destino.",
    "need_target": "Elige una carpeta o unidad de destino.",
    "need_source": "Elige al menos una lista o un género.",
    "close": "Cerrar",
    "start": "Sincronizar",
    "start_delete": "Sincronizar y quitar {n}",
    "confirm_delete": "Se quitarán del destino {n} archivos ({size}) que HCLoader copió antes. Haz clic otra vez para confirmar.",
    "nothing": "Todo está ya al día.",
    "running": "{done} / {total} copiados · {size} de {all}",
    "stop": "Cancelar",
    "done_errors": "Sincronización terminada con {failed} errores – ver el registro.",
    "toast_done": "Sincronización lista: {copied} copiados, {skipped} ya presentes, {deleted} quitados",
    "toast_cancelled": "Sincronización cancelada: {copied} copiados, {skipped} ya presentes, {deleted} quitados",
    "space_note": "El espacio liberado al quitar archivos no se cuenta – sincroniza de nuevo después para llenarlo.",
    "checking": "Comprobando el destino …"
  },
  "dj": {
    "title": "Exportar para software DJ",
    "button": "Exportación DJ",
    "button_title": "Exportar para rekordbox o Serato, como M3U8 o CSV",
    "library": "Toda la biblioteca",
    "format": "Formato",
    "fmt_rekordbox": "rekordbox",
    "fmt_serato": "Serato",
    "fmt_m3u8": "M3U8",
    "fmt_csv": "CSV",
    "fmt_rekordbox_help": "Un archivo XML con todas las pistas y playlists, BPM, tonalidad y puntos cue de las tracklists. Lo importas en rekordbox – tu biblioteca de rekordbox no se toca.",
    "fmt_serato_help": "Un crate por playlist bajo «HCLoader». Elige la carpeta Subcrates dentro de _Serato_ – la base de datos de Serato nunca se modifica.",
    "fmt_m3u8_help": "Un archivo de playlist por fuente – funciona con casi cualquier reproductor y software DJ.",
    "fmt_csv_help": "Una tabla con todas las pistas, BPM, tonalidad y rutas – para hojas de cálculo.",
    "sources": "Qué exportar",
    "group_preset": "Selección actual",
    "group_library": "Biblioteca",
    "group_smart": "Playlists inteligentes",
    "group_saved": "Playlists guardadas",
    "group_genre": "Géneros",
    "group_festival": "Festivales y series",
    "folder": "Carpeta",
    "file_name": "Nombre de archivo",
    "name_ph": "Nombre predeterminado",
    "memory_cues": "Memory cues de las tracklists",
    "memory_cues_help": "Cada inicio de pista con hora se convierte en un memory cue.",
    "hot_cues": "Los ocho primeros también como hot cues A–H",
    "beat_grid": "Beatgrid a partir del BPM",
    "beat_grid_help": "Empieza en 0:00 – solo útil para sets con tempo constante. Desactivado: rekordbox analiza la cuadrícula por sí mismo.",
    "delimiter": "Separador",
    "delim_comma": "Coma",
    "delim_semicolon": "Punto y coma (Excel)",
    "serato_note": "Serato guarda los crates por unidad: los sets en otra unidad que esta carpeta se omiten. Reinicia Serato para ver los nuevos crates.",
    "need_source": "Elige al menos una fuente.",
    "checking": "Comprobando …",
    "sum_tracks": {
      "one": "{n} pista",
      "other": "{n} pistas"
    },
    "sum_playlists": {
      "one": "{n} playlist",
      "other": "{n} playlists"
    },
    "sum_cues": "con puntos cue: {n}",
    "sum_bpm": "con BPM: {n}",
    "sum_key": "con tonalidad: {n}",
    "missing": "falta el archivo: {n}",
    "unsupported": "formato no compatible: {n}",
    "other_drive": "en otra unidad, omitidos: {n}",
    "files": "Archivos: {n}",
    "exists": {
      "one": "{n} archivo ya existe y se reemplazará:",
      "other": "{n} archivos ya existen y se reemplazarán:"
    },
    "export": "Exportar",
    "overwrite": "Reemplazar",
    "close": "Cerrar",
    "done": "{tracks} exportadas en {playlists} a {folder}.",
    "howto_rekordbox": "En rekordbox: Preferencias › Vista › Diseño › activa «rekordbox xml», luego Preferencias › Avanzado › Base de datos › rekordbox xml › elige este archivo. Las playlists aparecen en «rekordbox xml».",
    "howto_serato": "Reinicia Serato DJ – los crates aparecen bajo «HCLoader».",
    "howto_m3u8": "Abre los archivos en tu reproductor o software DJ, o arrástralos.",
    "howto_csv": "Abre el archivo en una hoja de cálculo.",
    "not_serato": "Esta no es la carpeta Subcrates de Serato: Serato solo verá estos crates cuando se copien a _Serato_\\Subcrates."
  },
  "cp": {
    "title": "Paleta de comandos",
    "placeholder": "Buscar vistas, ajustes, acciones, mixes …",
    "results": "Resultados",
    "help": "↑↓ elegir · Intro ejecutar · Esc cerrar",
    "none": "No se encontró nada.",
    "count": {
      "one": "{n} resultado",
      "other": "{n} resultados"
    },
    "g": {
      "recent": "Recientes",
      "action": "Acciones",
      "view": "Vistas",
      "setting": "Ajustes",
      "playlist": "Playlists",
      "dj": "DJs",
      "festival": "Festivales",
      "mix": "Mixes",
      "smart": "Playlist inteligente"
    },
    "a": {
      "queue_start": "Iniciar cola de descargas",
      "queue_pause": "Pausar cola de descargas",
      "watchlist": "Comprobar la lista de seguimiento ahora",
      "loudness": "Analizar volumen y forma de onda",
      "tempo": "Analizar BPM y tonalidad",
      "fingerprint": "Buscar resubidas (huellas)",
      "tracklists": "Leer tracklists",
      "festivals": "Asignar festivales",
      "dj_export": "Exportar para software DJ",
      "sync": "Sincronizar con teléfono o USB",
      "import": "Importar colección existente",
      "check": "Comprobar biblioteca",
      "backup": "Copia de seguridad de la base de datos",
      "update": "Buscar actualización de la app",
      "setup": "Abrir asistente de configuración",
      "shortcuts": "Atajos de teclado"
    },
    "k": {
      "queue": "descargas cola iniciar reanudar pausa",
      "watchlist": "seguimiento fuentes comprobar nuevos sets",
      "analysis": "análisis pasada biblioteca escanear",
      "dj_export": "rekordbox serato crate xml m3u csv dj exportar",
      "sync": "sincronizar teléfono usb copiar dispositivo",
      "import": "importar colección carpeta mantenimiento",
      "backup": "copia seguridad base datos",
      "update": "actualización versión",
      "setup": "configuración asistente primer inicio bienvenida",
      "shortcuts": "teclas teclado atajos ayuda"
    },
    "started": "Iniciado: {what}",
    "already_running": "Ya en marcha: {what}",
    "queue_started": "Cola de descargas iniciada",
    "queue_paused": "Cola de descargas en pausa",
    "backup_done": "Copia guardada: {path}",
    "dj_export_hint": "Exportación DJ",
    "sc": {
      "palette": "Abrir la paleta de comandos (también en campos de texto)",
      "views": "Cambiar de vista (Descubrir … Ajustes)",
      "save": "Guardar ajustes",
      "search": "Ir a la búsqueda (Descubrir)",
      "space": "Espacio",
      "play": "Reproducir o pausar en el minirreproductor",
      "seek": "Saltar 10 s atrás o adelante",
      "close": "Cerrar diálogos y menús"
    }
  },
  "setup": {
    "title": "Asistente de configuración",
    "step_of": "Paso {n} de {total}",
    "step_language": "Idioma",
    "step_tools": "Herramientas",
    "step_folder": "Carpeta de música",
    "step_pace": "Ritmo de YouTube",
    "step_interests": "Intereses",
    "step_watchlist": "Sugerencias de seguimiento",
    "step_analysis": "Análisis",
    "welcome": "¡Bienvenido a HCLoader! Unas pocas preguntas y listo. Puedes saltar en cualquier momento y cambiarlo todo después en Ajustes.",
    "language_note": "El asistente cambia al instante; el resto de la app al terminar.",
    "tools_lead": "HCLoader necesita dos programas auxiliares. Aquí no se descarga nada.",
    "deno_what": "Resuelve los retos de JavaScript de YouTube – necesario para descargar de YouTube.",
    "ffmpeg_what": "Convierte a MP3 y mide volumen, BPM y tonalidad.",
    "tool_ok": "encontrado",
    "tool_missing": "falta",
    "tools_ok": "Todo listo.",
    "fix_portable": "Vuelve a descargar el ZIP portable y descomprímelo sobre esta carpeta – contiene ambos programas.",
    "fix_installed": "Ejecuta de nuevo el instalador de HCLoader (reparar) – instala ambos programas.",
    "fix_venv": "Ejecuta scripts\\fetch_binaries.ps1 en PowerShell y vuelve a comprobar.",
    "recheck": "Comprobar de nuevo",
    "folder_lead": "¿Dónde guardar tus mixes? HCLoader los ordena allí en carpetas por género y artista.",
    "import": "Ya tengo mixes en este ordenador",
    "import_help": "Tras el asistente se abre la importación: lee tu carpeta una vez, sin conexión, y no cambia nada sin preguntar.",
    "pace_lead": "HCLoader trata a YouTube con cuidado: una petición a la vez, pausas, límites diarios y una pausa larga tras un bloqueo. Puedes permitir algo más:",
    "pace_note": "«Sin consideración» solo está en Ajustes › Limitación – YouTube puede bloquear tu dirección IP.",
    "interests_lead": "¿Qué escuchas? Esto solo elige las sugerencias de seguimiento.",
    "genres": "Géneros",
    "festivals": "Festivales",
    "watchlist_lead": "Las fuentes de la lista de seguimiento se comprueban en busca de nuevos sets. Ahora no se busca nada – la primera comprobación se hace después al ritmo suave.",
    "watchlist_title": "Sugerencias",
    "watchlist_none": "Sin sugerencias – elige géneros o festivales en el paso anterior, o añade fuentes después en la lista de seguimiento.",
    "watchlist_note": "Los nuevos sets llegan a la Bandeja de entrada; nada se descarga automáticamente.",
    "analysis_lead": "Tras cada descarga, HCLoader puede analizar el archivo sin conexión (baja prioridad, un archivo a la vez):",
    "an_loudness": "Volumen y forma de onda",
    "an_loudness_help": "Volumen uniforme en el reproductor y una línea de tiempo con forma de onda.",
    "an_tempo": "BPM y tonalidad",
    "an_tempo_help": "Para filtros, playlists inteligentes y la exportación DJ.",
    "an_fingerprint": "Huella de audio",
    "an_fingerprint_help": "Reconoce resubidas de sets que ya tienes.",
    "analysis_note": "Puedes lanzar estas pasadas para toda la biblioteca más tarde en Ajustes.",
    "back": "Atrás",
    "next": "Siguiente",
    "finish": "Terminar",
    "skip": "Saltar asistente",
    "skipped": "Asistente omitido – lo tienes siempre en Ajustes › General.",
    "done": "Todo listo – ¡a disfrutar!",
    "done_sources": {
      "one": "Todo listo – {n} fuente de seguimiento añadida.",
      "other": "Todo listo – {n} fuentes de seguimiento añadidas."
    },
    "hint_title": "Nuevo: asistente de configuración",
    "hint_text": "Comprueba herramientas, carpeta, ritmo de YouTube y análisis en pocos pasos.",
    "hint_open": "Abrir",
    "hint_later": "Ahora no"
  },
  "rc": {
    "title": "Reconocer temas",
    "open": "Reconocer temas",
    "open_title": "Encontrar los temas que suenan en este mix: sin conexión con tus propios temas, opcionalmente con un servicio de reconocimiento",
    "eta_s": "~{n} s",
    "eta_min": "~{n} min",
    "step_index": "Actualizando el índice de tus temas … {done} / {total}",
    "step_scan": "Analizando el mix … {done} / {total}",
    "step_service": "Consultando el servicio de reconocimiento … {done} / {total}",
    "queued": "En espera: hay otro análisis en curso",
    "starting": "Iniciando …",
    "left": "quedan {time}",
    "pause": "Pausar",
    "service_btn": "Servicio para huecos (quedan {n})",
    "service_title": "Enviar fragmentos cortos de los huecos al servicio de reconocimiento: como máximo {n} más para este mix",
    "none": "Aún sin analizar. {n} temas propios en el índice; tarda unos {time}.",
    "none_empty": "Aún sin analizar. El índice de tus temas está vacío; se crea primero.",
    "run": "Reconocer",
    "with_service": "Con servicio",
    "with_service_title": "Análisis sin conexión y después el servicio de reconocimiento para los huecos: unos {time}",
    "paused": "En pausa en {done} de {total}; continúa donde se detuvo.",
    "resume": "Continuar",
    "done": "{n} propuestas · {open} abiertas",
    "done_none": "Analizado: ningún tema reconocido.",
    "written": "escrita",
    "rerun": "Analizar de nuevo",
    "rerun_title": "Analizar todo el mix de nuevo; tus cambios y decisiones se mantienen",
    "conf_tracklist": "De la tracklist existente: sin coincidencia de audio",
    "conf_title": "Confianza {n} %",
    "artist": "Artista",
    "artist_at": "Artista ({time})",
    "title_ph": "Título",
    "title_at": "Título ({time})",
    "src_own": "tema propio",
    "src_service": "servicio",
    "src_tracklist": "tracklist",
    "src_manual": "a mano",
    "in_tracklist": "También en la tracklist existente",
    "edited": "Editado por ti",
    "accept_at": "Aceptar {time}",
    "reject_at": "Rechazar {time}",
    "gap": "{time}: no reconocido",
    "add": "Añadir tema",
    "add_at": "Añadir un tema en {time}",
    "empty_title": "Aún no hay propuestas",
    "empty_text": "Inicia el análisis: puedes cerrar este diálogo mientras tanto, la tarea sigue en segundo plano.",
    "nothing_title": "Nada reconocido",
    "nothing_text": "No se encontró ninguno de tus temas en este mix. Añade temas a mano o consulta los huecos al servicio de reconocimiento.",
    "existing": "Tracklist existente: {n} temas ({source})",
    "write_all": "Aceptar todo y escribir ({n})",
    "write": "Escribir tracklist ({n})",
    "write_title": "Escribe solo los temas aceptados como archivo CUE, capítulos ID3 (MP3) y como tracklist de este mix",
    "discard": "Descartar propuestas",
    "discard_q": "¿Descartar todas las propuestas?",
    "discard_text": "Se olvidan las propuestas, tus cambios y el estado del análisis de este mix. Un archivo CUE y capítulos escritos por HCLoader se sustituyen por los anteriores.",
    "start": "Inicio (m:ss)",
    "end": "Fin (m:ss)",
    "bad_time": "Introduce los tiempos como m:ss o h:mm:ss, el fin después del inicio.",
    "written_toast": "Tracklist escrita ({n} temas).",
    "paused_toast": "En pausa; continúa donde se detuvo.",
    "write_all_title": "Aceptar también todas las propuestas abiertas y escribirlo todo; revísalas antes",
    "replace_q": "¿Reemplazar la tracklist existente?",
    "replace_text": "Escribir reemplaza datos que no escribió HCLoader:",
    "replace_cue": "el archivo CUE junto al mix",
    "replace_chapters": "{n} capítulos ID3 en el MP3",
    "replace_tracklist": "la tracklist con {n} temas ({source})",
    "replace_undo": "Se guarda una copia: «Descartar propuestas» lo restaura todo.",
    "replace_ok": "Reemplazar",
    "restored_toast": "El archivo CUE y los capítulos anteriores vuelven a estar.",
    "running_title": "Analizando …",
    "running_text": "Las propuestas aparecen aquí cuando termine el análisis. Puedes cerrar este diálogo mientras tanto.",
    "index_first": "Primero se añaden {n} temas nuevos al índice (~{time})."
  }
});
