/* HCLoader UI texts – Português (Brasil).
   Guide: docs/TRANSLATING.md. Both arguments must stay strict JSON
   (double quotes, no comments, no trailing commas) – tests parse them with Python.
*/
HC.i18n.register({"code": "pt", "name": "Português (Brasil)", "dir": "ltr", "intl": "pt-BR"}, {
  "app": {
    "title": "HCLoader",
    "tagline": "ARQUIVO DE MÚSICA PESADA",
    "mock": "MODO SIMULADO"
  },
  "nav": {
    "discover": "Descobrir",
    "inbox": "Caixa de entrada",
    "watchlist": "Lista de monitoramento",
    "downloads": "Downloads",
    "library": "Biblioteca",
    "log": "Registro",
    "settings": "Configurações",
    "stats": "Estatísticas"
  },
  "common": {
    "ok": "OK",
    "cancel": "Cancelar",
    "save": "Salvar",
    "delete": "Excluir",
    "edit": "Editar",
    "remove": "Remover",
    "reset": "Redefinir",
    "on": "sim",
    "off": "não",
    "current": "atual",
    "loading": "carregando …",
    "add_chip": "+ adicionar",
    "empty": "“vazio”",
    "empty_list": "“nenhum”",
    "undo": "Desfazer"
  },
  "fmt": {
    "today": "hoje",
    "yesterday": "ontem",
    "never": "nunca",
    "no_date": "Data desconhecida",
    "just_now": "agora mesmo",
    "today_at": "hoje às {t}",
    "tomorrow_at": "amanhã às {t}",
    "yesterday_at": "ontem às {t}",
    "views": {
      "one": "{v} visualização",
      "other": "{v} visualizações"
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
    "req_h": "req./h",
    "lufs": "LUFS",
    "db": "dB",
    "pct": "%"
  },
  "range": {
    "ge_sleep": "≥ mínimo",
    "ge_initial": "≥ valor inicial"
  },
  "status": {
    "new": "Novo",
    "inbox": "Na caixa de entrada",
    "queued": "Na fila",
    "downloading": "Baixando",
    "done": "Baixado",
    "ignored": "Ignorado",
    "failed": "Erro"
  },
  "period": {
    "all": "Tudo",
    "7d": "Últimos 7 dias",
    "30d": "Últimos 30 dias",
    "1y": "Últimos 12 meses",
    "year": "Ano específico",
    "custom": "Personalizado"
  },
  "source_type": {
    "channel": "Canal",
    "playlist": "Playlist",
    "search": "Busca"
  },
  "platform": {
    "youtube": "YouTube",
    "soundcloud": "SoundCloud",
    "label": "Plataforma",
    "sc_off": "O SoundCloud está desativado – ative em Configurações › SoundCloud.",
    "mixcloud": "Mixcloud",
    "hearthis": "hearthis.at",
    "p_off": "{p} está desativado – ative em Configurações › Mais fontes.",
    "all": "Todas",
    "local": "Arquivo local",
    "local_short": "Local"
  },
  "genre": {
    "change": "Alterar gênero",
    "manual": "Gênero definido manualmente",
    "change_manual": "Alterar gênero (definido manualmente)"
  },
  "run_kind": {
    "watchlist": "Lista de monitoramento",
    "headless": "Agendador de Tarefas",
    "manual": "Manual"
  },
  "phase": {
    "waiting": "Aguardando",
    "sleep": "Pausa até o próximo download",
    "download": "Baixando",
    "convert": "Convertendo",
    "tag": "Aplicando tags",
    "failed": "Falhou"
  },
  "po_mode": {
    "off": "Não",
    "script": "Script",
    "http": "HTTP"
  },
  "po_mode_long": {
    "off": "Não",
    "script": "Script (Deno)",
    "http": "Servidor HTTP (local)"
  },
  "statusbar": {
    "ok": "OK",
    "missing": "ausente",
    "po": "PO token",
    "po_active": "ativo ({mode})",
    "po_inactive": "inativo",
    "po_error": "Erro",
    "backoff": "Bloqueio temporário",
    "backoff_none": "nenhum",
    "backoff_until": "até {t} · faltam {rest}",
    "queue": "Fila",
    "queue_empty": "vazia",
    "queue_active": "ativa",
    "queue_paused": "pausada",
    "today": "Hoje",
    "next": "Próx. verificação",
    "next_off": "não",
    "backoff_until_short": "até {t}",
    "sc_backoff": "Bloqueio até {t}",
    "sc_today": "{n} / {max}",
    "yt_tip": "YouTube · baixados hoje {day}/{day_max} · {s}/{s_max} buscas nesta hora",
    "sc_tip": "SoundCloud · baixados hoje {day}/{day_max} · {s}/{s_max} buscas nesta hora",
    "backoff_tip": "{p}: bloqueio temporário até {t} (faltam {rest})",
    "p_tip": "{p} · baixados hoje {day}/{day_max} · {s}/{s_max} buscas nesta hora",
    "system": "Sistema",
    "system_title": "Estado do sistema",
    "details_tip": "{n}/{max} consultas de detalhes nesta hora"
  },
  "schedule": {
    "due": "pendente",
    "kind_app": "App",
    "kind_task": "Tarefa",
    "tip_app": "Próxima verificação da lista de monitoramento no app: {t} (enquanto o HCLoader estiver aberto).",
    "tip_task": "Próxima verificação da lista de monitoramento pelo Agendador de Tarefas do Windows: {t}.",
    "tip_any": "Próxima verificação da lista de monitoramento: {t}.",
    "tip_off": "Sem verificação automática – nem no app nem pelo Agendador de Tarefas do Windows.",
    "tip_backoff": "Sem verificações enquanto o bloqueio temporário estiver ativo."
  },
  "card": {
    "source": "Encontrado pela fonte de monitoramento “{name}”",
    "select": "Só assinantes (Select)",
    "open": "Abrir no {p}",
    "ignore": "Ignorar",
    "unignore": "Parar de ignorar",
    "more": "Mais ações",
    "download": "Baixar",
    "watch": "Adicionar canal à lista de monitoramento",
    "block": "Bloquear canal",
    "set_genre": "Definir gênero",
    "date_approx": "Data aproximada – a busca do YouTube só informa “há X anos”",
    "date_unknown": "Sem data de envio",
    "duplicate": "Provavelmente já baixado ({p})",
    "duplicate_title": "Título muito parecido e mesma duração de “{title}” em {p} – já baixado ou na fila lá. Você ainda pode baixá-lo.",
    "preview": "Somente prévia (Go+) – não pode ser baixado",
    "preview_title": "O SoundCloud só oferece uma prévia de 30 segundos (Go+) desta faixa. Ela não pode ser baixada.",
    "select_title": "Este envio do Mixcloud só está disponível para assinantes do criador (Mixcloud Select). Não pode ser baixado.",
    "duration_unknown": "Duração desconhecida",
    "duration_unknown_title": "A busca não retornou a duração deste vídeo. Confira antes de baixar – a lista de acompanhamento nunca baixa um resultado assim automaticamente."
  },
  "discover": {
    "placeholder": "Buscar mix, live set, DJ, evento …",
    "search": "Buscar",
    "searching_btn": "Buscando …",
    "searching": "Buscando – consulta leve, sem sobrecarregar o YouTube …",
    "sort": "Ordenar",
    "sort_rel": "Relevância",
    "sort_date": "Mais recentes primeiro",
    "sort_dur": "Mais longos primeiro",
    "sort_views": "Mais vistos",
    "quota": "Buscas nesta hora: {n} / {max}",
    "quota_sc": "Buscas no SoundCloud nesta hora: {n} / {max}",
    "placeholder_sc": "Buscar no SoundCloud: mix, set, DJ, podcast …",
    "platform_title": "Onde buscar",
    "searching_sc": "Buscando – consulta leve, sem sobrecarregar o SoundCloud …",
    "ready_text_sc": "Digite um termo e pressione Enter para buscar no SoundCloud.",
    "previews": "{n} somente prévia (Go+)",
    "previews_title": "Prévias do Go+ nunca podem ser baixadas. Visíveis quando “Ocultar baixados e ignorados” está desativado.",
    "filters": "Filtros",
    "toggle_filters": "Mostrar/ocultar painel de filtros",
    "f_duration": "Duração (minutos)",
    "f_min": "Mínimo",
    "f_max": "Máximo (vazio = sem limite)",
    "f_max_ph": "máx.",
    "f_period": "Período de envio",
    "f_year": "Ano",
    "f_year_prev": "Um ano atrás",
    "f_year_next": "Um ano à frente",
    "f_from": "De",
    "f_to": "Até",
    "f_hint_year": "A busca do YouTube só informa uma data aproximada (“há 13 anos”). Por isso vale ±1 ano – e também todo mix com “{year}” no título.",
    "f_hint_custom": "A busca do YouTube só informa uma data aproximada. Para datas aproximadas, vale uma tolerância de ±1 ano nas duas pontas.",
    "chip_title": "Clique: mostrar/ocultar gênero · Clique duplo: só este gênero (seus termos são acrescentados à busca)",
    "scope": "Busca ampliada com",
    "scope_title": "A próxima busca acrescenta estes termos ao seu texto.",
    "searched": "Buscado com",
    "stale": "Filtros alterados desde",
    "re_search": "Buscar de novo",
    "re_search_title": "Os resultados vêm da última busca. Busque de novo para incluir gênero e ano no termo (conta como uma busca).",
    "need_query": "Digite primeiro um termo de busca.",
    "f_inc": "Palavras-chave a incluir",
    "f_exc": "Palavras-chave a excluir",
    "f_show": "Exibição",
    "f_hide": "Ocultar baixados e ignorados",
    "f_blacklist": "Aplicar lista negra de canais",
    "selected": "{n} selecionados",
    "select_all": "Selecionar tudo",
    "download_sel": "Baixar seleção",
    "ready_title": "Pronto",
    "ready_text": "Digite um termo de busca e pressione Enter.",
    "none_title": "Nada encontrado",
    "none_text": "Afrouxe os filtros ou tente outros termos.",
    "none_year": "Nenhum resultado de {year}. Busque de novo para incluir o ano no termo – ou mude o ano.",
    "quota_p": "Buscas no {p} nesta hora: {n} / {max}",
    "placeholder_p": "Buscar no {p}: mix, set, DJ, podcast …",
    "searching_p": "Buscando – consulta leve, sem sobrecarregar o {p} …",
    "ready_text_p": "Digite um termo e pressione Enter para buscar no {p}.",
    "previews_mc": "{n} só para assinantes (Select)",
    "previews_mc_title": "Envios do Mixcloud Select são só para assinantes pagos e nunca podem ser baixados. Visíveis quando “Ocultar baixados e ignorados” está desativado.",
    "placeholder_all": "Buscar em todas as plataformas: mix, live set, DJ, evento …",
    "searching_all": "Buscando em {p} ({i} de {n}) – uma plataforma após a outra …",
    "ready_text_all": "Digite um termo e pressione Enter – todas as plataformas ativadas são pesquisadas, uma após a outra.",
    "quota_all": "Buscas nesta hora: {list}",
    "platform_current": "Plataforma: {p}",
    "platform_all_title": "Pesquisa todas as plataformas ativadas, uma após a outra. Cada plataforma mantém suas próprias pausas e seu próprio limite de “buscas por hora”.",
    "platform_backoff": "{p}: backoff até {t} – ignorada em “Todas”",
    "platform_backoff_short": "backoff",
    "skipped": "Ignoradas: {list}",
    "skipped_title": "Estas plataformas não foram pesquisadas desta vez.",
    "skip_backoff": "backoff até {t}",
    "skip_error": "sem resposta",
    "all_none": "Nenhuma plataforma pôde ser pesquisada.",
    "kw_clear": "Remover todas",
    "kw_cleared_inc": "Palavras-chave de inclusão removidas",
    "kw_cleared_exc": "Palavras-chave de exclusão removidas",
    "kw_sugg_title": "Adicionar de novo (das configurações salvas)",
    "kw_sugg_label": "Sugestões das configurações salvas",
    "kw_session_hint": "Vale só para esta sessão – nada é salvo aqui. Valores iniciais: Configurações › Filtros e palavras-chave.",
    "kw_group": "Palavras-chave",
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
    "filtered_show": "Mostrar os resultados ocultos e o motivo",
    "filtered_title": "Filtrados",
    "filtered_hint": "Ocultados pelos seus filtros. Afrouxe um filtro à esquerda para trazer um resultado de volta à grade. Fora desta lista = a busca não o retornou.",
    "filtered_close": "Ocultar lista",
    "pace_more": "Ritmo: mais",
    "pace_unlimited": "Ritmo: sem consideração",
    "pace_title": "O ritmo do YouTube não é “Suave” – clique para abrir Configurações › Limitação",
    "why": {
      "live": "Transmissão ao vivo",
      "geo": "Indisponível na sua região",
      "select_only": "Só para assinantes (Mixcloud Select)",
      "preview": "Só prévia (Go+)",
      "too_short": "Curto demais (menos de {min} min)",
      "too_long": "Longo demais (mais de {max} min)",
      "date_unknown": "Data de envio desconhecida",
      "outside_period": "Fora do período de envio",
      "no_include": "Nenhuma palavra-chave incluída",
      "exclude_keyword": "Palavra-chave excluída “{kw}”",
      "channel_blocked": "Canal na lista negra",
      "downloaded": "Já baixado",
      "ignored": "Ignorado",
      "duplicate": "Duplicata de outra plataforma ({p})",
      "genre": "Gênero não selecionado ({genre})",
      "duration_unknown": "Duração desconhecida"
    },
    "why_short": {
      "live": "Ao vivo",
      "geo": "Região",
      "select_only": "Só assinantes",
      "preview": "Prévia",
      "too_short": "Curto demais",
      "too_long": "Longo demais",
      "date_unknown": "Data desconhecida",
      "outside_period": "Fora do período",
      "no_include": "Sem palavra-chave incluída",
      "exclude_keyword": "Palavra-chave excluída",
      "channel_blocked": "Canal na lista negra",
      "downloaded": "Baixado",
      "ignored": "Ignorado",
      "duplicate": "Duplicata",
      "genre": "Gênero não selecionado"
    },
    "details_loading": "A carregar detalhes … {i} de {n}",
    "details_title": "Os resultados sem duração são completados um a um em segundo plano – através da limitação, com quota própria por hora. Podem aparecer mais resultados.",
    "details_stopped": "Carregamento de detalhes parado: {why}. Não carregados: {n} (duração desconhecida).",
    "details_why": {
      "backoff": "backoff ativo",
      "limit": "limite de pesquisas por hora atingido",
      "rate_limited": "o YouTube está a bloquear (429 / verificação de bots)",
      "busy": "outra pesquisa ou uma atualização está em curso",
      "error": "erro",
      "detail_limit": "limite por hora de consultas de detalhes atingido"
    },
    "details_dismiss": "Ocultar",
    "quota_details": "Detalhes nesta hora: {n} / {max}",
    "quota_details_title": "As consultas de detalhes de resultados sem duração têm a sua própria quota por hora (Definições › Limitação); não contam como pesquisas."
  },
  "inbox": {
    "title": "Caixa de entrada",
    "sub": "Novos resultados da lista de monitoramento que passam por todos os filtros",
    "sub_n": {
      "one": "{n} novo resultado da lista de monitoramento que passa por todos os filtros",
      "other": "{n} novos resultados da lista de monitoramento que passam por todos os filtros"
    },
    "ignore_all": "Ignorar tudo",
    "download_all": "Baixar tudo",
    "ignore_sel": "Ignorar seleção",
    "download_sel": "Baixar seleção",
    "select_all": "Selecionar tudo",
    "select_none": "Limpar seleção",
    "src_all": "Todas as fontes",
    "src_none": "Nenhuma fonte",
    "src_title": "Mostrar só resultados desta fonte",
    "count": {
      "one": "{n} resultado",
      "other": "{n} resultados"
    },
    "count_of": "{n} de {total} resultados",
    "selected": "{n} selecionados",
    "empty_title": "Caixa de entrada vazia",
    "empty_text": "A lista de monitoramento não encontrou nenhum mix novo.",
    "empty_nosrc": "Ainda não há fontes na lista de monitoramento – adicione um canal, uma playlist ou uma busca e os novos mixes aparecerão aqui.",
    "empty_next": "Próxima verificação: {t}.",
    "to_watchlist": "Ir para a lista de monitoramento"
  },
  "watchlist": {
    "title": "Lista de monitoramento",
    "sub_n": {
      "one": "{n} fonte · {active} ativa",
      "other": "{n} fontes · {active} ativas"
    },
    "sub_next": "próxima verificação {t}",
    "add": "Fonte",
    "check_all": "Verificar tudo agora",
    "check": "Verificar",
    "checking": "verificando …",
    "queued": "aguardando …",
    "running": "Verificando …",
    "running_n": "Verificando {i} / {n} …",
    "col_active": "Ativa",
    "col_name": "Nome",
    "col_type": "Tipo",
    "col_genre": "Gênero",
    "col_auto": "Novos resultados",
    "col_max": "Máx.",
    "col_last": "Última verificação",
    "col_new": "Novos",
    "genre_auto": "automático",
    "genre_auto_long": "Automático (por palavras-chave)",
    "auto_on": "baixar",
    "auto_off": "caixa de entrada",
    "auto_title_on": "Novos resultados são baixados automaticamente",
    "auto_title_off": "Novos resultados vão apenas para a caixa de entrada",
    "new_title": "Mostrar na caixa de entrada",
    "check_title": "Verificar esta fonte agora",
    "why_off": "A fonte não está ativa",
    "why_running": "Já há uma verificação em andamento",
    "why_backoff": "Bloqueio temporário ativo – verificação bloqueada",
    "why_backoff_p": "Bloqueio temporário ({p}) ativo – verificação bloqueada",
    "why_sc_off": "O SoundCloud está desativado",
    "error_title": "A última verificação falhou",
    "backoff": "<b>Bloqueio temporário ativo até {t}</b> (faltam {rest}). A lista de monitoramento não pode ser verificada – as verificações agendadas também ficam em pausa.",
    "backoff_p": "<b>Bloqueio temporário ({p}) ativo até {t}</b> (faltam {rest}). As fontes do {p} são ignoradas até lá – {other} continua funcionando.",
    "backoff_link_sc": "Abrir SoundCloud",
    "backoff_link": "Abrir Limitação",
    "none_active": "Nenhuma fonte ativa para verificar",
    "empty_title": "Nenhuma fonte",
    "empty_text": "Adicione um canal, uma playlist ou uma busca salva.",
    "add_title": "Adicionar fonte",
    "edit_title": "Editar fonte",
    "f_type": "Tipo",
    "f_name": "Nome",
    "f_url": "URL",
    "f_query": "Termo de busca",
    "f_genre": "Gênero padrão",
    "f_max": "Máx. de entradas",
    "f_newest_last": "Os mais recentes ficam no fim (ler a playlist de trás para frente)",
    "hint_newest_last": "Em muitas playlists o YouTube acrescenta os vídeos novos no fim. Lê a playlist inteira (cerca de 1 requisição a cada 100 vídeos, máx. 2000 entradas).",
    "rev_title": "Os mais recentes ficam no fim – a playlist é lida a partir do fim",
    "rev_short": "de trás para frente",
    "f_enabled": "Ativa – incluir em “Verificar tudo” e no agendamento",
    "f_hits": "Novos resultados",
    "hits_inbox": "Para a caixa de entrada",
    "hits_auto": "Baixar automaticamente",
    "hint_inbox": "Os resultados aguardam na caixa de entrada até você baixá-los ou ignorá-los.",
    "hint_auto": "Resultados que passam por todos os filtros vão direto para a fila.",
    "hint_channel": "Canal do YouTube (…/@nome ou …/channel/UC…, opcionalmente /videos ou /streams), perfil do SoundCloud (soundcloud.com/nome), usuário do Mixcloud (mixcloud.com/nome) ou usuário do hearthis.at (hearthis.at/nome).",
    "hint_playlist": "Playlist do YouTube com “list=…”, set do SoundCloud (soundcloud.com/nome/sets/set), playlist do Mixcloud (mixcloud.com/nome/playlists/lista) ou set do hearthis.at (hearthis.at/nome/set/set). As entradas mais recentes são verificadas.",
    "f_platform": "Buscar em",
    "detected": "detectado: {p} · {type}",
    "not_detected": "URL não reconhecida",
    "suggested": "Sugestão",
    "suggested_title": "Sugerido a partir da URL. Se não for alterado, a primeira verificação o substitui pelo nome real – ou simplesmente sobrescreva.",
    "hint_name_auto": "Sugerido a partir da URL – fique à vontade para alterar. Se não for alterado, a primeira verificação define o nome real.",
    "hint_name_later": "O nome é definido pela primeira verificação – ou digite você mesmo aqui.",
    "name_auto_title": "Nome provisório – a próxima verificação define o real",
    "hint_search": "Busca salva, como em “Descobrir” – conta como uma busca por verificação.",
    "hint_max": "por verificação",
    "max_default": "(padrão)",
    "max_default_title": "Sem valor próprio: vale “Entradas por fonte” de Configurações › Agendamento",
    "max_title": "Vazio = padrão de Configurações › Agendamento. No máximo 200, 100 para fontes de busca.",
    "ph_name": "ex.: Gabber Vault",
    "ph_name_later": "definido pela primeira verificação",
    "ph_channel": "https://www.youtube.com/@canal  ou  https://soundcloud.com/nome",
    "ph_playlist": "https://www.youtube.com/playlist?list=…  ou  https://soundcloud.com/nome/sets/…",
    "ph_search": "ex.: frenchcore liveset",
    "form_error": "Não foi possível salvar a fonte.",
    "backoff_link_p": "Abrir {p}",
    "why_p_off": "O {p} está desativado"
  },
  "downloads": {
    "title": "Downloads",
    "sub": "Sequencial, um download por vez",
    "pause": "Pausar",
    "resume": "Retomar",
    "cancel": "Cancelar",
    "retry": "Tentar de novo",
    "remove": "Remover",
    "up": "Subir",
    "down": "Descer",
    "eta": "Tempo restante",
    "position": "Posição {n}",
    "sleep_left": "continua em",
    "sleep_why": "Limitação: pausa aleatória de {min}–{max} s entre dois downloads",
    "next_up": "A seguir",
    "sleeping": "Em pausa",
    "sleep_range": "de {min}–{max} s",
    "blocked_wait": "Aguardando – {why}",
    "why_backoff": "Bloqueio temporário",
    "why_day": "Limite diário",
    "why_run": "Limite por execução",
    "why_paused": "pausada",
    "why_restart": "Reinício necessário",
    "why_busy": "outra execução ativa",
    "why_pot": "Servidor de PO-Token não está pronto",
    "why_target": "Pasta de destino inacessível",
    "why_error": "Módulo de download ausente",
    "summary": "Hoje {day}/{day_max} · Execução {run}/{run_max}",
    "summary_sc": "SoundCloud {day}/{day_max}",
    "platform_blocked": "{reason}",
    "platform_other": "{p} continua baixando.",
    "steps": "Baixar · Converter · Aplicar tags",
    "unlimited": "ilimitado",
    "l_run": "Esta execução",
    "l_day": "Hoje",
    "l_rate": "Limite de velocidade",
    "l_sleep": "Pausa entre downloads",
    "sec_queue": "Fila",
    "sec_failed": "Com falha",
    "empty_title": "Fila vazia",
    "empty_text": "Selecione mixes em “Descobrir” ou na “Caixa de entrada”.",
    "paused": "<b>Fila pausada.</b> O download atual fica parado até você retomar.",
    "backoff": "<b>Bloqueio temporário ativo até {t}</b> (faltam {rest}). Downloads, busca e lista de monitoramento bloqueados.",
    "backoff_rest": {
      "one": "<b>Bloqueio temporário ativo até {t}</b> (faltam {rest}). Downloads, busca e lista de monitoramento bloqueados – {n} permanece na fila.",
      "other": "<b>Bloqueio temporário ativo até {t}</b> (faltam {rest}). Downloads, busca e lista de monitoramento bloqueados – {n} permanecem na fila."
    },
    "limit_day": "<b>Limite diário atingido ({n}/{max}).</b> O restante permanece na fila e continua amanhã.",
    "limit_day_rest": {
      "one": "<b>Limite diário atingido ({n}/{max}).</b> {rest} permanece na fila e continua amanhã.",
      "other": "<b>Limite diário atingido ({n}/{max}).</b> {rest} permanecem na fila e continuam amanhã."
    },
    "limit_run": "<b>Limite atingido – {max}/{max} nesta execução.</b> O restante permanece na fila e continua na próxima execução.",
    "limit_run_rest": {
      "one": "<b>Limite atingido – {max}/{max} nesta execução.</b> {rest} permanece na fila e continua na próxima execução.",
      "other": "<b>Limite atingido – {max}/{max} nesta execução.</b> {rest} permanecem na fila e continuam na próxima execução."
    },
    "limits_link": "Alterar limites",
    "new_run": "Iniciar nova execução",
    "need_restart": "<b>Reinício necessário.</b> O yt-dlp foi atualizado – reinicie o HCLoader. A fila é mantida.",
    "busy": "Outra execução de download está ativa (ex.: a verificação agendada). A fila aguarda até ela terminar.",
    "local_pot": {
      "one": "<b>Servidor de PO-Token não está pronto.</b> {rest} permanece na fila e continua assim que ele estiver rodando.",
      "other": "<b>Servidor de PO-Token não está pronto.</b> {rest} permanecem na fila e continuam assim que ele estiver rodando."
    },
    "local_target": {
      "one": "<b>Pasta de destino inacessível ou protegida contra gravação.</b> {rest} permanece na fila e continua assim que estiver disponível de novo.",
      "other": "<b>Pasta de destino inacessível ou protegida contra gravação.</b> {rest} permanecem na fila e continuam assim que estiver disponível de novo."
    },
    "local_error": {
      "one": "<b>Não foi possível carregar o módulo de download (yt-dlp).</b> {rest} permanece na fila. Nova tentativa após “Retomar”, novas entradas ou ao salvar as configurações.",
      "other": "<b>Não foi possível carregar o módulo de download (yt-dlp).</b> {rest} permanecem na fila. Nova tentativa após “Retomar”, novas entradas ou ao salvar as configurações."
    },
    "local_link_pot": "Configurações de rede",
    "local_link_target": "Alterar local de armazenamento",
    "local_link_error": "Manutenção",
    "summary_p": "{p} {day}/{day_max}"
  },
  "library": {
    "title": "Biblioteca",
    "sub": {
      "one": "{n} mix",
      "other": "{n} mixes"
    },
    "sub_shown": "{n} de {total} exibidos",
    "search": "Título, canal ou caminho …",
    "all_genres": "Todos os gêneros",
    "all_channels": "Todos os canais",
    "all_years": "Todos os anos",
    "f_genre": "Gênero",
    "f_channel": "Canal",
    "f_year": "Ano",
    "f_sort": "Ordenar",
    "sort_newest": "Mais recentes primeiro",
    "sort_title": "Título A–Z",
    "sort_channel": "Canal A–Z",
    "sort_duration": "Mais longos primeiro",
    "view_list": "Lista",
    "view_grid": "Blocos",
    "clear": "Redefinir filtros",
    "col_title": "Título",
    "col_channel": "Canal",
    "col_genre": "Gênero",
    "col_year": "Ano",
    "col_duration": "Duração",
    "col_size": "Tamanho",
    "col_loaded": "Baixado",
    "play": "Reproduzir",
    "pause": "Pausar",
    "play_external": "Abrir no player padrão",
    "play_internal": "Reproduzir no player do app",
    "play_missing": "Arquivo ausente – não é possível reproduzir",
    "more": "Mostrar mais {n}",
    "now_playing": "Tocando agora",
    "retag_short": "Reaplicar tags",
    "genre_working": "Definindo gênero …",
    "open_folder": "Abrir pasta",
    "retag": "Reaplicar tags (tags, capa e local conforme as configurações atuais)",
    "delete": "Excluir arquivo",
    "remove": "Remover entrada",
    "retagging": "Reaplicando tags …",
    "cue_title": "Lista de faixas como arquivo .cue ao lado do MP3",
    "missing": "Arquivo ausente",
    "missing_title": "O arquivo não foi encontrado no local salvo (movido ou excluído?)",
    "missing_chip": {
      "one": "{n} ausente",
      "other": "{n} ausentes"
    },
    "missing_chip_title": "Mostrar só entradas cujo arquivo está ausente",
    "stat_count": "Mixes",
    "stat_duration": "Duração total",
    "stat_size": "Tamanho",
    "stat_genres": "Por gênero",
    "unit_h": "h",
    "unit_min": "min",
    "unit_gb": "GB",
    "unit_mb": "MB",
    "unit_kb": "KB",
    "group_meta": {
      "one": "{n} mix · {dur}",
      "other": "{n} mixes · {dur}"
    },
    "empty_title": "Nada baixado ainda",
    "empty_text": "Cada mix aparece aqui assim que é baixado e recebe as tags – com capa, gênero e local.",
    "empty_discover": "Descobrir mixes",
    "empty_watchlist": "Configurar lista de monitoramento",
    "target_down": "Pasta de destino inacessível: {path}",
    "target_down_hint": "Verifique a unidade ou o compartilhamento de rede. Enquanto estiver ausente, o estado dos arquivos é desconhecido: “Reaplicar tags” e “Remover entrada” ficam desativados.",
    "unknown_title": "Pasta de destino inacessível – estado do arquivo desconhecido",
    "none_title": "Nenhum resultado",
    "none_text": "Nenhuma entrada corresponde à busca e aos filtros.",
    "group_by": "Agrupar por",
    "group_none": "Nenhum",
    "group_genre": "Gênero",
    "group_festival": "Festival",
    "group_artist": "Artista",
    "group_year": "Ano",
    "group_unknown": "Desconhecido",
    "continue": "Continuar ouvindo",
    "continue_title": "Continuar “{title}” em {t}",
    "continue_left": "faltam {t}",
    "continue_forget": "Remover de “Continuar ouvindo”",
    "export": "M3U",
    "export_title": "Exportar o que está sendo exibido como playlist M3U8",
    "export_continue": "Exportar «Continuar ouvindo» como playlist",
    "sections": "Seções da biblioteca",
    "bpm_none": "Ainda não analisado (BPM e tom são medidos offline após o download)",
    "bpm_range": "{bpm} BPM (mediana, {min}–{max} ao longo do mix)",
    "bpm_one": "{bpm} BPM",
    "key_title": "Tom {key} ({camelot})",
    "bpm_unsure": "Medição incerta",
    "genre_hint_title": "{bpm} BPM sugere {genre} – clique para definir este género",
    "col_bpm": "BPM",
    "col_bpm_title": "Andamento (BPM mediano) e tom (Camelot)",
    "all_keys": "Todos os tons",
    "f_key": "Tom",
    "f_bpm": "Intervalo de BPM",
    "f_bpm_title": "Apenas mixes cujo andamento mediano está neste intervalo",
    "bpm_from": "de",
    "bpm_to": "até",
    "bpm_min": "BPM mínimo",
    "bpm_max": "BPM máximo",
    "sort_bpm": "BPM crescente",
    "sort_bpm_desc": "BPM decrescente"
  },
  "player": {
    "label": "Minirreprodutor",
    "play": "Reproduzir (Espaço)",
    "pause": "Pausar (Espaço)",
    "back": "Voltar 30 segundos",
    "fwd": "Avançar 30 segundos",
    "prev": "Faixa anterior",
    "next": "Próxima faixa",
    "seek": "Posição",
    "mute": "Silenciar",
    "unmute": "Ativar som",
    "volume": "Volume",
    "close": "Fechar player",
    "tracks": "Lista de faixas",
    "tracks_n": {
      "one": "{n} faixa",
      "other": "{n} faixas"
    },
    "tracks_toggle": "Mostrar/ocultar lista de faixas",
    "no_tracks": "Sem capítulos neste arquivo",
    "total": "Duração total {t}",
    "keys": "Espaço: reproduzir/pausar · ←/→: 10 s",
    "err_load": "Não é possível reproduzir",
    "err_src": "Não é possível reproduzir: endereço de arquivo inválido",
    "err_play": "Não foi possível reproduzir o arquivo: {title}",
    "external": "Abrindo no player padrão …",
    "norm_title": "Volume normalizado: {lufs} LUFS → alvo {target} LUFS ({gain})",
    "norm_capped": "apenas reduzido – aumentar exige o motor de áudio",
    "norm_fallback": "Normalização: o motor de áudio fica mudo aqui – reprodução sem ele (só reduzir, sem amplificar)",
    "resume_q": "Continuar de onde você parou?",
    "resume_at": "em {t}",
    "resume": "Continuar",
    "restart": "Do início",
    "resumed_at": "Retomado em {t}",
    "sleep": "Timer de desligamento",
    "sleep_min": "{n} min",
    "sleep_end": "Fim deste set",
    "sleep_end_short": "fim",
    "sleep_off": "Desligar",
    "sleep_on": "Timer: para em {t}",
    "sleep_end_on": "Timer: para no fim deste set",
    "sleep_done": "Timer: reprodução parada",
    "queue_pos": "{i}/{n}",
    "queue_title": "Tocar tudo · {label}: set {i} de {n}"
  },
  "log": {
    "title": "Registro",
    "sub": "Registro ao vivo e histórico de execuções",
    "live": "Registro ao vivo",
    "history": "Histórico de execuções",
    "lvl_debug": "Debug",
    "lvl_info": "Info",
    "lvl_warn": "Aviso",
    "lvl_error": "Erro",
    "lvl_title": "Mostrar/ocultar nível “{lvl}”",
    "search": "Pesquisar no registro …",
    "following": "Ao vivo",
    "paused": "Pausado",
    "follow_title": "Rolar automaticamente até a linha mais recente (pausa ao rolar para cima)",
    "jump": "Ir para o fim",
    "jump_new": {
      "one": "{n} nova linha",
      "other": "{n} novas linhas"
    },
    "copy": "Copiar",
    "copy_title": "Copiar as linhas visíveis para a área de transferência",
    "open_logs": "Pasta de registros",
    "open_logs_title": "Abrir a pasta com os arquivos de registro completos",
    "lines": {
      "one": "{n} linha",
      "other": "{n} linhas"
    },
    "lines_of": "{n} de {total} linhas",
    "empty": "Nenhuma linha para estes níveis.",
    "empty_search": "Nenhuma linha contém “{q}”.",
    "no_runs": "Nenhuma execução ainda.",
    "no_runs_kind": "Nenhuma execução deste tipo.",
    "found": "encontrados",
    "downloaded": "baixados",
    "errors": "erros",
    "running": "em andamento …",
    "kind_all": "Todas",
    "timeline": "Linha do tempo",
    "table": "Tabela",
    "view_title": "Exibição do histórico de execuções",
    "col_kind": "Tipo",
    "col_start": "Início",
    "col_duration": "Duração",
    "col_found": "Encontrados",
    "col_downloaded": "Baixados",
    "col_errors": "Erros",
    "col_note": "Observação",
    "backoff": "Bloqueio temporário",
    "runs_sum": {
      "one": "{n} execução · {dl} baixados · {err} erros",
      "other": "{n} execuções · {dl} baixados · {err} erros"
    },
    "today": "Hoje",
    "yesterday": "Ontem"
  },
  "settings": {
    "title": "Configurações",
    "sub": "Tudo o que o app faz pode ser configurado aqui"
  },
  "tabs": {
    "general": "Geral",
    "filters": "Filtros e palavras-chave",
    "genres": "Gêneros",
    "download": "Download e qualidade",
    "storage": "Armazenamento e tags",
    "throttle": "Limitação",
    "soundcloud": "SoundCloud",
    "network": "Rede e PO-Token",
    "schedule": "Agendamento",
    "appearance": "Aparência",
    "maintenance": "Manutenção",
    "festivals": "Festivais e séries",
    "playback": "Reprodução",
    "notifications": "Notificações",
    "mediaserver": "Servidor de mídia",
    "sources": "Mais fontes",
    "reupload": "Reenvios",
    "recognition": "Reconhecimento de faixas"
  },
  "tab_groups": {
    "app": "App",
    "find": "Buscar e organizar",
    "download": "Download",
    "sources": "Fontes e servidores",
    "system": "Sistema"
  },
  "tabs_hint": {
    "general": "Comportamento básico do app.",
    "filters": "Filtros padrão para busca e lista de monitoramento. Podem ser substituídos temporariamente no painel de filtros em “Descobrir”.",
    "genres": "A ordem é a prioridade. Vence o primeiro gênero cuja palavra-chave aparece no título. Gêneros definidos manualmente e o gênero padrão de uma fonte têm precedência.",
    "download": "O YouTube geralmente entrega Opus a cerca de 130–160 kbps. O MP3 é uma conversão e não soa melhor que a fonte – mas toca em qualquer lugar.",
    "storage": "Para onde vão os arquivos e como são nomeados. A estrutura foi pensada para servidores de mídia como Plex ou Jellyfin.",
    "throttle": "Limita a carga sobre o YouTube. Estes valores valem em conjunto para busca, lista de monitoramento e downloads. O SoundCloud tem valores próprios na aba “SoundCloud”. Mixcloud e hearthis.at têm os seus em “Mais fontes”.",
    "soundcloud": "O SoundCloud como segunda fonte para busca, lista de monitoramento e downloads – com limites, contadores e bloqueio temporário próprios, independentes do YouTube.",
    "network": "O PO-Token identifica as requisições como de um navegador real e reduz o risco de bloqueios por bot.",
    "schedule": "Quando a lista de monitoramento é verificada automaticamente – no app e pelo Agendador de Tarefas do Windows.",
    "appearance": "Visual e sensação. As alterações aparecem na hora e só ficam permanentes após salvar.",
    "maintenance": "Versões, atualizações, banco de dados.",
    "festivals": "Reconhece festival ou série, ano, palco e tipo de set a partir dos títulos salvos – offline, sem nenhuma requisição extra.",
    "playback": "Player integrado, normalização de volume, posições lembradas e a análise offline dos seus arquivos.",
    "notifications": "Notificações do Windows para sets novos na caixa de entrada e downloads concluídos ou com falha – agrupadas numa só mensagem, nunca uma enxurrada. Um clique abre o app no lugar certo.",
    "mediaserver": "Depois dos downloads, pedir ao seu servidor Plex ou Jellyfin para reescanear a biblioteca – agrupado, só na rede local. O token fica no Gerenciador de Credenciais do Windows, nunca no config.yaml.",
    "sources": "Mixcloud e hearthis.at como fontes extras para busca, watchlist e downloads – cada uma com limites, contadores e backoff próprios, independentes do YouTube e do SoundCloud.",
    "reupload": "Reconhece o mesmo mix enviado de novo (outro canal, outra plataforma, novo id) por uma impressão digital de áudio compacta – calculada offline a partir dos seus arquivos, sem rede.",
    "recognition": "Encontra as faixas tocadas num mix: offline com as suas próprias faixas e, opcionalmente, com um serviço de reconhecimento para as lacunas. Revê cada proposta antes de algo ser escrito."
  },
  "set": {
    "default": "Padrão",
    "range": "Intervalo",
    "browse": "Procurar",
    "not_set": "não definido",
    "saving": "Salvando …",
    "discard": "Descartar",
    "tab_reset": "Redefinir aba",
    "tab_reset_title": "Define todos os campos desta aba para os valores padrão (só vale após “Salvar”)",
    "state_clean": "Tudo salvo",
    "state_dirty": {
      "one": "{n} alteração não salva",
      "other": "{n} alterações não salvas"
    },
    "state_errors": {
      "one": "{n} erro – corrija",
      "other": "{n} erros – corrija"
    },
    "h": {
      "collector": "Coletor de festivais",
      "search": "Busca",
      "duration": "Duração e período",
      "keywords": "Palavras-chave",
      "display": "Exibição",
      "cover": "Capa",
      "chapters": "Capítulos e lista de faixas",
      "tags": "Tags",
      "soundcloud": "SoundCloud",
      "playback": "Reprodução",
      "pauses": "Pausas e largura de banda",
      "limits": "Limites",
      "backoff": "Bloqueio temporário em caso de bloqueio",
      "po": "Provedor de PO-Token",
      "fallback": "Soluções alternativas",
      "in_app": "No app",
      "task": "Agendador de Tarefas do Windows",
      "updates": "Atualizações",
      "app_update": "Atualização do app",
      "release_notes": "Notas de versão",
      "database": "Banco de dados",
      "reset": "Redefinir",
      "detection": "Detecção",
      "series": "Séries",
      "backfill": "Ler tudo (uma vez)",
      "loudness": "Volume",
      "memory": "Memória e forma de onda",
      "analysis": "Análise (offline, ffmpeg)",
      "playlists": "Playlists (M3U8)",
      "notify_events": "Avisar sobre",
      "quiet": "Horário silencioso",
      "ms_paths": "Caminhos e momento",
      "more_sources": "Mixcloud & hearthis.at",
      "fingerprint": "Impressão digital",
      "pace": "Ritmo do YouTube",
      "backup": "Cópia de segurança e restauro",
      "care": "Importar e verificar",
      "diagnostics": "Diagnóstico",
      "tempo": "BPM e tom (offline)",
      "setup": "Assistente de configuração",
      "dj_export": "Exportação DJ",
      "recog_index": "As suas faixas",
      "recog_scan": "Análise",
      "recog_service": "Serviço de reconhecimento (opcional)"
    },
    "general": {
      "language": {
        "label": "Idioma",
        "help": "Idioma da interface e das mensagens. “Automático” segue o idioma de exibição do Windows (senão, inglês). A tela é refeita logo após salvar."
      },
      "start_view": {
        "label": "Tela inicial",
        "help": "Qual tela abre após iniciar."
      },
      "log_level": {
        "label": "Nível de registro",
        "help": "Quão detalhados são o arquivo de registro e o registro ao vivo. DEBUG só para diagnóstico."
      },
      "confirm_delete": {
        "label": "Confirmar exclusão",
        "help": "Perguntar antes de excluir um mix da biblioteca (entrada + arquivo)."
      }
    },
    "player": {
      "mode": {
        "label": "Reproduzir com",
        "help": "O que o ▶ da biblioteca usa. O player integrado mostra capítulos como marcas de salto e continua tocando ao trocar de tela. A outra opção está disponível por entrada no menu."
      },
      "normalize": {
        "label": "Normalizar volume",
        "help": "Toca cada set com o mesmo volume percebido (ReplayGain da análise offline ou de tags existentes). Nunca distorce: o ganho é limitado pelo true peak medido."
      },
      "target_lufs": {
        "label": "Volume alvo",
        "help": "−18 LUFS é a referência do ReplayGain 2.0. Mais alto (ex.: −14) = mais forte, mas mais sets atingem o limite de pico."
      },
      "resume": {
        "label": "Lembrar posição",
        "help": "Por set, fora dos primeiros e últimos 30 segundos. “Perguntar” oferece continuar, “Automático” continua sem perguntar. A biblioteca mostra os últimos cinco sets inacabados."
      },
      "waveform": {
        "label": "Forma de onda como barra de busca",
        "help": "Mostra o set como forma de onda com as marcas da tracklist. Calculada uma vez por arquivo com ffmpeg (na primeira reprodução ou na análise); senão, a barra simples."
      }
    },
    "search": {
      "results_count": {
        "label": "Resultados por busca",
        "help": "Quantidade de resultados que uma busca obtém (leve). Mais resultados = mais carga sobre o YouTube."
      },
      "append_year": {
        "label": "Acrescentar ano à busca",
        "help": "Com o período de envio “Ano específico”, o ano é acrescentado ao termo de busca (ex.: “hardcore liveset 2013”). Assim o YouTube encontra mais mixes daquele ano."
      }
    },
    "filters": {
      "min_duration": {
        "label": "Duração mínima",
        "help": "Vídeos mais curtos nunca são tratados como mix."
      },
      "max_duration": {
        "label": "Duração máxima",
        "help": "0 = ilimitada."
      },
      "upload_period": {
        "label": "Período de envio",
        "help": "Quais envios são mostrados por padrão. “Ano específico” mostra só mixes de um ano, “Personalizado” um intervalo de/até."
      },
      "upload_year": {
        "label": "Ano",
        "help": "Um mix vale se o ano de envio coincidir ou o ano estiver no título. A busca do YouTube só informa uma data aproximada – ali vale ±1 ano."
      },
      "upload_from": {
        "label": "De",
        "help": "Data de envio mais antiga. Vazio = aberto."
      },
      "upload_to": {
        "label": "Até",
        "help": "Data de envio mais recente. Vazio = aberto. Para datas aproximadas, vale uma tolerância de ±1 ano nas duas pontas."
      },
      "include_keywords": {
        "label": "Palavras-chave a incluir",
        "help": "Pelo menos uma deve aparecer no título. Vazio = permitir tudo. Enter ou vírgula adiciona."
      },
      "exclude_keywords": {
        "label": "Palavras-chave a excluir",
        "help": "Se uma delas aparecer no título, o vídeo é descartado."
      },
      "match_description": {
        "label": "Pesquisar na descrição",
        "help": "Verifica também as palavras-chave na descrição do vídeo. Consultas leves muitas vezes não a fornecem."
      },
      "hide_done_ignored": {
        "label": "Ocultar baixados e ignorados",
        "help": "Oculta nos resultados os vídeos já baixados e ignorados."
      },
      "apply_channel_blacklist": {
        "label": "Aplicar lista negra de canais",
        "help": "Nunca mostrar vídeos de canais bloqueados."
      },
      "hide_cross_platform_duplicates": {
        "label": "Ocultar duplicatas entre plataformas",
        "help": "Oculta resultados provavelmente já baixados ou na fila da outra plataforma (YouTube ou SoundCloud) – mesma duração (±5 s) e título muito parecido. Desativado: aparecem com a observação “Provavelmente já baixado”."
      }
    },
    "blacklist": {
      "label": "Canais bloqueados",
      "help": "Você bloqueia canais pelo menu de um cartão. Aqui é possível desbloqueá-los.",
      "none": "Nenhum canal bloqueado",
      "unblock": "Desbloquear"
    },
    "genres": {
      "add": "Gênero",
      "up": "Prioridade maior",
      "down": "Prioridade menor",
      "delete": "Excluir gênero",
      "color": "Escolher cor",
      "name_ph": "Nome",
      "kw_ph": "+ palavra-chave",
      "fallback": "Reserva – vale quando nenhuma palavra-chave corresponde. Sempre presente, sempre por último."
    },
    "download": {
      "audio_format": {
        "label": "Formato de saída",
        "help": "MP3, ou manter o original do YouTube sem conversão."
      },
      "mp3_quality": {
        "label": "Qualidade do MP3",
        "help": "320 kbps CBR é o mais compatível, V0 VBR economiza um pouco de espaço."
      },
      "embed_cover": {
        "label": "Incorporar capa",
        "help": "Grava a miniatura, recortada em quadrado, no arquivo como capa."
      },
      "write_cover_jpg": {
        "label": "Salvar também cover.jpg",
        "help": "Para servidores de mídia que leem a capa da pasta."
      },
      "write_cue": {
        "label": "Gravar arquivo .cue",
        "help": "Lista de faixas a partir de capítulos ou marcações de tempo na descrição, ao lado do arquivo de áudio."
      },
      "write_id3_chapters": {
        "label": "Gravar capítulos ID3",
        "help": "Incorpora marcas de capítulo (CHAP/CTOC) diretamente no MP3."
      },
      "keep_original_soundcloud": {
        "label": "Manter original do SoundCloud",
        "help": "Salva o áudio do SoundCloud sem alterações (AAC 160 kbps como .m4a, MP3 128 kbps como .mp3) – sem uma segunda conversão com perdas. Desativado: como “Formato de saída”."
      },
      "keep_original_mixcloud": {
        "label": "Manter original do Mixcloud",
        "help": "Salvar o áudio do Mixcloud sem alteração (AAC, geralmente 64–128 kbps, como .m4a) – sem segunda conversão com perdas. Desativado: como “Formato de saída”."
      },
      "keep_original_hearthis": {
        "label": "Manter original do hearthis.at",
        "help": "Salvar o stream do hearthis.at sem alteração (MP3) – sem segunda conversão com perdas. Desativado: como “Formato de saída”."
      }
    },
    "storage": {
      "target_dir": {
        "label": "Pasta de destino",
        "help": "Raiz do armazenamento de música. Arquivos temporários ficam em “.tmp” dentro dela. Na versão portátil, um caminho relativo como “.\\Music” é resolvido a partir da pasta do app (ex.: em um pendrive)."
      },
      "path_template": {
        "label": "Padrão de caminho",
        "help": "Relativo à pasta de destino, sem extensão de arquivo. “/” separa pastas. {id} deve estar incluído (no SoundCloud “sc-<id>”). {platform} vira “YouTube” ou “SoundCloud” – ex.: como pasta superior para separar as fontes."
      },
      "max_title_length": {
        "label": "Tamanho máx. do título",
        "help": "Títulos mais longos são encurtados no nome do arquivo."
      },
      "max_path_length": {
        "label": "Tamanho máx. do caminho",
        "help": "Caminho completo, incluindo a pasta de destino. Sem configuração extra, o Windows permite 259 caracteres."
      },
      "artist_from_title": {
        "label": "Ler artista do título",
        "help": "Reconhece os padrões “ARTISTA @ EVENTO” e “ARTISTA - TÍTULO”; caso contrário usa o nome do canal."
      },
      "title_cleanup_patterns": {
        "label": "Limpar título",
        "help": "Expressões regulares cujas ocorrências são removidas do título. Enter adiciona.",
        "ph": "+ regex"
      },
      "album_from_edition": {
        "label": "Álbum = edição",
        "help": "Grava a edição (ex.: “Defqon.1 2024”) como tag de álbum, para que Plex e Jellyfin mostrem todos os sets de um festival como um álbum. Desligado: álbum = título, como antes."
      }
    },
    "path_preview": {
      "label": "Pré-visualização",
      "help": "Clique nos marcadores para inseri-los no padrão de caminho.",
      "fest": "{festival}, {event_year} e {stage} só são preenchidos quando há um festival atribuído. Caso contrário, somem junto com separadores restantes e pastas vazias."
    },
    "throttle": {
      "sleep_requests": {
        "label": "Pausa entre requisições",
        "help": "Tempo de espera entre consultas de metadados (busca, lista de monitoramento)."
      },
      "sleep_interval": {
        "label": "Pausa de download – mínimo",
        "help": "Após cada download segue uma pausa aleatória entre o mínimo e o máximo."
      },
      "max_sleep_interval": {
        "label": "Pausa de download – máximo",
        "help": "Limite superior da pausa aleatória."
      },
      "limit_rate_mb": {
        "label": "Velocidade de download",
        "help": "Largura de banda máxima. 0 = ilimitada (não recomendado)."
      },
      "max_downloads_per_run": {
        "label": "Máx. de downloads por execução",
        "help": "O restante permanece na fila."
      },
      "max_downloads_per_day": {
        "label": "Máx. de downloads por dia",
        "help": "O contador abrange downloads manuais e automáticos juntos."
      },
      "max_searches_per_hour": {
        "label": "Máx. de buscas por hora",
        "help": "Protege contra buscas contínuas acidentais."
      },
      "backoff_initial_hours": {
        "label": "Bloqueio temporário – valor inicial",
        "help": "Tempo de bloqueio após HTTP 429 ou “confirme que você não é um robô”."
      },
      "backoff_max_hours": {
        "label": "Bloqueio temporário – máximo",
        "help": "O tempo de bloqueio dobra a cada novo bloqueio até este valor."
      },
      "pace": {
        "label": "Ritmo do YouTube",
        "help": "O quanto o HCLoader pode exigir do YouTube. Vale só para o YouTube; as outras plataformas mantêm seus próprios valores. As solicitações sempre vão uma após a outra, e um HTTP 429 / verificação de bot sempre inicia o bloqueio temporário."
      },
      "resolve_missing_per_search": {
        "label": "Carregar detalhes em falta por pesquisa",
        "help": "Após uma pesquisa, os resultados do YouTube sem duração são carregados um a um em segundo plano (quota própria por hora, ver abaixo). Em «Suave» no máximo este número por pesquisa; «Mais resultados e detalhes» e «Sem consideração» carregam todos. 0 = desligado."
      },
      "max_details_per_hour": {
        "label": "Consultas de detalhes por hora",
        "help": "Quota própria por hora para completar resultados sem duração; as pesquisas mantêm o seu próprio limite. 0 = sem consultas automáticas. «Mais resultados e detalhes» sobe-a para pelo menos 120, «Sem consideração» remove-a."
      }
    },
    "backoff": {
      "none": "Nenhum bloqueio temporário ativo ({p})",
      "none_detail": "Busca, lista de monitoramento e downloads do {p} estão permitidos.",
      "active": "Bloqueio temporário ativo ({p})",
      "active_detail": "até {t} · faltam {rest} · nível {level}",
      "blocked": "O {p} sinalizou um bloqueio. Busca, lista de monitoramento e downloads do {p} ficam bloqueados até o tempo expirar.",
      "clear": "Liberar manualmente",
      "sc_off": "O SoundCloud está desativado",
      "sc_off_detail": "Sem busca no SoundCloud, sem verificações da lista de monitoramento e sem downloads do SoundCloud.",
      "p_off": "O {p} está desativado",
      "p_off_detail": "Sem busca no {p}, sem verificações da lista de monitoramento e sem downloads do {p}."
    },
    "soundcloud": {
      "enabled": {
        "label": "Usar SoundCloud",
        "help": "Desativado: sem busca no SoundCloud, sem verificação de fontes do SoundCloud e sem downloads do SoundCloud. O que já foi baixado permanece na biblioteca."
      },
      "sleep_requests": {
        "label": "Pausa entre requisições",
        "help": "Tempo de espera entre consultas de metadados ao SoundCloud (busca, lista de monitoramento)."
      },
      "sleep_interval": {
        "label": "Pausa de download – mínimo",
        "help": "Após cada download do SoundCloud segue uma pausa aleatória entre o mínimo e o máximo."
      },
      "max_sleep_interval": {
        "label": "Pausa de download – máximo",
        "help": "Limite superior da pausa aleatória."
      },
      "limit_rate_mb": {
        "label": "Velocidade de download",
        "help": "Largura de banda máxima. 0 = ilimitada (não recomendado)."
      },
      "max_downloads_per_run": {
        "label": "Máx. de downloads por execução",
        "help": "Contador separado para o SoundCloud. O restante permanece na fila."
      },
      "max_downloads_per_day": {
        "label": "Máx. de downloads por dia",
        "help": "Contador separado para o SoundCloud, downloads manuais e automáticos juntos."
      },
      "max_searches_per_hour": {
        "label": "Máx. de buscas por hora",
        "help": "Contador separado para o SoundCloud."
      },
      "backoff_initial_hours": {
        "label": "Bloqueio temporário – valor inicial",
        "help": "Tempo de bloqueio após o SoundCloud informar excesso de requisições (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Bloqueio temporário – máximo",
        "help": "O tempo de bloqueio dobra a cada novo bloqueio até este valor."
      }
    },
    "ladder": {
      "label": "Níveis",
      "help": "Como o tempo de bloqueio cresce com os valores atuais.",
      "reset": "Redefinido após uma execução bem-sucedida",
      "invalid": "Valores inválidos"
    },
    "network": {
      "po_token_mode": {
        "label": "Modo",
        "help": "Plugin bgutil para o yt-dlp. Script inicia o Deno quando necessário, HTTP mantém um servidor local rodando."
      },
      "po_token_port": {
        "label": "Porta HTTP",
        "help": "Somente no modo HTTP. O servidor escuta em 127.0.0.1."
      },
      "po_token_ttl_hours": {
        "label": "Validade do token",
        "help": "Após esse tempo, um novo token é gerado. O valor é arredondado para horas inteiras (no mínimo 1 h)."
      },
      "cookies_from_browser": {
        "label": "Cookies do navegador",
        "help": "Autentica o yt-dlp com o login do seu navegador. Só ative se não funcionar mais sem isso."
      },
      "proxy": {
        "label": "Proxy",
        "help": "Opcional, ex.: socks5://127.0.0.1:1080. Vazio = conexão direta.",
        "ph": "sem proxy"
      }
    },
    "po": {
      "active": "PO-Token ativo",
      "inactive": "PO-Token inativo",
      "error": "Erro de PO-Token",
      "mode": "Modo",
      "test": "Testar",
      "testing": "Testando …",
      "test_ok": "Teste bem-sucedido.",
      "test_fail": "Teste falhou.",
      "unsaved": "O teste usa as configurações salvas. Salve suas alterações primeiro."
    },
    "cookies": {
      "warn_off": "<b>Recomendado: desativado.</b> PO-Token e cookies do navegador combinados podem causar problemas.",
      "warn_on": "<b>Solução alternativa ativa.</b> PO-Token e cookies do navegador combinados podem causar erros ou bloqueios, e sua conta do YouTube é usada nas requisições. Desative de novo assim que funcionar sem eles. Os cookies nunca vão para o registro."
    },
    "schedule": {
      "in_app_check": {
        "label": "Verificar enquanto o app estiver aberto",
        "help": "A lista de monitoramento é verificada no intervalo configurado enquanto a janela estiver aberta."
      },
      "watchlist_interval_hours": {
        "label": "Intervalo",
        "help": "Tempo entre duas verificações no app."
      },
      "entries_per_source": {
        "label": "Entradas por fonte",
        "help": "Quantas das entradas mais recentes são obtidas (leve) a cada verificação (padrão para novas fontes)."
      },
      "task_scheduler_enabled": {
        "label": "Usar o Agendador de Tarefas",
        "help": "Verifica a lista de monitoramento também com o app fechado (headless). Ativado por “Criar tarefa”."
      },
      "task_time": {
        "label": "Horário",
        "help": "Horário diário de início da tarefa agendada."
      }
    },
    "next": {
      "title": "Próxima verificação",
      "off": "Sem verificação automática",
      "off_detail": "Nem a verificação no app nem a tarefa do Windows estão ativas. A lista de monitoramento só é verificada manualmente.",
      "app_detail": "No app, a cada {h} h – enquanto o HCLoader estiver aberto.",
      "task_detail": "Pelo Agendador de Tarefas do Windows, diariamente às {time} – mesmo com o app fechado.",
      "any_detail": "A mais próxima entre o intervalo do app e a tarefa do Windows.",
      "also_task": "Também: tarefa do Windows diariamente às {time}.",
      "also_app": "Também no app a cada {h} h.",
      "pending": "Ainda não agendado",
      "pending_detail": "O app define a próxima data assim que verificar a lista de monitoramento pela primeira vez.",
      "due": "Pendente – começa em breve",
      "backoff": "<b>Bloqueio temporário ativo.</b> Sem verificações até {t}; depois a data é recuperada ou pulada.",
      "unsaved": "Alterações de agendamento não salvas só valem após salvar."
    },
    "task": {
      "loading": "Consultando tarefa …",
      "registered": "Tarefa registrada",
      "registered_detail": "{name} · diariamente às {time} · próxima execução {next}",
      "none": "Nenhuma tarefa registrada",
      "none_detail": "Cria uma tarefa diária do Windows às {time} (schtasks).",
      "create": "Criar tarefa",
      "remove": "Remover tarefa",
      "moved": "O app foi movido – recrie a tarefa",
      "moved_detail": "A tarefa agendada ainda inicia {cmd}. Recriá-la usa a pasta atual do app.",
      "recreate": "Recriar tarefa",
      "unknown": "Estado da tarefa desconhecido",
      "unknown_detail": "O Agendador de Tarefas do Windows não respondeu. A configuração permanece inalterada.",
      "recheck": "Verificar de novo"
    },
    "appearance": {
      "reduce_effects": {
        "label": "Reduzir efeitos",
        "help": "Desativa linhas de varredura, glitch e todas as animações."
      },
      "scanlines": {
        "label": "Linhas de varredura e ruído",
        "help": "Sobreposição fina sobre toda a interface."
      },
      "pulse_bpm": {
        "label": "Pulso do bumbo",
        "help": "A batida em que a barra de progresso pulsa."
      }
    },
    "pulse_preview": {
      "label": "Pré-visualização",
      "help": "Assim pulsa um download em andamento.",
      "off": "Efeitos reduzidos"
    },
    "versions": {
      "plugin": "Plugin de PO-Token",
      "was": "antes {v}"
    },
    "update": {
      "label": "yt-dlp e plugin",
      "help": "O YouTube muda constantemente. Em caso de erros, atualize primeiro (pip no venv).",
      "button": "Atualizar yt-dlp e plugin",
      "running": "Atualizando …",
      "last_check": "Última verificação",
      "restart": "<b>Reinício necessário.</b> O yt-dlp foi atualizado. Busca e downloads ficam bloqueados até o HCLoader ser reiniciado; a fila é mantida.",
      "restart_title": "Reinício necessário",
      "restart_text": "O yt-dlp foi atualizado. Feche e reinicie o HCLoader – até lá, busca e downloads ficam bloqueados; a fila é mantida.",
      "out_live": "Saída · em execução há {t}",
      "out_done": "Saída · concluído após {t}",
      "out_failed": "Saída · falhou",
      "out_last": "Saída",
      "waiting": "Iniciando o pip …"
    },
    "maintenance": {
      "check_updates_on_start": {
        "label": "Verificar atualizações ao iniciar",
        "help": "yt-dlp e plugin de PO-Token, no máximo uma vez por dia."
      },
      "check_app_updates_on_start": {
        "label": "Verificar atualizações do HCLoader ao iniciar",
        "help": "Consulta o GitHub uma vez por início por uma nova versão. Nada é baixado até você clicar."
      },
      "apply_update_on_exit": {
        "label": "Instalar atualização ao sair",
        "help": "Uma atualização baixada é instalada ao fechar o HCLoader (“Depois”). Desativado: é oferecida de novo na próxima inicialização."
      },
      "update_repo": {
        "label": "Fonte de atualização (GitHub)",
        "help": "Repositório no formato “dono/repo”. Altere apenas para forks."
      },
      "import_fingerprint": {
        "label": "Importar: comparar pelo áudio",
        "help": "Os arquivos sem id são comparados pela impressão digital de áudio (requer ffmpeg)."
      },
      "import_move": {
        "label": "Importar: mover para a pasta de música",
        "help": "Padrão para novas importações. Desligado: os arquivos ficam onde estão."
      },
      "backup_folder": {
        "label": "Pasta de cópias",
        "help": "Onde as cópias de segurança são guardadas. Vazio: «backups» na pasta de dados.",
        "ph": "vazio = pasta de dados\\backups"
      }
    },
    "db": {
      "label": "Banco de dados",
      "help": "Estado de todos os vídeos, fontes e execuções. Um backup copia o arquivo para a pasta “backups”.",
      "backup": "Criar backup do BD",
      "backing_up": "Fazendo backup …",
      "open": "Pasta de dados",
      "open_logs": "Pasta de registros",
      "open_title": "Abrir a pasta com banco de dados, configuração e backups",
      "open_logs_title": "Abrir a pasta com os arquivos de registro",
      "info": {
        "one": "{n} entrada · {mb} MB",
        "other": "{n} entradas · {mb} MB"
      },
      "last": "Último backup",
      "never": "nenhum ainda",
      "keep": "Os 10 backups mais recentes são mantidos; os mais antigos são excluídos no próximo backup.",
      "backups": "Backups",
      "backups_more": "+ {n} mais antigos na pasta “backups”",
      "fresh": "novo"
    },
    "reset_all": {
      "label": "Todas as configurações",
      "help": "Redefine todas as abas para os valores padrão. Banco de dados e arquivos de música não são tocados.",
      "button": "Redefinir tudo"
    },
    "festivals": {
      "collector_searches_per_hour": {
        "label": "Buscas por hora",
        "help": "“Buscar sets que faltam” distribui as buscas por igual (10 = uma a cada 6 min). O limite global de buscas por hora também vale."
      },
      "collector_results_per_search": {
        "label": "Resultados por busca",
        "help": "Quantos resultados uma busca por um set que falta examina (uma requisição por busca)."
      },
      "collector_auto_confirm": {
        "label": "Confirmar automaticamente a partir de",
        "help": "A partir desta confiança um resultado vale sem a sua confirmação – só com DJ, festival e ano no título. Tudo abaixo disso aguarda um clique."
      },
      "detect": {
        "label": "Detectar automaticamente",
        "help": "Atribui festival ou série, ano, palco e tipo de set a novos resultados e downloads. Valores definidos manualmente nunca são sobrescritos."
      },
      "min_confidence": {
        "label": "Limite de detecção",
        "help": "Confiança a partir da qual uma correspondência é atribuída. Abaixo disso, ela aparece apenas como sugestão que você pode aceitar."
      },
      "year_from_upload_date": {
        "label": "Ano pela data de envio",
        "help": "Se o título não tiver ano, vale o ano de envio (conta como menos seguro)."
      },
      "match_description": {
        "label": "Buscar também na descrição",
        "help": "Procura nomes de festivais também na descrição salva."
      },
      "extra_stages": {
        "label": "Palcos adicionais",
        "help": "Nomes de palco além dos embutidos (RED, BLUE, BLACK, UV, Mainstage …).",
        "ph": "+ palco"
      }
    },
    "fest_types": {
      "label": "Termos próprios de tipo de set",
      "help": "Palavras no título que indicam um tipo de set. São verificadas antes dos termos embutidos.",
      "ph": "Termo no título",
      "add": "Termo"
    },
    "fest_test": {
      "label": "Testar um título",
      "help": "Mostra o que a detecção encontra em um título. Nada é salvo; valem as configurações salvas.",
      "ph": "ex.: Defqon.1 2024 | RED | Closing Ceremony",
      "none": "Nada detectado",
      "assigned": "seria atribuído",
      "suggested": "apenas sugestão"
    },
    "fest_status": {
      "title": "{assigned} de {total} mixes atribuídos",
      "last": "Última passagem",
      "help": "Roda offline sobre a biblioteca existente. Valores manuais permanecem; os arquivos não são reetiquetados nem movidos.",
      "button": "Atribuir festivais agora",
      "running": "Atribuindo … {done} / {total}"
    },
    "series": {
      "hint": "Festivais, programas de rádio e podcasts conhecidos. As alterações nesta lista são salvas na hora.",
      "add": "Série",
      "show_hidden": "Mostrar ocultas",
      "reset_all": "Redefinir séries embutidas",
      "builtin": "embutida",
      "own": "própria",
      "modified": "alterada",
      "hidden": "oculta",
      "no_aliases": "sem aliases",
      "enable": "Detectar esta série",
      "hide": "Ocultar",
      "restore": "Restaurar",
      "new_title": "Nova série",
      "edit_title": "Editar série",
      "name": "Nome",
      "kind": "Tipo",
      "default_genre": "Gênero padrão",
      "aliases": "Aliases",
      "aliases_help": "Outras grafias. Uma ocorrência no título basta.",
      "weak_aliases": "Aliases fracos",
      "weak_help": "Palavras comuns que só contam junto com um ano.",
      "variants": "Variantes",
      "variants_help": "Edições próprias, ex.: Australia ou at Home.",
      "channels": "Canais do organizador",
      "channels_help": "Nome, ID ou URL do canal. Apenas aumenta a confiança."
    },
    "watchlist": {
      "backfill_max_entries": {
        "label": "Máx. de itens por fonte",
        "help": "“Ler tudo (uma vez)” na lista de acompanhamento lê no máximo esta quantidade de itens de um canal ou playlist."
      },
      "backfill_requests_per_hour": {
        "label": "Requisições por hora",
        "help": "As requisições de páginas de “Ler tudo” são distribuídas por igual (120 = uma a cada 30 s); o intervalo normal e o backoff também valem. Uma execução agendada (Agendador de Tarefas) continua por no máximo esta quantidade de requisições."
      }
    },
    "loudness": {
      "analyse_after_download": {
        "label": "Analisar após cada download",
        "help": "Mede o volume (EBU R128) e calcula a forma de onda logo após um download – offline, com baixa prioridade, um arquivo por vez."
      },
      "write_tags": {
        "label": "Gravar tags ReplayGain",
        "help": "Grava REPLAYGAIN_TRACK_GAIN/PEAK (MP3, M4A) ou R128_TRACK_GAIN (Opus) no arquivo para que outros players também usem. O áudio nunca é recodificado."
      },
      "waveforms": {
        "label": "Pré-calcular formas de onda",
        "help": "Calcula as formas de onda também durante a análise. Desligado: só quando um set é tocado pela primeira vez."
      }
    },
    "analysis": {
      "title": "{done} de {total} arquivos analisados",
      "counts": "{tagged} com tags · {waves} formas de onda · {failed} com falha",
      "help": "Roda offline sobre a biblioteca, um arquivo por vez com baixa prioridade – sem rede, o áudio fica intacto. Pode ser cancelado a qualquer momento.",
      "button": "Analisar arquivos novos",
      "button_n": "Analisar {n} novos",
      "all": "Analisar tudo de novo",
      "all_title": "Medir cada arquivo novamente (ex.: após substituir arquivos fora do app)",
      "running": "Analisando … {done} / {total}",
      "no_ffmpeg_title": "ffmpeg ausente",
      "no_ffmpeg": "Volume e formas de onda precisam do ffmpeg (bin\\ffmpeg.exe, instalado pelo setup.ps1). Configurações › Manutenção mostra o status."
    },
    "playlists": {
      "folder": {
        "label": "Pasta de playlists",
        "help": "Onde as playlists exportadas são salvas. Vazio = «Playlists» dentro da pasta de destino.",
        "ph": "«Playlists» na pasta de destino"
      },
      "relative_paths": {
        "label": "Caminhos relativos",
        "help": "Entradas relativas à playlist, para que continue funcionando se a pasta de música mudar de lugar (ex.: para um pendrive). Arquivos em outra unidade sempre recebem o caminho completo."
      },
      "sync_after_download": {
        "label": "Atualizar playlists salvas após downloads",
        "help": "Playlists exportadas com «Manter atualizada» são regravadas após cada download – só local, sem rede."
      }
    },
    "playlists_saved": {
      "label": "Playlists salvas",
      "help": "Cada exportação fica registrada aqui. «Manter atualizada» a regrava após downloads.",
      "none": "Nenhuma playlist exportada ainda – use «M3U» na biblioteca, numa página de DJ ou numa checklist.",
      "gone": "arquivo ausente",
      "sync": "Manter atualizada",
      "sync_title": "Regravar esta playlist após downloads",
      "forget": "Tirar da lista (o arquivo fica)",
      "now": "Atualizar agora"
    },
    "notifications": {
      "enabled": {
        "label": "Notificações do Windows",
        "help": "Mostrar uma notificação na central de notificações do Windows – também após uma verificação agendada com o app fechado."
      },
      "new_sets": {
        "label": "Sets novos na caixa de entrada",
        "help": "Uma verificação da watchlist (no app ou agendada) encontrou sets novos."
      },
      "downloads_done": {
        "label": "Downloads concluídos",
        "help": "Uma mensagem por rodada de downloads com o número de sets e seus títulos."
      },
      "downloads_failed": {
        "label": "Downloads com falha",
        "help": "Uma mensagem por rodada se um download falhou. Os detalhes ficam em Downloads."
      },
      "quiet_hours": {
        "label": "Horário silencioso",
        "help": "Nenhuma notificação nesse horário. O que aconteceu aparece depois como um único resumo."
      },
      "quiet_from": {
        "label": "De",
        "help": "Início do horário silencioso (24 h)."
      },
      "quiet_to": {
        "label": "Até",
        "help": "Fim do horário silencioso. Antes do início = passa da meia-noite (ex. 22:00–07:00)."
      }
    },
    "notify": {
      "on": "Notificações ativadas",
      "off": "Notificações desativadas",
      "detail": "Exibidas via {backend}. Vários eventos em pouco tempo viram uma só notificação.",
      "backend_powershell": "Windows PowerShell (incluído no Windows)",
      "backend_winrt": "a API de notificações do Windows (pywinrt)",
      "test": "Enviar teste",
      "testing": "Enviando …",
      "test_sent": "Notificação de teste enviada – olhe no canto inferior direito da tela.",
      "unavailable": "Notificações do Windows indisponíveis",
      "unavailable_detail": "Este sistema não consegue exibi-las (Windows PowerShell ausente ou bloqueado). Os eventos só vão para o registro."
    },
    "media_server": {
      "type": {
        "label": "Servidor de mídia",
        "help": "Qual servidor deve reescanear a biblioteca após os downloads. Desativado = o HCLoader não contata nenhum servidor de mídia."
      },
      "url": {
        "label": "Endereço do servidor",
        "help": "Endereço na sua rede local, ex. http://192.168.1.10:32400 (Plex) ou http://nas:8096 (Jellyfin). Só este endereço é contatado.",
        "ph": "http://192.168.1.10:32400"
      },
      "server_root": {
        "label": "Pasta no servidor",
        "help": "Onde o servidor vê sua pasta de destino (NAS, Docker), ex. /data/music/HCLoader. Vazio = o mesmo caminho daqui. Necessário para escanear só as pastas novas.",
        "ph": "mesmo caminho da pasta de destino"
      },
      "delay_seconds": {
        "label": "Esperar antes de escanear",
        "help": "Após o último download, esperar este tempo – vários downloads viram então uma só varredura."
      },
      "verify_tls": {
        "label": "Verificar certificado",
        "help": "Para endereços https://. Desative só para um certificado autoassinado na sua rede local."
      }
    },
    "ms": {
      "off": "Nenhum servidor de mídia",
      "off_detail": "Escolha Plex ou Jellyfin abaixo para que a biblioteca seja reescaneada após os downloads.",
      "unsaved": "Alterações não salvas – a varredura usa as configurações salvas.",
      "on": "{server} é atualizado após os downloads",
      "last_ok": "Última varredura {t} ({n} arquivos novos)",
      "last_fail": "Última varredura {t} falhou",
      "never": "Nenhuma varredura ainda",
      "all_libraries": "Todas as bibliotecas",
      "no_secret": "Nenhum token / chave de API salvo ainda – digite-o abaixo e teste a conexão.",
      "scan_now": "Escanear agora",
      "scanning": "Solicitando …",
      "scan_sent": "Varredura solicitada – o servidor lê a biblioteca em segundo plano.",
      "secret_plex": {
        "label": "Token do Plex",
        "help": "Seu X-Plex-Token (Plex Web › qualquer item › Obter informações › Ver XML: “X-Plex-Token=” no endereço). Salvo no Gerenciador de Credenciais do Windows após um teste bem-sucedido – nunca no config.yaml nem no registro."
      },
      "secret_jellyfin": {
        "label": "Chave de API do Jellyfin",
        "help": "Painel › Chaves de API › “+”. Salva no Gerenciador de Credenciais do Windows após um teste bem-sucedido – nunca no config.yaml nem no registro."
      },
      "secret_ph": "cole aqui",
      "secret_kept": "salvo – deixe vazio para manter",
      "stored_short": "salvo",
      "stored_title": "Salvo no Gerenciador de Credenciais do Windows",
      "forget": "Remover",
      "forgotten": "Token removido do Gerenciador de Credenciais do Windows",
      "connect": {
        "label": "Conexão",
        "help": "Verifica o endereço e o token e carrega a lista de bibliotecas. Duas solicitações curtas ao seu servidor, nada mais."
      },
      "test": "Testar conexão",
      "testing": "Testando …",
      "test_ok": "Conectado a {name} (versão {v}).",
      "test_libs": "{n} bibliotecas encontradas.",
      "stored": "Token salvo.",
      "library": {
        "label": "Biblioteca",
        "help": "Qual biblioteca escanear. “Todas as bibliotecas” escaneia tudo (mais lento em servidores grandes)."
      },
      "lib_paths": "Pastas no servidor: {p}"
    },
    "platform": {
      "enabled": {
        "label": "Usar {p}",
        "help": "Desativado: sem busca no {p}, sem verificação de fontes do {p} e sem downloads do {p}. O que já foi baixado permanece na biblioteca."
      },
      "sleep_requests": {
        "label": "Pausa entre requisições",
        "help": "Tempo de espera entre consultas de metadados ao {p} (busca, lista de monitoramento)."
      },
      "sleep_interval": {
        "label": "Pausa de download – mínimo",
        "help": "Após cada download do {p} segue uma pausa aleatória entre o mínimo e o máximo."
      },
      "max_sleep_interval": {
        "label": "Pausa de download – máximo",
        "help": "Limite superior da pausa aleatória."
      },
      "limit_rate_mb": {
        "label": "Velocidade de download",
        "help": "Largura de banda máxima. 0 = ilimitada (não recomendado)."
      },
      "max_downloads_per_run": {
        "label": "Máx. de downloads por execução",
        "help": "Contador separado para o {p}. O restante permanece na fila."
      },
      "max_downloads_per_day": {
        "label": "Máx. de downloads por dia",
        "help": "Contador separado para o {p}, downloads manuais e automáticos juntos."
      },
      "max_searches_per_hour": {
        "label": "Máx. de buscas por hora",
        "help": "Contador separado para o {p}."
      },
      "backoff_initial_hours": {
        "label": "Bloqueio temporário – valor inicial",
        "help": "Tempo de bloqueio após o {p} informar excesso de requisições (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Bloqueio temporário – máximo",
        "help": "O tempo de bloqueio dobra a cada novo bloqueio até este valor."
      }
    },
    "reupload": {
      "enabled": {
        "label": "Detectar reenvios",
        "help": "Calcula offline com o ffmpeg uma impressão digital de áudio compacta por set e compara novos downloads com sua biblioteca. Uma correspondência é marcada como “Provável reenvio de …” – nada é apagado automaticamente."
      },
      "fingerprint_after_download": {
        "label": "Impressão após cada download",
        "help": "Um arquivo por vez com baixa prioridade, depois da análise de volume. Desativado: só a comparação da biblioteca abaixo."
      },
      "precheck": {
        "label": "Verificar antes do download",
        "help": "Antes de um download também compara duração (±5 s) e título com a biblioteca na mesma plataforma – sem requisição extra. Correspondências vão para a caixa de entrada em vez da fila e mostram “Provavelmente já baixado”."
      },
      "head_minutes": {
        "label": "Minutos desde o início",
        "help": "Quanto do começo entra na impressão digital. Mais = mais seguro para sets com introdução longa e idêntica, um pouco mais lento."
      },
      "windows": {
        "label": "Janelas extras",
        "help": "Janelas de 30 segundos em tempos fixos: metade a partir do início (5, 10, 15 … min), metade antes do fim (2, 6, 12 … min), para que uma cópia com intro ou outro mais longa continue alinhada. Distinguem dois sets diferentes que começam com a mesma faixa. 0 = só o início."
      },
      "min_score": {
        "label": "Limite de correspondência",
        "help": "Proporção de hashes de impressão iguais a partir da qual um set conta como reenvio. Menor = encontra mais, mas com mais falsos positivos."
      },
      "title": "{done} de {total} arquivos com impressão digital",
      "marks": "{open} abertos · {linked} vinculados · {kept} mantidos",
      "help": "Percorre a biblioteca offline, um arquivo por vez com baixa prioridade – sem rede, o áudio fica intacto. Pode ser cancelado a qualquer momento.",
      "button": "Comparar arquivos novos",
      "button_n": "Comparar {n} novos",
      "all": "Comparar tudo de novo",
      "all_title": "Recalcular todas as impressões digitais (p. ex. após mudar as janelas) – suas decisões ficam",
      "running": "Comparando … {done} / {total} · {found} encontrados",
      "show": "Mostrar {n} na biblioteca",
      "no_ffmpeg": "As impressões digitais precisam do ffmpeg (bin\\ffmpeg.exe, instalado pelo setup.ps1). Configurações › Manutenção mostra o estado."
    },
    "pace": {
      "desc_gentle": "Padrão. As pausas e limites abaixo valem sem alteração.",
      "desc_more": "Até 100 resultados por busca, duração/data exatas para resultados sem elas, no máximo 1 s entre solicitações, 10–30 s entre downloads, pelo menos 60 buscas por hora. Substitui os valores mais rígidos abaixo.",
      "desc_unlimited": "Sem pausas entre solicitações ou downloads, sem limite de buscas por hora, sem limite de velocidade, até 200 resultados por busca. Os limites de downloads por execução e por dia continuam.",
      "warn": "<b>O YouTube pode, com razão, bloquear seu endereço IP – temporariamente ou por mais tempo.</b> Use por sua conta e risco. O bloqueio temporário após HTTP 429 / verificação de bot continua ativo, para não insistir em um bloqueio."
    },
    "backup": {
      "label": "Arquivo de cópia",
      "help": "Um arquivo com base de dados, configurações (sem senhas nem tokens), arquivo de downloads e metadados – p. ex. para passar a um PC novo.",
      "create": "Criar cópia de segurança",
      "creating": "Salvando …",
      "restore": "Restaurar …",
      "restoring": "Restaurando …",
      "open": "Pasta de cópias",
      "open_title": "Abrir a pasta com as cópias de segurança",
      "note": "Antes de restaurar, o estado atual é salvo como cópia. Os arquivos de música não fazem parte da cópia.",
      "too_new": "Esta cópia vem de um HCLoader mais recente – atualize primeiro."
    },
    "care": {
      "label": "Coleção",
      "help": "Importe os mixes que você já tem ou verifique a biblioteca em busca de arquivos em falta e tags danificadas.",
      "import": "Importar coleção …",
      "check": "Verificar biblioteca …"
    },
    "diag": {
      "label": "Pacote de diagnóstico",
      "help": "Um ZIP com logs, versões e configurações para um relatório de erro.",
      "create": "Criar pacote de diagnóstico",
      "creating": "Coletando …",
      "note": "Senhas, tokens e cookies são removidos; o seu nome de usuário nos caminhos é substituído. Sem música nem base de dados."
    },
    "tempo": {
      "analyse_after_download": {
        "label": "Analisar após cada download",
        "help": "Mede andamento e tom offline com ffmpeg, em baixa prioridade. Sem acesso à rede."
      },
      "write_tags": {
        "label": "Escrever tags BPM/tom",
        "help": "TBPM e TKEY no ficheiro. «Ficheiros próprios» só altera ficheiros que o HCLoader descarregou, nunca os importados."
      },
      "genre_hint": {
        "label": "Sugestão de género pelo BPM",
        "help": "Mixes não ordenados recebem uma sugestão (p. ex. 200 BPM → Uptempo). Apenas uma indicação, nunca aplicada automaticamente."
      }
    },
    "tempo_status": {
      "title": "{done} de {total} ficheiros medidos",
      "counts": "{tagged} com tags · {failed} falhados",
      "help": "Percorre a biblioteca offline, um ficheiro de cada vez em baixa prioridade. Pode ser cancelado a qualquer momento e continua onde parou.",
      "button": "Medir ficheiros novos",
      "button_n": "Medir {n} novos",
      "all": "Medir tudo de novo",
      "all_title": "Medir novamente cada ficheiro (p. ex. após substituir ficheiros fora da app)",
      "running": "A medir … {done} / {total}",
      "no_numpy_title": "numpy em falta",
      "no_numpy": "A deteção de BPM e tom precisa do pacote Python numpy. Execute novamente o setup.ps1 ou atualize a app.",
      "no_ffmpeg": "A deteção de BPM e tom precisa do ffmpeg (bin\\ffmpeg.exe, instalado pelo setup.ps1). Definições › Manutenção mostra o estado."
    },
    "setup": {
      "label": "Assistente de configuração",
      "help": "Idioma, ferramentas, pasta de música, ritmo do YouTube, interesses, sugestões de monitoramento e análise – passo a passo.",
      "button": "Abrir assistente de configuração"
    },
    "dj_export_open": {
      "label": "Exportar para software de DJ",
      "help": "XML do rekordbox, crates do Serato, M3U8 ou CSV – gravados só em arquivos que você escolhe.",
      "button": "Abrir exportação DJ"
    },
    "dj_export": {
      "folder": {
        "label": "Pasta de exportação",
        "help": "Para onde vão as exportações XML do rekordbox, CSV e M3U8. Vazio = “DJ export” na pasta de destino.",
        "ph": "“DJ export” na pasta de destino"
      },
      "serato_folder": {
        "label": "Pasta das crates do Serato",
        "help": "Normalmente Música\\_Serato_\\Subcrates, ou _Serato_\\Subcrates numa unidade externa. Vazio = essa pasta se existir; senão “Serato” na pasta de exportação.",
        "ph": "Música\\_Serato_\\Subcrates"
      },
      "memory_cues": {
        "label": "Memory cues",
        "help": "rekordbox: os inícios de faixa das tracklists viram memory cues."
      },
      "hot_cues": {
        "label": "Hot cues",
        "help": "rekordbox: os oito primeiros inícios de faixa também viram hot cues A–H."
      },
      "beat_grid": {
        "label": "Beatgrid",
        "help": "rekordbox: gravar um beatgrid a partir do BPM medido, a partir de 0:00. Desligado = o rekordbox analisa."
      },
      "csv_delimiter": {
        "label": "Separador CSV",
        "help": "Ponto e vírgula para Excel com configurações regionais alemãs ou suíças."
      }
    },
    "recognition": {
      "include_library": {
        "label": "Usar faixas da biblioteca",
        "help": "Os ficheiros transferidos até à duração abaixo contam como faixas e entram no índice. Os mais longos são mixes."
      },
      "tracks_folder": {
        "label": "Pasta extra de faixas",
        "help": "Uma pasta com as suas próprias faixas (MP3, FLAC, WAV …), lida offline com subpastas. Vazio = nenhuma.",
        "ph": "p. ex. D:\\Música\\Faixas"
      },
      "max_track_minutes": {
        "label": "Faixa mais longa",
        "help": "Os ficheiros até esta duração contam como faixas; os mais longos são tratados como mixes e ignorados."
      },
      "pitch_range": {
        "label": "Tolerância de tempo",
        "help": "Quanto um DJ pode ter acelerado ou abrandado uma faixa (pitch ±). Mais encontra mais, mas analisa mais devagar. 0 = só o tempo original."
      },
      "key_lock": {
        "label": "Também com key lock",
        "help": "Procura também faixas cujo tempo foi alterado sem mudar o tom (master tempo / key lock). Um pouco mais lento."
      },
      "service": {
        "label": "Serviço de reconhecimento",
        "help": "Desligado por omissão. O AudD reconhece faixas que não estão no seu índice – precisa da sua própria chave API e pode custar dinheiro."
      },
      "service_consent": {
        "label": "Permitir enviar excertos",
        "help": "São enviados excertos curtos de áudio das lacunas não reconhecidas ao serviço externo. Sem este consentimento nada é enviado."
      },
      "service_max_per_mix": {
        "label": "Pedidos por mix",
        "help": "No máximo tantos excertos por mix, primeiro as lacunas mais longas."
      },
      "service_max_per_hour": {
        "label": "Pedidos por hora",
        "help": "Limite por hora para todos os mixes. Se o serviço recusar (HTTP 429 ou limite atingido), faz uma pausa – sem novas tentativas."
      },
      "snippet_seconds": {
        "label": "Duração do excerto",
        "help": "Duração de cada excerto enviado. Normalmente 10–12 s chegam."
      }
    },
    "recog_status": {
      "title": "{n} faixas próprias no índice",
      "detail": "{size} MB · {folder} da pasta · {failed} ilegíveis",
      "help": "Criado offline com ffmpeg, um ficheiro de cada vez com baixa prioridade. As faixas novas são adicionadas automaticamente antes de cada análise.",
      "button": "Atualizar índice",
      "all": "Reconstruir tudo",
      "all_title": "Ler de novo todas as faixas (p. ex. depois de substituir ficheiros)",
      "running": "A indexar … {done} / {total}",
      "done": "Índice atualizado: {n} faixas adicionadas, {failed} ilegíveis.",
      "cancelled": "Índice em pausa após {n} faixas – continua da próxima vez.",
      "no_tools_title": "Reconhecimento indisponível",
      "no_numpy": "O reconhecimento de faixas precisa do pacote Python numpy. Execute setup.ps1 de novo ou atualize a app.",
      "no_ffmpeg": "O reconhecimento de faixas precisa do ffmpeg (bin\\ffmpeg.exe, instalado por setup.ps1). Definições › Manutenção mostra o estado.",
      "ram": "{ram} MB de memória ao reconhecer",
      "ram_high": "O índice precisa de cerca de {ram} MB de memória enquanto um mix é reconhecido (libertados depois). Uma «Faixa mais longa» menor ou menos faixas da pasta reduzem-no.",
      "stale": "A pasta de faixas não está acessível – as suas faixas ficam no índice até voltar."
    },
    "recog_key": {
      "label": "Chave API",
      "help": "A sua própria chave do serviço. Guardada no Gestor de Credenciais do Windows – nunca em config.yaml nem no registo.",
      "ph": "Colar chave API",
      "kept": "Guardada – escreva para substituir",
      "save": "Guardar chave",
      "stored_short": "guardada",
      "stored_title": "Guardada no Gestor de Credenciais do Windows",
      "session_title": "Só guardada até fechar a app (sem Gestor de Credenciais)",
      "forget": "Esquecer",
      "usage": "{hour} de {max} pedidos nesta hora · {month} este mês",
      "backoff": "O serviço recusou pedidos – em pausa até {time}.",
      "consent_needed": "Nada é enviado até permitir acima o envio de excertos.",
      "saved": "Chave API guardada.",
      "forgotten": "Chave API esquecida."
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
        "auto": "Automático (idioma do sistema)"
      }
    },
    "player": {
      "mode": {
        "internal": "Player integrado (recomendado)",
        "external": "Player padrão do Windows"
      },
      "resume": {
        "ask": "Perguntar",
        "auto": "Automático",
        "off": "Desligado"
      }
    },
    "download": {
      "audio_format": {
        "mp3": "MP3",
        "original": "Original (Opus/M4A, sem conversão)"
      },
      "mp3_quality": {
        "320": "320 kbps CBR",
        "v0": "V0 VBR"
      }
    },
    "network": {
      "cookies_from_browser": {
        "none": "Não",
        "edge": "Edge",
        "chrome": "Chrome",
        "firefox": "Firefox",
        "brave": "Brave"
      }
    },
    "media_server": {
      "type": {
        "off": "Desativado",
        "plex": "Plex",
        "jellyfin": "Jellyfin"
      }
    },
    "throttle": {
      "pace": {
        "gentle": "Suave",
        "more": "Mais resultados e detalhes",
        "unlimited": "Sem consideração"
      }
    },
    "tempo": {
      "write_tags": {
        "off": "Desligado",
        "own": "Ficheiros próprios",
        "all": "Todos os ficheiros"
      }
    },
    "dj_export": {
      "csv_delimiter": {
        "comma": "Vírgula",
        "semicolon": "Ponto e vírgula"
      }
    },
    "recognition": {
      "service": {
        "off": "Desligado",
        "audd": "AudD"
      }
    }
  },
  "dlg": {
    "block": {
      "title": "Bloquear canal",
      "text": "Vídeos de “{ch}” não serão mais mostrados. Desfaça em Configurações › Filtros e palavras-chave.",
      "ok": "Bloquear"
    },
    "ignore_all": {
      "title": "Ignorar resultados",
      "text": {
        "one": "Marcar {n} resultado da caixa de entrada como ignorado? Ele não será baixado e deixará de aparecer na caixa de entrada.",
        "other": "Marcar {n} resultados da caixa de entrada como ignorados? Eles não serão baixados e deixarão de aparecer na caixa de entrada."
      },
      "ok": "Ignorar"
    },
    "del_source": {
      "title": "Excluir fonte",
      "text": "Remover “{name}” da lista de monitoramento? Mixes já baixados são mantidos."
    },
    "del_mix": {
      "title": "Excluir mix",
      "text": "“{title}” é removido da biblioteca e o arquivo é excluído do disco:",
      "ok": "Excluir arquivo",
      "warn": "<b>Isto não pode ser desfeito.</b> O arquivo de áudio e um arquivo .cue relacionado são excluídos. O mix é marcado como “ignorado” e <b>não será baixado de novo</b>.",
      "meta": "{dur} · {size}"
    },
    "outside_mix": {
      "title": "Remover só a entrada",
      "text": "O arquivo de “{title}” está fora da pasta de destino atual e por isso não será excluído:",
      "ok": "Remover só a entrada",
      "warn": "O arquivo permanece intocado onde está. A entrada some da biblioteca, o mix é marcado como “ignorado” e <b>não será baixado de novo</b>."
    },
    "remove_mix": {
      "title": "Remover entrada",
      "text": "O arquivo de “{title}” não foi encontrado no local salvo:",
      "ok": "Remover entrada",
      "warn": "A entrada some da biblioteca. O mix é marcado como “ignorado” e <b>não será baixado de novo</b>. Se o arquivo estiver em outro lugar, ele permanece intocado."
    },
    "backoff": {
      "title": "Liberar bloqueio temporário",
      "ok": "Liberar mesmo assim",
      "text": "O tempo de bloqueio protege você: o {p} sinalizou que chegaram requisições demais.",
      "warn": "<b>Só libere se tiver certeza de que o bloqueio acabou.</b> Se o app acessar de novo cedo demais, o {p} pode restringir seu IP por mais tempo ou permanentemente."
    },
    "reset_all": {
      "title": "Redefinir tudo",
      "text": "Todas as configurações de todas as abas são imediatamente redefinidas para os valores padrão e salvas.",
      "ok": "Redefinir"
    },
    "series_delete": {
      "title": "Excluir série?",
      "text": "“{name}” e suas edições serão excluídas.",
      "warn": {
        "one": "{n} mix perde a atribuição.",
        "other": "{n} mixes perdem a atribuição."
      }
    },
    "series_hide": {
      "title": "Ocultar série?",
      "text": "“{name}” deixa de ser detectada. Você pode trazê-la de volta com “Mostrar ocultas”."
    },
    "series_reset": {
      "title": "Redefinir as séries embutidas?",
      "text": "Todas as séries embutidas voltam ao estado original e as ocultas reaparecem. Suas próprias séries permanecem.",
      "ok": "Redefinir"
    },
    "reupload_del": {
      "title": "Apagar reenvio?",
      "ok": "Apagar arquivo",
      "text": "“{title}” provavelmente é o mesmo mix que “{of}”. Apagar este arquivo mais novo?",
      "note": "O original fica. A entrada passa a “ignorada” e não é baixada de novo."
    },
    "pace": {
      "title": "Mudar para “Sem consideração”?",
      "text": "O HCLoader passará a enviar as solicitações ao YouTube sem nenhuma pausa e sem limite por hora.",
      "ok": "Usar por minha conta e risco"
    },
    "restore": {
      "title": "Restaurar cópia de segurança",
      "text": "Isto substitui a biblioteca, as configurações e o arquivo atuais pelos da cópia.",
      "file": "Arquivo",
      "created": "Criada",
      "version": "HCLoader",
      "library": "Conteúdo",
      "counts": {
        "one": "{n} set · {sources} fontes · {playlists} playlists",
        "other": "{n} sets · {sources} fontes · {playlists} playlists"
      },
      "migrate": "A cópia é mais antiga (base de dados versão {from}) e será atualizada para a versão {to}.",
      "stripped": "As senhas não foram salvas na cópia – as atuais são mantidas.",
      "warn": "Primeiro o estado atual é salvo como cópia. Depois o app recarrega.",
      "ok": "Restaurar"
    }
  },
  "toast": {
    "enqueued": {
      "one": "{n} mix adicionado à fila",
      "other": "{n} mixes adicionados à fila"
    },
    "enqueued_none": "Nada adicionado – já está na fila ou baixado",
    "enqueued_skipped": "{n} ignorados",
    "queue_cancelled": "Cancelado: {title}",
    "queue_removed": "Removido: {title}",
    "queue_retry": "De volta à fila: {title}",
    "queue_paused": "Fila pausada",
    "queue_resumed": "Fila retomada",
    "new_run": "Nova execução iniciada",
    "ignored": "Ignorado: {title}",
    "unignored": "Visível de novo: {title}",
    "ignored_n": {
      "one": "{n} resultado ignorado",
      "other": "{n} resultados ignorados"
    },
    "opening": "Abrindo {p} no navegador …",
    "watch_added": "Adicionado à lista de monitoramento: {ch}",
    "blocked": "Canal bloqueado: {ch}",
    "genre_set": "Gênero definido: {genre}",
    "done": "Baixado: {title}",
    "failed": "Falhou: {title} – {error}",
    "wl_started": {
      "one": "Verificando lista de monitoramento ({n} fonte, com limitação) …",
      "other": "Verificando lista de monitoramento ({n} fontes, com limitação) …"
    },
    "wl_started_one": "Verificando “{name}” …",
    "wl_none": "Nenhuma fonte ativa – nada a verificar",
    "wl_done": {
      "one": "Fonte verificada: nada de novo",
      "other": "Lista de monitoramento verificada: {n} fontes, nada de novo"
    },
    "wl_done_found": {
      "one": "Lista de monitoramento verificada: {n} novo resultado",
      "other": "Lista de monitoramento verificada: {n} novos resultados"
    },
    "wl_errors": {
      "one": "{n} fonte com erros",
      "other": "{n} fontes com erros"
    },
    "source_added": "Fonte adicionada: {name}",
    "source_saved": "Fonte salva: {name}",
    "source_deleted": "Fonte excluída: {name}",
    "retagged": "Tags reaplicadas: {title}",
    "retagged_moved": "Tags reaplicadas e movido: {title} → {path}",
    "deleted": "Excluído: {title}",
    "removed": "Entrada removida: {title}",
    "folder_opening": "Abrindo pasta …",
    "copied": {
      "one": "{n} linha copiada",
      "other": "{n} linhas copiadas"
    },
    "copy_failed": "Não foi possível copiar",
    "copy_none": "Nenhuma linha visível",
    "settings_saved": "Configurações salvas",
    "settings_errors": {
      "one": "{n} entrada é inválida",
      "other": "{n} entradas são inválidas"
    },
    "backoff_cleared": "Bloqueio temporário ({p}) liberado manualmente",
    "genre_moved": "Gênero: {genre} – movido para {path}",
    "genre_retagged": "Gênero: {genre} – tags atualizadas",
    "genre_entry_only": "Gênero: {genre} – só a entrada foi alterada, o arquivo não está acessível",
    "genre_failed": "Não foi possível definir o gênero: {error}",
    "task_created": "Tarefa criada no Agendador de Tarefas do Windows",
    "task_removed": "Tarefa removida",
    "updated": "Atualizado para yt-dlp {v}",
    "up_to_date": "Já está atualizado (yt-dlp {v})",
    "update_failed": "A atualização falhou",
    "restart_required": "Atualizado – reinicie o HCLoader para que busca e downloads voltem a funcionar",
    "backup_done": "Backup criado: {path}",
    "reset_all": "Todas as configurações redefinidas",
    "festival_entry_only": "“{name}” salvo apenas na entrada – o arquivo está inacessível",
    "series_saved": "Série “{name}” salva",
    "series_deleted": "Série “{name}” excluída",
    "series_hidden": "Série “{name}” ocultada",
    "series_reset": "Séries embutidas restauradas",
    "assign_done": "Festivais atribuídos: {assigned} novos, {suggested} sugestões",
    "assign_cancelled": "Atribuição cancelada: {assigned} novos, {suggested} sugestões",
    "analysis_done": "Volume analisado: {n} arquivos ({failed} com falha)",
    "analysis_cancelled": "Análise cancelada após {n} arquivos",
    "fp_done": "Biblioteca comparada: {n} arquivos, {found} prováveis reenvios",
    "fp_cancelled": "Comparação cancelada após {n} arquivos",
    "backup_file_done": "Cópia salva: {path}",
    "restored": "Cópia restaurada",
    "restored_reload": "Cópia restaurada – recarregando …",
    "diag_done": "Pacote de diagnóstico salvo: {path}",
    "tempo_done": "BPM e tom medidos: {n} ficheiros ({failed} falhados)",
    "tempo_cancelled": "Medição de BPM cancelada após {n} ficheiros"
  },
  "upd": {
    "available": "Versão {v} disponível",
    "available_sub": "Instalada: {cur}",
    "download": "Baixar",
    "notes": "Alterações",
    "later": "Depois",
    "close": "Fechar",
    "cancel": "Cancelar",
    "retry": "Tentar de novo",
    "downloading": "Baixando a atualização {v}",
    "phase_download": "Download",
    "phase_verify": "Verificação",
    "phase_prepare": "Preparação",
    "ready": "Atualização {v} pronta",
    "ready_sub": "Para instalá-la, o HCLoader é fechado por um instante e reiniciado.",
    "restart_now": "Reiniciar agora",
    "on_exit": "Ao sair",
    "applying": "Instalando atualização …",
    "applying_sub": "O HCLoader fecha e reinicia em instantes.",
    "error": "A atualização do app falhou",
    "blocked": "Atualização automática não é possível",
    "notes_title": "Alterações na versão {v}",
    "notes_empty": "Nenhuma nota de versão disponível.",
    "notes_link": "Versão no GitHub",
    "notes_all": "Mostrar todas as alterações",
    "notes_less": "Mostrar só os destaques",
    "confirm_title": "Reiniciar agora?",
    "confirm_ok": "Reiniciar",
    "confirm_text": "O HCLoader é fechado, a atualização instalada e o app reiniciado. Um download em andamento é cancelado e permanece na fila. Música, configurações e banco de dados permanecem inalterados.",
    "on_exit_toast": "A atualização será instalada quando o HCLoader for fechado.",
    "later_toast": "A atualização permanece pronta e será oferecida de novo na próxima inicialização.",
    "section_label": "Versão do HCLoader",
    "section_help": "As novas versões vêm do GitHub. Dados, configurações e música não são tocados pelas atualizações; um backup é criado automaticamente antes de uma migração do banco de dados.",
    "current": "Instalada",
    "latest": "Mais recente",
    "checked": "Última verificação",
    "check_now": "Verificar agora",
    "checking": "Verificando …",
    "st_idle": "Atualizado",
    "st_available": "Nova versão disponível",
    "st_checking": "Verificando …",
    "st_downloading": "Baixando …",
    "st_ready": "Pronta para instalar",
    "st_applying": "Instalando …",
    "st_error": "Erro",
    "st_unknown": "Ainda não verificado",
    "up_to_date": "O HCLoader está atualizado (v{v})",
    "portable": "Versão portátil",
    "installed": "Instalada (setup)",
    "git": "Checkout do Git",
    "from_repo": "de {repo} (não é a fonte oficial)",
    "unverified": "sem checksum (só a integridade do ZIP foi verificada)",
    "rn_label": "Notas de versão",
    "rn_help": "O que mudou em cada versão, a partir das notas incluídas nesta cópia (funciona offline).",
    "rn_older": "Anterior",
    "rn_newer": "Mais recente",
    "rn_pos": "{i} de {n}",
    "rn_installed": "instalada",
    "rn_empty": "Nenhuma nota de versão encontrada.",
    "rn_version": "Versão",
    "notes_more": "mais"
  },
  "err": {
    "generic": "Erro desconhecido",
    "bridge": "Erro em “{name}”: {msg}",
    "boot": "Falha ao iniciar: {msg}",
    "no_backend": "Sem conexão com o backend"
  },
  "fatal": {
    "title": "A conexão com o backend falhou",
    "text": "A interface não recebeu resposta da parte Python do HCLoader. Nada que não seja real é exibido ou salvo.",
    "waiting": "Ainda aguardando o backend …",
    "reload": "Recarregar",
    "diag": "Pacote de diagnóstico",
    "diag_hint": "Não é possível sem o backend. Inicie o HCLoader com --diagnostics ou anexe os arquivos da pasta «logs» em %APPDATA%\\HCLoader."
  },
  "fest": {
    "all": "Todas as séries",
    "other": "Outros / sem atribuição",
    "other_hint": "Sem festival",
    "sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "editions": {
      "one": "{n} edição",
      "other": "{n} edições"
    },
    "suggestions": {
      "one": "{n} sugestão",
      "other": "{n} sugestões"
    },
    "all_years": "Todos",
    "no_stage": "Sem palco",
    "kind": {
      "festival": "Festival",
      "radio": "Programa de rádio",
      "podcast": "Podcast"
    },
    "set_type": {
      "live_set": "Set ao vivo",
      "closing_ceremony": "Cerimônia de encerramento",
      "opening": "Abertura",
      "endshow": "Endshow",
      "full_show": "Show completo",
      "warm_up": "Warm-up",
      "anthem": "Hino",
      "episode": "Episódio"
    },
    "change": "alterar festival",
    "change_manual": "definido manualmente, clique para alterar",
    "add": "Definir festival ou série",
    "suggested": "Sugestão incerta: {name}",
    "accept": "Aceitar sugestão",
    "p_title": "Festival / série",
    "p_search": "Buscar série …",
    "p_none": "Sem festival",
    "p_no_match": "Nenhuma série encontrada",
    "p_year": "Ano",
    "p_variant": "Variante",
    "p_stage": "Palco",
    "p_type": "Tipo de set",
    "p_apply": "Aplicar",
    "p_auto": "Voltar ao automático"
  },
  "backfill": {
    "action": "Ler tudo (uma vez)",
    "action_title": "Ler uma vez a lista completa desta fonte, página por página – novos resultados vão para a caixa de entrada",
    "again_title": "Ler tudo de novo – só entram itens ainda desconhecidos",
    "search_title": "Não para buscas salvas – uma busca retorna no máximo 100 resultados",
    "why_open": "A leitura já começou – pause ou cancele abaixo do nome",
    "st_pending": "Aguardando",
    "st_running": "Lendo …",
    "st_paused": "Pausado",
    "progress": "{n} / ~{total}",
    "progress_cap": "{n} / máx. {cap}",
    "added": "+{n} na caixa de entrada",
    "done_short": "Tudo lido {date}",
    "done_title": "Lido por completo: {date} · {n} itens",
    "note_title": "Última interrupção",
    "pause": "Pausar",
    "resume": "Retomar",
    "cancel": "Cancelar",
    "keep": "Continuar lendo",
    "dlg_title": "Ler tudo de “{name}”?",
    "dlg_text": "Lê uma vez a lista completa desta fonte, página por página – requisições leves e baratas, pelo limitador; nada é baixado. Resultados que passam pelos seus filtros vão para a <b>caixa de entrada</b>, também em fontes com download automático. Vídeos que você já conhece nunca entram duas vezes.",
    "dlg_requests": "requisições",
    "dlg_time": "duração",
    "dlg_entries": "itens",
    "dlg_known": "Conhecido pela última verificação: <b>{n}</b> itens.",
    "dlg_unknown": "Tamanho desconhecido – estimativa cautelosa para o máximo de {cap} itens.",
    "dlg_capped": "Só os primeiros {cap} itens são lidos (Configurações › Agendamento).",
    "dlg_resume": "Continua após {n} itens já lidos; as páginas deles são pedidas de novo primeiro.",
    "dlg_headless": "Grande demais para uma execução agendada ({n} pedidos por hora): se a app for fechada antes do fim, só continua na app.",
    "dlg_pace": "No máximo {n} requisições por hora, distribuídas por igual. Um backoff (HTTP 429 / verificação anti-bot), fechar o app ou um erro só interrompem – continua automaticamente depois. Você pode pausar ou cancelar a qualquer momento.",
    "dlg_ok": "Começar a ler",
    "dlg_ok_resume": "Continuar lendo",
    "dlg_cancel_title": "Cancelar a leitura?",
    "dlg_cancel_text": "A leitura de “{name}” para e o progresso é descartado. Resultados já na caixa de entrada ficam.",
    "toast_started": "Lendo “{name}” por completo – em segundo plano",
    "toast_done": "“{name}” lido por completo – +{n} na caixa de entrada",
    "toast_paused": "“{name}” pausado – continue com “Retomar”",
    "toast_cancelled": "Leitura de “{name}” cancelada"
  },
  "collector": {
    "nav": "Coletor",
    "open_title": "Coletor de festivais: reúna todos os sets de uma edição com uma lista de verificação",
    "title": "Coletor de festivais",
    "sub": "Todos os sets de uma edição de festival – pela programação, com lista de verificação",
    "back_library": "Voltar à biblioteca",
    "back_list": "Todas as listas",
    "collect": "Reunir esta edição",
    "collect_title": "Lista de todos os sets de {name}: encontrar os que faltam e baixá-los",
    "open_checklist": "Lista {n} / {total}",
    "sets": "Sets",
    "lists": "Listas de verificação",
    "card_empty": "Ainda sem sets",
    "new_title": "Nova lista de verificação",
    "new_text": "Escolha um festival e um ano. Os sets vêm da playlist do organizador, de uma programação colada ou de um arquivo incluído.",
    "new_ok": "Abrir lista",
    "f_series": "Festival / série",
    "f_series_ph": "Escolher …",
    "f_series_other": "Programas de rádio e podcasts",
    "err_series": "Escolha um festival ou uma série.",
    "err_year": "Informe o ano da edição.",
    "empty_title": "Ainda não há listas",
    "empty_text": "Uma lista de verificação mostra cada set de uma edição de festival e o que você já tem.",
    "step1": "Escolha acima o festival e o ano.",
    "step2": "Importe a playlist do organizador ou cole a programação.",
    "step3": "Desmarque o que não quiser, procure os sets que faltam e baixe.",
    "delete": "Excluir lista",
    "dlg_delete_title": "Excluir a lista?",
    "dlg_delete_text": "A lista de “{name}” é removida com todas as linhas. Uma busca em andamento para.",
    "dlg_delete_keep": "Arquivos baixados, entradas da biblioteca e resultados salvos permanecem.",
    "toast_deleted": "Lista “{name}” excluída",
    "in_library": "{n} na biblioteca",
    "show_library": "Mostrar na biblioteca ({n})",
    "more": "Mais",
    "st": {
      "found": "Encontrado",
      "queued": "Na fila",
      "downloaded": "Baixado",
      "missing": "Faltando",
      "ignored": "Ignorado"
    },
    "filter_status": "Mostrar apenas: {name}",
    "sources": "Fontes",
    "src_playlist": "Importar playlist do organizador",
    "src_paste": "Colar programação",
    "files": "Programações incluídas",
    "src_add": "Adicionar linha",
    "all_stages": "Todos os palcos",
    "all_days": "Todos os dias",
    "no_day": "Sem dia",
    "search": "Filtrar por DJ …",
    "col_dj": "DJ / set",
    "col_when": "Dia / hora",
    "col_status": "Status",
    "col_match": "Vídeo encontrado",
    "source": {
      "playlist": "Playlist",
      "timetable": "Programação",
      "file": "Arquivo de programação",
      "manual": "Adicionado à mão"
    },
    "edited": "Editado à mão – estes valores prevalecem sobre importações posteriores",
    "check_title": "Reunir este set",
    "all_title": "Selecionar tudo / nada (linhas exibidas)",
    "m_none": "Ainda não buscado",
    "m_searched": "Nada encontrado ({date})",
    "confirm": "Confirmar",
    "confirm_title": "Resultado incerto – confirme que é o set certo",
    "reject_title": "Não é este vídeo – nunca mais sugerir para esta linha",
    "reject": "Descartar resultado",
    "candidates": "Outros resultados: {n}",
    "candidates_head": "Usar outro resultado",
    "ignore": "Ignorar este set",
    "unignore": "Deixar de ignorar",
    "delete_row": "Excluir linha",
    "f_artist": "DJ / artista",
    "f_day": "Dia",
    "f_start": "Início",
    "f_end": "Fim",
    "add_ok": "Adicionar",
    "err_artist": "DJ / artista é obrigatório.",
    "none_title": "Nenhuma linha",
    "none_text": "Nenhuma linha corresponde aos filtros atuais.",
    "rows_empty_title": "Esta lista está vazia",
    "rows_empty_text": "Comece pela playlist oficial do organizador – uma única listagem simples costuma cobrir a maioria dos sets. Ou cole a programação como texto.",
    "checked_of": "de {total} marcados",
    "select_all": "Selecionar tudo",
    "select_none": "Nenhum",
    "shown": "{n} de {total} linhas exibidas",
    "to_confirm": "A confirmar: {n}",
    "to_confirm_title": "Resultados incertos aguardam sua confirmação – clique para mostrar só eles",
    "find": "Buscar sets que faltam ({n})",
    "find_again": "Buscar de novo ({n})",
    "find_title": "Busca os sets marcados sem resultado, um a um e com intervalo – mostra antes uma estimativa",
    "find_again_title": "Todos os sets já foram buscados – buscar de novo os que estão sem resultado",
    "find_none": "Nada a buscar – cada set marcado tem um resultado",
    "find_running": "A busca está em andamento",
    "queue": "Baixar marcados ({n})",
    "queue_title": "Adicionar todos os sets marcados e confirmados à fila de downloads",
    "queue_none": "Nada a baixar – nenhum set marcado com resultado confirmado ainda não baixado",
    "job_pending": "Aguardando",
    "job_running": "Buscando …",
    "job_paused": "Pausado",
    "job_hits": "Encontrados: {n}",
    "job_cancel": "Parar",
    "job_resume": "Retomar",
    "imp_running": "Lendo a playlist …",
    "imp_entries": "Entradas: {n}",
    "imp_hint": "listagem simples, página por página",
    "imp_busy": "Uma playlist já está sendo lida",
    "imp_added": "novos: {n}",
    "imp_merged": "mesclados: {n}",
    "imp_matched": "encontrados na biblioteca: {n}",
    "imp_unchecked": "desmarcados (curtos demais / aftermovie): {n}",
    "imp_invalid": "inválidos: {n}",
    "pl_title": "Importar playlist do organizador",
    "pl_text": "A playlist oficial de livesets do organizador é a fonte mais barata: uma listagem simples, nada é baixado. Cada entrada vira uma linha confirmada; DJ, palco e tipo de set vêm do título.",
    "pl_url": "Link da playlist",
    "pl_hint": "Playlist do YouTube ou set do SoundCloud. Entradas curtas demais, aftermovies e trailers entram desmarcados. Linhas de uma programação recebem o vídeo correspondente.",
    "pl_ok": "Importar",
    "pl_err_empty": "Cole o link de uma playlist.",
    "toast_pl_started": "Lendo a playlist – continua em segundo plano",
    "toast_pl_done": "Playlist lida –",
    "toast_pl_cancelled": "Importação da playlist interrompida –",
    "tt_title": "Colar programação – {name}",
    "tt_text": "Cole a programação como texto ou tabela. A pré-visualização mostra como cada linha foi lida: ajuste a interpretação ou linhas soltas até ficar certo. Nada é guardado até importar.",
    "tt_input": "Programação",
    "tt_preview": "Prévia",
    "tt_placeholder": "Saturday – RED\n18:00 – 19:00 Headhunterz\n19:00 – 20:00 Sub Zero Project (Live)\n\nBLUE\nRebelion | 21:00–22:00",
    "tt_empty": "Os sets reconhecidos aparecem aqui.",
    "tt_nothing": "Nenhum set reconhecido ainda.",
    "tt_sum": "Sets: {n}",
    "tt_days": "Dias: {n}",
    "tt_stages": "Palcos: {n}",
    "tt_skipped": "Linhas não entendidas: {n}",
    "tt_ok": "Importar ({n})",
    "tt_edit_hint": "Escolha como uma linha é lida, corrija células aqui mesmo ou ignore uma linha. Alterar o texto colado faz uma nova leitura.",
    "tt_map": "Interpretação",
    "tt_map_empty": "Cole uma programação – as opções de leitura aparecem aqui.",
    "tt_read_as": "Ler como",
    "tt_mode_text": "Texto",
    "tt_mode_table": "Tabela",
    "tt_sep": "Separador",
    "tt_sep_tab": "Tabulação",
    "tt_sep_semicolon": "Ponto e vírgula ;",
    "tt_sep_comma": "Vírgula ,",
    "tt_sep_pipe": "Barra vertical |",
    "tt_header": "A primeira linha é um cabeçalho",
    "tt_columns": "Colunas",
    "tt_col": "Coluna {n}",
    "tt_col_role": "Significado da coluna {n}",
    "tt_role_artist": "DJ / artista",
    "tt_role_stage": "Palco",
    "tt_role_day": "Dia",
    "tt_role_time": "Hora (início–fim)",
    "tt_role_start": "Início",
    "tt_role_end": "Fim",
    "tt_role_set_type": "Tipo de set",
    "tt_role_ignore": "Ignorar",
    "tt_stage_from": "Palco a partir de",
    "tt_stage_auto": "Automático",
    "tt_stage_headings": "Linhas de título",
    "tt_stage_prefix": "Início da linha (RED: …)",
    "tt_stage_none": "Sem palco",
    "tt_times": "As horas são",
    "tt_times_auto": "Automático",
    "tt_times_start": "Só início",
    "tt_times_range": "Início–fim (fim do set seguinte)",
    "tt_times_none": "Ignoradas",
    "tt_tz": "Diferença de fuso (horas)",
    "tt_tz_hint": "Somada a cada hora, p. ex. 1 ou -6. 0 mantém as horas coladas.",
    "tt_join": "Juntar linhas quebradas",
    "tt_timed_only": "Só linhas com hora são sets",
    "tt_credits": "Remover créditos de MC",
    "tt_reset": "Repor",
    "tt_remembered": "Interpretação lembrada para {name}",
    "tt_h_read": "Ler como",
    "tt_h_line": "Linha colada",
    "tt_line_role": "Como a linha {n} é lida",
    "tt_kind_auto": "Auto: {kind}",
    "tt_kind_reset": "Automático",
    "tt_kind_set": "Set",
    "tt_kind_stage": "Título de palco",
    "tt_kind_day": "Título de dia",
    "tt_kind_ignore": "Ignorar",
    "tt_kind_skip": "Não entendida",
    "tt_kind_info": "Parte de um set",
    "tt_kind_header": "Linha de cabeçalho",
    "tt_kind_joined": "Unida à linha acima",
    "tt_label": "Texto do título",
    "tt_show_all": "Mostrar as {n} linhas",
    "tt_show_less": "Mostrar as primeiras {n} linhas",
    "tt_dup": "duplicado – importado uma vez",
    "toast_tt": "Programação importada –",
    "files_text": "Programações mantidas no repositório do HCLoader e distribuídas com as atualizações. Importar uma cria a lista da respectiva edição.",
    "files_empty_title": "Nenhuma programação incluída ainda",
    "files_empty": "Só são distribuídas programações comprovadamente corretas – esta versão vem sem nenhuma. Cole a programação como texto.",
    "files_how_title": "Contribuir com uma programação",
    "files_how": "Um arquivo JSON por edição com os sets (artista, palco, dia, início, fim) e um link para a programação oficial como fonte. Envie como issue ou pull request no GitHub; o README ao lado dos arquivos descreve o formato.",
    "files_meta": "Sets: {n} · atualizado em {date}",
    "files_source": "fonte oficial",
    "files_import": "Importar",
    "files_broken": "Arquivo inválido: {error}",
    "files_unknown": "Série desconhecida ou oculta aqui",
    "est_title": "Buscar sets que faltam – {name}",
    "est_text": "Busca cada set marcado sem resultado, um a um: <b>DJ + festival + ano</b> como busca simples pelo limitador. Nada é baixado.",
    "est_requests": "buscas",
    "est_left": "livres nesta hora",
    "est_again": "Todos os sets já foram buscados – agora os que estão sem resultado são buscados de novo.",
    "est_offline": "Recém-associados à sua biblioteca, sem custo: {n}.",
    "est_resume": "Continua a busca interrompida.",
    "est_wait": "O limite de buscas desta hora acabou – a primeira busca começa {t}.",
    "est_backoff": "Backoff ativo até {t} – nenhuma busca pode começar antes.",
    "est_pace": "No máximo {n} buscas por hora, distribuídas por igual (cerca de uma a cada {min} min). Resultados incertos aguardam sua confirmação. Um backoff, fechar o app ou um erro apenas interrompem a busca – ela continua automaticamente.",
    "est_ok": "Iniciar busca",
    "est_ok_resume": "Continuar busca",
    "toast_find_started": "Buscando os sets que faltam de “{name}” – continua em segundo plano",
    "toast_find_done": "Busca concluída – {n} de {total} encontrados",
    "toast_find_cancelled": "Busca interrompida – “Buscar sets que faltam” a continua",
    "toast_offline": "Associados à sua biblioteca: {n} – nenhuma busca necessária",
    "toast_confirmed": "“{name}” confirmado",
    "toast_rejected": "Resultado de “{name}” descartado",
    "toast_ignored": "“{name}” ignorado",
    "toast_unignored": "“{name}” volta a ser reunido",
    "toast_row_added": "“{name}” adicionado",
    "toast_row_added_hit": "“{name}” adicionado – encontrado na biblioteca",
    "toast_row_saved": "“{name}” salvo",
    "toast_row_retag": "“{name}” salvo – o arquivo está sendo retagueado",
    "toast_row_deleted": "Linha “{name}” excluída",
    "q_none": "Nada foi adicionado à fila",
    "q_unconfirmed": "não confirmados: {n}",
    "q_missing": "sem resultado: {n}",
    "q_other": "não baixáveis: {n}",
    "q_retag": "retagueados: {n}",
    "export": "Playlist",
    "export_title": "Exportar os sets baixados desta checklist como playlist M3U8"
  },
  "tracks": {
    "nav": "Faixas",
    "open_title": "Quais sets tocam uma faixa? Buscar nas tracklists da biblioteca",
    "title": "Faixas",
    "sub": "Quais sets tocam esta faixa?",
    "back": "Voltar à biblioteca",
    "search": "Artista ou título, ex.: Dragonborn",
    "n_tracks": {
      "one": "{n} faixa",
      "other": "{n} faixas"
    },
    "n_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "status": "{tracks} em {sets}",
    "status_last": "Lido:",
    "scan": "Ler tracklists",
    "scan_title": "Ler as tracklists de todos os sets (offline: capítulos, descrições, arquivos CUE)",
    "rescan": "Reler tudo",
    "rescan_title": "Ler de novo as tracklists de todos os sets",
    "scan_new": "Ler novos",
    "scan_new_title": "Ler só os sets novos ou alterados desde a última passagem",
    "running": "Lendo tracklists … {done} / {total}",
    "engine_like": "Busca simples: este SQLite não tem índice de texto completo",
    "top_title": "Faixas mais tocadas",
    "top_sub": "em mais sets",
    "top_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "top_find": "Mostrar os sets com esta faixa",
    "top_empty": "Nenhuma faixa aparece ainda em mais de um set.",
    "results": {
      "one": "{n} set com “{q}”",
      "other": "{n} sets com “{q}”"
    },
    "truncated": "os primeiros {n} – refine a busca",
    "more_hits": {
      "one": "+ {n} resultado",
      "other": "+ {n} resultados"
    },
    "no_results_title": "Nenhum set toca “{q}”",
    "no_results_text": "Tente parte do artista ou do título. Só são encontrados sets com tracklist (capítulos, descrição, arquivo CUE).",
    "empty_title": "Ainda sem tracklists",
    "empty_text": "O HCLoader lê tracklists dos capítulos, descrições e arquivos CUE dos seus sets – offline, sem consultar o YouTube.",
    "empty_none_title": "Nenhum dos seus sets tem tracklist",
    "empty_none_text": "As tracklists vêm de capítulos, descrições com marcação de tempo e arquivos CUE. Sets sem elas não podem ser buscados.",
    "library_empty": "Baixe alguns sets primeiro – as tracklists aparecem aqui.",
    "jump": "Tocar a partir de {time}",
    "jump_external": "Aberto no player padrão – vá até {time} lá",
    "no_time": "Sem marcação de tempo na tracklist",
    "tracklist": "Tracklist",
    "tracklist_title": "Mostrar a tracklist inteira deste set",
    "panel_source": "Fonte: {source}",
    "source_chapters": "capítulos",
    "source_description": "descrição",
    "source_id3": "capítulos ID3",
    "source_cue": "arquivo CUE",
    "source_none": "nenhuma",
    "panel_empty": "Este set não tem tracklist",
    "panel_empty_hint": "Não foram encontrados capítulos, descrição com tracklist nem arquivo CUE.",
    "close": "Fechar",
    "id_track": "Faixa inédita ou não identificada (ID)",
    "play_set": "Tocar o set desde o início",
    "toast_done": "Tracklists lidas: {sets}, {tracks}",
    "toast_cancelled": "Leitura de tracklists cancelada",
    "source_recognised": "reconhecida"
  },
  "pl": {
    "title": "Exportar playlist",
    "export": "Exportar",
    "overwrite": "Substituir",
    "exists": "Já existe uma playlist com este nome nesta pasta. «Substituir» a sobrescreve.",
    "nothing": "Nada para exportar – não há sets baixados aqui.",
    "missing": "{n} arquivos ausentes – serão ignorados",
    "name": "Nome do arquivo",
    "folder": "Pasta",
    "browse": "Procurar …",
    "paths": "Caminhos na playlist",
    "relative": "Relativos",
    "absolute": "Absolutos",
    "relative_help": "Relativos à playlist – continua funcionando se você mover toda a pasta de música. Arquivos em outra unidade são gravados com o caminho completo.",
    "absolute_help": "Caminhos completos – a playlist pode ficar em qualquer lugar, mas para de funcionar se a música mudar de lugar.",
    "sync": "Manter atualizada após downloads",
    "sync_help": "Regravada automaticamente após cada download.",
    "sync_off": "Anotado – vale quando «Atualizar playlists salvas após downloads» estiver ligado (Configurações › Armazenamento).",
    "done": "Playlist salva ({sets}): {path}",
    "skipped": "{n} ausentes ignorados",
    "fallback": "{n} em outra unidade com caminho completo",
    "synced": "Playlists atualizadas: {n}",
    "sync_failed": "Playlists não atualizadas: {n} (veja o log)"
  },
  "djs": {
    "nav": "DJs",
    "open_title": "Páginas de DJ: todos os artistas da sua biblioteca, com apelidos e sets b2b",
    "title": "DJs",
    "sub": "Artistas da sua biblioteca",
    "back_library": "Voltar à biblioteca",
    "back": "Todos os DJs",
    "add": "Adicionar DJ / projeto",
    "search": "Buscar DJs ou apelidos",
    "sort": "Ordenar",
    "sort_sets": "Sets",
    "sort_recent": "Recentes",
    "sort_name": "Nome",
    "hidden_chip": "Ocultos: {n}",
    "n_festivals": "Festivais: {n}",
    "n_b2b": "b2b: {n}",
    "aka": "também {names}",
    "unhide": "Mostrar na lista de novo",
    "none_title": "Nenhum DJ encontrado",
    "none_text": "Tente outro nome ou apelido.",
    "empty_title": "Ainda não há DJs",
    "empty_text": "Os DJs são reconhecidos offline pelos títulos dos seus sets, pelas checklists de festival e pelos canais de artistas.",
    "b2b_title": "Tocado junto (b2b) – o set conta para cada artista",
    "b2b_with": "b2b com {names}",
    "aliases": "Apelidos",
    "no_aliases": "Sem apelidos",
    "split_title": "Separar «{alias}» – contar como DJ próprio",
    "play_all": "Tocar tudo",
    "export": "Exportar M3U",
    "export_title": "Exportar playlist: {name}",
    "watch": "Adicionar à lista de monitoramento",
    "discover": "Buscar em Descobrir",
    "stat_sets": "Sets",
    "stat_hours": "Horas",
    "stat_festivals": "Festivais",
    "stat_years": "Anos",
    "stat_b2b": "b2b",
    "other_sets": "Outros sets · {year}",
    "tracks": "Mais tocadas nos sets",
    "track_sets": "{n}×",
    "tracks_none": "Ainda não há tracklists para estes sets – Biblioteca › Faixas as lê offline.",
    "play_all_external": "«Tocar tudo» precisa do player integrado (Configurações › Reprodução).",
    "watch_exists": "Já está na lista de monitoramento: {name}",
    "watch_title": "Acompanhar {name}",
    "watch_ok": "Adicionar à lista de monitoramento",
    "watch_channel": "Novos sets do canal próprio de {name} vão aparecer na sua caixa de entrada:",
    "watch_search": "Nenhum canal próprio conhecido – a lista de monitoramento vai buscar regularmente no YouTube:",
    "watch_note": "Nada é baixado automaticamente. Você pode alterar ou remover a fonte na lista de monitoramento a qualquer momento.",
    "watch_added": "Adicionado à lista de monitoramento: {name}",
    "split_q_title": "Separar apelido",
    "split_q": "Contar os sets creditados como «{alias}» como um DJ separado em vez de {name}?",
    "split_ok": "Separar",
    "split_done": "«{alias}» é de novo um DJ próprio",
    "edit": "Editar nome e apelidos",
    "edit_title": "Editar {name}",
    "add_title": "Adicionar DJ ou projeto",
    "f_name": "Nome",
    "f_aliases": "Apelidos",
    "f_aliases_help": "Outras grafias e nomes curtos (ex.: «HH»). Sets creditados com um apelido contam para este DJ.",
    "f_act_help": "Opcional. Uma dupla com «&» no nome (ex.: «D-Block & S-te-Fan») passa a contar como um só projeto, não como b2b.",
    "f_alias_add": "+ apelido",
    "f_channel": "Canal próprio (opcional)",
    "f_channel_help": "URL do canal do YouTube ou SoundCloud – usada por «Adicionar à lista de monitoramento».",
    "saved": "Salvo",
    "merge": "Mesclar com outro DJ …",
    "merge_title": "Mesclar {name}",
    "merge_text": "Todos os sets e grafias de {name} vão contar para o DJ escolhido. Você pode separar depois.",
    "merge_into": "Mesclar com",
    "merge_ok": "Mesclar",
    "merge_none": "Não há outro DJ para mesclar.",
    "merged": "{name} mesclado",
    "hide": "Não é DJ – ocultar",
    "hidden_done": "Oculto da lista de DJs",
    "unhidden_done": "De volta à lista de DJs",
    "sub_n": {
      "one": "{n} DJ",
      "other": "{n} DJs"
    }
  },
  "stats": {
    "title": "Estatísticas",
    "sub": "Sua biblioteca em números – offline, a partir do banco de dados",
    "range": "Período",
    "p_all": "Tudo",
    "p_12m": "12 meses",
    "p_30d": "30 dias",
    "p_year": "Este ano",
    "p_custom": "Personalizado",
    "from": "De",
    "to": "Até",
    "n_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "sets_word": {
      "one": "set",
      "other": "sets"
    },
    "k_sets": "Sets",
    "k_hours": "Tempo total",
    "k_size": "No disco",
    "k_avg": "Set médio",
    "of_library": "de {n} na biblioteca",
    "since": "desde {d}",
    "days_nonstop": "{n} dias sem parar",
    "last_dl": "último download {d}",
    "avg_size": "{s} por set",
    "sizes_missing": {
      "one": "{n} arquivo ainda não medido",
      "other": "{n} arquivos ainda não medidos"
    },
    "measuring": "Medindo tamanhos de arquivo … {done} / {total}",
    "h_months": "Downloads por mês",
    "h_years_dl": "Downloads por ano",
    "best_month": "Melhor: {m} ({n})",
    "h_genres": "Por gênero",
    "h_sources": "Fontes",
    "h_festivals": "Principais festivais",
    "editions": {
      "one": "{n} edição",
      "other": "{n} edições"
    },
    "festivals_other": "+ {n} sets de {f} outros festivais",
    "no_festivals": "Nenhum set de festival neste período – Configurações › Festivais e séries os atribui.",
    "h_djs": "Principais DJs",
    "open_dj": "Abrir a página de DJ de {name}",
    "no_djs": "Nenhum DJ reconhecido neste período.",
    "h_years": "Por ano do set",
    "year_unknown": "{n} sem ano conhecido",
    "h_tracks": "Faixas mais tocadas",
    "no_tracks": "Nenhuma faixa aparece ainda em dois sets – as tracklists vêm de capítulos e descrições (Biblioteca › Faixas).",
    "h_watchlist": "Atividade da watchlist",
    "w_checks": "Verificações",
    "w_scheduled": "delas agendadas",
    "w_found": "Encontrados",
    "w_inbox": "Na caixa de entrada",
    "w_library": "Na biblioteca",
    "w_source": "Fonte",
    "w_found_n": "{n} encontrados",
    "w_checks_n": "{n} verificações",
    "w_last": "última verificação {t}",
    "w_none_range": "Nenhuma fonte encontrou algo neste período.",
    "w_no_sources": "Ainda não há fontes na watchlist.",
    "none": "Nada neste período.",
    "range_empty": "Nada foi baixado neste período – escolha um mais longo.",
    "error": "Estatísticas indisponíveis",
    "empty_title": "Ainda não há sets",
    "empty_text": "Assim que os primeiros sets estiverem na sua biblioteca, você verá aqui o que coleciona – gêneros, festivais, DJs, horas.",
    "empty_go": "Descobrir sets"
  },
  "reupload": {
    "tag": "Reenvio?",
    "tag_title": "Provavelmente um reenvio de “{title}” ({p}, {score} % de correspondência) – clique para decidir",
    "linked": "Mesmo mix",
    "linked_title": "Vinculado como o mesmo mix que “{title}” ({p})",
    "chip": "Reenvios ({n})",
    "chip_title": "Mostrar só sets marcados como provável reenvio",
    "menu_head": "Provável reenvio de “{title}” · {score} %",
    "menu_head_linked": "Mesmo mix que “{title}”",
    "keep": "Manter os dois",
    "link": "Vincular como o mesmo mix",
    "undo": "Desfazer decisão",
    "show_original": "Mostrar o original",
    "delete_new": "Apagar este arquivo mais novo",
    "toast_keep": "Os dois mantidos – a marcação sumiu",
    "toast_link": "Vinculado como o mesmo mix",
    "toast_open": "Decisão desfeita",
    "toast_found": "Provável reenvio: “{title}” corresponde a “{of}” – veja a biblioteca",
    "dl_notice": "Downloads recentes que provavelmente são reenvios de sets que você já tem ({n}):",
    "review": "Revisar na biblioteca",
    "adopt": "Original em falta – manter esta cópia",
    "toast_adopt": "Esta cópia substitui agora o original em falta",
    "original_missing_head": "O ficheiro original está em falta – esta cópia é a última e não pode ser apagada aqui",
    "original_unknown_head": "Pasta de destino inacessível – não é possível verificar o original"
  },
  "catchup": {
    "cancel": "Parar a atualização em segundo plano",
    "tip": "Os itens antigos da biblioteca são processados offline em segundo plano. Se parar, continua no próximo início.",
    "step": {
      "festivals": "A atribuir festivais",
      "tracklists": "A ler tracklists",
      "analysis": "A analisar volume",
      "fingerprints": "Impressões digitais",
      "tempo": "A medir BPM e tom"
    }
  },
  "care": {
    "nav": "Importar e verificar",
    "open_title": "Importar uma coleção existente, verificar e reparar a biblioteca",
    "title": "Importar e verificar",
    "sub": "Offline – os seus arquivos ficam onde estão",
    "back": "Voltar à biblioteca",
    "tab_import": "Importar",
    "tab_check": "Verificar biblioteca",
    "import_h": "Importar uma coleção existente",
    "import_lead": "O HCLoader lê uma pasta com mixes que você já tem, associa-os à sua biblioteca e lembra-se deles para nunca os baixar de novo.",
    "folder": "Pasta",
    "folder_ph": "p. ex. D:\\Música\\Mixes antigos",
    "opt_fp": "Comparar pelo áudio os arquivos sem id",
    "opt_fp_help": "Encontra o mesmo set com outro nome. Mais lento: alguns segundos por arquivo.",
    "opt_fp_off": "Requer ffmpeg – indisponível, os arquivos são comparados só por tags e nomes.",
    "opt_move": "Mover os arquivos para a pasta de música",
    "opt_move_help": "Desligado: os arquivos ficam onde estão e são apenas vinculados. Ligado: movidos e renomeados como os downloads.",
    "scan": "Ler pasta",
    "safe_note": "Nada passa pela rede. Os arquivos não são alterados.",
    "resume_text": "A leitura de {path} foi pausada após {n} de {total} arquivos.",
    "resume": "Continuar",
    "discard": "Descartar",
    "pause": "Pausar",
    "listing": "Procurando arquivos de áudio …",
    "scanning": "Lendo {done} de {total} arquivos …",
    "scan_hint": "Você pode pausar a qualquer momento – a leitura continua de onde parou.",
    "paused": "Leitura pausada – continua na próxima vez",
    "last": "Última importação {when}: {added} adicionados, {relinked} revinculados",
    "preview_h": "Pré-visualização",
    "filter": "Mostrar",
    "search": "Filtrar arquivos …",
    "select_all": "Selecionar todos os visíveis",
    "select_none": "Desmarcar todos",
    "truncated": "Mostrando os primeiros {n} de {total} arquivos.",
    "col_include": "Adicionar",
    "col_file": "Arquivo",
    "col_cat": "Resultado",
    "col_why": "Motivo",
    "col_dur": "Duração",
    "col_size": "Tamanho",
    "include": "Adicionar {name}",
    "cat": {
      "all": "Todos",
      "new": "Novo",
      "match": "Corresponde à biblioteca",
      "duplicate": "Duplicado",
      "unknown": "Desconhecido"
    },
    "conf": {
      "strong": "certo",
      "medium": "provável"
    },
    "via": {
      "tag": "Encontrado pelo id nas tags",
      "filename": "Encontrado pelo id no nome do arquivo",
      "url": "Encontrado pelo link no comentário",
      "title": "Encontrado por título, artista e duração",
      "fingerprint": "Encontrado pela impressão digital de áudio",
      "none": "Sem correspondência",
      "local": "Arquivo local (sem plataforma)",
      "filename_weak": "Apenas um possível id no nome do arquivo (não confirmado)"
    },
    "reason": {
      "new": "Ainda não está na biblioteca – será adicionado",
      "in_queue": "Aguardando na fila de downloads – será adicionado em vez disso",
      "was_removed": "Você removeu este set antes – adicionar de novo?",
      "downloading": "Sendo baixado agora",
      "same_file": "Já está na biblioteca: {title}",
      "in_library": "Já está na biblioteca com o seu arquivo: {title}",
      "file_missing": "O arquivo da biblioteca está em falta – vincular este: {title}",
      "same_id_in_folder": "Mesmo set que {path}",
      "same_audio_in_folder": "Mesmo áudio que {path}",
      "no_id": "Sem id, sem correspondência – não pode ser adicionado",
      "unreadable": "Não é um arquivo de áudio legível",
      "local": "Sem id de plataforma – adicionado como arquivo local",
      "local_match": "Mesmo áudio que o arquivo local {title} – adicionado e vinculado a ele",
      "weak_id": "O nome parece um id do YouTube, mas nada o confirma – marque para adicionar mesmo assim (sem linha no arquivo)"
    },
    "empty_h": "Nada aqui",
    "empty_filter": "Nenhum arquivo corresponde a este filtro.",
    "empty_text": "Nenhum arquivo de áudio foi encontrado nesta pasta.",
    "chosen": {
      "one": "{n} arquivo escolhido",
      "other": "{n} arquivos escolhidos"
    },
    "commit": {
      "one": "Adicionar {n} arquivo",
      "other": "Adicionar {n} arquivos"
    },
    "commit_title": "Adicionar à biblioteca",
    "commit_text": {
      "one": "{n} arquivo é adicionado à biblioteca e ao arquivo de downloads. O arquivo não é alterado.",
      "other": "{n} arquivos são adicionados à biblioteca e ao arquivo de downloads. Os arquivos não são alterados."
    },
    "commit_text_move": {
      "one": "{n} arquivo é adicionado à biblioteca e movido para a pasta de música.",
      "other": "{n} arquivos são adicionados à biblioteca e movidos para a pasta de música."
    },
    "committing": "Adicionando {done} de {total} …",
    "committed": {
      "one": "{n} set está agora na biblioteca ({failed} falharam)",
      "other": "{n} sets estão agora na biblioteca ({failed} falharam)"
    },
    "more": "Mostrar mais {n}",
    "check_h": "Verificar a biblioteca",
    "check_lead": "Procura arquivos em falta, arquivos na pasta de música que não estão na biblioteca, tags danificadas e lacunas no arquivo de downloads.",
    "opt_tags": "Verificar também as tags (lê cada arquivo)",
    "check": "Verificar biblioteca",
    "check_again": "Verificar de novo",
    "check_safe": "Offline. Nenhum arquivo é apagado.",
    "checked": "Verificado {when}",
    "check_files": "Percorrendo a pasta de música …",
    "check_progress": "Verificando {done} de {total} entradas …",
    "repairing": "Reparando {done} de {total} …",
    "found": {
      "one": "{n} item para ver",
      "other": "{n} itens para ver"
    },
    "all_good": "Está tudo em ordem.",
    "root_down": "A pasta de música {path} não está acessível – os arquivos dela não foram verificados.",
    "fix_safe": {
      "one": "Reparar {n} seguro",
      "other": "Reparar os {n} seguros"
    },
    "fix_safe_title": "Reparar os seguros",
    "fix_safe_text": {
      "one": "Executa-se {n} reparo: vincular um arquivo encontrado, reescrever tags ou adicionar uma linha ao arquivo. Nada é apagado.",
      "other": "Executam-se {n} reparos: vincular arquivos encontrados, reescrever tags e adicionar linhas ao arquivo. Nada é apagado."
    },
    "repaired": {
      "one": "{n} problema resolvido ({failed} falharam)",
      "other": "{n} problemas resolvidos ({failed} falharam)"
    },
    "import_all": {
      "one": "Importar {n} arquivo …",
      "other": "Importar {n} arquivos …"
    },
    "capped": "Mostrando {n} de {total}.",
    "found_at": "Encontrado em {path}",
    "archive_status": "No arquivo, mas a entrada está «{status}» – seria ignorada como já baixada",
    "archive_no_row": "No arquivo, mas não na base de dados",
    "kind": {
      "missing": "Arquivos em falta",
      "orphans": "Arquivos fora da biblioteca",
      "tags": "Problemas de tags",
      "archive_only": "Linhas do arquivo sem entrada",
      "archive_missing": "Entradas sem linha no arquivo"
    },
    "kind_help": {
      "missing": "A entrada aponta para um arquivo que sumiu",
      "orphans": "Áudio na pasta de música que nenhuma entrada conhece",
      "tags": "Tags ilegíveis ou sem título/id",
      "archive_only": "Estes nunca seriam baixados",
      "archive_missing": "Estes poderiam ser baixados de novo"
    },
    "problem": {
      "unreadable": "ilegível",
      "no_tags": "sem tags",
      "no_title": "sem título",
      "no_id": "falta a tag de id",
      "wrong_id": "outro id nas tags"
    },
    "act": {
      "relink": "Vincular arquivo encontrado",
      "forget": "Remover entrada",
      "retag": "Reescrever tags",
      "archive_add": "Adicionar linha ao arquivo",
      "archive_remove": "Remover linha do arquivo",
      "import": "Importar …"
    },
    "confirm": {
      "forget_title": "Remover a entrada?",
      "forget": "A entrada sai da biblioteca (nenhum arquivo é apagado). Continua no arquivo, por isso não é baixada de novo.",
      "archive_remove_title": "Remover a linha do arquivo?",
      "archive_remove": "Sem a linha, o set pode ser baixado de novo.",
      "retag_title": "Reetiquetar um arquivo de outra origem?",
      "retag_intro": "“{title}” não tem tag de id do HCLoader, então provavelmente não veio do HCLoader. Reetiquetar altera este arquivo:",
      "retag_tags": "Título, artista, artista do álbum, álbum, gênero, data, link e id são sobrescritos com os valores da biblioteca",
      "retag_cover": "A capa incorporada, as marcas de capítulo e o arquivo .cue são substituídos",
      "retag_move": "O arquivo é renomeado e movido para o local que seu modelo de pastas indica",
      "retag_keep": "As outras tags (BPM, tom, avaliação, ReplayGain, letra) ficam. Nada é apagado.",
      "retag_ok": "Reetiquetar este arquivo"
    },
    "foreign": "não veio do HCLoader – reetiquetar um por um",
    "fix_safe_rename": "Só arquivos com tag de id do HCLoader são reetiquetados; eles podem ser renomeados ou movidos conforme seu modelo de pastas."
  },
  "smart": {
    "title": "Playlists inteligentes",
    "sub": "Regras em vez de listas – atualizam-se sozinhas",
    "sub_n": {
      "one": "{n} playlist inteligente",
      "other": "{n} playlists inteligentes"
    },
    "new": "Nova playlist inteligente",
    "nav": "Playlists",
    "open_title": "Playlists inteligentes e sincronização com telemóvel ou pen USB",
    "empty_title": "Ainda não há playlists inteligentes",
    "empty_text": "Combine género, BPM, tom, DJ, festival ou estado de audição – a lista mantém-se atualizada sozinha.",
    "no_rules": "Todos os mixes",
    "no_rules_help": "Sem regras, a lista contém toda a biblioteca.",
    "or": "ou",
    "max_n": "máx. {n}",
    "sort": {
      "newest": "Mais recentes primeiro",
      "oldest": "Mais antigos primeiro",
      "title": "Título",
      "bpm": "BPM crescente",
      "bpm_desc": "BPM decrescente",
      "duration": "Mais longos primeiro",
      "played": "Ouvidos recentemente",
      "upload": "Data de publicação"
    },
    "field": {
      "genre": "Género",
      "series": "Festival/série",
      "dj": "DJ",
      "year": "Ano",
      "uploaded": "Publicado",
      "duration": "Duração",
      "bpm": "BPM",
      "key": "Tom",
      "platform": "Plataforma",
      "played": "Ouvido",
      "added": "Adicionado",
      "title": "Título"
    },
    "op": {
      "in": "é",
      "not_in": "não é",
      "between": "entre",
      "within": "nos últimos",
      "not_within": "não nos últimos",
      "is": "sim",
      "is_not": "não",
      "contains": "contém",
      "not_contains": "não contém",
      "compatible": "combina harmonicamente com"
    },
    "days": {
      "one": "{n} dia",
      "other": "{n} dias"
    },
    "days_label": "Número de dias",
    "days_unit": "dias",
    "from": "de",
    "to": "até",
    "dj_hint": "Nomes de DJ, separados por vírgulas",
    "field_label": "Campo",
    "op_label": "Condição",
    "remove_rule": "Remover regra",
    "name": "Nome",
    "match": "Os mixes têm de cumprir",
    "match_all": "todas as regras",
    "match_any": "uma regra",
    "add_rule": "Adicionar regra",
    "sort_label": "Ordem",
    "max": "Limite",
    "max_none": "sem limite",
    "edit_title": "Editar «{name}»",
    "new_title": "Nova playlist inteligente",
    "saved": "«{name}» guardada",
    "delete": "Eliminar playlist inteligente",
    "delete_title": "Eliminar a playlist inteligente?",
    "delete_text": "«{name}» será removida. Os mixes ficam na biblioteca.",
    "deleted": "«{name}» eliminada",
    "export_title": "Exportar «{name}» como M3U"
  },
  "sync": {
    "title": "Sincronizar com telemóvel ou pen USB",
    "button": "Sincronizar",
    "button_long": "Sincronizar com dispositivo",
    "from_library_title": "Copiar a vista atual (ou playlists) para um telemóvel ou pen USB",
    "src_view": "Vista atual da biblioteca",
    "n_files": {
      "one": "{n} ficheiro",
      "other": "{n} ficheiros"
    },
    "group_preset": "Da biblioteca",
    "group_smart": "Playlists inteligentes",
    "group_saved": "Playlists",
    "group_genre": "Géneros",
    "target": "Pasta ou unidade de destino",
    "target_hint": "p. ex. E:\\Musica",
    "sources": "O que copiar",
    "limit": "Limite de tamanho",
    "limit_none": "sem limite",
    "strategy": "Se não couber tudo, preferir",
    "strategy_newest": "Mais recentes",
    "strategy_newest_title": "Primeiro os mixes descarregados mais recentemente",
    "strategy_random": "Aleatório",
    "strategy_random_title": "Uma seleção aleatória que se mantém enquanto as fontes não mudarem",
    "strategy_played": "Ouvidos recentemente",
    "strategy_played_title": "Primeiro os mixes ouvidos mais recentemente (o HCLoader não tem classificações)",
    "remove": "Remover ficheiros desmarcados",
    "remove_help": "Apenas ficheiros que o HCLoader copiou para lá (lista no destino). Os seus outros ficheiros ficam intactos. Pergunta antes.",
    "m3u": "Escrever playlist M3U",
    "m3u_help": "Uma playlist com caminhos relativos junto aos ficheiros no destino.",
    "will_copy": "A copiar",
    "already": "Já presentes",
    "will_delete": "A remover",
    "left_out": "Deixados de fora (limite)",
    "free": "{size} livres",
    "limit_is": "limite {size}",
    "too_large": "{n} ficheiros têm mais de 4 GB e não cabem em FAT32.",
    "kept": "{n} ficheiros alterados no destino são mantidos.",
    "need_target": "Escolha uma pasta ou unidade de destino.",
    "need_source": "Escolha pelo menos uma playlist ou um género.",
    "close": "Fechar",
    "start": "Sincronizar",
    "start_delete": "Sincronizar e remover {n}",
    "confirm_delete": "{n} ficheiros ({size}) que o HCLoader copiou antes serão removidos do destino. Clique novamente para confirmar.",
    "nothing": "Já está tudo atualizado.",
    "running": "{done} / {total} copiados · {size} de {all}",
    "stop": "Cancelar",
    "done_errors": "Sincronização concluída com {failed} erros – ver o registo.",
    "toast_done": "Sincronização concluída: {copied} copiados, {skipped} já presentes, {deleted} removidos",
    "toast_cancelled": "Sincronização cancelada: {copied} copiados, {skipped} já presentes, {deleted} removidos",
    "space_note": "O espaço libertado ao remover ficheiros não é contado – sincronize novamente depois para o preencher.",
    "checking": "A verificar o destino …"
  },
  "dj": {
    "title": "Exportar para software de DJ",
    "button": "Exportação DJ",
    "button_title": "Exportar para rekordbox ou Serato, como M3U8 ou CSV",
    "library": "Biblioteca inteira",
    "format": "Formato",
    "fmt_rekordbox": "rekordbox",
    "fmt_serato": "Serato",
    "fmt_m3u8": "M3U8",
    "fmt_csv": "CSV",
    "fmt_rekordbox_help": "Um arquivo XML com todas as faixas e playlists, BPM, tom e pontos de cue das tracklists. Você o importa no rekordbox – sua biblioteca do rekordbox não é alterada.",
    "fmt_serato_help": "Uma crate por playlist em “HCLoader”. Escolha a pasta Subcrates dentro de _Serato_ – o banco de dados do Serato nunca é alterado.",
    "fmt_m3u8_help": "Um arquivo de playlist por fonte – funciona com quase todo player e software de DJ.",
    "fmt_csv_help": "Uma tabela com todas as faixas, BPM, tom e caminhos – para planilhas.",
    "sources": "O que exportar",
    "group_preset": "Seleção atual",
    "group_library": "Biblioteca",
    "group_smart": "Playlists inteligentes",
    "group_saved": "Playlists salvas",
    "group_genre": "Gêneros",
    "group_festival": "Festivais e séries",
    "folder": "Pasta",
    "file_name": "Nome do arquivo",
    "name_ph": "Nome padrão",
    "memory_cues": "Memory cues das tracklists",
    "memory_cues_help": "Cada início de faixa com horário vira um memory cue.",
    "hot_cues": "Os oito primeiros também como hot cues A–H",
    "beat_grid": "Beatgrid a partir do BPM",
    "beat_grid_help": "Começa em 0:00 – útil só para sets com tempo constante. Desligado: o rekordbox analisa a grade sozinho.",
    "delimiter": "Separador",
    "delim_comma": "Vírgula",
    "delim_semicolon": "Ponto e vírgula (Excel)",
    "serato_note": "O Serato mantém crates por unidade: sets em outra unidade que esta pasta ficam de fora. Reinicie o Serato para ver as novas crates.",
    "need_source": "Escolha pelo menos uma fonte.",
    "checking": "Verificando …",
    "sum_tracks": {
      "one": "{n} faixa",
      "other": "{n} faixas"
    },
    "sum_playlists": {
      "one": "{n} playlist",
      "other": "{n} playlists"
    },
    "sum_cues": "com pontos de cue: {n}",
    "sum_bpm": "com BPM: {n}",
    "sum_key": "com tom: {n}",
    "missing": "arquivo ausente: {n}",
    "unsupported": "formato não suportado: {n}",
    "other_drive": "em outra unidade, de fora: {n}",
    "files": "Arquivos: {n}",
    "exists": {
      "one": "{n} arquivo já existe e será substituído:",
      "other": "{n} arquivos já existem e serão substituídos:"
    },
    "export": "Exportar",
    "overwrite": "Substituir",
    "close": "Fechar",
    "done": "{tracks} exportadas em {playlists} para {folder}.",
    "howto_rekordbox": "No rekordbox: Preferências › Visualização › Layout › ative “rekordbox xml”, depois Preferências › Avançado › Banco de dados › rekordbox xml › escolha este arquivo. As playlists aparecem em “rekordbox xml”.",
    "howto_serato": "Reinicie o Serato DJ – as crates aparecem em “HCLoader”.",
    "howto_m3u8": "Abra os arquivos no seu player ou software de DJ, ou arraste-os.",
    "howto_csv": "Abra o arquivo em uma planilha.",
    "not_serato": "Esta não é a pasta Subcrates do Serato: o Serato só verá estes crates depois de copiados para _Serato_\\Subcrates."
  },
  "cp": {
    "title": "Paleta de comandos",
    "placeholder": "Buscar telas, configurações, ações, mixes …",
    "results": "Resultados",
    "help": "↑↓ escolher · Enter executar · Esc fechar",
    "none": "Nada encontrado.",
    "count": {
      "one": "{n} resultado",
      "other": "{n} resultados"
    },
    "g": {
      "recent": "Recentes",
      "action": "Ações",
      "view": "Telas",
      "setting": "Configurações",
      "playlist": "Playlists",
      "dj": "DJs",
      "festival": "Festivais",
      "mix": "Mixes",
      "smart": "Playlist inteligente"
    },
    "a": {
      "queue_start": "Iniciar fila de downloads",
      "queue_pause": "Pausar fila de downloads",
      "watchlist": "Verificar a lista de monitoramento agora",
      "loudness": "Analisar volume e forma de onda",
      "tempo": "Analisar BPM e tom",
      "fingerprint": "Encontrar reuploads (impressões digitais)",
      "tracklists": "Ler tracklists",
      "festivals": "Atribuir festivais",
      "dj_export": "Exportar para software de DJ",
      "sync": "Sincronizar com celular ou pendrive",
      "import": "Importar coleção existente",
      "check": "Verificar biblioteca",
      "backup": "Fazer backup do banco de dados",
      "update": "Procurar atualização do app",
      "setup": "Abrir assistente de configuração",
      "shortcuts": "Atalhos de teclado"
    },
    "k": {
      "queue": "downloads fila iniciar retomar pausar",
      "watchlist": "monitoramento fontes verificar novos sets",
      "analysis": "análise passagem biblioteca escanear",
      "dj_export": "rekordbox serato crate xml m3u csv dj exportar",
      "sync": "sincronizar celular usb pendrive copiar dispositivo",
      "import": "importar coleção pasta manutenção",
      "backup": "backup banco de dados",
      "update": "atualização versão",
      "setup": "configuração assistente primeiro início boas-vindas",
      "shortcuts": "teclas teclado atalhos ajuda"
    },
    "started": "Iniciado: {what}",
    "already_running": "Já em execução: {what}",
    "queue_started": "Fila de downloads iniciada",
    "queue_paused": "Fila de downloads pausada",
    "backup_done": "Backup salvo: {path}",
    "dj_export_hint": "Exportação DJ",
    "sc": {
      "palette": "Abrir a paleta de comandos (também em campos de texto)",
      "views": "Trocar de tela (Descobrir … Configurações)",
      "save": "Salvar configurações",
      "search": "Ir para a busca (Descobrir)",
      "space": "Espaço",
      "play": "Tocar ou pausar no miniplayer",
      "seek": "Voltar ou avançar 10 s",
      "close": "Fechar diálogos e menus"
    }
  },
  "setup": {
    "title": "Assistente de configuração",
    "step_of": "Passo {n} de {total}",
    "step_language": "Idioma",
    "step_tools": "Ferramentas",
    "step_folder": "Pasta de música",
    "step_pace": "Ritmo do YouTube",
    "step_interests": "Interesses",
    "step_watchlist": "Sugestões de monitoramento",
    "step_analysis": "Análise",
    "welcome": "Bem-vindo ao HCLoader! Algumas perguntas e pronto. Você pode pular a qualquer momento e mudar tudo depois nas Configurações.",
    "language_note": "O assistente muda na hora; o resto do app ao concluir.",
    "tools_lead": "O HCLoader precisa de dois programas auxiliares. Nada é baixado aqui.",
    "deno_what": "Resolve os desafios de JavaScript do YouTube – necessário para downloads do YouTube.",
    "ffmpeg_what": "Converte para MP3 e mede volume, BPM e tom.",
    "tool_ok": "encontrado",
    "tool_missing": "ausente",
    "tools_ok": "Tudo pronto.",
    "fix_portable": "Baixe de novo o ZIP portátil e descompacte-o sobre esta pasta – ele contém os dois programas.",
    "fix_installed": "Execute de novo o instalador do HCLoader (reparar) – ele instala os dois programas.",
    "fix_venv": "Execute scripts\\fetch_binaries.ps1 no PowerShell e verifique de novo.",
    "recheck": "Verificar de novo",
    "folder_lead": "Onde guardar seus mixes? O HCLoader os organiza lá em pastas por gênero e artista.",
    "import": "Já tenho mixes neste computador",
    "import_help": "Depois do assistente abre a importação: ela lê sua pasta uma vez, offline, e não muda nada sem perguntar.",
    "pace_lead": "O HCLoader poupa o YouTube: uma requisição por vez, pausas, limites diários e uma longa pausa após um bloqueio. Você pode permitir um pouco mais:",
    "pace_note": "“Sem consideração” só existe em Configurações › Limitação – o YouTube pode bloquear seu endereço IP.",
    "interests_lead": "O que você escuta? Isso só escolhe as sugestões de monitoramento.",
    "genres": "Gêneros",
    "festivals": "Festivais",
    "watchlist_lead": "As fontes da lista de monitoramento são verificadas em busca de novos sets. Nada é buscado agora – a primeira verificação acontece depois, no ritmo suave.",
    "watchlist_title": "Sugestões",
    "watchlist_none": "Nenhuma sugestão – escolha gêneros ou festivais no passo anterior, ou adicione fontes depois na lista de monitoramento.",
    "watchlist_note": "Novos sets vão para a Caixa de entrada; nada é baixado automaticamente.",
    "analysis_lead": "Após cada download, o HCLoader pode analisar o arquivo offline (baixa prioridade, um arquivo por vez):",
    "an_loudness": "Volume e forma de onda",
    "an_loudness_help": "Volume uniforme no player e uma linha do tempo com forma de onda.",
    "an_tempo": "BPM e tom",
    "an_tempo_help": "Para filtros, playlists inteligentes e a exportação DJ.",
    "an_fingerprint": "Impressão digital de áudio",
    "an_fingerprint_help": "Reconhece reuploads de sets que você já tem.",
    "analysis_note": "Você pode rodar essas passagens para a biblioteca inteira depois nas Configurações.",
    "back": "Voltar",
    "next": "Avançar",
    "finish": "Concluir",
    "skip": "Pular assistente",
    "skipped": "Assistente pulado – ele está sempre em Configurações › Geral.",
    "done": "Tudo pronto – divirta-se!",
    "done_sources": {
      "one": "Tudo pronto – {n} fonte de monitoramento adicionada.",
      "other": "Tudo pronto – {n} fontes de monitoramento adicionadas."
    },
    "hint_title": "Novo: assistente de configuração",
    "hint_text": "Verifique ferramentas, pasta, ritmo do YouTube e análise em poucos passos.",
    "hint_open": "Abrir",
    "hint_later": "Agora não"
  },
  "rc": {
    "title": "Reconhecer faixas",
    "open": "Reconhecer faixas",
    "open_title": "Encontrar as faixas tocadas neste mix – offline com as suas próprias faixas, opcionalmente com um serviço de reconhecimento",
    "eta_s": "~{n} s",
    "eta_min": "~{n} min",
    "step_index": "A atualizar o índice das suas faixas … {done} / {total}",
    "step_scan": "A analisar o mix … {done} / {total}",
    "step_service": "A consultar o serviço de reconhecimento … {done} / {total}",
    "queued": "Em espera – outra análise está a decorrer",
    "starting": "A iniciar …",
    "left": "faltam {time}",
    "pause": "Pausar",
    "service_btn": "Serviço para lacunas (restam {n})",
    "service_title": "Enviar excertos curtos das lacunas ao serviço de reconhecimento – no máximo mais {n} para este mix",
    "none": "Ainda não analisado. {n} faixas próprias no índice – demora cerca de {time}.",
    "none_empty": "Ainda não analisado. O índice das suas faixas está vazio – é criado primeiro.",
    "run": "Reconhecer",
    "with_service": "Com serviço",
    "with_service_title": "Análise offline e depois o serviço de reconhecimento para as lacunas – cerca de {time}",
    "paused": "Em pausa em {done} de {total} – continua onde parou.",
    "resume": "Continuar",
    "done": "{n} propostas · {open} em aberto",
    "done_none": "Analisado – nenhuma faixa reconhecida.",
    "written": "escrita",
    "rerun": "Analisar de novo",
    "rerun_title": "Analisar todo o mix de novo – as suas alterações e decisões ficam",
    "conf_tracklist": "Da tracklist existente – sem correspondência de áudio",
    "conf_title": "Confiança {n} %",
    "artist": "Artista",
    "artist_at": "Artista ({time})",
    "title_ph": "Título",
    "title_at": "Título ({time})",
    "src_own": "faixa própria",
    "src_service": "serviço",
    "src_tracklist": "tracklist",
    "src_manual": "à mão",
    "in_tracklist": "Também na tracklist existente",
    "edited": "Editado por si",
    "accept_at": "Aceitar {time}",
    "reject_at": "Rejeitar {time}",
    "gap": "{time} – não reconhecido",
    "add": "Adicionar faixa",
    "add_at": "Adicionar uma faixa em {time}",
    "empty_title": "Ainda sem propostas",
    "empty_text": "Inicie a análise – pode fechar este diálogo entretanto, a tarefa corre em segundo plano.",
    "nothing_title": "Nada reconhecido",
    "nothing_text": "Nenhuma das suas faixas foi encontrada neste mix. Adicione faixas à mão ou pergunte ao serviço de reconhecimento pelas lacunas.",
    "existing": "Tracklist existente: {n} faixas ({source})",
    "write_all": "Aceitar tudo e escrever ({n})",
    "write": "Escrever tracklist ({n})",
    "write_title": "Escreve só as faixas aceites como ficheiro CUE, capítulos ID3 (MP3) e como tracklist deste mix",
    "discard": "Descartar propostas",
    "discard_q": "Descartar todas as propostas?",
    "discard_text": "As propostas, as suas alterações e o estado da análise deste mix são esquecidos. Um ficheiro CUE e capítulos escritos pelo HCLoader são substituídos pelos anteriores.",
    "start": "Início (m:ss)",
    "end": "Fim (m:ss)",
    "bad_time": "Introduza os tempos como m:ss ou h:mm:ss, o fim depois do início.",
    "written_toast": "Tracklist escrita ({n} faixas).",
    "paused_toast": "Em pausa – continua onde parou.",
    "write_all_title": "Aceitar também todas as propostas em aberto e escrever tudo – reveja-as antes",
    "replace_q": "Substituir a tracklist existente?",
    "replace_text": "Escrever substitui dados que não foram escritos pelo HCLoader:",
    "replace_cue": "o ficheiro CUE junto ao mix",
    "replace_chapters": "{n} capítulos ID3 no MP3",
    "replace_tracklist": "a tracklist com {n} faixas ({source})",
    "replace_undo": "Fica uma cópia: «Descartar propostas» repõe tudo.",
    "replace_ok": "Substituir",
    "restored_toast": "O ficheiro CUE e os capítulos anteriores estão de volta.",
    "running_title": "A analisar …",
    "running_text": "As propostas aparecem aqui quando a análise terminar. Pode fechar este diálogo entretanto.",
    "index_first": "Primeiro entram {n} faixas novas no índice (~{time})."
  }
});
