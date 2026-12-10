/* HCLoader UI texts – Français.
   Guide: docs/TRANSLATING.md. Both arguments must stay strict JSON
   (double quotes, no comments, no trailing commas) – tests parse them with Python.
*/
HC.i18n.register({"code": "fr", "name": "Français", "dir": "ltr", "intl": "fr-FR"}, {
  "app": {
    "title": "HCLoader",
    "tagline": "ARCHIVE DE MUSIQUE DURE",
    "mock": "MODE SIMULATION"
  },
  "nav": {
    "discover": "Découvrir",
    "inbox": "Boîte de réception",
    "watchlist": "Liste de suivi",
    "downloads": "Téléchargements",
    "library": "Bibliothèque",
    "log": "Journal",
    "settings": "Paramètres",
    "stats": "Statistiques"
  },
  "common": {
    "ok": "OK",
    "cancel": "Annuler",
    "save": "Enregistrer",
    "delete": "Supprimer",
    "edit": "Modifier",
    "remove": "Retirer",
    "reset": "Réinitialiser",
    "on": "oui",
    "off": "non",
    "current": "actuel",
    "loading": "chargement …",
    "add_chip": "+ ajouter",
    "empty": "« vide »",
    "empty_list": "« aucun »",
    "undo": "Annuler"
  },
  "fmt": {
    "today": "aujourd’hui",
    "yesterday": "hier",
    "never": "jamais",
    "no_date": "Date inconnue",
    "just_now": "à l’instant",
    "today_at": "aujourd’hui à {t}",
    "tomorrow_at": "demain à {t}",
    "yesterday_at": "hier à {t}",
    "views": {
      "one": "{v} vue",
      "other": "{v} vues"
    }
  },
  "unit": {
    "s": "s",
    "h": "h",
    "minutes": "minutes",
    "mbs": "Mo/s",
    "bpm": "BPM",
    "chars": "caractères",
    "results": "résultats",
    "entries": "entrées",
    "clock": "h",
    "req_h": "req./h",
    "lufs": "LUFS",
    "db": "dB",
    "pct": "%"
  },
  "range": {
    "ge_sleep": "≥ minimum",
    "ge_initial": "≥ valeur initiale"
  },
  "status": {
    "new": "Nouveau",
    "inbox": "Dans la boîte",
    "queued": "En file",
    "downloading": "Téléchargement",
    "done": "Téléchargé",
    "ignored": "Ignoré",
    "failed": "Erreur"
  },
  "period": {
    "all": "Tout",
    "7d": "7 derniers jours",
    "30d": "30 derniers jours",
    "1y": "12 derniers mois",
    "year": "Année précise",
    "custom": "Personnalisé"
  },
  "source_type": {
    "channel": "Chaîne",
    "playlist": "Playlist",
    "search": "Recherche"
  },
  "platform": {
    "youtube": "YouTube",
    "soundcloud": "SoundCloud",
    "label": "Plateforme",
    "sc_off": "SoundCloud est désactivé – activez-le dans Paramètres › SoundCloud.",
    "mixcloud": "Mixcloud",
    "hearthis": "hearthis.at",
    "p_off": "{p} est désactivé – activez-le sous Paramètres › Autres sources.",
    "all": "Toutes",
    "local": "Fichier local",
    "local_short": "Local"
  },
  "genre": {
    "change": "Changer le genre",
    "manual": "Genre défini manuellement",
    "change_manual": "Changer le genre (défini manuellement)"
  },
  "run_kind": {
    "watchlist": "Liste de suivi",
    "headless": "Planificateur de tâches",
    "manual": "Manuel"
  },
  "phase": {
    "waiting": "En attente",
    "sleep": "Pause avant le prochain téléchargement",
    "download": "Téléchargement",
    "convert": "Conversion",
    "tag": "Étiquetage",
    "failed": "Échec"
  },
  "po_mode": {
    "off": "Non",
    "script": "Script",
    "http": "HTTP"
  },
  "po_mode_long": {
    "off": "Non",
    "script": "Script (Deno)",
    "http": "Serveur HTTP (local)"
  },
  "statusbar": {
    "ok": "OK",
    "missing": "manquant",
    "po": "PO token",
    "po_active": "actif ({mode})",
    "po_inactive": "inactif",
    "po_error": "Erreur",
    "backoff": "Blocage temporaire",
    "backoff_none": "aucun",
    "backoff_until": "jusqu’à {t} · encore {rest}",
    "queue": "File",
    "queue_empty": "vide",
    "queue_active": "active",
    "queue_paused": "en pause",
    "today": "Aujourd’hui",
    "next": "Proch. vérif.",
    "next_off": "non",
    "backoff_until_short": "jusqu’à {t}",
    "sc_backoff": "Blocage jusqu’à {t}",
    "sc_today": "{n} / {max}",
    "yt_tip": "YouTube · téléchargés aujourd’hui {day}/{day_max} · {s}/{s_max} recherches cette heure",
    "sc_tip": "SoundCloud · téléchargés aujourd’hui {day}/{day_max} · {s}/{s_max} recherches cette heure",
    "backoff_tip": "{p} : blocage temporaire jusqu’à {t} (encore {rest})",
    "p_tip": "{p} · téléchargés aujourd’hui {day}/{day_max} · {s}/{s_max} recherches cette heure",
    "system": "Système",
    "system_title": "État du système",
    "details_tip": "{n}/{max} recherches de détails cette heure"
  },
  "schedule": {
    "due": "dû",
    "kind_app": "App",
    "kind_task": "Tâche",
    "tip_app": "Prochaine vérification de la liste de suivi dans l’app : {t} (tant que HCLoader est ouvert).",
    "tip_task": "Prochaine vérification de la liste de suivi via le Planificateur de tâches Windows : {t}.",
    "tip_any": "Prochaine vérification de la liste de suivi : {t}.",
    "tip_off": "Aucune vérification automatique – ni dans l’app ni via le Planificateur de tâches Windows.",
    "tip_backoff": "Aucune vérification tant que le blocage temporaire est actif."
  },
  "card": {
    "source": "Trouvé via la source de suivi « {name} »",
    "select": "Abonnés uniquement (Select)",
    "open": "Ouvrir sur {p}",
    "ignore": "Ignorer",
    "unignore": "Ne plus ignorer",
    "more": "Autres actions",
    "download": "Télécharger",
    "watch": "Ajouter la chaîne à la liste de suivi",
    "block": "Bloquer la chaîne",
    "set_genre": "Définir le genre",
    "date_approx": "Date approximative – la recherche YouTube n’indique que « il y a X ans »",
    "date_unknown": "Aucune date de mise en ligne",
    "duplicate": "Probablement déjà téléchargé ({p})",
    "duplicate_title": "Titre très proche et même durée que « {title} » de {p} – déjà téléchargé ou en file là-bas. Vous pouvez quand même le télécharger.",
    "preview": "Aperçu uniquement (Go+) – téléchargement impossible",
    "preview_title": "SoundCloud ne propose qu’un aperçu de 30 secondes (Go+) pour ce titre. Il ne peut pas être téléchargé.",
    "select_title": "Cet upload Mixcloud n’est disponible que pour les abonnés du créateur (Mixcloud Select). Il ne peut pas être téléchargé.",
    "duration_unknown": "Durée inconnue",
    "duration_unknown_title": "La recherche n’a renvoyé aucune durée pour cette vidéo. Vérifiez-la avant de télécharger – la liste de suivi ne télécharge jamais un tel résultat automatiquement."
  },
  "discover": {
    "placeholder": "Rechercher un mix, live set, DJ, événement …",
    "search": "Rechercher",
    "searching_btn": "Recherche …",
    "searching": "Recherche – requête légère, ménage YouTube …",
    "sort": "Tri",
    "sort_rel": "Pertinence",
    "sort_date": "Plus récents d’abord",
    "sort_dur": "Plus longs d’abord",
    "sort_views": "Plus vus",
    "quota": "Recherches cette heure : {n} / {max}",
    "quota_sc": "Recherches SoundCloud cette heure : {n} / {max}",
    "placeholder_sc": "Rechercher sur SoundCloud : mix, set, DJ, podcast …",
    "platform_title": "Où chercher",
    "searching_sc": "Recherche – requête légère, ménage SoundCloud …",
    "ready_text_sc": "Saisissez un terme et appuyez sur Entrée pour chercher sur SoundCloud.",
    "previews": "{n} aperçu uniquement (Go+)",
    "previews_title": "Les aperçus Go+ ne peuvent jamais être téléchargés. Visibles quand « Masquer téléchargés et ignorés » est désactivé.",
    "filters": "Filtres",
    "toggle_filters": "Afficher/masquer le panneau de filtres",
    "f_duration": "Durée (minutes)",
    "f_min": "Minimum",
    "f_max": "Maximum (vide = sans limite)",
    "f_max_ph": "max.",
    "f_period": "Période de mise en ligne",
    "f_year": "Année",
    "f_year_prev": "Un an en arrière",
    "f_year_next": "Un an en avant",
    "f_from": "Du",
    "f_to": "Au",
    "f_hint_year": "La recherche YouTube n’indique qu’une date approximative (« il y a 13 ans »). Une tolérance de ±1 an s’applique donc – tout comme pour chaque mix avec « {year} » dans le titre.",
    "f_hint_custom": "La recherche YouTube n’indique qu’une date approximative. Pour les dates approximatives, une tolérance de ±1 an s’applique aux deux bornes.",
    "chip_title": "Clic : afficher/masquer le genre · Double-clic : ce genre uniquement (ses termes sont ajoutés à la recherche)",
    "scope": "Recherche élargie par",
    "scope_title": "La prochaine recherche ajoute ces termes à votre texte.",
    "searched": "Recherché avec",
    "stale": "Filtres modifiés depuis",
    "re_search": "Relancer la recherche",
    "re_search_title": "Les résultats proviennent de la dernière recherche. Relancez-la pour inclure le genre et l’année dans le terme (compte comme une recherche).",
    "need_query": "Saisissez d’abord un terme de recherche.",
    "f_inc": "Mots-clés à inclure",
    "f_exc": "Mots-clés à exclure",
    "f_show": "Affichage",
    "f_hide": "Masquer téléchargés et ignorés",
    "f_blacklist": "Appliquer la liste noire de chaînes",
    "selected": "{n} sélectionnés",
    "select_all": "Tout sélectionner",
    "download_sel": "Télécharger la sélection",
    "ready_title": "Prêt",
    "ready_text": "Saisissez un terme de recherche et appuyez sur Entrée.",
    "none_title": "Rien trouvé",
    "none_text": "Assouplissez les filtres ou essayez d’autres termes.",
    "none_year": "Aucun résultat de {year}. Relancez la recherche pour inclure l’année dans le terme – ou changez l’année.",
    "quota_p": "Recherches {p} cette heure : {n} / {max}",
    "placeholder_p": "Rechercher sur {p} : mix, set, DJ, podcast …",
    "searching_p": "Recherche – requête légère, ménage {p} …",
    "ready_text_p": "Saisissez un terme et appuyez sur Entrée pour chercher sur {p}.",
    "previews_mc": "{n} réservés aux abonnés (Select)",
    "previews_mc_title": "Les uploads Mixcloud Select sont réservés aux abonnés payants et ne peuvent jamais être téléchargés. Visibles quand « Masquer téléchargés & ignorés » est désactivé.",
    "placeholder_all": "Rechercher sur toutes les plateformes : mix, live set, DJ, événement …",
    "searching_all": "Recherche sur {p} ({i} sur {n}) – une plateforme après l’autre …",
    "ready_text_all": "Saisissez un terme et appuyez sur Entrée – toutes les plateformes activées sont parcourues l’une après l’autre.",
    "quota_all": "Recherches cette heure : {list}",
    "platform_current": "Plateforme : {p}",
    "platform_all_title": "Parcourt toutes les plateformes activées, l’une après l’autre. Chaque plateforme garde ses propres pauses et sa propre limite de « recherches par heure ».",
    "platform_backoff": "{p} : backoff jusqu’à {t} – ignorée par « Toutes »",
    "platform_backoff_short": "backoff",
    "skipped": "Ignorées : {list}",
    "skipped_title": "Ces plateformes n’ont pas été parcourues cette fois.",
    "skip_backoff": "backoff jusqu’à {t}",
    "skip_error": "pas de réponse",
    "all_none": "Aucune plateforme n’a pu être parcourue.",
    "kw_clear": "Tout retirer",
    "kw_cleared_inc": "Mots-clés à inclure retirés",
    "kw_cleared_exc": "Mots-clés à exclure retirés",
    "kw_sugg_title": "Rajouter (depuis les réglages enregistrés)",
    "kw_sugg_label": "Suggestions issues des réglages enregistrés",
    "kw_session_hint": "Valable pour cette session seulement – rien n’est enregistré ici. Valeurs de départ : Paramètres › Filtres et mots-clés.",
    "kw_group": "Mots-clés",
    "kw_count": "{inc} à inclure · {exc} à exclure",
    "kw_sum_inc": "+ {list}",
    "kw_sum_exc": "− {list}",
    "kw_sum_more": "{list} …",
    "kw_sum_line": "{label} : {list}",
    "shown": {
      "one": "{n} résultat",
      "other": "{n} résultats"
    },
    "filtered_out": {
      "one": "{n} filtré",
      "other": "{n} filtrés"
    },
    "filtered_show": "Afficher les résultats masqués et la raison",
    "filtered_title": "Filtrés",
    "filtered_hint": "Masqués par vos filtres. Assouplissez un filtre à gauche pour remettre un résultat dans la grille. Absent de cette liste = la recherche ne l’a pas renvoyé.",
    "filtered_close": "Masquer la liste",
    "pace_more": "Rythme : plus",
    "pace_unlimited": "Rythme : sans ménagement",
    "pace_title": "Le rythme YouTube n’est pas « Doux » – cliquer pour ouvrir Paramètres › Limitation",
    "why": {
      "live": "Diffusion en direct",
      "geo": "Indisponible dans votre région",
      "select_only": "Abonnés uniquement (Mixcloud Select)",
      "preview": "Aperçu uniquement (Go+)",
      "too_short": "Trop court (moins de {min} min)",
      "too_long": "Trop long (plus de {max} min)",
      "date_unknown": "Date de mise en ligne inconnue",
      "outside_period": "Hors de la période de mise en ligne",
      "no_include": "Aucun mot-clé à inclure",
      "exclude_keyword": "Mot-clé exclu « {kw} »",
      "channel_blocked": "Chaîne sur liste noire",
      "downloaded": "Déjà téléchargé",
      "ignored": "Ignoré",
      "duplicate": "Doublon d’une autre plateforme ({p})",
      "genre": "Genre non sélectionné ({genre})",
      "duration_unknown": "Durée inconnue"
    },
    "why_short": {
      "live": "Direct",
      "geo": "Région",
      "select_only": "Abonnés uniquement",
      "preview": "Aperçu",
      "too_short": "Trop court",
      "too_long": "Trop long",
      "date_unknown": "Date inconnue",
      "outside_period": "Hors période",
      "no_include": "Aucun mot-clé à inclure",
      "exclude_keyword": "Mot-clé exclu",
      "channel_blocked": "Chaîne sur liste noire",
      "downloaded": "Téléchargé",
      "ignored": "Ignoré",
      "duplicate": "Doublon",
      "genre": "Genre non sélectionné"
    },
    "details_loading": "Chargement des détails … {i} sur {n}",
    "details_title": "Les résultats sans durée sont complétés un par un en arrière-plan – via la limitation, avec leur propre quota horaire. D’autres résultats peuvent apparaître.",
    "details_stopped": "Chargement des détails arrêté : {why}. Non chargés : {n} (durée inconnue).",
    "details_why": {
      "backoff": "backoff actif",
      "limit": "limite de recherches par heure atteinte",
      "rate_limited": "YouTube bloque (429 / contrôle anti-bot)",
      "busy": "une autre recherche ou une mise à jour est en cours",
      "error": "erreur",
      "detail_limit": "limite horaire des recherches de détails atteinte"
    },
    "details_dismiss": "Masquer",
    "quota_details": "Détails cette heure : {n} / {max}",
    "quota_details_title": "Les recherches de détails pour les résultats sans durée ont leur propre quota horaire (Paramètres › Limitation) ; elles ne comptent pas comme des recherches."
  },
  "inbox": {
    "title": "Boîte de réception",
    "sub": "Nouveaux résultats de la liste de suivi qui passent tous les filtres",
    "sub_n": {
      "one": "{n} nouveau résultat de la liste de suivi qui passe tous les filtres",
      "other": "{n} nouveaux résultats de la liste de suivi qui passent tous les filtres"
    },
    "ignore_all": "Tout ignorer",
    "download_all": "Tout télécharger",
    "ignore_sel": "Ignorer la sélection",
    "download_sel": "Télécharger la sélection",
    "select_all": "Tout sélectionner",
    "select_none": "Désélectionner",
    "src_all": "Toutes les sources",
    "src_none": "Aucune source",
    "src_title": "Afficher uniquement les résultats de cette source",
    "count": {
      "one": "{n} résultat",
      "other": "{n} résultats"
    },
    "count_of": "{n} sur {total} résultats",
    "selected": "{n} sélectionnés",
    "empty_title": "Boîte vide",
    "empty_text": "La liste de suivi n’a trouvé aucun nouveau mix.",
    "empty_nosrc": "Aucune source dans la liste de suivi pour l’instant – ajoutez une chaîne, une playlist ou une recherche, et les nouveaux mixes arriveront ici.",
    "empty_next": "Prochaine vérification : {t}.",
    "to_watchlist": "Aller à la liste de suivi"
  },
  "watchlist": {
    "title": "Liste de suivi",
    "sub_n": {
      "one": "{n} source · {active} active",
      "other": "{n} sources · {active} actives"
    },
    "sub_next": "prochaine vérification {t}",
    "add": "Source",
    "check_all": "Tout vérifier maintenant",
    "check": "Vérifier",
    "checking": "vérification …",
    "queued": "en attente …",
    "running": "Vérification …",
    "running_n": "Vérification {i} / {n} …",
    "col_active": "Active",
    "col_name": "Nom",
    "col_type": "Type",
    "col_genre": "Genre",
    "col_auto": "Nouveaux résultats",
    "col_max": "Max.",
    "col_last": "Dernière vérification",
    "col_new": "Nouveaux",
    "genre_auto": "automatique",
    "genre_auto_long": "Automatique (selon les mots-clés)",
    "auto_on": "télécharger",
    "auto_off": "boîte",
    "auto_title_on": "Les nouveaux résultats sont téléchargés automatiquement",
    "auto_title_off": "Les nouveaux résultats vont uniquement dans la boîte de réception",
    "new_title": "Afficher dans la boîte de réception",
    "check_title": "Vérifier cette source maintenant",
    "why_off": "La source n’est pas active",
    "why_running": "Une vérification est déjà en cours",
    "why_backoff": "Blocage temporaire actif – vérification bloquée",
    "why_backoff_p": "Blocage temporaire ({p}) actif – vérification bloquée",
    "why_sc_off": "SoundCloud est désactivé",
    "error_title": "La dernière vérification a échoué",
    "backoff": "<b>Blocage temporaire actif jusqu’à {t}</b> (encore {rest}). La liste de suivi ne peut pas être vérifiée – les vérifications planifiées sont aussi suspendues.",
    "backoff_p": "<b>Blocage temporaire ({p}) actif jusqu’à {t}</b> (encore {rest}). Les sources {p} sont ignorées d’ici là – {other} continue de fonctionner.",
    "backoff_link_sc": "Ouvrir SoundCloud",
    "backoff_link": "Ouvrir Limitation",
    "none_active": "Aucune source active à vérifier",
    "empty_title": "Aucune source",
    "empty_text": "Ajoutez une chaîne, une playlist ou une recherche enregistrée.",
    "add_title": "Ajouter une source",
    "edit_title": "Modifier la source",
    "f_type": "Type",
    "f_name": "Nom",
    "f_url": "URL",
    "f_query": "Terme de recherche",
    "f_genre": "Genre par défaut",
    "f_max": "Entrées max.",
    "f_newest_last": "Les plus récentes sont à la fin (lire la playlist à l’envers)",
    "hint_newest_last": "Pour de nombreuses playlists, YouTube ajoute les nouvelles vidéos à la fin. Lit toute la playlist (environ 1 requête pour 100 vidéos, 2000 entrées max.).",
    "rev_title": "Les plus récentes sont à la fin – la playlist est lue depuis la fin",
    "rev_short": "à l’envers",
    "f_enabled": "Active – incluse dans « Tout vérifier » et dans la planification",
    "f_hits": "Nouveaux résultats",
    "hits_inbox": "Vers la boîte de réception",
    "hits_auto": "Télécharger automatiquement",
    "hint_inbox": "Les résultats attendent dans la boîte de réception jusqu’à ce que vous les téléchargiez ou les ignoriez.",
    "hint_auto": "Les résultats qui passent tous les filtres vont directement dans la file.",
    "hint_channel": "Chaîne YouTube (…/@nom ou …/channel/UC…, éventuellement /videos ou /streams), profil SoundCloud (soundcloud.com/nom), utilisateur Mixcloud (mixcloud.com/nom) ou utilisateur hearthis.at (hearthis.at/nom).",
    "hint_playlist": "Playlist YouTube avec « list=… », set SoundCloud (soundcloud.com/nom/sets/set), playlist Mixcloud (mixcloud.com/nom/playlists/liste) ou set hearthis.at (hearthis.at/nom/set/set). Les entrées les plus récentes sont vérifiées.",
    "f_platform": "Rechercher sur",
    "detected": "détecté : {p} · {type}",
    "not_detected": "URL non reconnue",
    "suggested": "Suggestion",
    "suggested_title": "Suggéré d’après l’URL. Sans modification, la première vérification le remplace par le vrai nom – ou écrasez-le simplement.",
    "hint_name_auto": "Suggéré d’après l’URL – n’hésitez pas à le modifier. Sans modification, la première vérification définit le vrai nom.",
    "hint_name_later": "Le nom est défini par la première vérification – ou saisissez-le ici vous-même.",
    "name_auto_title": "Nom provisoire – la prochaine vérification définit le vrai",
    "hint_search": "Recherche enregistrée, comme sous « Découvrir » – compte comme une recherche par vérification.",
    "hint_max": "par vérification",
    "max_default": "(par défaut)",
    "max_default_title": "Pas de valeur propre : « Entrées par source » de Paramètres › Planification s’applique",
    "max_title": "Vide = valeur par défaut de Paramètres › Planification. Au maximum 200, 100 pour les sources de recherche.",
    "ph_name": "p. ex. Gabber Vault",
    "ph_name_later": "défini par la première vérification",
    "ph_channel": "https://www.youtube.com/@chaine  ou  https://soundcloud.com/nom",
    "ph_playlist": "https://www.youtube.com/playlist?list=…  ou  https://soundcloud.com/nom/sets/…",
    "ph_search": "p. ex. frenchcore liveset",
    "form_error": "La source n’a pas pu être enregistrée.",
    "backoff_link_p": "Ouvrir {p}",
    "why_p_off": "{p} est désactivé"
  },
  "downloads": {
    "title": "Téléchargements",
    "sub": "Séquentiel, un téléchargement à la fois",
    "pause": "Pause",
    "resume": "Reprendre",
    "cancel": "Annuler",
    "retry": "Réessayer",
    "remove": "Retirer",
    "up": "Monter",
    "down": "Descendre",
    "eta": "Temps restant",
    "position": "Position {n}",
    "sleep_left": "reprend dans",
    "sleep_why": "Limitation : pause aléatoire de {min}–{max} s entre deux téléchargements",
    "next_up": "Prochain",
    "sleeping": "En pause",
    "sleep_range": "sur {min}–{max} s",
    "blocked_wait": "En attente – {why}",
    "why_backoff": "Blocage temporaire",
    "why_day": "Limite quotidienne",
    "why_run": "Limite par exécution",
    "why_paused": "en pause",
    "why_restart": "Redémarrage requis",
    "why_busy": "autre exécution active",
    "why_pot": "Serveur PO-Token pas prêt",
    "why_target": "Dossier cible inaccessible",
    "why_error": "Module de téléchargement manquant",
    "summary": "Aujourd’hui {day}/{day_max} · Exécution {run}/{run_max}",
    "summary_sc": "SoundCloud {day}/{day_max}",
    "platform_blocked": "{reason}",
    "platform_other": "{p} continue de télécharger.",
    "steps": "Télécharger · Convertir · Étiqueter",
    "unlimited": "illimité",
    "l_run": "Cette exécution",
    "l_day": "Aujourd’hui",
    "l_rate": "Limite de débit",
    "l_sleep": "Pause entre les téléchargements",
    "sec_queue": "File",
    "sec_failed": "Échecs",
    "empty_title": "File vide",
    "empty_text": "Sélectionnez des mixes sous « Découvrir » ou dans la « Boîte de réception ».",
    "paused": "<b>File en pause.</b> Le téléchargement en cours est suspendu jusqu’à la reprise.",
    "backoff": "<b>Blocage temporaire actif jusqu’à {t}</b> (encore {rest}). Téléchargements, recherche et liste de suivi bloqués.",
    "backoff_rest": {
      "one": "<b>Blocage temporaire actif jusqu’à {t}</b> (encore {rest}). Téléchargements, recherche et liste de suivi bloqués – {n} reste dans la file.",
      "other": "<b>Blocage temporaire actif jusqu’à {t}</b> (encore {rest}). Téléchargements, recherche et liste de suivi bloqués – {n} restent dans la file."
    },
    "limit_day": "<b>Limite quotidienne atteinte ({n}/{max}).</b> Le reste demeure dans la file et reprend demain.",
    "limit_day_rest": {
      "one": "<b>Limite quotidienne atteinte ({n}/{max}).</b> {rest} reste dans la file et reprend demain.",
      "other": "<b>Limite quotidienne atteinte ({n}/{max}).</b> {rest} restent dans la file et reprennent demain."
    },
    "limit_run": "<b>Limite atteinte – {max}/{max} dans cette exécution.</b> Le reste demeure dans la file et reprend à la prochaine exécution.",
    "limit_run_rest": {
      "one": "<b>Limite atteinte – {max}/{max} dans cette exécution.</b> {rest} reste dans la file et reprend à la prochaine exécution.",
      "other": "<b>Limite atteinte – {max}/{max} dans cette exécution.</b> {rest} restent dans la file et reprennent à la prochaine exécution."
    },
    "limits_link": "Modifier les limites",
    "new_run": "Démarrer une nouvelle exécution",
    "need_restart": "<b>Redémarrage requis.</b> yt-dlp a été mis à jour – redémarrez HCLoader. La file est conservée.",
    "busy": "Une autre exécution de téléchargement est active (p. ex. la vérification planifiée). La file attend qu’elle se termine.",
    "local_pot": {
      "one": "<b>Serveur PO-Token pas prêt.</b> {rest} reste dans la file et reprend dès qu’il fonctionne.",
      "other": "<b>Serveur PO-Token pas prêt.</b> {rest} restent dans la file et reprennent dès qu’il fonctionne."
    },
    "local_target": {
      "one": "<b>Dossier cible inaccessible ou protégé en écriture.</b> {rest} reste dans la file et reprend dès qu’il est de nouveau disponible.",
      "other": "<b>Dossier cible inaccessible ou protégé en écriture.</b> {rest} restent dans la file et reprennent dès qu’il est de nouveau disponible."
    },
    "local_error": {
      "one": "<b>Le module de téléchargement (yt-dlp) n’a pas pu être chargé.</b> {rest} reste dans la file. Nouvel essai après « Reprendre », de nouvelles entrées ou l’enregistrement des paramètres.",
      "other": "<b>Le module de téléchargement (yt-dlp) n’a pas pu être chargé.</b> {rest} restent dans la file. Nouvel essai après « Reprendre », de nouvelles entrées ou l’enregistrement des paramètres."
    },
    "local_link_pot": "Paramètres réseau",
    "local_link_target": "Changer l’emplacement de stockage",
    "local_link_error": "Maintenance",
    "summary_p": "{p} {day}/{day_max}"
  },
  "library": {
    "title": "Bibliothèque",
    "sub": {
      "one": "{n} mix",
      "other": "{n} mixes"
    },
    "sub_shown": "{n} sur {total} affichés",
    "search": "Titre, chaîne ou chemin …",
    "all_genres": "Tous les genres",
    "all_channels": "Toutes les chaînes",
    "all_years": "Toutes les années",
    "f_genre": "Genre",
    "f_channel": "Chaîne",
    "f_year": "Année",
    "f_sort": "Tri",
    "sort_newest": "Plus récents d’abord",
    "sort_title": "Titre A–Z",
    "sort_channel": "Chaîne A–Z",
    "sort_duration": "Plus longs d’abord",
    "view_list": "Liste",
    "view_grid": "Mosaïque",
    "clear": "Réinitialiser les filtres",
    "col_title": "Titre",
    "col_channel": "Chaîne",
    "col_genre": "Genre",
    "col_year": "Année",
    "col_duration": "Durée",
    "col_size": "Taille",
    "col_loaded": "Téléchargé",
    "play": "Lire",
    "pause": "Pause",
    "play_external": "Ouvrir dans le lecteur par défaut",
    "play_internal": "Lire dans le lecteur de l’app",
    "play_missing": "Fichier manquant – lecture impossible",
    "more": "Afficher {n} de plus",
    "now_playing": "En cours de lecture",
    "retag_short": "Réétiqueter",
    "genre_working": "Définition du genre …",
    "open_folder": "Ouvrir le dossier",
    "retag": "Réétiqueter (étiquettes, pochette et emplacement selon les paramètres actuels)",
    "delete": "Supprimer le fichier",
    "remove": "Retirer l’entrée",
    "retagging": "Réétiquetage …",
    "cue_title": "Liste des pistes en fichier .cue à côté du MP3",
    "missing": "Fichier manquant",
    "missing_title": "Le fichier est introuvable à l’emplacement enregistré (déplacé ou supprimé ?)",
    "missing_chip": {
      "one": "{n} manquant",
      "other": "{n} manquants"
    },
    "missing_chip_title": "Afficher uniquement les entrées dont le fichier est manquant",
    "stat_count": "Mixes",
    "stat_duration": "Durée totale",
    "stat_size": "Taille",
    "stat_genres": "Par genre",
    "unit_h": "h",
    "unit_min": "min",
    "unit_gb": "Go",
    "unit_mb": "Mo",
    "unit_kb": "Ko",
    "group_meta": {
      "one": "{n} mix · {dur}",
      "other": "{n} mixes · {dur}"
    },
    "empty_title": "Rien n’a encore été téléchargé",
    "empty_text": "Chaque mix arrive ici dès qu’il est téléchargé et étiqueté – avec pochette, genre et emplacement.",
    "empty_discover": "Découvrir des mixes",
    "empty_watchlist": "Configurer la liste de suivi",
    "target_down": "Dossier cible inaccessible : {path}",
    "target_down_hint": "Vérifiez le disque ou le partage réseau. Tant qu’il est absent, l’état des fichiers est inconnu : « Réétiqueter » et « Retirer l’entrée » sont désactivés.",
    "unknown_title": "Dossier cible inaccessible – état du fichier inconnu",
    "none_title": "Aucun résultat",
    "none_text": "Aucune entrée ne correspond à la recherche et aux filtres.",
    "group_by": "Grouper par",
    "group_none": "Aucun",
    "group_genre": "Genre",
    "group_festival": "Festival",
    "group_artist": "Artiste",
    "group_year": "Année",
    "group_unknown": "Inconnu",
    "continue": "Reprendre l’écoute",
    "continue_title": "Reprendre « {title} » à {t}",
    "continue_left": "encore {t}",
    "continue_forget": "Retirer de « Reprendre l’écoute »",
    "export": "M3U",
    "export_title": "Exporter ce qui est affiché en playlist M3U8",
    "export_continue": "Exporter « Reprendre l’écoute » en playlist",
    "sections": "Sections de la bibliothèque",
    "bpm_none": "Pas encore analysé (BPM et tonalité sont mesurés hors ligne après le téléchargement)",
    "bpm_range": "{bpm} BPM (médiane, {min}–{max} sur le mix)",
    "bpm_one": "{bpm} BPM",
    "key_title": "Tonalité {key} ({camelot})",
    "bpm_unsure": "Mesure incertaine",
    "genre_hint_title": "{bpm} BPM évoque {genre} – cliquer pour attribuer ce genre",
    "col_bpm": "BPM",
    "col_bpm_title": "Tempo (BPM médian) et tonalité (Camelot)",
    "all_keys": "Toutes les tonalités",
    "f_key": "Tonalité",
    "f_bpm": "Plage de BPM",
    "f_bpm_title": "Seulement les mixes dont le tempo médian est dans cette plage",
    "bpm_from": "de",
    "bpm_to": "à",
    "bpm_min": "BPM minimum",
    "bpm_max": "BPM maximum",
    "sort_bpm": "BPM croissant",
    "sort_bpm_desc": "BPM décroissant"
  },
  "player": {
    "label": "Mini-lecteur",
    "play": "Lire (Espace)",
    "pause": "Pause (Espace)",
    "back": "Reculer de 30 secondes",
    "fwd": "Avancer de 30 secondes",
    "prev": "Piste précédente",
    "next": "Piste suivante",
    "seek": "Position",
    "mute": "Couper le son",
    "unmute": "Rétablir le son",
    "volume": "Volume",
    "close": "Fermer le lecteur",
    "tracks": "Liste des pistes",
    "tracks_n": {
      "one": "{n} piste",
      "other": "{n} pistes"
    },
    "tracks_toggle": "Afficher/masquer la liste des pistes",
    "no_tracks": "Aucun chapitre dans ce fichier",
    "total": "Durée totale {t}",
    "keys": "Espace : lire/pause · ←/→ : 10 s",
    "err_load": "Lecture impossible",
    "err_src": "Lecture impossible : adresse de fichier non valide",
    "err_play": "Le fichier ne peut pas être lu : {title}",
    "external": "Ouverture dans le lecteur par défaut …",
    "norm_title": "Volume harmonisé : {lufs} LUFS → cible {target} LUFS ({gain})",
    "norm_capped": "seulement abaissé – l’amplification nécessite le moteur audio",
    "norm_fallback": "Normalisation : le moteur audio reste muet ici – lecture sans lui (baisse uniquement, pas d’amplification)",
    "resume_q": "Reprendre là où vous vous étiez arrêté ?",
    "resume_at": "à {t}",
    "resume": "Reprendre",
    "restart": "Depuis le début",
    "resumed_at": "Repris à {t}",
    "sleep": "Minuterie de sommeil",
    "sleep_min": "{n} min",
    "sleep_end": "Fin de ce set",
    "sleep_end_short": "fin",
    "sleep_off": "Désactiver",
    "sleep_on": "Minuterie : arrêt dans {t}",
    "sleep_end_on": "Minuterie : arrêt à la fin de ce set",
    "sleep_done": "Minuterie : lecture arrêtée",
    "queue_pos": "{i}/{n}",
    "queue_title": "Tout lire · {label} : set {i} sur {n}"
  },
  "log": {
    "title": "Journal",
    "sub": "Journal en direct et historique des exécutions",
    "live": "Journal en direct",
    "history": "Historique des exécutions",
    "lvl_debug": "Debug",
    "lvl_info": "Info",
    "lvl_warn": "Alerte",
    "lvl_error": "Erreur",
    "lvl_title": "Afficher/masquer le niveau « {lvl} »",
    "search": "Rechercher dans le journal …",
    "following": "Direct",
    "paused": "En pause",
    "follow_title": "Défiler automatiquement jusqu’à la ligne la plus récente (se met en pause quand on remonte)",
    "jump": "Aller à la fin",
    "jump_new": {
      "one": "{n} nouvelle ligne",
      "other": "{n} nouvelles lignes"
    },
    "copy": "Copier",
    "copy_title": "Copier les lignes visibles dans le presse-papiers",
    "open_logs": "Dossier des journaux",
    "open_logs_title": "Ouvrir le dossier contenant les fichiers journaux complets",
    "lines": {
      "one": "{n} ligne",
      "other": "{n} lignes"
    },
    "lines_of": "{n} sur {total} lignes",
    "empty": "Aucune ligne pour ces niveaux.",
    "empty_search": "Aucune ligne ne contient « {q} ».",
    "no_runs": "Aucune exécution pour l’instant.",
    "no_runs_kind": "Aucune exécution de ce type.",
    "found": "trouvés",
    "downloaded": "téléchargés",
    "errors": "erreurs",
    "running": "en cours …",
    "kind_all": "Toutes",
    "timeline": "Chronologie",
    "table": "Tableau",
    "view_title": "Affichage de l’historique des exécutions",
    "col_kind": "Type",
    "col_start": "Début",
    "col_duration": "Durée",
    "col_found": "Trouvés",
    "col_downloaded": "Téléchargés",
    "col_errors": "Erreurs",
    "col_note": "Remarque",
    "backoff": "Blocage temporaire",
    "runs_sum": {
      "one": "{n} exécution · {dl} téléchargés · {err} erreurs",
      "other": "{n} exécutions · {dl} téléchargés · {err} erreurs"
    },
    "today": "Aujourd’hui",
    "yesterday": "Hier"
  },
  "settings": {
    "title": "Paramètres",
    "sub": "Tout ce que fait l’app se configure ici"
  },
  "tabs": {
    "general": "Général",
    "filters": "Filtres et mots-clés",
    "genres": "Genres",
    "download": "Téléchargement et qualité",
    "storage": "Stockage et étiquettes",
    "throttle": "Limitation",
    "soundcloud": "SoundCloud",
    "network": "Réseau et PO-Token",
    "schedule": "Planification",
    "appearance": "Apparence",
    "maintenance": "Maintenance",
    "festivals": "Festivals et séries",
    "playback": "Lecture",
    "notifications": "Notifications",
    "mediaserver": "Serveur multimédia",
    "sources": "Autres sources",
    "reupload": "Re-uploads",
    "recognition": "Reconnaissance des morceaux"
  },
  "tab_groups": {
    "app": "App",
    "find": "Trouver et trier",
    "download": "Téléchargement",
    "sources": "Sources et serveurs",
    "system": "Système"
  },
  "tabs_hint": {
    "general": "Comportement de base de l’app.",
    "filters": "Filtres par défaut pour la recherche et la liste de suivi. Peuvent être modifiés temporairement dans le panneau de filtres sous « Découvrir ».",
    "genres": "L’ordre correspond à la priorité. Le premier genre dont un mot-clé apparaît dans le titre l’emporte. Les genres définis manuellement et le genre par défaut d’une source sont prioritaires.",
    "download": "YouTube fournit généralement de l’Opus à environ 130–160 kbit/s. Le MP3 est une conversion et ne sonne pas mieux que la source – mais il se lit partout.",
    "storage": "Où vont les fichiers et comment ils sont nommés. La structure est pensée pour les serveurs multimédias comme Plex ou Jellyfin.",
    "throttle": "Limite la charge sur YouTube. Ces valeurs s’appliquent ensemble à la recherche, à la liste de suivi et aux téléchargements. SoundCloud a ses propres valeurs dans l’onglet « SoundCloud ». Mixcloud et hearthis.at ont les leurs sous « Autres sources ».",
    "soundcloud": "SoundCloud comme seconde source pour la recherche, la liste de suivi et les téléchargements – avec ses propres limites, compteurs et blocage temporaire, indépendants de YouTube.",
    "network": "Le PO-Token identifie les requêtes comme provenant d’un vrai navigateur et réduit le risque de blocage anti-bot.",
    "schedule": "Quand la liste de suivi est vérifiée automatiquement – dans l’app et via le Planificateur de tâches Windows.",
    "appearance": "Aspect et ambiance. Les modifications sont prévisualisées immédiatement et ne deviennent définitives qu’après enregistrement.",
    "maintenance": "Versions, mises à jour, base de données.",
    "festivals": "Reconnaît le festival ou la série, l’année, la scène et le type de set à partir des titres enregistrés – hors ligne, sans la moindre requête supplémentaire.",
    "playback": "Lecteur intégré, harmonisation du volume, positions mémorisées et analyse hors ligne de vos fichiers.",
    "notifications": "Notifications Windows pour les nouveaux sets dans la boîte de réception et les téléchargements terminés ou échoués – regroupées en un seul message, jamais une avalanche. Un clic ouvre l’app au bon endroit.",
    "mediaserver": "Après les téléchargements, demander à ton serveur Plex ou Jellyfin de réanalyser sa bibliothèque – regroupé, réseau local uniquement. Le jeton est stocké dans le Gestionnaire d’identification Windows, jamais dans config.yaml.",
    "sources": "Mixcloud et hearthis.at comme sources supplémentaires pour la recherche, la watchlist et les téléchargements – chacune avec ses propres limites, compteurs et backoff, indépendamment de YouTube et SoundCloud.",
    "reupload": "Reconnaît le même mix mis en ligne à nouveau (autre chaîne, autre plateforme, nouvel id) grâce à une empreinte audio compacte – calculée hors ligne à partir de vos fichiers, sans réseau.",
    "recognition": "Trouve les morceaux joués dans un mix : hors ligne avec vos propres morceaux, en option avec un service de reconnaissance pour les trous. Vous vérifiez chaque proposition avant que quoi que ce soit ne soit écrit."
  },
  "set": {
    "default": "Par défaut",
    "range": "Plage",
    "browse": "Parcourir",
    "not_set": "non défini",
    "saving": "Enregistrement …",
    "discard": "Annuler les modifications",
    "tab_reset": "Réinitialiser l’onglet",
    "tab_reset_title": "Remet tous les champs de cet onglet à leurs valeurs par défaut (effectif seulement après « Enregistrer »)",
    "state_clean": "Tout est enregistré",
    "state_dirty": {
      "one": "{n} modification non enregistrée",
      "other": "{n} modifications non enregistrées"
    },
    "state_errors": {
      "one": "{n} erreur – à corriger",
      "other": "{n} erreurs – à corriger"
    },
    "h": {
      "collector": "Collecteur de festivals",
      "search": "Recherche",
      "duration": "Durée et période",
      "keywords": "Mots-clés",
      "display": "Affichage",
      "cover": "Pochette",
      "chapters": "Chapitres et liste des pistes",
      "tags": "Étiquettes",
      "soundcloud": "SoundCloud",
      "playback": "Lecture",
      "pauses": "Pauses et bande passante",
      "limits": "Limites",
      "backoff": "Blocage temporaire en cas de blocage",
      "po": "Fournisseur de PO-Token",
      "fallback": "Solutions de contournement",
      "in_app": "Dans l’app",
      "task": "Planificateur de tâches Windows",
      "updates": "Mises à jour",
      "app_update": "Mise à jour de l’app",
      "release_notes": "Notes de version",
      "database": "Base de données",
      "reset": "Réinitialisation",
      "detection": "Détection",
      "series": "Séries",
      "backfill": "Tout lire (une fois)",
      "loudness": "Volume",
      "memory": "Mémoire et forme d’onde",
      "analysis": "Analyse (hors ligne, ffmpeg)",
      "playlists": "Playlists (M3U8)",
      "notify_events": "Me prévenir pour",
      "quiet": "Heures calmes",
      "ms_paths": "Chemins & moment",
      "more_sources": "Mixcloud & hearthis.at",
      "fingerprint": "Empreinte",
      "pace": "Rythme YouTube",
      "backup": "Sauvegarde et restauration",
      "care": "Importer et vérifier",
      "diagnostics": "Diagnostic",
      "tempo": "BPM et tonalité (hors ligne)",
      "setup": "Assistant de configuration",
      "dj_export": "Export DJ",
      "recog_index": "Vos morceaux",
      "recog_scan": "Analyse",
      "recog_service": "Service de reconnaissance (facultatif)"
    },
    "general": {
      "language": {
        "label": "Langue",
        "help": "Langue de l’interface et des messages. « Automatique » suit la langue d’affichage de Windows (sinon l’anglais). La vue est reconstruite juste après l’enregistrement."
      },
      "start_view": {
        "label": "Vue de démarrage",
        "help": "Quelle vue s’ouvre au démarrage."
      },
      "log_level": {
        "label": "Niveau de journalisation",
        "help": "Niveau de détail du fichier journal et du journal en direct. DEBUG uniquement pour le dépannage."
      },
      "confirm_delete": {
        "label": "Confirmer la suppression",
        "help": "Demander avant de supprimer un mix de la bibliothèque (entrée + fichier)."
      }
    },
    "player": {
      "mode": {
        "label": "Lire avec",
        "help": "Ce qu’utilise ▶ dans la bibliothèque. Le lecteur intégré affiche les chapitres comme repères de saut et continue la lecture quand vous changez de vue. L’autre option est disponible par entrée dans le menu."
      },
      "normalize": {
        "label": "Harmoniser le volume",
        "help": "Joue chaque set au même volume perçu (ReplayGain issu de l’analyse hors ligne ou des tags existants). Jamais de saturation : le gain est limité par le true peak mesuré."
      },
      "target_lufs": {
        "label": "Volume cible",
        "help": "−18 LUFS est la référence ReplayGain 2.0. Plus haut (p. ex. −14) = plus fort, mais davantage de sets atteignent leur limite de crête."
      },
      "resume": {
        "label": "Mémoriser la position",
        "help": "Par set, hors des 30 premières et dernières secondes. « Demander » propose de reprendre, « Automatique » reprend sans rien demander. La bibliothèque affiche les cinq derniers sets inachevés."
      },
      "waveform": {
        "label": "Forme d’onde comme barre de lecture",
        "help": "Affiche le set sous forme d’onde avec les repères de la tracklist. Calculée une fois par fichier avec ffmpeg (à la première lecture ou lors de l’analyse) ; sinon la barre simple."
      }
    },
    "search": {
      "results_count": {
        "label": "Résultats par recherche",
        "help": "Nombre de résultats récupérés par une recherche (légère). Plus de résultats = plus de charge sur YouTube."
      },
      "append_year": {
        "label": "Ajouter l’année à la recherche",
        "help": "Avec la période « Année précise », l’année est ajoutée au terme de recherche (p. ex. « hardcore liveset 2013 »). YouTube trouve ainsi plus de mixes de cette année."
      }
    },
    "filters": {
      "min_duration": {
        "label": "Durée minimale",
        "help": "Les vidéos plus courtes ne sont jamais considérées comme un mix."
      },
      "max_duration": {
        "label": "Durée maximale",
        "help": "0 = illimité."
      },
      "upload_period": {
        "label": "Période de mise en ligne",
        "help": "Quelles mises en ligne sont affichées par défaut. « Année précise » n’affiche que les mixes d’une année, « Personnalisé » une plage du/au."
      },
      "upload_year": {
        "label": "Année",
        "help": "Un mix est retenu si l’année de mise en ligne correspond ou si l’année figure dans le titre. La recherche YouTube n’indique qu’une date approximative – ±1 an s’applique alors."
      },
      "upload_from": {
        "label": "Du",
        "help": "Date de mise en ligne la plus ancienne. Vide = ouvert."
      },
      "upload_to": {
        "label": "Au",
        "help": "Date de mise en ligne la plus récente. Vide = ouvert. Pour les dates approximatives, une tolérance de ±1 an s’applique aux deux bornes."
      },
      "include_keywords": {
        "label": "Mots-clés à inclure",
        "help": "Au moins un doit apparaître dans le titre. Vide = tout autoriser. Entrée ou virgule pour ajouter."
      },
      "exclude_keywords": {
        "label": "Mots-clés à exclure",
        "help": "Si l’un d’eux apparaît dans le titre, la vidéo est écartée."
      },
      "match_description": {
        "label": "Chercher dans la description",
        "help": "Vérifie aussi les mots-clés dans la description de la vidéo. Les requêtes légères ne la fournissent souvent pas."
      },
      "hide_done_ignored": {
        "label": "Masquer téléchargés et ignorés",
        "help": "Masque dans les résultats les vidéos déjà téléchargées et ignorées."
      },
      "apply_channel_blacklist": {
        "label": "Appliquer la liste noire de chaînes",
        "help": "Ne jamais afficher les vidéos des chaînes bloquées."
      },
      "hide_cross_platform_duplicates": {
        "label": "Masquer les doublons entre plateformes",
        "help": "Masque les résultats probablement déjà téléchargés ou en file depuis l’autre plateforme (YouTube ou SoundCloud) – même durée (±5 s) et titre très proche. Désactivé : ils apparaissent avec la mention « Probablement déjà téléchargé »."
      }
    },
    "blacklist": {
      "label": "Chaînes bloquées",
      "help": "Vous bloquez des chaînes via le menu d’une carte. Ici, vous pouvez les débloquer.",
      "none": "Aucune chaîne bloquée",
      "unblock": "Débloquer"
    },
    "genres": {
      "add": "Genre",
      "up": "Priorité plus haute",
      "down": "Priorité plus basse",
      "delete": "Supprimer le genre",
      "color": "Choisir la couleur",
      "name_ph": "Nom",
      "kw_ph": "+ mot-clé",
      "fallback": "Repli – s’applique quand aucun mot-clé ne correspond. Toujours présent, toujours en dernier."
    },
    "download": {
      "audio_format": {
        "label": "Format de sortie",
        "help": "MP3, ou conserver l’original de YouTube sans conversion."
      },
      "mp3_quality": {
        "label": "Qualité MP3",
        "help": "320 kbit/s CBR est le plus compatible, V0 VBR économise un peu d’espace."
      },
      "embed_cover": {
        "label": "Intégrer la pochette",
        "help": "Écrit la miniature, recadrée en carré, dans le fichier comme pochette."
      },
      "write_cover_jpg": {
        "label": "Enregistrer aussi cover.jpg",
        "help": "Pour les serveurs multimédias qui lisent la pochette du dossier."
      },
      "write_cue": {
        "label": "Écrire un fichier .cue",
        "help": "Liste des pistes d’après les chapitres ou les horodatages de la description, à côté du fichier audio."
      },
      "write_id3_chapters": {
        "label": "Écrire les chapitres ID3",
        "help": "Intègre les repères de chapitre (CHAP/CTOC) directement dans le MP3."
      },
      "keep_original_soundcloud": {
        "label": "Conserver l’original SoundCloud",
        "help": "Enregistre l’audio SoundCloud tel quel (AAC 160 kbit/s en .m4a, MP3 128 kbit/s en .mp3) – pas de seconde conversion avec perte. Désactivé : comme « Format de sortie »."
      },
      "keep_original_mixcloud": {
        "label": "Garder l’original Mixcloud",
        "help": "Enregistrer l’audio Mixcloud tel quel (AAC, généralement 64–128 kbps, en .m4a) – pas de seconde conversion avec perte. Désactivé : comme « Format de sortie »."
      },
      "keep_original_hearthis": {
        "label": "Garder l’original hearthis.at",
        "help": "Enregistrer le flux hearthis.at tel quel (MP3) – pas de seconde conversion avec perte. Désactivé : comme « Format de sortie »."
      }
    },
    "storage": {
      "target_dir": {
        "label": "Dossier cible",
        "help": "Racine du stockage musical. Les fichiers temporaires sont conservés dans « .tmp » en dessous. Dans la version portable, un chemin relatif comme « .\\Music » est résolu par rapport au dossier de l’app (p. ex. sur une clé USB)."
      },
      "path_template": {
        "label": "Modèle de chemin",
        "help": "Relatif au dossier cible, sans extension de fichier. « / » sépare les dossiers. {id} doit être inclus (pour SoundCloud « sc-<id> »). {platform} devient « YouTube » ou « SoundCloud » – p. ex. comme dossier racine pour séparer les sources."
      },
      "max_title_length": {
        "label": "Longueur max. du titre",
        "help": "Les titres plus longs sont raccourcis dans le nom du fichier."
      },
      "max_path_length": {
        "label": "Longueur max. du chemin",
        "help": "Chemin complet, dossier cible inclus. Sans configuration supplémentaire, Windows autorise 259 caractères."
      },
      "artist_from_title": {
        "label": "Lire l’artiste dans le titre",
        "help": "Reconnaît les motifs « ARTISTE @ ÉVÉNEMENT » et « ARTISTE - TITRE », sinon utilise le nom de la chaîne."
      },
      "title_cleanup_patterns": {
        "label": "Nettoyer le titre",
        "help": "Expressions régulières dont les correspondances sont retirées du titre. Entrée pour ajouter.",
        "ph": "+ regex"
      },
      "album_from_edition": {
        "label": "Album = édition",
        "help": "Écrit l’édition (p. ex. « Defqon.1 2024 ») comme tag d’album, pour que Plex et Jellyfin affichent tous les sets d’un festival comme un seul album. Désactivé : album = titre, comme avant."
      }
    },
    "path_preview": {
      "label": "Aperçu",
      "help": "Cliquez sur les espaces réservés pour les insérer dans le modèle de chemin.",
      "fest": "{festival}, {event_year} et {stage} ne sont remplis que si un festival est attribué. Sinon ils disparaissent, avec les séparateurs restants et les dossiers vides."
    },
    "throttle": {
      "sleep_requests": {
        "label": "Pause entre les requêtes",
        "help": "Temps d’attente entre les requêtes de métadonnées (recherche, liste de suivi)."
      },
      "sleep_interval": {
        "label": "Pause de téléchargement – minimum",
        "help": "Après chaque téléchargement suit une pause aléatoire entre le minimum et le maximum."
      },
      "max_sleep_interval": {
        "label": "Pause de téléchargement – maximum",
        "help": "Borne supérieure de la pause aléatoire."
      },
      "limit_rate_mb": {
        "label": "Débit de téléchargement",
        "help": "Bande passante maximale. 0 = illimité (déconseillé)."
      },
      "max_downloads_per_run": {
        "label": "Téléchargements max. par exécution",
        "help": "Le reste demeure dans la file."
      },
      "max_downloads_per_day": {
        "label": "Téléchargements max. par jour",
        "help": "Le compteur couvre ensemble les téléchargements manuels et automatiques."
      },
      "max_searches_per_hour": {
        "label": "Recherches max. par heure",
        "help": "Protège contre une recherche en continu par inadvertance."
      },
      "backoff_initial_hours": {
        "label": "Blocage temporaire – valeur initiale",
        "help": "Durée de blocage après un HTTP 429 ou « confirmez que vous n’êtes pas un robot »."
      },
      "backoff_max_hours": {
        "label": "Blocage temporaire – maximum",
        "help": "La durée de blocage double à chaque nouveau blocage jusqu’à cette valeur."
      },
      "pace": {
        "label": "Rythme YouTube",
        "help": "Jusqu’où HCLoader peut solliciter YouTube. Concerne uniquement YouTube ; les autres plateformes gardent leurs propres valeurs. Les requêtes passent toujours l’une après l’autre, et un HTTP 429 / contrôle anti-bot déclenche toujours le blocage temporaire."
      },
      "resolve_missing_per_search": {
        "label": "Charger les détails manquants par recherche",
        "help": "Après une recherche, les résultats YouTube sans durée sont chargés un par un en arrière-plan (quota horaire propre, voir ci-dessous). En « Doux », au plus ce nombre par recherche ; « Plus de résultats et de détails » et « Sans ménagement » les chargent tous. 0 = désactivé."
      },
      "max_details_per_hour": {
        "label": "Recherches de détails par heure",
        "help": "Quota horaire propre pour compléter les résultats sans durée ; les recherches gardent leur propre limite. 0 = aucune recherche automatique. « Plus de résultats et de détails » le porte à au moins 120, « Sans ménagement » le supprime."
      }
    },
    "backoff": {
      "none": "Aucun blocage temporaire actif ({p})",
      "none_detail": "La recherche, la liste de suivi et les téléchargements depuis {p} sont autorisés.",
      "active": "Blocage temporaire actif ({p})",
      "active_detail": "jusqu’à {t} · encore {rest} · niveau {level}",
      "blocked": "{p} a signalé un blocage. La recherche, la liste de suivi et les téléchargements depuis {p} sont bloqués jusqu’à l’expiration du délai.",
      "clear": "Lever manuellement",
      "sc_off": "SoundCloud est désactivé",
      "sc_off_detail": "Pas de recherche SoundCloud, pas de vérification de la liste de suivi et pas de téléchargements depuis SoundCloud.",
      "p_off": "{p} est désactivé",
      "p_off_detail": "Pas de recherche {p}, pas de vérification de la liste de suivi et pas de téléchargements depuis {p}."
    },
    "soundcloud": {
      "enabled": {
        "label": "Utiliser SoundCloud",
        "help": "Désactivé : pas de recherche SoundCloud, pas de vérification des sources SoundCloud et pas de téléchargements SoundCloud. Ce qui est déjà téléchargé reste dans la bibliothèque."
      },
      "sleep_requests": {
        "label": "Pause entre les requêtes",
        "help": "Temps d’attente entre les requêtes de métadonnées vers SoundCloud (recherche, liste de suivi)."
      },
      "sleep_interval": {
        "label": "Pause de téléchargement – minimum",
        "help": "Après chaque téléchargement SoundCloud suit une pause aléatoire entre le minimum et le maximum."
      },
      "max_sleep_interval": {
        "label": "Pause de téléchargement – maximum",
        "help": "Borne supérieure de la pause aléatoire."
      },
      "limit_rate_mb": {
        "label": "Débit de téléchargement",
        "help": "Bande passante maximale. 0 = illimité (déconseillé)."
      },
      "max_downloads_per_run": {
        "label": "Téléchargements max. par exécution",
        "help": "Compteur distinct pour SoundCloud. Le reste demeure dans la file."
      },
      "max_downloads_per_day": {
        "label": "Téléchargements max. par jour",
        "help": "Compteur distinct pour SoundCloud, téléchargements manuels et automatiques confondus."
      },
      "max_searches_per_hour": {
        "label": "Recherches max. par heure",
        "help": "Compteur distinct pour SoundCloud."
      },
      "backoff_initial_hours": {
        "label": "Blocage temporaire – valeur initiale",
        "help": "Durée de blocage après que SoundCloud a signalé trop de requêtes (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Blocage temporaire – maximum",
        "help": "La durée de blocage double à chaque nouveau blocage jusqu’à cette valeur."
      }
    },
    "ladder": {
      "label": "Niveaux",
      "help": "Comment la durée de blocage augmente avec les valeurs actuelles.",
      "reset": "Réinitialisé après une exécution réussie",
      "invalid": "Valeurs non valides"
    },
    "network": {
      "po_token_mode": {
        "label": "Mode",
        "help": "Plugin bgutil pour yt-dlp. Script lance Deno au besoin, HTTP maintient un serveur local en fonctionnement."
      },
      "po_token_port": {
        "label": "Port HTTP",
        "help": "Mode HTTP uniquement. Le serveur écoute sur 127.0.0.1."
      },
      "po_token_ttl_hours": {
        "label": "Validité du token",
        "help": "Passé ce délai, un nouveau token est généré. La valeur est arrondie à l’heure entière (au moins 1 h)."
      },
      "cookies_from_browser": {
        "label": "Cookies du navigateur",
        "help": "Connecte yt-dlp avec la session de votre navigateur. À activer uniquement si cela ne fonctionne plus sans."
      },
      "proxy": {
        "label": "Proxy",
        "help": "Facultatif, p. ex. socks5://127.0.0.1:1080. Vide = connexion directe.",
        "ph": "aucun proxy"
      }
    },
    "po": {
      "active": "PO-Token actif",
      "inactive": "PO-Token inactif",
      "error": "Erreur PO-Token",
      "mode": "Mode",
      "test": "Tester",
      "testing": "Test en cours …",
      "test_ok": "Test réussi.",
      "test_fail": "Échec du test.",
      "unsaved": "Le test utilise les paramètres enregistrés. Enregistrez d’abord vos modifications."
    },
    "cookies": {
      "warn_off": "<b>Recommandé : désactivé.</b> Combiner PO-Token et cookies du navigateur peut poser problème.",
      "warn_on": "<b>Contournement actif.</b> Combiner PO-Token et cookies du navigateur peut provoquer des erreurs ou des blocages, et votre compte YouTube est utilisé pour les requêtes. Désactivez-le dès que cela fonctionne sans. Les cookies n’atterrissent jamais dans le journal."
    },
    "schedule": {
      "in_app_check": {
        "label": "Vérifier pendant que l’app est ouverte",
        "help": "La liste de suivi est vérifiée à l’intervalle configuré tant que la fenêtre est ouverte."
      },
      "watchlist_interval_hours": {
        "label": "Intervalle",
        "help": "Délai entre deux vérifications dans l’app."
      },
      "entries_per_source": {
        "label": "Entrées par source",
        "help": "Combien des entrées les plus récentes sont récupérées (légèrement) à chaque vérification (valeur par défaut pour les nouvelles sources)."
      },
      "task_scheduler_enabled": {
        "label": "Utiliser le Planificateur de tâches",
        "help": "Vérifie aussi la liste de suivi quand l’app est fermée (headless). Activé par « Créer la tâche »."
      },
      "task_time": {
        "label": "Heure",
        "help": "Heure de démarrage quotidienne de la tâche planifiée."
      }
    },
    "next": {
      "title": "Prochaine vérification",
      "off": "Aucune vérification automatique",
      "off_detail": "Ni la vérification dans l’app ni la tâche Windows ne sont actives. La liste de suivi n’est vérifiée que manuellement.",
      "app_detail": "Dans l’app, toutes les {h} h – tant que HCLoader est ouvert.",
      "task_detail": "Via le Planificateur de tâches Windows, chaque jour à {time} – même quand l’app est fermée.",
      "any_detail": "La plus proche entre l’intervalle de l’app et la tâche Windows.",
      "also_task": "Aussi : tâche Windows chaque jour à {time}.",
      "also_app": "Aussi dans l’app toutes les {h} h.",
      "pending": "Pas encore planifié",
      "pending_detail": "L’app fixe la prochaine date dès qu’elle a vérifié la liste de suivi pour la première fois.",
      "due": "Dû – démarre sous peu",
      "backoff": "<b>Blocage temporaire actif.</b> Aucune vérification jusqu’à {t} ; la date est rattrapée ou sautée ensuite.",
      "unsaved": "Les modifications de planification non enregistrées ne prennent effet qu’après enregistrement."
    },
    "task": {
      "loading": "Interrogation de la tâche …",
      "registered": "Tâche enregistrée",
      "registered_detail": "{name} · chaque jour à {time} · prochaine exécution {next}",
      "none": "Aucune tâche enregistrée",
      "none_detail": "Crée une tâche Windows quotidienne à {time} (schtasks).",
      "create": "Créer la tâche",
      "remove": "Supprimer la tâche",
      "moved": "L’app a été déplacée – recréez la tâche",
      "moved_detail": "La tâche planifiée lance toujours {cmd}. La recréer utilise le dossier actuel de l’app.",
      "recreate": "Recréer la tâche",
      "unknown": "État de la tâche inconnu",
      "unknown_detail": "Le Planificateur de tâches Windows n’a pas répondu. Le réglage reste inchangé.",
      "recheck": "Vérifier à nouveau"
    },
    "appearance": {
      "reduce_effects": {
        "label": "Réduire les effets",
        "help": "Désactive les lignes de balayage, le glitch et toutes les animations."
      },
      "scanlines": {
        "label": "Lignes de balayage et bruit",
        "help": "Fine surcouche sur toute l’interface."
      },
      "pulse_bpm": {
        "label": "Pulsation de grosse caisse",
        "help": "Le rythme auquel pulse la barre de progression."
      }
    },
    "pulse_preview": {
      "label": "Aperçu",
      "help": "Voici comment pulse un téléchargement en cours.",
      "off": "Effets réduits"
    },
    "versions": {
      "plugin": "Plugin PO-Token",
      "was": "auparavant {v}"
    },
    "update": {
      "label": "yt-dlp et plugin",
      "help": "YouTube change constamment. En cas d’erreur, mettez d’abord à jour (pip dans le venv).",
      "button": "Mettre à jour yt-dlp et le plugin",
      "running": "Mise à jour …",
      "last_check": "Dernière vérification",
      "restart": "<b>Redémarrage requis.</b> yt-dlp a été mis à jour. La recherche et les téléchargements sont bloqués jusqu’au redémarrage de HCLoader ; la file est conservée.",
      "restart_title": "Redémarrage requis",
      "restart_text": "yt-dlp a été mis à jour. Fermez et redémarrez HCLoader – d’ici là, la recherche et les téléchargements sont bloqués, la file est conservée.",
      "out_live": "Sortie · en cours depuis {t}",
      "out_done": "Sortie · terminé après {t}",
      "out_failed": "Sortie · échec",
      "out_last": "Sortie",
      "waiting": "Démarrage de pip …"
    },
    "maintenance": {
      "check_updates_on_start": {
        "label": "Rechercher des mises à jour au démarrage",
        "help": "yt-dlp et plugin PO-Token, au plus une fois par jour."
      },
      "check_app_updates_on_start": {
        "label": "Rechercher des mises à jour de HCLoader au démarrage",
        "help": "Interroge GitHub une fois par démarrage pour une nouvelle version. Rien n’est téléchargé tant que vous ne cliquez pas."
      },
      "apply_update_on_exit": {
        "label": "Installer la mise à jour à la fermeture",
        "help": "Une mise à jour téléchargée est installée à la fermeture de HCLoader (« Plus tard »). Désactivé : elle est proposée à nouveau au prochain démarrage."
      },
      "update_repo": {
        "label": "Source des mises à jour (GitHub)",
        "help": "Dépôt au format « propriétaire/dépôt ». À modifier uniquement pour des forks."
      },
      "import_fingerprint": {
        "label": "Import : comparer par l’audio",
        "help": "Les fichiers sans id sont comparés par leur empreinte audio (nécessite ffmpeg)."
      },
      "import_move": {
        "label": "Import : déplacer dans le dossier musique",
        "help": "Valeur par défaut pour les nouveaux imports. Désactivé : les fichiers restent où ils sont."
      },
      "backup_folder": {
        "label": "Dossier des sauvegardes",
        "help": "Où les sauvegardes sont enregistrées. Vide : « backups » dans le dossier de données.",
        "ph": "vide = dossier de données\\backups"
      }
    },
    "db": {
      "label": "Base de données",
      "help": "État de toutes les vidéos, sources et exécutions. Une sauvegarde copie le fichier dans le dossier « backups ».",
      "backup": "Créer une sauvegarde de la BD",
      "backing_up": "Sauvegarde …",
      "open": "Dossier des données",
      "open_logs": "Dossier des journaux",
      "open_title": "Ouvrir le dossier contenant la base de données, la configuration et les sauvegardes",
      "open_logs_title": "Ouvrir le dossier contenant les fichiers journaux",
      "info": {
        "one": "{n} entrée · {mb} Mo",
        "other": "{n} entrées · {mb} Mo"
      },
      "last": "Dernière sauvegarde",
      "never": "aucune pour l’instant",
      "keep": "Les 10 sauvegardes les plus récentes sont conservées, les plus anciennes sont supprimées à la sauvegarde suivante.",
      "backups": "Sauvegardes",
      "backups_more": "+ {n} plus anciennes dans le dossier « backups »",
      "fresh": "nouvelle"
    },
    "reset_all": {
      "label": "Tous les paramètres",
      "help": "Remet tous les onglets à leurs valeurs par défaut. La base de données et les fichiers musicaux ne sont pas touchés.",
      "button": "Tout réinitialiser"
    },
    "festivals": {
      "collector_searches_per_hour": {
        "label": "Recherches par heure",
        "help": "« Chercher les sets manquants » répartit ses recherches régulièrement (10 = une toutes les 6 min). La limite globale de recherches par heure s’applique aussi."
      },
      "collector_results_per_search": {
        "label": "Résultats par recherche",
        "help": "Combien de résultats une recherche d’un set manquant examine (une requête par recherche)."
      },
      "collector_auto_confirm": {
        "label": "Confirmer automatiquement à partir de",
        "help": "À partir de cette confiance, un résultat compte sans votre confirmation – uniquement avec le DJ, le festival et l’année dans le titre. Tout ce qui est en dessous attend un clic."
      },
      "detect": {
        "label": "Détecter automatiquement",
        "help": "Attribue festival ou série, année, scène et type de set aux nouveaux résultats et téléchargements. Les valeurs définies à la main ne sont jamais écrasées."
      },
      "min_confidence": {
        "label": "Seuil de détection",
        "help": "Certitude à partir de laquelle une correspondance est attribuée. En dessous, elle n’apparaît que comme suggestion à accepter."
      },
      "year_from_upload_date": {
        "label": "Année d’après la date de mise en ligne",
        "help": "Si le titre ne contient pas d’année, l’année de mise en ligne est utilisée (compte comme moins sûr)."
      },
      "match_description": {
        "label": "Chercher aussi dans la description",
        "help": "Cherche aussi les noms de festivals dans la description enregistrée."
      },
      "extra_stages": {
        "label": "Scènes supplémentaires",
        "help": "Noms de scène en plus de ceux intégrés (RED, BLUE, BLACK, UV, Mainstage …).",
        "ph": "+ scène"
      }
    },
    "fest_types": {
      "label": "Termes personnels de type de set",
      "help": "Mots du titre qui indiquent un type de set. Ils sont vérifiés avant les termes intégrés.",
      "ph": "Terme dans le titre",
      "add": "Terme"
    },
    "fest_test": {
      "label": "Tester un titre",
      "help": "Montre ce que la détection trouve dans un titre. Rien n’est enregistré ; les paramètres enregistrés s’appliquent.",
      "ph": "p. ex. Defqon.1 2024 | RED | Closing Ceremony",
      "none": "Rien détecté",
      "assigned": "serait attribué",
      "suggested": "suggestion seulement"
    },
    "fest_status": {
      "title": "{assigned} mixes attribués sur {total}",
      "last": "Dernier passage",
      "help": "S’exécute hors ligne sur la bibliothèque existante. Les valeurs manuelles restent ; les fichiers ne sont ni réétiquetés ni déplacés.",
      "button": "Attribuer les festivals maintenant",
      "running": "Attribution … {done} / {total}"
    },
    "series": {
      "hint": "Festivals, émissions de radio et podcasts connus. Les modifications de cette liste sont enregistrées immédiatement.",
      "add": "Série",
      "show_hidden": "Afficher les masquées",
      "reset_all": "Réinitialiser les séries intégrées",
      "builtin": "intégrée",
      "own": "perso",
      "modified": "modifiée",
      "hidden": "masquée",
      "no_aliases": "aucun alias",
      "enable": "Détecter cette série",
      "hide": "Masquer",
      "restore": "Restaurer",
      "new_title": "Nouvelle série",
      "edit_title": "Modifier la série",
      "name": "Nom",
      "kind": "Type",
      "default_genre": "Genre par défaut",
      "aliases": "Alias",
      "aliases_help": "Autres graphies. Une occurrence dans le titre suffit.",
      "weak_aliases": "Alias faibles",
      "weak_help": "Mots courants qui ne comptent qu’avec une année.",
      "variants": "Variantes",
      "variants_help": "Éditions à part, p. ex. Australia ou at Home.",
      "channels": "Chaînes de l’organisateur",
      "channels_help": "Nom, ID ou URL de la chaîne. Augmente seulement la certitude."
    },
    "watchlist": {
      "backfill_max_entries": {
        "label": "Entrées max. par source",
        "help": "« Tout lire (une fois) » dans la liste de suivi lit au plus ce nombre d’entrées d’une chaîne ou d’une playlist."
      },
      "backfill_requests_per_hour": {
        "label": "Requêtes par heure",
        "help": "Les requêtes de pages de « Tout lire » sont réparties régulièrement (120 = une toutes les 30 s) ; l’intervalle normal et le backoff s’appliquent aussi. Une exécution planifiée (Planificateur de tâches) continue pour au plus ce nombre de requêtes."
      }
    },
    "loudness": {
      "analyse_after_download": {
        "label": "Analyser après chaque téléchargement",
        "help": "Mesure le volume (EBU R128) et calcule la forme d’onde juste après un téléchargement – hors ligne, en basse priorité, un fichier à la fois."
      },
      "write_tags": {
        "label": "Écrire les tags ReplayGain",
        "help": "Écrit REPLAYGAIN_TRACK_GAIN/PEAK (MP3, M4A) ou R128_TRACK_GAIN (Opus) dans le fichier pour que d’autres lecteurs puissent l’utiliser. L’audio n’est jamais réencodé."
      },
      "waveforms": {
        "label": "Précalculer les formes d’onde",
        "help": "Calcule aussi les formes d’onde pendant l’analyse. Désactivé : seulement à la première lecture d’un set."
      }
    },
    "analysis": {
      "title": "{done} fichiers sur {total} analysés",
      "counts": "{tagged} taggés · {waves} formes d’onde · {failed} en échec",
      "help": "S’exécute hors ligne sur la bibliothèque, un fichier à la fois en basse priorité – aucun réseau, l’audio reste intact. Annulable à tout moment.",
      "button": "Analyser les nouveaux fichiers",
      "button_n": "Analyser {n} nouveaux",
      "all": "Tout réanalyser",
      "all_title": "Mesurer à nouveau chaque fichier (p. ex. après avoir remplacé des fichiers hors de l’app)",
      "running": "Analyse … {done} / {total}",
      "no_ffmpeg_title": "ffmpeg absent",
      "no_ffmpeg": "Le volume et les formes d’onde nécessitent ffmpeg (bin\\ffmpeg.exe, installé par setup.ps1). Paramètres › Maintenance indique son état."
    },
    "playlists": {
      "folder": {
        "label": "Dossier des playlists",
        "help": "Où les playlists exportées sont enregistrées. Vide = « Playlists » dans le dossier cible.",
        "ph": "« Playlists » dans le dossier cible"
      },
      "relative_paths": {
        "label": "Chemins relatifs",
        "help": "Entrées relatives à la playlist, pour qu’elle fonctionne encore si le dossier musique est déplacé (p. ex. sur une clé USB). Les fichiers sur un autre lecteur ont toujours leur chemin complet."
      },
      "sync_after_download": {
        "label": "Mettre à jour les playlists enregistrées après les téléchargements",
        "help": "Les playlists exportées avec « Tenir à jour » sont réécrites après chaque téléchargement – en local, sans réseau."
      }
    },
    "playlists_saved": {
      "label": "Playlists enregistrées",
      "help": "Chaque export est mémorisé ici. « Tenir à jour » le réécrit après les téléchargements.",
      "none": "Aucune playlist exportée – utilise « M3U » dans la bibliothèque, sur une page DJ ou dans une checklist.",
      "gone": "fichier manquant",
      "sync": "Tenir à jour",
      "sync_title": "Réécrire cette playlist après les téléchargements",
      "forget": "Retirer de la liste (le fichier reste)",
      "now": "Mettre à jour"
    },
    "notifications": {
      "enabled": {
        "label": "Notifications Windows",
        "help": "Afficher une notification dans le centre de notifications de Windows – aussi après une vérification planifiée, app fermée."
      },
      "new_sets": {
        "label": "Nouveaux sets dans la boîte",
        "help": "Une vérification de la watchlist (dans l’app ou planifiée) a trouvé de nouveaux sets."
      },
      "downloads_done": {
        "label": "Téléchargements terminés",
        "help": "Un message par série de téléchargements avec le nombre de sets et leurs titres."
      },
      "downloads_failed": {
        "label": "Téléchargements échoués",
        "help": "Un message par série si un téléchargement a échoué. Les détails restent sous Téléchargements."
      },
      "quiet_hours": {
        "label": "Heures calmes",
        "help": "Aucune notification pendant cette période. Ce qui s’est passé est affiché ensuite en un seul résumé."
      },
      "quiet_from": {
        "label": "De",
        "help": "Début des heures calmes (24 h)."
      },
      "quiet_to": {
        "label": "À",
        "help": "Fin des heures calmes. Plus tôt que le début = passe minuit (p. ex. 22:00–07:00)."
      }
    },
    "notify": {
      "on": "Notifications activées",
      "off": "Notifications désactivées",
      "detail": "Affichées via {backend}. Plusieurs événements rapprochés deviennent une seule notification.",
      "backend_powershell": "Windows PowerShell (intégré à Windows)",
      "backend_winrt": "l’API de notifications de Windows (pywinrt)",
      "test": "Envoyer un test",
      "testing": "Envoi …",
      "test_sent": "Notification de test envoyée – regarde en bas à droite de l’écran.",
      "unavailable": "Notifications Windows indisponibles",
      "unavailable_detail": "Ce système ne peut pas les afficher (Windows PowerShell absent ou bloqué). Les événements sont seulement écrits dans le journal."
    },
    "media_server": {
      "type": {
        "label": "Serveur multimédia",
        "help": "Quel serveur doit réanalyser sa bibliothèque après les téléchargements. Désactivé = HCLoader ne contacte aucun serveur multimédia."
      },
      "url": {
        "label": "Adresse du serveur",
        "help": "Adresse dans ton réseau local, p. ex. http://192.168.1.10:32400 (Plex) ou http://nas:8096 (Jellyfin). Seule cette adresse est contactée.",
        "ph": "http://192.168.1.10:32400"
      },
      "server_root": {
        "label": "Dossier sur le serveur",
        "help": "Où le serveur voit ton dossier cible (NAS, Docker), p. ex. /data/music/HCLoader. Vide = le même chemin qu’ici. Nécessaire pour n’analyser que les nouveaux dossiers.",
        "ph": "même chemin que le dossier cible"
      },
      "delay_seconds": {
        "label": "Attendre avant l’analyse",
        "help": "Après le dernier téléchargement, attendre ce délai – plusieurs téléchargements donnent alors une seule analyse."
      },
      "verify_tls": {
        "label": "Vérifier le certificat",
        "help": "Pour les adresses https://. À désactiver uniquement pour un certificat auto-signé dans ton réseau local."
      }
    },
    "ms": {
      "off": "Aucun serveur multimédia",
      "off_detail": "Choisis Plex ou Jellyfin ci-dessous pour que sa bibliothèque soit réanalysée après les téléchargements.",
      "unsaved": "Modifications non enregistrées – l’analyse utilise les paramètres enregistrés.",
      "on": "{server} est mis à jour après les téléchargements",
      "last_ok": "Dernière analyse {t} ({n} nouveaux fichiers)",
      "last_fail": "Dernière analyse {t} échouée",
      "never": "Pas encore d’analyse",
      "all_libraries": "Toutes les bibliothèques",
      "no_secret": "Aucun jeton / clé API enregistré – saisis-le ci-dessous et teste la connexion.",
      "scan_now": "Analyser maintenant",
      "scanning": "Demande …",
      "scan_sent": "Analyse demandée – le serveur lit la bibliothèque en arrière-plan.",
      "secret_plex": {
        "label": "Jeton Plex",
        "help": "Ton X-Plex-Token (Plex Web › un élément › Infos › Afficher le XML : « X-Plex-Token= » dans l’adresse). Stocké dans le Gestionnaire d’identification Windows après un test réussi – jamais dans config.yaml ni dans le journal."
      },
      "secret_jellyfin": {
        "label": "Clé API Jellyfin",
        "help": "Tableau de bord › Clés API › « + ». Stockée dans le Gestionnaire d’identification Windows après un test réussi – jamais dans config.yaml ni dans le journal."
      },
      "secret_ph": "colle-le ici",
      "secret_kept": "enregistré – laisser vide pour le garder",
      "stored_short": "enregistré",
      "stored_title": "Stocké dans le Gestionnaire d’identification Windows",
      "forget": "Supprimer",
      "forgotten": "Jeton supprimé du Gestionnaire d’identification Windows",
      "connect": {
        "label": "Connexion",
        "help": "Vérifie l’adresse et le jeton et charge la liste des bibliothèques. Deux courtes requêtes à ton serveur, rien d’autre."
      },
      "test": "Tester la connexion",
      "testing": "Test …",
      "test_ok": "Connecté à {name} (version {v}).",
      "test_libs": "{n} bibliothèques trouvées.",
      "stored": "Jeton enregistré.",
      "library": {
        "label": "Bibliothèque",
        "help": "Quelle bibliothèque analyser. « Toutes les bibliothèques » analyse tout (plus lent sur les gros serveurs)."
      },
      "lib_paths": "Dossiers sur le serveur : {p}"
    },
    "platform": {
      "enabled": {
        "label": "Utiliser {p}",
        "help": "Désactivé : pas de recherche {p}, pas de vérification des sources {p} et pas de téléchargements {p}. Ce qui est déjà téléchargé reste dans la bibliothèque."
      },
      "sleep_requests": {
        "label": "Pause entre les requêtes",
        "help": "Temps d’attente entre les requêtes de métadonnées vers {p} (recherche, liste de suivi)."
      },
      "sleep_interval": {
        "label": "Pause de téléchargement – minimum",
        "help": "Après chaque téléchargement {p} suit une pause aléatoire entre le minimum et le maximum."
      },
      "max_sleep_interval": {
        "label": "Pause de téléchargement – maximum",
        "help": "Borne supérieure de la pause aléatoire."
      },
      "limit_rate_mb": {
        "label": "Débit de téléchargement",
        "help": "Bande passante maximale. 0 = illimité (déconseillé)."
      },
      "max_downloads_per_run": {
        "label": "Téléchargements max. par exécution",
        "help": "Compteur distinct pour {p}. Le reste demeure dans la file."
      },
      "max_downloads_per_day": {
        "label": "Téléchargements max. par jour",
        "help": "Compteur distinct pour {p}, téléchargements manuels et automatiques confondus."
      },
      "max_searches_per_hour": {
        "label": "Recherches max. par heure",
        "help": "Compteur distinct pour {p}."
      },
      "backoff_initial_hours": {
        "label": "Blocage temporaire – valeur initiale",
        "help": "Durée de blocage après que {p} a signalé trop de requêtes (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Blocage temporaire – maximum",
        "help": "La durée de blocage double à chaque nouveau blocage jusqu’à cette valeur."
      }
    },
    "reupload": {
      "enabled": {
        "label": "Détecter les re-uploads",
        "help": "Calcule hors ligne avec ffmpeg une empreinte audio compacte par set et compare les nouveaux téléchargements à votre bibliothèque. Une correspondance est marquée « Re-upload probable de … » – rien n’est supprimé automatiquement."
      },
      "fingerprint_after_download": {
        "label": "Empreinte après chaque téléchargement",
        "help": "Un fichier à la fois en priorité basse, après l’analyse du volume. Désactivé : seulement la comparaison de la bibliothèque ci-dessous."
      },
      "precheck": {
        "label": "Vérifier avant le téléchargement",
        "help": "Compare aussi, avant un téléchargement, la durée (±5 s) et le titre avec la bibliothèque sur la même plateforme – sans requête supplémentaire. Les correspondances vont dans la boîte de réception au lieu de la file et affichent « Probablement déjà téléchargé »."
      },
      "head_minutes": {
        "label": "Minutes depuis le début",
        "help": "Quelle part du début entre dans l’empreinte. Plus = plus sûr pour les sets à longue intro identique, un peu plus lent."
      },
      "windows": {
        "label": "Fenêtres supplémentaires",
        "help": "Fenêtres de 30 secondes à des moments fixes : la moitié depuis le début (5, 10, 15 … min), l’autre avant la fin (2, 6, 12 … min), pour qu’une copie avec une intro ou une outro plus longue reste alignée. Elles distinguent deux sets différents qui commencent par le même morceau. 0 = début seulement."
      },
      "min_score": {
        "label": "Seuil de correspondance",
        "help": "Part de hachages d’empreinte identiques à partir de laquelle un set compte comme re-upload. Plus bas = trouve plus, mais plus de faux positifs."
      },
      "title": "{done} fichiers sur {total} avec empreinte",
      "marks": "{open} ouverts · {linked} liés · {kept} gardés",
      "help": "Parcourt la bibliothèque hors ligne, un fichier à la fois en priorité basse – sans réseau, l’audio reste intact. Annulable à tout moment.",
      "button": "Comparer les nouveaux fichiers",
      "button_n": "Comparer {n} nouveaux",
      "all": "Tout recomparer",
      "all_title": "Recalculer chaque empreinte (p. ex. après avoir changé les fenêtres) – vos décisions restent",
      "running": "Comparaison … {done} / {total} · {found} trouvés",
      "show": "Afficher {n} dans la bibliothèque",
      "no_ffmpeg": "Les empreintes nécessitent ffmpeg (bin\\ffmpeg.exe, installé par setup.ps1). Paramètres › Maintenance indique son état."
    },
    "pace": {
      "desc_gentle": "Par défaut. Les pauses et limites ci-dessous s’appliquent telles quelles.",
      "desc_more": "Jusqu’à 100 résultats par recherche, durée/date exactes pour les résultats qui n’en ont pas, au plus 1 s entre les requêtes, 10–30 s entre les téléchargements, au moins 60 recherches par heure. Remplace les valeurs plus strictes ci-dessous.",
      "desc_unlimited": "Aucune pause entre les requêtes ou les téléchargements, aucune limite horaire de recherche, aucune limite de débit, jusqu’à 200 résultats par recherche. Les limites de téléchargement par passage et par jour restent.",
      "warn": "<b>YouTube peut à juste titre bloquer votre adresse IP – temporairement ou plus longtemps.</b> À vos risques et périls. Le blocage temporaire après HTTP 429 / contrôle anti-bot reste actif, pour ne pas insister sur un blocage."
    },
    "backup": {
      "label": "Fichier de sauvegarde",
      "help": "Un seul fichier avec base de données, réglages (sans mots de passe ni jetons), archive de téléchargement et métadonnées – p. ex. pour passer à un nouveau PC.",
      "create": "Créer une sauvegarde",
      "creating": "Enregistrement …",
      "restore": "Restaurer …",
      "restoring": "Restauration …",
      "open": "Dossier des sauvegardes",
      "open_title": "Ouvrir le dossier contenant les sauvegardes",
      "note": "Avant la restauration, l’état actuel est enregistré comme sauvegarde. Les fichiers musicaux ne font pas partie d’une sauvegarde.",
      "too_new": "Cette sauvegarde provient d’un HCLoader plus récent – veuillez d’abord mettre à jour."
    },
    "care": {
      "label": "Collection",
      "help": "Importez les mixes que vous avez déjà ou vérifiez la bibliothèque : fichiers manquants, tags abîmés.",
      "import": "Importer une collection …",
      "check": "Vérifier la bibliothèque …"
    },
    "diag": {
      "label": "Paquet de diagnostic",
      "help": "Un ZIP avec journaux, versions et réglages pour un rapport de bug.",
      "create": "Créer un paquet de diagnostic",
      "creating": "Collecte …",
      "note": "Mots de passe, jetons et cookies sont retirés ; votre nom d’utilisateur dans les chemins est remplacé. Ni musique ni base de données."
    },
    "tempo": {
      "analyse_after_download": {
        "label": "Analyser après chaque téléchargement",
        "help": "Mesure tempo et tonalité hors ligne avec ffmpeg, en basse priorité. Aucun accès réseau."
      },
      "write_tags": {
        "label": "Écrire les tags BPM/tonalité",
        "help": "TBPM et TKEY dans le fichier. « Fichiers propres » ne touche que les fichiers téléchargés par HCLoader, jamais les importés."
      },
      "genre_hint": {
        "label": "Suggestion de genre d’après le BPM",
        "help": "Les mixes non triés reçoivent une suggestion (p. ex. 200 BPM → Uptempo). Simple indication, jamais appliquée automatiquement."
      }
    },
    "tempo_status": {
      "title": "{done} fichiers sur {total} mesurés",
      "counts": "{tagged} taggés · {failed} en échec",
      "help": "Parcourt la bibliothèque hors ligne, un fichier à la fois en basse priorité. Annulable à tout moment, reprend là où il s’est arrêté.",
      "button": "Mesurer les nouveaux fichiers",
      "button_n": "Mesurer {n} nouveaux",
      "all": "Tout remesurer",
      "all_title": "Mesurer à nouveau chaque fichier (p. ex. après avoir remplacé des fichiers hors de l’application)",
      "running": "Mesure … {done} / {total}",
      "no_numpy_title": "numpy manquant",
      "no_numpy": "La détection BPM et tonalité nécessite le paquet Python numpy. Relancez setup.ps1 ou mettez l’application à jour.",
      "no_ffmpeg": "La détection BPM et tonalité nécessite ffmpeg (bin\\ffmpeg.exe, installé par setup.ps1). Paramètres › Maintenance indique son état."
    },
    "setup": {
      "label": "Assistant de configuration",
      "help": "Langue, outils, dossier musique, rythme YouTube, intérêts, suggestions de liste de suivi et analyse – pas à pas.",
      "button": "Ouvrir l’assistant de configuration"
    },
    "dj_export_open": {
      "label": "Export pour logiciel DJ",
      "help": "XML rekordbox, crates Serato, M3U8 ou CSV – écrits uniquement dans les fichiers que vous choisissez.",
      "button": "Ouvrir l’export DJ"
    },
    "dj_export": {
      "folder": {
        "label": "Dossier d’export",
        "help": "Où vont les exports XML rekordbox, CSV et M3U8. Vide = « DJ export » dans le dossier cible.",
        "ph": "« DJ export » dans le dossier cible"
      },
      "serato_folder": {
        "label": "Dossier des crates Serato",
        "help": "En général Musique\\_Serato_\\Subcrates, ou _Serato_\\Subcrates sur un disque externe. Vide = ce dossier s’il existe, sinon « Serato » dans le dossier d’export.",
        "ph": "Musique\\_Serato_\\Subcrates"
      },
      "memory_cues": {
        "label": "Memory cues",
        "help": "rekordbox : les débuts de morceaux des tracklists deviennent des memory cues."
      },
      "hot_cues": {
        "label": "Hot cues",
        "help": "rekordbox : les huit premiers débuts de morceaux deviennent aussi des hot cues A–H."
      },
      "beat_grid": {
        "label": "Beatgrid",
        "help": "rekordbox : écrire un beatgrid depuis le BPM mesuré, à partir de 0:00. Désactivé = rekordbox l’analyse."
      },
      "csv_delimiter": {
        "label": "Séparateur CSV",
        "help": "Point-virgule pour Excel avec des paramètres régionaux allemands ou suisses."
      }
    },
    "recognition": {
      "include_library": {
        "label": "Utiliser les morceaux de la bibliothèque",
        "help": "Les fichiers téléchargés jusqu’à la durée ci-dessous comptent comme morceaux et entrent dans l’index. Les plus longs sont des mixes."
      },
      "tracks_folder": {
        "label": "Dossier de morceaux supplémentaire",
        "help": "Un dossier avec vos propres morceaux (MP3, FLAC, WAV …), lu hors ligne avec ses sous-dossiers. Vide = aucun.",
        "ph": "p. ex. D:\\Musique\\Morceaux"
      },
      "max_track_minutes": {
        "label": "Morceau le plus long",
        "help": "Les fichiers jusqu’à cette durée comptent comme morceaux ; les plus longs sont traités comme des mixes et ignorés."
      },
      "pitch_range": {
        "label": "Tolérance de tempo",
        "help": "De combien un DJ a pu accélérer ou ralentir un morceau (pitch ±). Plus trouve plus, mais analyse plus lentement. 0 = tempo d’origine seulement."
      },
      "key_lock": {
        "label": "Aussi avec key lock",
        "help": "Cherche aussi les morceaux dont le tempo a changé sans changer la tonalité (master tempo / key lock). Un peu plus lent."
      },
      "service": {
        "label": "Service de reconnaissance",
        "help": "Désactivé par défaut. AudD reconnaît des morceaux absents de votre index – il faut votre propre clé API, et cela peut être payant."
      },
      "service_consent": {
        "label": "Autoriser l’envoi d’extraits",
        "help": "De courts extraits audio des trous non reconnus sont envoyés au service tiers. Sans ce consentement, rien n’est envoyé."
      },
      "service_max_per_mix": {
        "label": "Requêtes par mix",
        "help": "Au plus autant d’extraits par mix, les trous les plus longs d’abord."
      },
      "service_max_per_hour": {
        "label": "Requêtes par heure",
        "help": "Limite horaire pour tous les mixes. Si le service refuse (HTTP 429 ou limite atteinte), il fait une pause – sans nouvelle tentative."
      },
      "snippet_seconds": {
        "label": "Durée des extraits",
        "help": "Durée de chaque extrait envoyé. 10–12 s suffisent en général."
      }
    },
    "recog_status": {
      "title": "{n} morceaux à vous dans l’index",
      "detail": "{size} Mo · {folder} du dossier · {failed} illisibles",
      "help": "Créé hors ligne avec ffmpeg, un fichier après l’autre en basse priorité. Les nouveaux morceaux sont ajoutés automatiquement avant chaque analyse.",
      "button": "Mettre à jour l’index",
      "all": "Tout reconstruire",
      "all_title": "Relire tous les morceaux (p. ex. après avoir remplacé des fichiers)",
      "running": "Indexation … {done} / {total}",
      "done": "Index mis à jour : {n} morceaux ajoutés, {failed} illisibles.",
      "cancelled": "Index en pause après {n} morceaux – reprend la prochaine fois.",
      "no_tools_title": "Reconnaissance indisponible",
      "no_numpy": "La reconnaissance des morceaux nécessite le paquet Python numpy. Relancez setup.ps1 ou mettez l’app à jour.",
      "no_ffmpeg": "La reconnaissance des morceaux nécessite ffmpeg (bin\\ffmpeg.exe, installé par setup.ps1). Paramètres › Maintenance affiche son état.",
      "ram": "{ram} Mo de mémoire pendant la reconnaissance",
      "ram_high": "L’index occupe environ {ram} Mo de mémoire pendant la reconnaissance d’un mix (libérés ensuite). Un « Morceau le plus long » plus court ou moins de morceaux de dossier le réduisent.",
      "stale": "Le dossier de morceaux est inaccessible – ses morceaux restent dans l’index jusqu’à son retour."
    },
    "recog_key": {
      "label": "Clé API",
      "help": "Votre propre clé du service. Stockée dans le Gestionnaire d’identification Windows – jamais dans config.yaml ni dans le journal.",
      "ph": "Coller la clé API",
      "kept": "Enregistrée – tapez pour la remplacer",
      "save": "Enregistrer la clé",
      "stored_short": "enregistrée",
      "stored_title": "Enregistrée dans le Gestionnaire d’identification Windows",
      "session_title": "Conservée seulement jusqu’à la fermeture de l’app (pas de Gestionnaire d’identification)",
      "forget": "Oublier",
      "usage": "{hour} sur {max} requêtes cette heure · {month} ce mois",
      "backoff": "Le service a refusé des requêtes – en pause jusqu’à {time}.",
      "consent_needed": "Rien n’est envoyé tant que vous n’autorisez pas l’envoi d’extraits ci-dessus.",
      "saved": "Clé API enregistrée.",
      "forgotten": "Clé API oubliée."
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
        "auto": "Automatique (langue du système)"
      }
    },
    "player": {
      "mode": {
        "internal": "Lecteur intégré (recommandé)",
        "external": "Lecteur par défaut de Windows"
      },
      "resume": {
        "ask": "Demander",
        "auto": "Automatique",
        "off": "Désactivé"
      }
    },
    "download": {
      "audio_format": {
        "mp3": "MP3",
        "original": "Original (Opus/M4A, sans conversion)"
      },
      "mp3_quality": {
        "320": "320 kbit/s CBR",
        "v0": "V0 VBR"
      }
    },
    "network": {
      "cookies_from_browser": {
        "none": "Non",
        "edge": "Edge",
        "chrome": "Chrome",
        "firefox": "Firefox",
        "brave": "Brave"
      }
    },
    "media_server": {
      "type": {
        "off": "Désactivé",
        "plex": "Plex",
        "jellyfin": "Jellyfin"
      }
    },
    "throttle": {
      "pace": {
        "gentle": "Doux",
        "more": "Plus de résultats et de détails",
        "unlimited": "Sans ménagement"
      }
    },
    "tempo": {
      "write_tags": {
        "off": "Désactivé",
        "own": "Fichiers propres",
        "all": "Tous les fichiers"
      }
    },
    "dj_export": {
      "csv_delimiter": {
        "comma": "Virgule",
        "semicolon": "Point-virgule"
      }
    },
    "recognition": {
      "service": {
        "off": "Désactivé",
        "audd": "AudD"
      }
    }
  },
  "dlg": {
    "block": {
      "title": "Bloquer la chaîne",
      "text": "Les vidéos de « {ch} » ne seront plus affichées. Annulable sous Paramètres › Filtres et mots-clés.",
      "ok": "Bloquer"
    },
    "ignore_all": {
      "title": "Ignorer les résultats",
      "text": {
        "one": "Marquer {n} résultat de la boîte de réception comme ignoré ? Il ne sera pas téléchargé et n’apparaîtra plus dans la boîte.",
        "other": "Marquer {n} résultats de la boîte de réception comme ignorés ? Ils ne seront pas téléchargés et n’apparaîtront plus dans la boîte."
      },
      "ok": "Ignorer"
    },
    "del_source": {
      "title": "Supprimer la source",
      "text": "Retirer « {name} » de la liste de suivi ? Les mixes déjà téléchargés sont conservés."
    },
    "del_mix": {
      "title": "Supprimer le mix",
      "text": "« {title} » est retiré de la bibliothèque et le fichier est supprimé du disque :",
      "ok": "Supprimer le fichier",
      "warn": "<b>Cette action est irréversible.</b> Le fichier audio et un éventuel fichier .cue associé sont supprimés. Le mix est marqué comme « ignoré » et <b>ne sera pas téléchargé à nouveau</b>.",
      "meta": "{dur} · {size}"
    },
    "outside_mix": {
      "title": "Retirer uniquement l’entrée",
      "text": "Le fichier de « {title} » se trouve en dehors du dossier cible actuel et ne sera donc pas supprimé :",
      "ok": "Retirer uniquement l’entrée",
      "warn": "Le fichier reste intact là où il est. L’entrée disparaît de la bibliothèque, le mix est marqué comme « ignoré » et <b>ne sera pas téléchargé à nouveau</b>."
    },
    "remove_mix": {
      "title": "Retirer l’entrée",
      "text": "Le fichier de « {title} » est introuvable à l’emplacement enregistré :",
      "ok": "Retirer l’entrée",
      "warn": "L’entrée disparaît de la bibliothèque. Le mix est marqué comme « ignoré » et <b>ne sera pas téléchargé à nouveau</b>. Si le fichier se trouve ailleurs, il reste intact."
    },
    "backoff": {
      "title": "Lever le blocage temporaire",
      "ok": "Lever quand même",
      "text": "La durée de blocage vous protège : {p} a signalé que trop de requêtes étaient arrivées.",
      "warn": "<b>Ne la levez que si vous êtes sûr que le blocage est terminé.</b> Si l’app y accède de nouveau trop tôt, {p} pourrait restreindre votre IP plus longtemps, voire définitivement."
    },
    "reset_all": {
      "title": "Tout réinitialiser",
      "text": "Tous les paramètres de tous les onglets sont immédiatement remis à leurs valeurs par défaut et enregistrés.",
      "ok": "Réinitialiser"
    },
    "series_delete": {
      "title": "Supprimer la série ?",
      "text": "« {name} » et ses éditions sont supprimées.",
      "warn": {
        "one": "{n} mix perd son attribution.",
        "other": "{n} mixes perdent leur attribution."
      }
    },
    "series_hide": {
      "title": "Masquer la série ?",
      "text": "« {name} » n’est plus détectée. Vous pouvez la récupérer avec « Afficher les masquées »."
    },
    "series_reset": {
      "title": "Réinitialiser les séries intégrées ?",
      "text": "Toutes les séries intégrées reviennent à leur état d’origine, les masquées réapparaissent. Vos propres séries restent.",
      "ok": "Réinitialiser"
    },
    "reupload_del": {
      "title": "Supprimer le re-upload ?",
      "ok": "Supprimer le fichier",
      "text": "« {title} » est probablement le même mix que « {of} ». Supprimer ce fichier plus récent ?",
      "note": "L’original reste. L’entrée passe à « ignoré » et n’est plus téléchargée."
    },
    "pace": {
      "title": "Passer à « Sans ménagement » ?",
      "text": "HCLoader enverra alors ses requêtes à YouTube sans aucune pause et sans limite horaire.",
      "ok": "Utiliser à mes risques"
    },
    "restore": {
      "title": "Restaurer une sauvegarde",
      "text": "La bibliothèque, les réglages et l’archive actuels sont remplacés par ceux de la sauvegarde.",
      "file": "Fichier",
      "created": "Créée",
      "version": "HCLoader",
      "library": "Contenu",
      "counts": {
        "one": "{n} set · {sources} sources · {playlists} playlists",
        "other": "{n} sets · {sources} sources · {playlists} playlists"
      },
      "migrate": "La sauvegarde est plus ancienne (base de données version {from}) et sera mise à jour vers la version {to}.",
      "stripped": "Les mots de passe n’ont pas été enregistrés dans la sauvegarde – les actuels sont conservés.",
      "warn": "L’état actuel est d’abord enregistré comme sauvegarde. L’application se recharge ensuite.",
      "ok": "Restaurer"
    }
  },
  "toast": {
    "enqueued": {
      "one": "{n} mix ajouté à la file",
      "other": "{n} mixes ajoutés à la file"
    },
    "enqueued_none": "Rien ajouté – déjà en file ou téléchargé",
    "enqueued_skipped": "{n} ignorés",
    "queue_cancelled": "Annulé : {title}",
    "queue_removed": "Retiré : {title}",
    "queue_retry": "De nouveau en file : {title}",
    "queue_paused": "File en pause",
    "queue_resumed": "File reprise",
    "new_run": "Nouvelle exécution démarrée",
    "ignored": "Ignoré : {title}",
    "unignored": "De nouveau visible : {title}",
    "ignored_n": {
      "one": "{n} résultat ignoré",
      "other": "{n} résultats ignorés"
    },
    "opening": "Ouverture de {p} dans le navigateur …",
    "watch_added": "Ajouté à la liste de suivi : {ch}",
    "blocked": "Chaîne bloquée : {ch}",
    "genre_set": "Genre défini : {genre}",
    "done": "Téléchargé : {title}",
    "failed": "Échec : {title} – {error}",
    "wl_started": {
      "one": "Vérification de la liste de suivi ({n} source, avec limitation) …",
      "other": "Vérification de la liste de suivi ({n} sources, avec limitation) …"
    },
    "wl_started_one": "Vérification de « {name} » …",
    "wl_none": "Aucune source active – rien à vérifier",
    "wl_done": {
      "one": "Source vérifiée : rien de nouveau",
      "other": "Liste de suivi vérifiée : {n} sources, rien de nouveau"
    },
    "wl_done_found": {
      "one": "Liste de suivi vérifiée : {n} nouveau résultat",
      "other": "Liste de suivi vérifiée : {n} nouveaux résultats"
    },
    "wl_errors": {
      "one": "{n} source avec erreurs",
      "other": "{n} sources avec erreurs"
    },
    "source_added": "Source ajoutée : {name}",
    "source_saved": "Source enregistrée : {name}",
    "source_deleted": "Source supprimée : {name}",
    "retagged": "Réétiqueté : {title}",
    "retagged_moved": "Réétiqueté et déplacé : {title} → {path}",
    "deleted": "Supprimé : {title}",
    "removed": "Entrée retirée : {title}",
    "folder_opening": "Ouverture du dossier …",
    "copied": {
      "one": "{n} ligne copiée",
      "other": "{n} lignes copiées"
    },
    "copy_failed": "Copie impossible",
    "copy_none": "Aucune ligne visible",
    "settings_saved": "Paramètres enregistrés",
    "settings_errors": {
      "one": "{n} saisie non valide",
      "other": "{n} saisies non valides"
    },
    "backoff_cleared": "Blocage temporaire ({p}) levé manuellement",
    "genre_moved": "Genre : {genre} – déplacé vers {path}",
    "genre_retagged": "Genre : {genre} – étiquettes mises à jour",
    "genre_entry_only": "Genre : {genre} – seule l’entrée a été modifiée, le fichier est inaccessible",
    "genre_failed": "Le genre n’a pas pu être défini : {error}",
    "task_created": "Tâche créée dans le Planificateur de tâches Windows",
    "task_removed": "Tâche supprimée",
    "updated": "Mis à jour vers yt-dlp {v}",
    "up_to_date": "Déjà à jour (yt-dlp {v})",
    "update_failed": "Échec de la mise à jour",
    "restart_required": "Mis à jour – redémarrez HCLoader pour que la recherche et les téléchargements refonctionnent",
    "backup_done": "Sauvegarde créée : {path}",
    "reset_all": "Tous les paramètres réinitialisés",
    "festival_entry_only": "« {name} » enregistré dans l’entrée seulement – le fichier est inaccessible",
    "series_saved": "Série « {name} » enregistrée",
    "series_deleted": "Série « {name} » supprimée",
    "series_hidden": "Série « {name} » masquée",
    "series_reset": "Séries intégrées restaurées",
    "assign_done": "Festivals attribués : {assigned} nouveaux, {suggested} suggestions",
    "assign_cancelled": "Attribution annulée : {assigned} nouveaux, {suggested} suggestions",
    "analysis_done": "Volume analysé : {n} fichiers ({failed} en échec)",
    "analysis_cancelled": "Analyse annulée après {n} fichiers",
    "fp_done": "Bibliothèque comparée : {n} fichiers, {found} re-uploads probables",
    "fp_cancelled": "Comparaison annulée après {n} fichiers",
    "backup_file_done": "Sauvegarde enregistrée : {path}",
    "restored": "Sauvegarde restaurée",
    "restored_reload": "Sauvegarde restaurée – rechargement …",
    "diag_done": "Paquet de diagnostic enregistré : {path}",
    "tempo_done": "BPM et tonalité mesurés : {n} fichiers ({failed} en échec)",
    "tempo_cancelled": "Mesure des BPM annulée après {n} fichiers"
  },
  "upd": {
    "available": "Version {v} disponible",
    "available_sub": "Installée : {cur}",
    "download": "Télécharger",
    "notes": "Nouveautés",
    "later": "Plus tard",
    "close": "Fermer",
    "cancel": "Annuler",
    "retry": "Réessayer",
    "downloading": "Téléchargement de la mise à jour {v}",
    "phase_download": "Téléchargement",
    "phase_verify": "Vérification",
    "phase_prepare": "Préparation",
    "ready": "Mise à jour {v} prête",
    "ready_sub": "Pour l’installer, HCLoader est brièvement fermé puis redémarré.",
    "restart_now": "Redémarrer maintenant",
    "on_exit": "À la fermeture",
    "applying": "Installation de la mise à jour …",
    "applying_sub": "HCLoader se ferme et redémarre dans un instant.",
    "error": "Échec de la mise à jour de l’app",
    "blocked": "Mise à jour automatique impossible",
    "notes_title": "Nouveautés de la version {v}",
    "notes_empty": "Aucune note de version disponible.",
    "notes_link": "Version sur GitHub",
    "notes_all": "Afficher tous les changements",
    "notes_less": "Afficher seulement l’essentiel",
    "confirm_title": "Redémarrer maintenant ?",
    "confirm_ok": "Redémarrer",
    "confirm_text": "HCLoader est fermé, la mise à jour installée et l’app redémarrée. Un téléchargement en cours est annulé et reste dans la file. La musique, les paramètres et la base de données restent inchangés.",
    "on_exit_toast": "La mise à jour sera installée à la fermeture de HCLoader.",
    "later_toast": "La mise à jour reste prête et sera proposée à nouveau au prochain démarrage.",
    "section_label": "Version de HCLoader",
    "section_help": "Les nouvelles versions viennent de GitHub. Les données, paramètres et la musique ne sont pas touchés par les mises à jour ; une sauvegarde est créée automatiquement avant une migration de la base de données.",
    "current": "Installée",
    "latest": "Dernière",
    "checked": "Dernière vérification",
    "check_now": "Vérifier maintenant",
    "checking": "Vérification …",
    "st_idle": "À jour",
    "st_available": "Nouvelle version disponible",
    "st_checking": "Vérification …",
    "st_downloading": "Téléchargement …",
    "st_ready": "Prête à installer",
    "st_applying": "Installation …",
    "st_error": "Erreur",
    "st_unknown": "Pas encore vérifié",
    "up_to_date": "HCLoader est à jour (v{v})",
    "portable": "Version portable",
    "installed": "Installée (setup)",
    "git": "Dépôt Git",
    "from_repo": "depuis {repo} (pas la source officielle)",
    "unverified": "sans somme de contrôle (seule l’intégrité du ZIP est vérifiée)",
    "rn_label": "Notes de version",
    "rn_help": "Ce qui a changé dans chaque version, d’après les notes fournies avec cette copie (fonctionne hors ligne).",
    "rn_older": "Plus ancienne",
    "rn_newer": "Plus récente",
    "rn_pos": "{i} sur {n}",
    "rn_installed": "installée",
    "rn_empty": "Aucune note de version trouvée.",
    "rn_version": "Version",
    "notes_more": "plus"
  },
  "err": {
    "generic": "Erreur inconnue",
    "bridge": "Erreur dans « {name} » : {msg}",
    "boot": "Échec du démarrage : {msg}",
    "no_backend": "Pas de connexion au backend"
  },
  "fatal": {
    "title": "Échec de la connexion au backend",
    "text": "L’interface n’a reçu aucune réponse de la partie Python de HCLoader. Rien d’irréel n’est affiché ni enregistré.",
    "waiting": "Toujours en attente du backend …",
    "reload": "Recharger",
    "diag": "Paquet de diagnostic",
    "diag_hint": "Impossible sans le backend. Lancez HCLoader avec --diagnostics ou joignez les fichiers du dossier « logs » dans %APPDATA%\\HCLoader."
  },
  "fest": {
    "all": "Toutes les séries",
    "other": "Autres / non attribués",
    "other_hint": "Aucun festival",
    "sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "editions": {
      "one": "{n} édition",
      "other": "{n} éditions"
    },
    "suggestions": {
      "one": "{n} suggestion",
      "other": "{n} suggestions"
    },
    "all_years": "Toutes",
    "no_stage": "Sans scène",
    "kind": {
      "festival": "Festival",
      "radio": "Émission de radio",
      "podcast": "Podcast"
    },
    "set_type": {
      "live_set": "Live set",
      "closing_ceremony": "Cérémonie de clôture",
      "opening": "Ouverture",
      "endshow": "Endshow",
      "full_show": "Show complet",
      "warm_up": "Warm-up",
      "anthem": "Hymne",
      "episode": "Épisode"
    },
    "change": "modifier le festival",
    "change_manual": "défini à la main, cliquer pour modifier",
    "add": "Définir un festival ou une série",
    "suggested": "Suggestion incertaine : {name}",
    "accept": "Accepter la suggestion",
    "p_title": "Festival / série",
    "p_search": "Chercher une série …",
    "p_none": "Aucun festival",
    "p_no_match": "Aucune série trouvée",
    "p_year": "Année",
    "p_variant": "Variante",
    "p_stage": "Scène",
    "p_type": "Type de set",
    "p_apply": "Appliquer",
    "p_auto": "Revenir à l’automatique"
  },
  "backfill": {
    "action": "Tout lire (une fois)",
    "action_title": "Lire une fois toute la liste de cette source, page par page – les nouveaux résultats vont dans la boîte de réception",
    "again_title": "Tout relire – seules les entrées encore inconnues sont ajoutées",
    "search_title": "Pas pour les recherches enregistrées – une recherche renvoie au plus 100 résultats",
    "why_open": "La lecture a déjà commencé – mettez-la en pause ou annulez-la sous le nom",
    "st_pending": "En attente",
    "st_running": "Lecture …",
    "st_paused": "En pause",
    "progress": "{n} / ~{total}",
    "progress_cap": "{n} / max. {cap}",
    "added": "+{n} dans la boîte",
    "done_short": "Tout lu le {date}",
    "done_title": "Lu entièrement : {date} · {n} entrées",
    "note_title": "Dernière interruption",
    "pause": "Pause",
    "resume": "Reprendre",
    "cancel": "Annuler",
    "keep": "Continuer la lecture",
    "dlg_title": "Tout lire de « {name} » ?",
    "dlg_text": "Lit une fois toute la liste de cette source, page par page – requêtes plates et légères, via la limitation ; rien n’est téléchargé. Les résultats qui passent vos filtres vont dans la <b>boîte de réception</b>, même pour les sources en téléchargement automatique. Les vidéos déjà connues ne sont jamais ajoutées deux fois.",
    "dlg_requests": "requêtes",
    "dlg_time": "durée",
    "dlg_entries": "entrées",
    "dlg_known": "Connu depuis la dernière vérification : <b>{n}</b> entrées.",
    "dlg_unknown": "Taille inconnue – estimation prudente pour le maximum de {cap} entrées.",
    "dlg_capped": "Seules les {cap} premières entrées sont lues (Paramètres › Planification).",
    "dlg_resume": "Reprend après {n} entrées déjà lues ; leurs pages sont d’abord redemandées.",
    "dlg_headless": "Trop volumineux pour une exécution planifiée ({n} requêtes par heure) : si l’app est fermée avant la fin, la lecture ne reprend que dans l’app.",
    "dlg_pace": "Au plus {n} requêtes par heure, réparties régulièrement. Un backoff (HTTP 429 / contrôle anti-bot), la fermeture de l’app ou une erreur ne font qu’interrompre – la lecture reprend automatiquement plus tard. Vous pouvez la mettre en pause ou l’annuler à tout moment.",
    "dlg_ok": "Lancer la lecture",
    "dlg_ok_resume": "Continuer la lecture",
    "dlg_cancel_title": "Annuler la lecture ?",
    "dlg_cancel_text": "La lecture de « {name} » s’arrête et sa progression est perdue. Les résultats déjà dans la boîte restent.",
    "toast_started": "Lecture complète de « {name} » – en arrière-plan",
    "toast_done": "« {name} » lu entièrement – +{n} dans la boîte",
    "toast_paused": "« {name} » en pause – reprenez avec « Reprendre »",
    "toast_cancelled": "Lecture de « {name} » annulée"
  },
  "collector": {
    "nav": "Collecteur",
    "open_title": "Collecteur de festivals : rassembler tous les sets d’une édition avec une liste de contrôle",
    "title": "Collecteur de festivals",
    "sub": "Tous les sets d’une édition de festival – d’après son horaire, avec une liste de contrôle",
    "back_library": "Retour à la bibliothèque",
    "back_list": "Toutes les listes",
    "collect": "Rassembler cette édition",
    "collect_title": "Liste de tous les sets de {name} : trouver les sets manquants et les télécharger",
    "open_checklist": "Liste {n} / {total}",
    "sets": "Sets",
    "lists": "Listes de contrôle",
    "card_empty": "Pas encore de sets",
    "new_title": "Nouvelle liste de contrôle",
    "new_text": "Choisissez un festival et une année. Les sets viennent de la playlist de l’organisateur, d’un horaire collé ou d’un fichier fourni.",
    "new_ok": "Ouvrir la liste",
    "f_series": "Festival / série",
    "f_series_ph": "Choisir …",
    "f_series_other": "Émissions de radio et podcasts",
    "err_series": "Choisissez un festival ou une série.",
    "err_year": "Indiquez l’année de l’édition.",
    "empty_title": "Pas encore de liste",
    "empty_text": "Une liste de contrôle énumère chaque set d’une édition de festival et montre ce que vous avez déjà.",
    "step1": "Choisissez le festival et l’année ci-dessus.",
    "step2": "Importez la playlist de l’organisateur ou collez l’horaire.",
    "step3": "Décochez ce que vous ne voulez pas, cherchez les sets manquants et téléchargez.",
    "delete": "Supprimer la liste",
    "dlg_delete_title": "Supprimer la liste ?",
    "dlg_delete_text": "La liste de « {name} » est supprimée avec toutes ses lignes. Une recherche en cours s’arrête.",
    "dlg_delete_keep": "Les fichiers téléchargés, les entrées de la bibliothèque et les résultats enregistrés sont conservés.",
    "toast_deleted": "Liste « {name} » supprimée",
    "in_library": "{n} dans la bibliothèque",
    "show_library": "Afficher dans la bibliothèque ({n})",
    "more": "Plus",
    "st": {
      "found": "Trouvé",
      "queued": "En file",
      "downloaded": "Téléchargé",
      "missing": "Manquant",
      "ignored": "Ignoré"
    },
    "filter_status": "Afficher seulement : {name}",
    "sources": "Sources",
    "src_playlist": "Importer la playlist de l’organisateur",
    "src_paste": "Coller l’horaire",
    "files": "Horaires fournis",
    "src_add": "Ajouter une ligne",
    "all_stages": "Toutes les scènes",
    "all_days": "Tous les jours",
    "no_day": "Sans jour",
    "search": "Filtrer par DJ …",
    "col_dj": "DJ / set",
    "col_when": "Jour / heure",
    "col_status": "État",
    "col_match": "Vidéo trouvée",
    "source": {
      "playlist": "Playlist",
      "timetable": "Horaire",
      "file": "Fichier d’horaire",
      "manual": "Ajouté à la main"
    },
    "edited": "Modifié à la main – ces valeurs l’emportent sur les imports ultérieurs",
    "check_title": "Rassembler ce set",
    "all_title": "Tout / rien sélectionner (lignes affichées)",
    "m_none": "Pas encore recherché",
    "m_searched": "Rien trouvé ({date})",
    "confirm": "Confirmer",
    "confirm_title": "Résultat incertain – confirmez que c’est le bon set",
    "reject_title": "Pas cette vidéo – ne plus la proposer pour cette ligne",
    "reject": "Écarter le résultat",
    "candidates": "Autres résultats : {n}",
    "candidates_head": "Utiliser un autre résultat",
    "ignore": "Ignorer ce set",
    "unignore": "Ne plus ignorer",
    "delete_row": "Supprimer la ligne",
    "f_artist": "DJ / artiste",
    "f_day": "Jour",
    "f_start": "Début",
    "f_end": "Fin",
    "add_ok": "Ajouter",
    "err_artist": "Le DJ / l’artiste est obligatoire.",
    "none_title": "Aucune ligne",
    "none_text": "Aucune ligne ne correspond aux filtres actuels.",
    "rows_empty_title": "Cette liste est vide",
    "rows_empty_text": "Commencez par la playlist officielle de l’organisateur – une seule requête à plat couvre en général la plupart des sets. Ou collez l’horaire sous forme de texte.",
    "checked_of": "sur {total} cochés",
    "select_all": "Tout sélectionner",
    "select_none": "Aucun",
    "shown": "{n} lignes affichées sur {total}",
    "to_confirm": "À confirmer : {n}",
    "to_confirm_title": "Les résultats incertains attendent votre confirmation – cliquez pour n’afficher qu’eux",
    "find": "Chercher les sets manquants ({n})",
    "find_again": "Chercher à nouveau ({n})",
    "find_title": "Cherche les sets cochés sans résultat, un par un et à rythme limité – affiche d’abord une estimation",
    "find_again_title": "Tous les sets ont déjà été recherchés – chercher à nouveau ceux sans résultat",
    "find_none": "Rien à chercher – chaque set coché a un résultat",
    "find_running": "La recherche est en cours",
    "queue": "Télécharger les cochés ({n})",
    "queue_title": "Ajouter tous les sets cochés et confirmés à la file de téléchargement",
    "queue_none": "Rien à télécharger – aucun set coché avec un résultat confirmé pas encore téléchargé",
    "job_pending": "En attente",
    "job_running": "Recherche …",
    "job_paused": "En pause",
    "job_hits": "Trouvés : {n}",
    "job_cancel": "Arrêter",
    "job_resume": "Reprendre",
    "imp_running": "Lecture de la playlist …",
    "imp_entries": "Entrées : {n}",
    "imp_hint": "requête à plat, page par page",
    "imp_busy": "Une playlist est déjà en cours de lecture",
    "imp_added": "nouveaux : {n}",
    "imp_merged": "fusionnés : {n}",
    "imp_matched": "trouvés dans la bibliothèque : {n}",
    "imp_unchecked": "décochés (trop courts / aftermovie) : {n}",
    "imp_invalid": "invalides : {n}",
    "pl_title": "Importer la playlist de l’organisateur",
    "pl_text": "La playlist officielle des livesets de l’organisateur est la source la moins coûteuse : une requête à plat, rien n’est téléchargé. Chaque entrée devient une ligne confirmée ; le DJ, la scène et le type de set viennent du titre.",
    "pl_url": "Lien de la playlist",
    "pl_hint": "Playlist YouTube ou set SoundCloud. Les entrées trop courtes, les aftermovies et les bandes-annonces sont ajoutés décochés. Les lignes d’un horaire reçoivent la vidéo correspondante.",
    "pl_ok": "Importer",
    "pl_err_empty": "Collez le lien d’une playlist.",
    "toast_pl_started": "Lecture de la playlist – se poursuit en arrière-plan",
    "toast_pl_done": "Playlist lue –",
    "toast_pl_cancelled": "Import de la playlist arrêté –",
    "tt_title": "Coller l’horaire – {name}",
    "tt_text": "Collez l’horaire en texte ou en tableau. L’aperçu montre comment chaque ligne a été lue : ajustez l’interprétation ou des lignes isolées jusqu’à ce que ce soit juste. Rien n’est enregistré avant l’import.",
    "tt_input": "Horaire",
    "tt_preview": "Aperçu",
    "tt_placeholder": "Saturday – RED\n18:00 – 19:00 Headhunterz\n19:00 – 20:00 Sub Zero Project (Live)\n\nBLUE\nRebelion | 21:00–22:00",
    "tt_empty": "Les sets reconnus apparaissent ici.",
    "tt_nothing": "Aucun set reconnu pour l’instant.",
    "tt_sum": "Sets : {n}",
    "tt_days": "Jours : {n}",
    "tt_stages": "Scènes : {n}",
    "tt_skipped": "Lignes non comprises : {n}",
    "tt_ok": "Importer ({n})",
    "tt_edit_hint": "Choisissez comment une ligne est lue, corrigez les cellules ici ou ignorez une ligne. Modifier le texte collé le relit.",
    "tt_map": "Interprétation",
    "tt_map_empty": "Collez un horaire – les options de lecture apparaissent ici.",
    "tt_read_as": "Lire comme",
    "tt_mode_text": "Texte",
    "tt_mode_table": "Tableau",
    "tt_sep": "Séparateur",
    "tt_sep_tab": "Tabulation",
    "tt_sep_semicolon": "Point-virgule ;",
    "tt_sep_comma": "Virgule ,",
    "tt_sep_pipe": "Barre verticale |",
    "tt_header": "La première ligne est un en-tête",
    "tt_columns": "Colonnes",
    "tt_col": "Colonne {n}",
    "tt_col_role": "Sens de la colonne {n}",
    "tt_role_artist": "DJ / artiste",
    "tt_role_stage": "Scène",
    "tt_role_day": "Jour",
    "tt_role_time": "Heure (début–fin)",
    "tt_role_start": "Début",
    "tt_role_end": "Fin",
    "tt_role_set_type": "Type de set",
    "tt_role_ignore": "Ignorer",
    "tt_stage_from": "Scène depuis",
    "tt_stage_auto": "Automatique",
    "tt_stage_headings": "Lignes de titre",
    "tt_stage_prefix": "Début de ligne (RED : …)",
    "tt_stage_none": "Aucune scène",
    "tt_times": "Les heures sont",
    "tt_times_auto": "Automatique",
    "tt_times_start": "Début seulement",
    "tt_times_range": "Début–fin (fin = set suivant)",
    "tt_times_none": "Ignorées",
    "tt_tz": "Décalage horaire (heures)",
    "tt_tz_hint": "Ajouté à chaque heure, p. ex. 1 ou -6. 0 garde les heures collées.",
    "tt_join": "Joindre les lignes coupées",
    "tt_timed_only": "Seules les lignes avec une heure sont des sets",
    "tt_credits": "Retirer les mentions MC",
    "tt_reset": "Réinitialiser",
    "tt_remembered": "Interprétation mémorisée pour {name}",
    "tt_h_read": "Lire comme",
    "tt_h_line": "Ligne collée",
    "tt_line_role": "Comment la ligne {n} est lue",
    "tt_kind_auto": "Auto : {kind}",
    "tt_kind_reset": "Automatique",
    "tt_kind_set": "Set",
    "tt_kind_stage": "Titre de scène",
    "tt_kind_day": "Titre de jour",
    "tt_kind_ignore": "Ignorer",
    "tt_kind_skip": "Non comprise",
    "tt_kind_info": "Partie d’un set",
    "tt_kind_header": "Ligne d’en-tête",
    "tt_kind_joined": "Jointe à la ligne du dessus",
    "tt_label": "Texte du titre",
    "tt_show_all": "Afficher les {n} lignes",
    "tt_show_less": "Afficher les {n} premières lignes",
    "tt_dup": "doublon – importé une fois",
    "toast_tt": "Horaire importé –",
    "files_text": "Horaires tenus à jour dans le dépôt HCLoader et livrés avec les mises à jour. En importer un crée la liste de son édition.",
    "files_empty_title": "Aucun horaire fourni pour l’instant",
    "files_empty": "Seuls des horaires vérifiés sont livrés – cette version n’en contient aucun. Collez plutôt l’horaire sous forme de texte.",
    "files_how_title": "Contribuer un horaire",
    "files_how": "Un fichier JSON par édition avec les sets (artiste, scène, jour, début, fin) et un lien vers l’horaire officiel comme source. Envoyez-le sous forme d’issue ou de pull request sur GitHub ; le README à côté des fichiers décrit le format.",
    "files_meta": "Sets : {n} · mis à jour le {date}",
    "files_source": "source officielle",
    "files_import": "Importer",
    "files_broken": "Fichier invalide : {error}",
    "files_unknown": "Série inconnue ou masquée ici",
    "est_title": "Chercher les sets manquants – {name}",
    "est_text": "Cherche chaque set coché sans résultat, un par un : <b>DJ + festival + année</b> en recherche à plat via le limiteur. Rien n’est téléchargé.",
    "est_requests": "recherches",
    "est_left": "libres cette heure",
    "est_again": "Tous les sets ont déjà été recherchés – ceux sans résultat sont recherchés à nouveau.",
    "est_offline": "Associés gratuitement à votre bibliothèque à l’instant : {n}.",
    "est_resume": "Reprend la recherche interrompue.",
    "est_wait": "La limite de recherches de cette heure est atteinte – la première recherche démarre {t}.",
    "est_backoff": "Backoff actif jusqu’à {t} – aucune recherche ne peut démarrer avant.",
    "est_pace": "Au plus {n} recherches par heure, réparties régulièrement (environ une toutes les {min} min). Les résultats incertains attendent votre confirmation. Un backoff, la fermeture de l’app ou une erreur ne font qu’interrompre la recherche – elle reprend automatiquement.",
    "est_ok": "Lancer la recherche",
    "est_ok_resume": "Poursuivre la recherche",
    "toast_find_started": "Recherche des sets manquants de « {name} » – se poursuit en arrière-plan",
    "toast_find_done": "Recherche terminée – {n} trouvés sur {total}",
    "toast_find_cancelled": "Recherche arrêtée – « Chercher les sets manquants » la reprend",
    "toast_offline": "Associés à votre bibliothèque : {n} – aucune recherche nécessaire",
    "toast_confirmed": "« {name} » confirmé",
    "toast_rejected": "Résultat de « {name} » écarté",
    "toast_ignored": "« {name} » ignoré",
    "toast_unignored": "« {name} » est de nouveau rassemblé",
    "toast_row_added": "« {name} » ajouté",
    "toast_row_added_hit": "« {name} » ajouté – trouvé dans la bibliothèque",
    "toast_row_saved": "« {name} » enregistré",
    "toast_row_retag": "« {name} » enregistré – le fichier est retagué",
    "toast_row_deleted": "Ligne « {name} » supprimée",
    "q_none": "Rien n’a été ajouté à la file",
    "q_unconfirmed": "non confirmés : {n}",
    "q_missing": "sans résultat : {n}",
    "q_other": "non téléchargeables : {n}",
    "q_retag": "retagués : {n}",
    "export": "Playlist",
    "export_title": "Exporter les sets téléchargés de cette checklist en playlist M3U8"
  },
  "tracks": {
    "nav": "Morceaux",
    "open_title": "Quels sets jouent un morceau ? Chercher dans les tracklists de la bibliothèque",
    "title": "Morceaux",
    "sub": "Quels sets jouent ce morceau ?",
    "back": "Retour à la bibliothèque",
    "search": "Artiste ou titre, p. ex. Dragonborn",
    "n_tracks": {
      "one": "{n} morceau",
      "other": "{n} morceaux"
    },
    "n_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "status": "{tracks} dans {sets}",
    "status_last": "Lu :",
    "scan": "Lire les tracklists",
    "scan_title": "Lire les tracklists de tous les sets (hors ligne : chapitres, descriptions, fichiers CUE)",
    "rescan": "Tout relire",
    "rescan_title": "Relire les tracklists de tous les sets",
    "scan_new": "Lire les nouveaux",
    "scan_new_title": "Ne lire que les sets nouveaux ou modifiés depuis le dernier passage",
    "running": "Lecture des tracklists … {done} / {total}",
    "engine_like": "Recherche simple : ce SQLite n’a pas d’index plein texte",
    "top_title": "Morceaux les plus joués",
    "top_sub": "dans le plus de sets",
    "top_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "top_find": "Afficher les sets avec ce morceau",
    "top_empty": "Aucun morceau n’apparaît encore dans plus d’un set.",
    "results": {
      "one": "{n} set avec « {q} »",
      "other": "{n} sets avec « {q} »"
    },
    "truncated": "les {n} premiers – affinez la recherche",
    "more_hits": {
      "one": "+ {n} autre résultat",
      "other": "+ {n} autres résultats"
    },
    "no_results_title": "Aucun set ne joue « {q} »",
    "no_results_text": "Essayez une partie de l’artiste ou du titre. Seuls les sets avec tracklist (chapitres, description, fichier CUE) sont trouvés.",
    "empty_title": "Pas encore de tracklists",
    "empty_text": "HCLoader lit les tracklists dans les chapitres, descriptions et fichiers CUE de vos sets – hors ligne, sans interroger YouTube.",
    "empty_none_title": "Aucun de vos sets n’a de tracklist",
    "empty_none_text": "Les tracklists viennent des chapitres, des descriptions horodatées et des fichiers CUE. Les sets sans elles ne sont pas consultables.",
    "library_empty": "Téléchargez d’abord quelques sets – leurs tracklists apparaîtront ici.",
    "jump": "Lire à partir de {time}",
    "jump_external": "Ouvert dans le lecteur par défaut – allez à {time}",
    "no_time": "Pas d’horodatage dans la tracklist",
    "tracklist": "Tracklist",
    "tracklist_title": "Afficher toute la tracklist de ce set",
    "panel_source": "Source : {source}",
    "source_chapters": "chapitres",
    "source_description": "description",
    "source_id3": "chapitres ID3",
    "source_cue": "fichier CUE",
    "source_none": "aucune",
    "panel_empty": "Ce set n’a pas de tracklist",
    "panel_empty_hint": "Ni chapitres, ni description avec tracklist, ni fichier CUE trouvés.",
    "close": "Fermer",
    "id_track": "Morceau inédit ou non identifié (ID)",
    "play_set": "Lire le set depuis le début",
    "toast_done": "Tracklists lues : {sets}, {tracks}",
    "toast_cancelled": "Lecture des tracklists annulée",
    "source_recognised": "reconnue"
  },
  "pl": {
    "title": "Exporter la playlist",
    "export": "Exporter",
    "overwrite": "Remplacer",
    "exists": "Une playlist de ce nom existe déjà dans ce dossier. « Remplacer » l’écrase.",
    "nothing": "Rien à exporter – aucun set téléchargé ici.",
    "missing": "{n} fichiers manquants – ignorés",
    "name": "Nom du fichier",
    "folder": "Dossier",
    "browse": "Parcourir …",
    "paths": "Chemins dans la playlist",
    "relative": "Relatifs",
    "absolute": "Absolus",
    "relative_help": "Relatifs à la playlist – elle continue de fonctionner si tu déplaces tout le dossier musique. Les fichiers sur un autre lecteur sont écrits avec leur chemin complet.",
    "absolute_help": "Chemins complets – la playlist peut être rangée n’importe où, mais ne marche plus si la musique est déplacée.",
    "sync": "Tenir à jour après les téléchargements",
    "sync_help": "Réécrite automatiquement après chaque téléchargement.",
    "sync_off": "Noté – prend effet quand « Mettre à jour les playlists enregistrées après les téléchargements » est activé (Paramètres › Stockage).",
    "done": "Playlist enregistrée ({sets}) : {path}",
    "skipped": "{n} manquants ignorés",
    "fallback": "{n} sur un autre lecteur avec chemin complet",
    "synced": "Playlists mises à jour : {n}",
    "sync_failed": "Playlists non mises à jour : {n} (voir le journal)"
  },
  "djs": {
    "nav": "DJ",
    "open_title": "Pages DJ : tous les artistes de ta bibliothèque, avec alias et sets b2b",
    "title": "DJ",
    "sub": "Artistes de ta bibliothèque",
    "back_library": "Retour à la bibliothèque",
    "back": "Tous les DJ",
    "add": "Ajouter un DJ / projet",
    "search": "Chercher des DJ ou alias",
    "sort": "Trier",
    "sort_sets": "Sets",
    "sort_recent": "Récents",
    "sort_name": "Nom",
    "hidden_chip": "Masqués : {n}",
    "n_festivals": "Festivals : {n}",
    "n_b2b": "b2b : {n}",
    "aka": "alias {names}",
    "unhide": "Réafficher dans la liste",
    "none_title": "Aucun DJ trouvé",
    "none_text": "Essaie un autre nom ou alias.",
    "empty_title": "Pas encore de DJ",
    "empty_text": "Les DJ sont reconnus hors ligne à partir des titres de tes sets, des checklists de festival et des chaînes d’artistes.",
    "b2b_title": "Joué ensemble (b2b) – le set compte pour chaque artiste",
    "b2b_with": "b2b avec {names}",
    "aliases": "Alias",
    "no_aliases": "Aucun alias",
    "split_title": "Séparer « {alias} » – le compter comme DJ à part",
    "play_all": "Tout lire",
    "export": "Exporter M3U",
    "export_title": "Exporter la playlist : {name}",
    "watch": "Ajouter à la liste de suivi",
    "discover": "Chercher dans Découvrir",
    "stat_sets": "Sets",
    "stat_hours": "Heures",
    "stat_festivals": "Festivals",
    "stat_years": "Années",
    "stat_b2b": "b2b",
    "other_sets": "Autres sets · {year}",
    "tracks": "Les plus joués dans ses sets",
    "track_sets": "{n}×",
    "tracks_none": "Pas encore de tracklists pour ces sets – Bibliothèque › Morceaux les lit hors ligne.",
    "play_all_external": "« Tout lire » nécessite le lecteur intégré (Paramètres › Lecture).",
    "watch_exists": "Déjà dans la liste de suivi : {name}",
    "watch_title": "Suivre {name}",
    "watch_ok": "Ajouter à la liste de suivi",
    "watch_channel": "Les nouveaux sets de la chaîne de {name} arriveront dans ta boîte de réception :",
    "watch_search": "Aucune chaîne propre connue – la liste de suivi cherchera régulièrement sur YouTube :",
    "watch_note": "Rien n’est téléchargé automatiquement. Tu peux modifier ou supprimer la source dans la liste de suivi à tout moment.",
    "watch_added": "Ajouté à la liste de suivi : {name}",
    "split_q_title": "Séparer l’alias",
    "split_q": "Compter les sets crédités « {alias} » comme un DJ distinct au lieu de {name} ?",
    "split_ok": "Séparer",
    "split_done": "« {alias} » est de nouveau un DJ à part",
    "edit": "Modifier le nom et les alias",
    "edit_title": "Modifier {name}",
    "add_title": "Ajouter un DJ ou un projet",
    "f_name": "Nom",
    "f_aliases": "Alias",
    "f_aliases_help": "Autres graphies et noms courts (p. ex. « HH »). Les sets crédités avec un alias comptent pour ce DJ.",
    "f_act_help": "Facultatif. Un duo avec « & » dans son nom (p. ex. « D-Block & S-te-Fan ») compte alors comme un seul projet et non comme un b2b.",
    "f_alias_add": "+ alias",
    "f_channel": "Chaîne propre (facultatif)",
    "f_channel_help": "URL de la chaîne YouTube ou SoundCloud – utilisée par « Ajouter à la liste de suivi ».",
    "saved": "Enregistré",
    "merge": "Fusionner avec un autre DJ …",
    "merge_title": "Fusionner {name}",
    "merge_text": "Tous les sets et graphies de {name} compteront pour le DJ choisi. Tu peux le séparer plus tard.",
    "merge_into": "Fusionner avec",
    "merge_ok": "Fusionner",
    "merge_none": "Il n’y a pas d’autre DJ avec qui fusionner.",
    "merged": "{name} fusionné",
    "hide": "Pas un DJ – masquer",
    "hidden_done": "Masqué de la liste des DJ",
    "unhidden_done": "De nouveau dans la liste des DJ",
    "sub_n": {
      "one": "{n} DJ",
      "other": "{n} DJ"
    }
  },
  "stats": {
    "title": "Statistiques",
    "sub": "Ta bibliothèque en chiffres – hors ligne, depuis la base de données",
    "range": "Période",
    "p_all": "Tout",
    "p_12m": "12 mois",
    "p_30d": "30 jours",
    "p_year": "Cette année",
    "p_custom": "Personnalisée",
    "from": "Du",
    "to": "Au",
    "n_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "sets_word": {
      "one": "set",
      "other": "sets"
    },
    "k_sets": "Sets",
    "k_hours": "Durée totale",
    "k_size": "Sur le disque",
    "k_avg": "Set moyen",
    "of_library": "sur {n} dans la bibliothèque",
    "since": "depuis le {d}",
    "days_nonstop": "{n} jours non-stop",
    "last_dl": "dernier téléchargement {d}",
    "avg_size": "{s} par set",
    "sizes_missing": {
      "one": "{n} fichier pas encore mesuré",
      "other": "{n} fichiers pas encore mesurés"
    },
    "measuring": "Mesure des tailles de fichiers … {done} / {total}",
    "h_months": "Téléchargements par mois",
    "h_years_dl": "Téléchargements par an",
    "best_month": "Meilleur : {m} ({n})",
    "h_genres": "Par genre",
    "h_sources": "Sources",
    "h_festivals": "Top festivals",
    "editions": {
      "one": "{n} édition",
      "other": "{n} éditions"
    },
    "festivals_other": "+ {n} sets de {f} autres festivals",
    "no_festivals": "Aucun set de festival sur cette période – Paramètres › Festivals & séries les attribue.",
    "h_djs": "Top DJs",
    "open_dj": "Ouvrir la page DJ de {name}",
    "no_djs": "Aucun DJ reconnu sur cette période.",
    "h_years": "Par année du set",
    "year_unknown": "{n} sans année connue",
    "h_tracks": "Morceaux les plus joués",
    "no_tracks": "Aucun morceau n’apparaît encore dans deux sets – les tracklists viennent des chapitres et descriptions (Bibliothèque › Morceaux).",
    "h_watchlist": "Activité de la watchlist",
    "w_checks": "Vérifications",
    "w_scheduled": "dont planifiées",
    "w_found": "Trouvés",
    "w_inbox": "Dans la boîte",
    "w_library": "Dans la bibliothèque",
    "w_source": "Source",
    "w_found_n": "{n} trouvés",
    "w_checks_n": "{n} vérifications",
    "w_last": "dernière vérification {t}",
    "w_none_range": "Aucune source n’a rien trouvé sur cette période.",
    "w_no_sources": "Pas encore de sources dans la watchlist.",
    "none": "Rien sur cette période.",
    "range_empty": "Rien n’a été téléchargé sur cette période – choisis-en une plus longue.",
    "error": "Statistiques indisponibles",
    "empty_title": "Pas encore de sets",
    "empty_text": "Dès que les premiers sets sont dans ta bibliothèque, tu verras ici ce que tu collectionnes – genres, festivals, DJs, heures.",
    "empty_go": "Découvrir des sets"
  },
  "reupload": {
    "tag": "Re-upload ?",
    "tag_title": "Probablement un re-upload de « {title} » ({p}, {score} % de correspondance) – cliquez pour décider",
    "linked": "Même mix",
    "linked_title": "Lié comme le même mix que « {title} » ({p})",
    "chip": "Re-uploads ({n})",
    "chip_title": "Afficher uniquement les sets marqués comme re-upload probable",
    "menu_head": "Re-upload probable de « {title} » · {score} %",
    "menu_head_linked": "Même mix que « {title} »",
    "keep": "Garder les deux",
    "link": "Lier comme le même mix",
    "undo": "Annuler la décision",
    "show_original": "Afficher l’original",
    "delete_new": "Supprimer ce fichier plus récent",
    "toast_keep": "Les deux sont gardés – la marque a disparu",
    "toast_link": "Lié comme le même mix",
    "toast_open": "Décision annulée",
    "toast_found": "Re-upload probable : « {title} » correspond à « {of} » – voir la bibliothèque",
    "dl_notice": "Téléchargements récents qui sont probablement des re-uploads de sets que vous avez déjà ({n}) :",
    "review": "Vérifier dans la bibliothèque",
    "adopt": "Original manquant – garder cette copie",
    "toast_adopt": "Cette copie remplace désormais l’original manquant",
    "original_missing_head": "Le fichier original est manquant – cette copie est la dernière et ne peut pas être supprimée ici",
    "original_unknown_head": "Dossier cible inaccessible – impossible de vérifier l’original"
  },
  "catchup": {
    "cancel": "Arrêter le rattrapage en arrière-plan",
    "tip": "Les anciens éléments de la bibliothèque sont traités hors ligne en arrière-plan. Arrêté, il reprend au prochain démarrage.",
    "step": {
      "festivals": "Attribution des festivals",
      "tracklists": "Lecture des tracklists",
      "analysis": "Analyse du volume",
      "fingerprints": "Empreintes",
      "tempo": "Mesure des BPM et tonalités"
    }
  },
  "care": {
    "nav": "Importer et vérifier",
    "open_title": "Importer une collection existante, vérifier et réparer la bibliothèque",
    "title": "Importer et vérifier",
    "sub": "Hors ligne – vos fichiers restent où ils sont",
    "back": "Retour à la bibliothèque",
    "tab_import": "Importer",
    "tab_check": "Vérifier la bibliothèque",
    "import_h": "Importer une collection existante",
    "import_lead": "HCLoader lit un dossier de mixes que vous avez déjà, les associe à votre bibliothèque et s’en souvient pour ne jamais les retélécharger.",
    "folder": "Dossier",
    "folder_ph": "p. ex. D:\\Musique\\Anciens mixes",
    "opt_fp": "Comparer par l’audio les fichiers sans id",
    "opt_fp_help": "Trouve le même set sous un autre nom. Plus lent : quelques secondes par fichier.",
    "opt_fp_off": "Nécessite ffmpeg – indisponible, les fichiers sont comparés uniquement par tags et noms.",
    "opt_move": "Déplacer les fichiers dans le dossier musique",
    "opt_move_help": "Désactivé : les fichiers restent où ils sont et sont seulement liés. Activé : déplacés et renommés comme les téléchargements.",
    "scan": "Lire le dossier",
    "safe_note": "Rien ne passe par le réseau. Les fichiers ne sont pas modifiés.",
    "resume_text": "La lecture de {path} a été mise en pause après {n} fichiers sur {total}.",
    "resume": "Continuer",
    "discard": "Abandonner",
    "pause": "Pause",
    "listing": "Recherche des fichiers audio …",
    "scanning": "Lecture de {done} fichiers sur {total} …",
    "scan_hint": "Vous pouvez mettre en pause à tout moment – la lecture reprend là où elle s’est arrêtée.",
    "paused": "Lecture en pause – elle reprendra la prochaine fois",
    "last": "Dernier import {when} : {added} ajoutés, {relinked} reliés",
    "preview_h": "Aperçu",
    "filter": "Afficher",
    "search": "Filtrer les fichiers …",
    "select_all": "Tout sélectionner (affichés)",
    "select_none": "Ne rien sélectionner",
    "truncated": "Affichage des {n} premiers fichiers sur {total}.",
    "col_include": "Ajouter",
    "col_file": "Fichier",
    "col_cat": "Résultat",
    "col_why": "Pourquoi",
    "col_dur": "Durée",
    "col_size": "Taille",
    "include": "Ajouter {name}",
    "cat": {
      "all": "Tous",
      "new": "Nouveau",
      "match": "Correspond à la bibliothèque",
      "duplicate": "Doublon",
      "unknown": "Inconnu"
    },
    "conf": {
      "strong": "sûr",
      "medium": "probable"
    },
    "via": {
      "tag": "Trouvé grâce à l’id dans les tags",
      "filename": "Trouvé grâce à l’id dans le nom du fichier",
      "url": "Trouvé grâce au lien dans le commentaire",
      "title": "Trouvé par titre, artiste et durée",
      "fingerprint": "Trouvé par l’empreinte audio",
      "none": "Aucune correspondance",
      "local": "Fichier local (sans plateforme)",
      "filename_weak": "Seulement un id possible dans le nom du fichier (non confirmé)"
    },
    "reason": {
      "new": "Pas encore dans la bibliothèque – sera ajouté",
      "in_queue": "En attente dans la file de téléchargement – sera ajouté à la place",
      "was_removed": "Vous avez retiré ce set auparavant – le rajouter ?",
      "downloading": "En cours de téléchargement",
      "same_file": "Déjà dans la bibliothèque : {title}",
      "in_library": "Déjà dans la bibliothèque avec son fichier : {title}",
      "file_missing": "Le fichier de la bibliothèque manque – lier celui-ci : {title}",
      "same_id_in_folder": "Même set que {path}",
      "same_audio_in_folder": "Même audio que {path}",
      "no_id": "Pas d’id, pas de correspondance – ne peut pas être ajouté",
      "unreadable": "Pas un fichier audio lisible",
      "local": "Pas d’id de plateforme – ajouté comme fichier local",
      "local_match": "Même audio que le fichier local {title} – ajouté et lié à celui-ci",
      "weak_id": "Le nom ressemble à un id YouTube, mais rien ne le confirme – cochez-le pour l’ajouter quand même (sans ligne d’archive)"
    },
    "empty_h": "Rien ici",
    "empty_filter": "Aucun fichier ne correspond à ce filtre.",
    "empty_text": "Aucun fichier audio trouvé dans ce dossier.",
    "chosen": {
      "one": "{n} fichier choisi",
      "other": "{n} fichiers choisis"
    },
    "commit": {
      "one": "Ajouter {n} fichier",
      "other": "Ajouter {n} fichiers"
    },
    "commit_title": "Ajouter à la bibliothèque",
    "commit_text": {
      "one": "{n} fichier est ajouté à la bibliothèque et à l’archive de téléchargement. Le fichier n’est pas modifié.",
      "other": "{n} fichiers sont ajoutés à la bibliothèque et à l’archive de téléchargement. Les fichiers ne sont pas modifiés."
    },
    "commit_text_move": {
      "one": "{n} fichier est ajouté à la bibliothèque et déplacé dans le dossier musique.",
      "other": "{n} fichiers sont ajoutés à la bibliothèque et déplacés dans le dossier musique."
    },
    "committing": "Ajout de {done} sur {total} …",
    "committed": {
      "one": "{n} set est maintenant dans la bibliothèque ({failed} échecs)",
      "other": "{n} sets sont maintenant dans la bibliothèque ({failed} échecs)"
    },
    "more": "Afficher {n} de plus",
    "check_h": "Vérifier la bibliothèque",
    "check_lead": "Cherche les fichiers manquants, les fichiers du dossier musique absents de la bibliothèque, les tags abîmés et les trous dans l’archive de téléchargement.",
    "opt_tags": "Vérifier aussi les tags (lit chaque fichier)",
    "check": "Vérifier la bibliothèque",
    "check_again": "Vérifier à nouveau",
    "check_safe": "Hors ligne. Aucun fichier n’est jamais supprimé.",
    "checked": "Vérifié {when}",
    "check_files": "Parcours du dossier musique …",
    "check_progress": "Vérification de {done} entrées sur {total} …",
    "repairing": "Réparation {done} sur {total} …",
    "found": {
      "one": "{n} point à examiner",
      "other": "{n} points à examiner"
    },
    "all_good": "Tout est en ordre.",
    "root_down": "Le dossier musique {path} est inaccessible – ses fichiers n’ont pas été vérifiés.",
    "fix_safe": {
      "one": "Réparer {n} cas sûr",
      "other": "Réparer les {n} cas sûrs"
    },
    "fix_safe_title": "Réparer les cas sûrs",
    "fix_safe_text": {
      "one": "{n} réparation est lancée : lier un fichier trouvé, réécrire les tags ou ajouter une ligne d’archive. Rien n’est supprimé.",
      "other": "{n} réparations sont lancées : lier les fichiers trouvés, réécrire les tags et ajouter des lignes d’archive. Rien n’est supprimé."
    },
    "repaired": {
      "one": "{n} problème réglé ({failed} échecs)",
      "other": "{n} problèmes réglés ({failed} échecs)"
    },
    "import_all": {
      "one": "Importer {n} fichier …",
      "other": "Importer {n} fichiers …"
    },
    "capped": "Affichage de {n} sur {total}.",
    "found_at": "Trouvé ici : {path}",
    "archive_status": "Dans l’archive, mais l’entrée est « {status} » – elle serait ignorée comme déjà téléchargée",
    "archive_no_row": "Dans l’archive, mais pas dans la base de données",
    "kind": {
      "missing": "Fichiers manquants",
      "orphans": "Fichiers hors bibliothèque",
      "tags": "Problèmes de tags",
      "archive_only": "Lignes d’archive sans entrée",
      "archive_missing": "Entrées sans ligne d’archive"
    },
    "kind_help": {
      "missing": "L’entrée pointe vers un fichier disparu",
      "orphans": "Audio du dossier musique qu’aucune entrée ne connaît",
      "tags": "Tags illisibles ou sans titre/id",
      "archive_only": "Ceux-ci ne seraient jamais téléchargés",
      "archive_missing": "Ceux-ci pourraient être retéléchargés"
    },
    "problem": {
      "unreadable": "illisible",
      "no_tags": "aucun tag",
      "no_title": "aucun titre",
      "no_id": "tag id manquant",
      "wrong_id": "autre id dans les tags"
    },
    "act": {
      "relink": "Lier le fichier trouvé",
      "forget": "Retirer l’entrée",
      "retag": "Réécrire les tags",
      "archive_add": "Ajouter la ligne d’archive",
      "archive_remove": "Retirer la ligne d’archive",
      "import": "Importer …"
    },
    "confirm": {
      "forget_title": "Retirer l’entrée ?",
      "forget": "L’entrée quitte la bibliothèque (aucun fichier n’est supprimé). Elle reste dans l’archive et ne sera donc pas retéléchargée.",
      "archive_remove_title": "Retirer la ligne d’archive ?",
      "archive_remove": "Sans cette ligne, le set peut être retéléchargé.",
      "retag_title": "Re-taguer un fichier venu d’ailleurs ?",
      "retag_intro": "« {title} » n’a pas de tag d’id HCLoader, il ne vient donc probablement pas de HCLoader. Re-taguer modifie ce fichier :",
      "retag_tags": "Titre, artiste, artiste de l’album, album, genre, date, lien et id sont remplacés par les valeurs de la bibliothèque",
      "retag_cover": "La pochette intégrée, les marques de chapitre et le fichier .cue sont remplacés",
      "retag_move": "Le fichier est renommé et déplacé à l’endroit donné par votre modèle de dossiers",
      "retag_keep": "Les autres tags (BPM, tonalité, note, ReplayGain, paroles) restent. Rien n’est supprimé.",
      "retag_ok": "Re-taguer ce fichier"
    },
    "foreign": "ne vient pas de HCLoader – re-taguer un par un",
    "fix_safe_rename": "Seuls les fichiers avec un tag d’id HCLoader sont re-tagués ; ils peuvent être renommés ou déplacés selon votre modèle de dossiers."
  },
  "smart": {
    "title": "Playlists intelligentes",
    "sub": "Des règles plutôt que des listes – elles se mettent à jour seules",
    "sub_n": {
      "one": "{n} playlist intelligente",
      "other": "{n} playlists intelligentes"
    },
    "new": "Nouvelle playlist intelligente",
    "nav": "Playlists",
    "open_title": "Playlists intelligentes et synchronisation vers téléphone ou clé USB",
    "empty_title": "Pas encore de playlist intelligente",
    "empty_text": "Combinez genre, BPM, tonalité, DJ, festival ou statut d’écoute – la liste se tient à jour toute seule.",
    "no_rules": "Tous les mixes",
    "no_rules_help": "Sans règle, la liste contient toute la bibliothèque.",
    "or": "ou",
    "max_n": "max. {n}",
    "sort": {
      "newest": "Plus récents d’abord",
      "oldest": "Plus anciens d’abord",
      "title": "Titre",
      "bpm": "BPM croissant",
      "bpm_desc": "BPM décroissant",
      "duration": "Plus longs d’abord",
      "played": "Écoutés récemment",
      "upload": "Date de mise en ligne"
    },
    "field": {
      "genre": "Genre",
      "series": "Festival/série",
      "dj": "DJ",
      "year": "Année",
      "uploaded": "Mis en ligne",
      "duration": "Durée",
      "bpm": "BPM",
      "key": "Tonalité",
      "platform": "Plateforme",
      "played": "Écouté",
      "added": "Ajouté",
      "title": "Titre"
    },
    "op": {
      "in": "est",
      "not_in": "n’est pas",
      "between": "entre",
      "within": "dans les derniers",
      "not_within": "pas dans les derniers",
      "is": "oui",
      "is_not": "non",
      "contains": "contient",
      "not_contains": "ne contient pas",
      "compatible": "s’accorde harmoniquement avec"
    },
    "days": {
      "one": "{n} jour",
      "other": "{n} jours"
    },
    "days_label": "Nombre de jours",
    "days_unit": "jours",
    "from": "de",
    "to": "à",
    "dj_hint": "Noms de DJ, séparés par des virgules",
    "field_label": "Champ",
    "op_label": "Condition",
    "remove_rule": "Supprimer la règle",
    "name": "Nom",
    "match": "Les mixes doivent remplir",
    "match_all": "toutes les règles",
    "match_any": "une règle",
    "add_rule": "Ajouter une règle",
    "sort_label": "Ordre",
    "max": "Limite",
    "max_none": "sans limite",
    "edit_title": "Modifier « {name} »",
    "new_title": "Nouvelle playlist intelligente",
    "saved": "« {name} » enregistrée",
    "delete": "Supprimer la playlist intelligente",
    "delete_title": "Supprimer la playlist intelligente ?",
    "delete_text": "« {name} » sera supprimée. Les mixes restent dans la bibliothèque.",
    "deleted": "« {name} » supprimée",
    "export_title": "Exporter « {name} » en M3U"
  },
  "sync": {
    "title": "Synchroniser vers téléphone ou clé USB",
    "button": "Synchroniser",
    "button_long": "Synchroniser vers l’appareil",
    "from_library_title": "Copier la vue actuelle (ou des playlists) sur un téléphone ou une clé USB",
    "src_view": "Vue actuelle de la bibliothèque",
    "n_files": {
      "one": "{n} fichier",
      "other": "{n} fichiers"
    },
    "group_preset": "Depuis la bibliothèque",
    "group_smart": "Playlists intelligentes",
    "group_saved": "Playlists",
    "group_genre": "Genres",
    "target": "Dossier ou lecteur cible",
    "target_hint": "p. ex. E:\\Musique",
    "sources": "Que copier",
    "limit": "Limite de taille",
    "limit_none": "sans limite",
    "strategy": "Si tout ne tient pas, privilégier",
    "strategy_newest": "Plus récents",
    "strategy_newest_title": "Les mixes téléchargés en dernier d’abord",
    "strategy_random": "Aléatoire",
    "strategy_random_title": "Une sélection aléatoire qui reste la même tant que les sources ne changent pas",
    "strategy_played": "Écoutés récemment",
    "strategy_played_title": "Les mixes écoutés le plus récemment d’abord (HCLoader n’a pas de notes)",
    "remove": "Retirer les fichiers désélectionnés",
    "remove_help": "Uniquement les fichiers que HCLoader y a copiés lui-même (liste sur la cible). Vos autres fichiers restent intacts. Demande confirmation.",
    "m3u": "Écrire une playlist M3U",
    "m3u_help": "Une playlist avec chemins relatifs à côté des fichiers sur la cible.",
    "will_copy": "À copier",
    "already": "Déjà présents",
    "will_delete": "À retirer",
    "left_out": "Laissés de côté (limite)",
    "free": "{size} libres",
    "limit_is": "limite {size}",
    "too_large": "{n} fichiers dépassent 4 Go et ne peuvent pas être stockés en FAT32.",
    "kept": "{n} fichiers modifiés sur la cible sont conservés.",
    "need_target": "Choisissez un dossier ou lecteur cible.",
    "need_source": "Choisissez au moins une playlist ou un genre.",
    "close": "Fermer",
    "start": "Synchroniser",
    "start_delete": "Synchroniser et retirer {n}",
    "confirm_delete": "{n} fichiers ({size}) copiés auparavant par HCLoader seront retirés de la cible. Cliquez à nouveau pour confirmer.",
    "nothing": "Tout est déjà à jour.",
    "running": "{done} / {total} copiés · {size} sur {all}",
    "stop": "Annuler",
    "done_errors": "Synchronisation terminée avec {failed} erreurs – voir le journal.",
    "toast_done": "Synchronisation terminée : {copied} copiés, {skipped} déjà présents, {deleted} retirés",
    "toast_cancelled": "Synchronisation annulée : {copied} copiés, {skipped} déjà présents, {deleted} retirés",
    "space_note": "L’espace libéré par les suppressions n’est pas compté – synchronisez à nouveau ensuite pour le remplir.",
    "checking": "Vérification de la cible …"
  },
  "dj": {
    "title": "Export pour logiciel DJ",
    "button": "Export DJ",
    "button_title": "Exporter pour rekordbox ou Serato, en M3U8 ou CSV",
    "library": "Toute la bibliothèque",
    "format": "Format",
    "fmt_rekordbox": "rekordbox",
    "fmt_serato": "Serato",
    "fmt_m3u8": "M3U8",
    "fmt_csv": "CSV",
    "fmt_rekordbox_help": "Un fichier XML avec tous les morceaux et playlists, BPM, tonalité et points de cue issus des tracklists. Vous l’importez dans rekordbox – votre bibliothèque rekordbox reste intacte.",
    "fmt_serato_help": "Une crate par playlist sous « HCLoader ». Choisissez le dossier Subcrates dans _Serato_ – la base de données Serato n’est jamais modifiée.",
    "fmt_m3u8_help": "Un fichier playlist par source – fonctionne avec presque tous les lecteurs et logiciels DJ.",
    "fmt_csv_help": "Un tableau avec tous les morceaux, BPM, tonalité et chemins – pour les tableurs.",
    "sources": "Quoi exporter",
    "group_preset": "Sélection actuelle",
    "group_library": "Bibliothèque",
    "group_smart": "Playlists intelligentes",
    "group_saved": "Playlists enregistrées",
    "group_genre": "Genres",
    "group_festival": "Festivals et séries",
    "folder": "Dossier",
    "file_name": "Nom du fichier",
    "name_ph": "Nom par défaut",
    "memory_cues": "Memory cues depuis les tracklists",
    "memory_cues_help": "Chaque début de morceau avec une heure devient un memory cue.",
    "hot_cues": "Les huit premiers aussi en hot cues A–H",
    "beat_grid": "Beatgrid depuis le BPM",
    "beat_grid_help": "Commence à 0:00 – utile seulement pour les sets à tempo constant. Désactivé : rekordbox analyse la grille lui-même.",
    "delimiter": "Séparateur",
    "delim_comma": "Virgule",
    "delim_semicolon": "Point-virgule (Excel)",
    "serato_note": "Serato gère les crates par lecteur : les sets sur un autre lecteur que ce dossier sont ignorés. Redémarrez Serato pour voir les nouvelles crates.",
    "need_source": "Choisissez au moins une source.",
    "checking": "Vérification …",
    "sum_tracks": {
      "one": "{n} morceau",
      "other": "{n} morceaux"
    },
    "sum_playlists": {
      "one": "{n} playlist",
      "other": "{n} playlists"
    },
    "sum_cues": "avec points de cue : {n}",
    "sum_bpm": "avec BPM : {n}",
    "sum_key": "avec tonalité : {n}",
    "missing": "fichier manquant : {n}",
    "unsupported": "format non pris en charge : {n}",
    "other_drive": "sur un autre lecteur, ignoré : {n}",
    "files": "Fichiers : {n}",
    "exists": {
      "one": "{n} fichier existe déjà et sera remplacé :",
      "other": "{n} fichiers existent déjà et seront remplacés :"
    },
    "export": "Exporter",
    "overwrite": "Remplacer",
    "close": "Fermer",
    "done": "{tracks} exportés dans {playlists} vers {folder}.",
    "howto_rekordbox": "Dans rekordbox : Préférences › Affichage › Disposition › activer « rekordbox xml », puis Préférences › Avancé › Base de données › rekordbox xml › choisir ce fichier. Les playlists apparaissent sous « rekordbox xml ».",
    "howto_serato": "Redémarrez Serato DJ – les crates apparaissent sous « HCLoader ».",
    "howto_m3u8": "Ouvrez les fichiers dans votre lecteur ou logiciel DJ, ou faites-les glisser.",
    "howto_csv": "Ouvrez le fichier dans un tableur.",
    "not_serato": "Ce n’est pas le dossier Subcrates de Serato : Serato ne verra ces crates qu’une fois copiés dans _Serato_\\Subcrates."
  },
  "cp": {
    "title": "Palette de commandes",
    "placeholder": "Chercher vues, réglages, actions, mixes …",
    "results": "Résultats",
    "help": "↑↓ choisir · Entrée exécuter · Échap fermer",
    "none": "Rien trouvé.",
    "count": {
      "one": "{n} résultat",
      "other": "{n} résultats"
    },
    "g": {
      "recent": "Récents",
      "action": "Actions",
      "view": "Vues",
      "setting": "Réglages",
      "playlist": "Playlists",
      "dj": "DJs",
      "festival": "Festivals",
      "mix": "Mixes",
      "smart": "Playlist intelligente"
    },
    "a": {
      "queue_start": "Démarrer la file de téléchargement",
      "queue_pause": "Mettre en pause la file de téléchargement",
      "watchlist": "Vérifier la liste de suivi maintenant",
      "loudness": "Analyser volume et forme d’onde",
      "tempo": "Analyser BPM et tonalité",
      "fingerprint": "Trouver les re-uploads (empreintes)",
      "tracklists": "Lire les tracklists",
      "festivals": "Attribuer les festivals",
      "dj_export": "Export pour logiciel DJ",
      "sync": "Synchroniser avec téléphone ou clé USB",
      "import": "Importer une collection existante",
      "check": "Vérifier la bibliothèque",
      "backup": "Sauvegarder la base de données",
      "update": "Chercher une mise à jour",
      "setup": "Ouvrir l’assistant de configuration",
      "shortcuts": "Raccourcis clavier"
    },
    "k": {
      "queue": "téléchargements file démarrer reprendre pause",
      "watchlist": "watchlist sources vérifier nouveaux sets",
      "analysis": "analyse passage bibliothèque scanner",
      "dj_export": "rekordbox serato crate xml m3u csv dj export",
      "sync": "synchro téléphone usb clé copier appareil",
      "import": "import collection dossier entretien",
      "backup": "sauvegarde base de données",
      "update": "mise à jour version",
      "setup": "configuration assistant premier démarrage bienvenue",
      "shortcuts": "touches clavier raccourcis aide"
    },
    "started": "Démarré : {what}",
    "already_running": "Déjà en cours : {what}",
    "queue_started": "File de téléchargement démarrée",
    "queue_paused": "File de téléchargement en pause",
    "backup_done": "Sauvegarde enregistrée : {path}",
    "dj_export_hint": "Export DJ",
    "sc": {
      "palette": "Ouvrir la palette de commandes (aussi dans les champs de texte)",
      "views": "Changer de vue (Découvrir … Réglages)",
      "save": "Enregistrer les réglages",
      "search": "Aller à la recherche (Découvrir)",
      "space": "Espace",
      "play": "Lecture ou pause dans le mini-lecteur",
      "seek": "Reculer ou avancer de 10 s",
      "close": "Fermer dialogues et menus"
    }
  },
  "setup": {
    "title": "Assistant de configuration",
    "step_of": "Étape {n} sur {total}",
    "step_language": "Langue",
    "step_tools": "Outils",
    "step_folder": "Dossier musique",
    "step_pace": "Rythme YouTube",
    "step_interests": "Intérêts",
    "step_watchlist": "Suggestions de liste de suivi",
    "step_analysis": "Analyse",
    "welcome": "Bienvenue dans HCLoader ! Quelques questions et c’est prêt. Vous pouvez passer à tout moment et tout modifier plus tard dans les paramètres.",
    "language_note": "L’assistant change tout de suite, le reste de l’app à la fin.",
    "tools_lead": "HCLoader a besoin de deux programmes auxiliaires. Rien n’est téléchargé ici.",
    "deno_what": "Résout les défis JavaScript de YouTube – nécessaire pour les téléchargements YouTube.",
    "ffmpeg_what": "Convertit en MP3 et mesure volume, BPM et tonalité.",
    "tool_ok": "trouvé",
    "tool_missing": "manquant",
    "tools_ok": "Tout est prêt.",
    "fix_portable": "Téléchargez de nouveau le ZIP portable et décompressez-le dans ce dossier – il contient les deux programmes.",
    "fix_installed": "Relancez l’installation de HCLoader (réparation) – elle installe les deux programmes.",
    "fix_venv": "Exécutez scripts\\fetch_binaries.ps1 dans PowerShell, puis vérifiez de nouveau.",
    "recheck": "Vérifier de nouveau",
    "folder_lead": "Où ranger vos mixes ? HCLoader les classe en dossiers par genre et artiste.",
    "import": "J’ai déjà des mixes sur cet ordinateur",
    "import_help": "Après l’assistant, l’import s’ouvre : il lit votre dossier une fois, hors ligne, et ne change rien sans demander.",
    "pace_lead": "HCLoader ménage YouTube : une requête à la fois, des pauses, des limites journalières et une longue pause après un blocage. Vous pouvez autoriser un peu plus :",
    "pace_note": "« Sans ménagement » n’existe que dans Paramètres › Limitation – YouTube peut bloquer votre adresse IP.",
    "interests_lead": "Qu’écoutez-vous ? Cela ne choisit que les suggestions de liste de suivi.",
    "genres": "Genres",
    "festivals": "Festivals",
    "watchlist_lead": "Les sources de la liste de suivi sont vérifiées pour de nouveaux sets. Rien n’est recherché maintenant – la première vérification se fait plus tard au rythme doux.",
    "watchlist_title": "Suggestions",
    "watchlist_none": "Aucune suggestion – choisissez des genres ou festivals à l’étape précédente, ou ajoutez des sources plus tard dans la liste de suivi.",
    "watchlist_note": "Les nouveaux sets arrivent dans la boîte de réception ; rien n’est téléchargé automatiquement.",
    "analysis_lead": "Après chaque téléchargement, HCLoader peut analyser le fichier hors ligne (basse priorité, un fichier à la fois) :",
    "an_loudness": "Volume et forme d’onde",
    "an_loudness_help": "Volume régulier dans le lecteur et une forme d’onde comme frise.",
    "an_tempo": "BPM et tonalité",
    "an_tempo_help": "Pour les filtres, les playlists intelligentes et l’export DJ.",
    "an_fingerprint": "Empreinte audio",
    "an_fingerprint_help": "Reconnaît les re-uploads de sets que vous avez déjà.",
    "analysis_note": "Vous pourrez lancer ces passages pour toute la bibliothèque plus tard dans les paramètres.",
    "back": "Retour",
    "next": "Suivant",
    "finish": "Terminer",
    "skip": "Passer l’assistant",
    "skipped": "Assistant passé – vous le retrouvez à tout moment dans Paramètres › Général.",
    "done": "Tout est prêt – amusez-vous bien !",
    "done_sources": {
      "one": "Tout est prêt – {n} source de liste de suivi ajoutée.",
      "other": "Tout est prêt – {n} sources de liste de suivi ajoutées."
    },
    "hint_title": "Nouveau : assistant de configuration",
    "hint_text": "Vérifiez outils, dossier, rythme YouTube et analyse en quelques étapes.",
    "hint_open": "Ouvrir",
    "hint_later": "Pas maintenant"
  },
  "rc": {
    "title": "Reconnaître les morceaux",
    "open": "Reconnaître les morceaux",
    "open_title": "Trouver les morceaux joués dans ce mix : hors ligne avec vos propres morceaux, en option avec un service de reconnaissance",
    "eta_s": "~{n} s",
    "eta_min": "~{n} min",
    "step_index": "Mise à jour de l’index de vos morceaux … {done} / {total}",
    "step_scan": "Analyse du mix … {done} / {total}",
    "step_service": "Interrogation du service de reconnaissance … {done} / {total}",
    "queued": "En attente : une autre analyse est en cours",
    "starting": "Démarrage …",
    "left": "encore {time}",
    "pause": "Pause",
    "service_btn": "Service pour les trous (encore {n})",
    "service_title": "Envoyer de courts extraits des trous au service de reconnaissance – au plus {n} de plus pour ce mix",
    "none": "Pas encore analysé. {n} morceaux à vous dans l’index – environ {time}.",
    "none_empty": "Pas encore analysé. L’index de vos morceaux est encore vide – il est créé d’abord.",
    "run": "Reconnaître",
    "with_service": "Avec service",
    "with_service_title": "Analyse hors ligne, puis le service de reconnaissance pour les trous – environ {time}",
    "paused": "En pause à {done} sur {total} – reprend là où il s’est arrêté.",
    "resume": "Reprendre",
    "done": "{n} propositions · {open} ouvertes",
    "done_none": "Analysé – aucun morceau reconnu.",
    "written": "écrite",
    "rerun": "Analyser à nouveau",
    "rerun_title": "Analyser à nouveau tout le mix – vos modifications et décisions sont conservées",
    "conf_tracklist": "De la tracklist existante – pas de correspondance audio",
    "conf_title": "Confiance {n} %",
    "artist": "Artiste",
    "artist_at": "Artiste ({time})",
    "title_ph": "Titre",
    "title_at": "Titre ({time})",
    "src_own": "votre morceau",
    "src_service": "service",
    "src_tracklist": "tracklist",
    "src_manual": "à la main",
    "in_tracklist": "Aussi dans la tracklist existante",
    "edited": "Modifié par vous",
    "accept_at": "Accepter {time}",
    "reject_at": "Rejeter {time}",
    "gap": "{time} – non reconnu",
    "add": "Ajouter un morceau",
    "add_at": "Ajouter un morceau à {time}",
    "empty_title": "Pas encore de propositions",
    "empty_text": "Lancez l’analyse – vous pouvez fermer cette fenêtre entre-temps, la tâche tourne en arrière-plan.",
    "nothing_title": "Rien de reconnu",
    "nothing_text": "Aucun de vos morceaux n’a été trouvé dans ce mix. Ajoutez des morceaux à la main ou interrogez le service de reconnaissance sur les trous.",
    "existing": "Tracklist existante : {n} morceaux ({source})",
    "write_all": "Tout accepter et écrire ({n})",
    "write": "Écrire la tracklist ({n})",
    "write_title": "Écrit uniquement les morceaux acceptés en fichier CUE, en chapitres ID3 (MP3) et comme tracklist de ce mix",
    "discard": "Ignorer les propositions",
    "discard_q": "Ignorer toutes les propositions ?",
    "discard_text": "Les propositions, vos modifications et l’état de l’analyse de ce mix sont oubliés. Un fichier CUE et des chapitres écrits par HCLoader sont remplacés par les précédents.",
    "start": "Début (m:ss)",
    "end": "Fin (m:ss)",
    "bad_time": "Saisissez les temps en m:ss ou h:mm:ss, la fin après le début.",
    "written_toast": "Tracklist écrite ({n} morceaux).",
    "paused_toast": "En pause – reprend là où il s’est arrêté.",
    "write_all_title": "Accepter aussi toutes les propositions ouvertes et tout écrire – vérifiez-les avant",
    "replace_q": "Remplacer la tracklist existante ?",
    "replace_text": "L’écriture remplace des données qui ne viennent pas de HCLoader :",
    "replace_cue": "le fichier CUE à côté du mix",
    "replace_chapters": "{n} chapitres ID3 dans le MP3",
    "replace_tracklist": "la tracklist de {n} morceaux ({source})",
    "replace_undo": "Une copie est conservée : « Ignorer les propositions » remet tout en place.",
    "replace_ok": "Remplacer",
    "restored_toast": "L’ancien fichier CUE et les chapitres sont de retour.",
    "running_title": "Analyse en cours …",
    "running_text": "Les propositions apparaissent ici à la fin de l’analyse. Vous pouvez fermer cette fenêtre entre-temps.",
    "index_first": "D’abord, {n} nouveaux morceaux entrent dans l’index (~{time})."
  }
});
