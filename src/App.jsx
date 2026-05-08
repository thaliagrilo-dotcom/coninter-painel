import React, { useState, useEffect } from 'react';

const eventoInfo = {
  nome: 'XV CONINTER',
  tema: 'Ativismos, democracia e cultura: desafios do campo interdisciplinar',
  data: '13 a 17 de outubro de 2026',
  local: 'UFBA · Salvador/BA',
  site: 'https://www.even3.com.br/xvconinter-706170/',
  instagram: '@coninteroficial'
};

const cores = {
  pink:   { bg: '#FBEAF0', border: '#D4537E', text: '#72243E', accent: '#993556' },
  blue:   { bg: '#E6F1FB', border: '#378ADD', text: '#0C447C', accent: '#185FA5' },
  amber:  { bg: '#FAEEDA', border: '#EF9F27', text: '#633806', accent: '#854F0B' },
  teal:   { bg: '#E1F5EE', border: '#1D9E75', text: '#085041', accent: '#0F6E56' },
  coral:  { bg: '#FAECE7', border: '#D85A30', text: '#712B13', accent: '#993C1D' },
  purple: { bg: '#EEEDFE', border: '#7F77DD', text: '#3C3489', accent: '#534AB7' }
};

const blocos = [
  { id: 1, nome: 'Pico 1 — Anúncio dos GTs', cor: 'pink' },
  { id: 2, nome: 'Capitalização dos GTs', cor: 'blue' },
  { id: 3, nome: 'Pico 2 — Abertura das submissões', cor: 'amber' },
  { id: 4, nome: 'Autoridade científica', cor: 'teal' },
  { id: 5, nome: 'Fortalecimento da comunidade', cor: 'coral' },
  { id: 6, nome: 'Urgência do 2º lote', cor: 'purple' }
];

const posts = [
  {
    id: 'p11-05', date: '2026-05-11', dateLabel: '11 de maio', weekday: 'Segunda',
    bloco: 1, blocoCor: 'pink', titulo: 'Anúncio dos GTs aprovados',
    formato: 'Feed (carrossel) + stories', destaqueStory: 'GTs (laranja)',
    isPico: true,
    importancia: 'Post mais importante da quinzena. Define o tom dos próximos 17 dias.',
    cta: 'Atualizar link na bio para o site oficial. Site: https://www.even3.com.br/xvconinter-706170/',
    secoes: [
      {
        tipo: 'stories', label: 'Stories da manhã (08h–11h)',
        items: [
          {
            ordem: 1, gancho: 'Aviso direto da publicação do dia',
            copy: '"Hoje, à tarde, o XV CONINTER anuncia os Grupos de Trabalho aprovados."',
            visual: 'Fundo verde-petróleo escuro (#1a3d3a). Tipografia condensed branca. "Hoje, à tarde" em amarelo, pequeno, em cima. "Grupos de Trabalho aprovados" em destaque rosa. Fitinhas coloridas saindo da borda superior. Logo XV CONINTER no canto superior direito.',
            ctaSticker: 'Sticker de countdown nativo, marcando o horário do anúncio'
          },
          {
            ordem: 2, gancho: 'Tom institucional reforçando magnitude',
            copy: '"43 propostas chegaram de pesquisadoras e pesquisadores de todo o país. Em algumas horas, você descobre quais farão parte do XV CONINTER."',
            visual: 'Mesma família visual. Número 43 grande, em rosa, mantendo continuidade com o post original "43 propostas de GTs recebidas". Texto explicativo embaixo, branco. Sem stickers — story de leitura.',
            ctaSticker: 'Sticker de countdown apontando para o horário do anúncio'
          }
        ]
      },
      {
        tipo: 'carrossel', label: 'Carrossel de feed (publicar à tarde)',
        items: [
          {
            slide: '1 — Capa',
            copy: 'GTs APROVADOS / XV CONINTER / "A lista oficial chegou."',
            visual: 'Fundo creme (#FAF6EE). "GTs APROVADOS" em condensed gigante, verde-petróleo. "XV CONINTER" menor, abaixo. "A lista oficial chegou." em manuscrita amarela, estilo do "Vem ser parte dessa história!". Logo pequeno no topo. Fitinhas rosa, verde, amarela e azul nas 4 quinas formando moldura assimétrica.'
          },
          {
            slide: '2 — Número',
            copy: 'De 43 propostas recebidas, [X] GTs aprovados para o XV CONINTER, em Salvador, de 13 a 17 de outubro de 2026.',
            visual: 'Fundo creme. "[X]" em condensed gigante rosa, ocupando 2/3 do slide (continuidade visual com o post das 43 propostas). "GTs aprovados" em verde-petróleo. "De 43 propostas recebidas" pequeno em cima. Datas e local embaixo. Fitinhas nas bordas.',
            nota: 'Preencher [X] com o número exato que vier da comissão.'
          },
          {
            slide: '3+ — Eixos temáticos (template)',
            copy: 'EIXO [NOME DO EIXO]\nGT [número] — [Título] · Coord. [Sobrenome]\n(...)\n[X] GTs neste eixo',
            visual: 'Fundo creme. "EIXO [NOME]" em bold, na cor do eixo (uma cor da paleta por eixo). Lista em verde-petróleo, GT XX em destaque na cor do eixo. Cada GT em UMA linha. Fitinhas da cor do eixo nas bordas. Limite de 6 GTs por slide (se passar de 7, dividir em "EIXO X (1/2)" e "EIXO X (2/2)").',
            nota: 'Sugestões de eixos: Educação · Cultura e Comunicação · Política e Ativismos · Gênero · Direitos Humanos · Saúde e Ambiente · Trabalho e Tecnologia. Use os eixos da própria comissão se possível. Nunca invente eixo só para fechar slide.'
          },
          {
            slide: 'Final — CTA',
            copy: 'Coordenadoras e coordenadores: é hora de mobilizar suas redes. Lista completa, ementas e datas de submissão no site oficial. Link na bio →',
            visual: 'Fundo verde-petróleo escuro (inverte o esquema). Tipografia branca. "Link na bio →" em caixa amarela com seta branca. Logo @coninteroficial no rodapé. Fitinhas coloridas.'
          }
        ]
      },
      {
        tipo: 'legenda', label: 'Legenda do post de feed',
        copy: 'A lista oficial chegou.\n\nO XV CONINTER recebeu 43 propostas de Grupos de Trabalho de pesquisadoras e pesquisadores de todo o país. Hoje, [X] GTs estão oficialmente aprovados para compor a programação científica do congresso, em Salvador, de 13 a 17 de outubro.\n\nA diversidade temática reflete o momento que vivemos: ativismos, democracia, cultura, educação, direitos humanos, gênero, trabalho, saúde — todos os campos que atravessam o desafio interdisciplinar das ciências sociais e humanidades hoje.\n\nCoordenadoras e coordenadores: a partir de agora, é com vocês. Mobilizem suas redes, divulguem em seus PPGs, façam circular nas listas. Em 18/05 abrem as submissões de trabalhos para os GTs aprovados.\n\nLista completa, ementas e regras de submissão no link da bio.\n\nXV CONINTER · Ativismos, democracia e cultura: desafios do campo interdisciplinar\n13 a 17 de outubro de 2026 · UFBA · Salvador/BA\n\n#XVCONINTER #CONINTER2026 #Interdisciplinaridade #PósGraduação #UFBA #Salvador'
      },
      {
        tipo: 'stories', label: 'Stories da tarde (14h–18h)',
        items: [
          { ordem: 1, gancho: 'Replicar capa do carrossel', descricao: 'Republicar slide 1 do carrossel como story, com sticker "Ver post" linkando para o feed.' },
          { ordem: 2, gancho: 'Replicar slide do número', descricao: 'Republicar slide 2 do carrossel.' },
          {
            ordem: 3, gancho: 'Caixinha de marcação',
            copy: '"Marca aqui quem precisa ver essa lista 👇"',
            visual: 'Fundo verde-petróleo. Sticker de menção @ centralizado. "essa lista" em destaque amarelo.',
            ctaSticker: 'Caixinha de menção @'
          }
        ]
      },
      {
        tipo: 'stories', label: 'Stories da noite (19h–21h)',
        items: [
          {
            ordem: 1, gancho: 'Fechamento + ponte para 18/05',
            copy: '"[X] GTs aprovados. 18 de maio: abrem as submissões. Você está pronta(o)?"',
            visual: 'Fundo verde-petróleo. "[X] GTs aprovados" em rosa, grande. "18 de maio: abrem as submissões" em amarelo. "Você está pronta(o)?" em branco, pequeno.',
            ctaSticker: 'Countdown sticker para 18/05'
          }
        ]
      },
      {
        tipo: 'planoB', label: 'Plano B (caso a lista venha confusa)',
        copy: 'Se a lista vier em formato confuso e classificação não der, pivotar para "Carrossel curto + lista no site": Slide 1 (capa) + Slide 2 (número) + Slide 3 ("A diversidade temática deste ano" + 4-5 palavras-chave) + Slide 4 (CTA "Lista completa no site oficial · Link na bio"). Legenda mantém a versão completa.'
      }
    ],
    checklist: [
      '08h–11h — Publicar 2 stories da manhã com countdown',
      'Manhã — Receber lista oficial da comissão',
      'Manhã — Classificar GTs por eixo temático (ou ativar plano B)',
      'Manhã — Designer monta os slides do carrossel',
      'Tarde — Atualizar link na bio para o site oficial',
      'Tarde (junto com anúncio) — Publicar carrossel no feed',
      '14h–18h — Publicar 3 stories da tarde',
      '19h–21h — Publicar story de fechamento com countdown para 18/05'
    ]
  },
  {
    id: 'p12-05', date: '2026-05-12', dateLabel: '12 de maio', weekday: 'Terça',
    bloco: 2, blocoCor: 'blue', titulo: 'Cards individuais dos GTs',
    formato: 'Stories + DM individual para coordenadores', destaqueStory: 'GTs (laranja)',
    importancia: 'Transforma cada coordenador em divulgador. Dá material pronto para circularem nas redes deles.',
    cta: 'Enviar via DM o card de cada GT para o coordenador, com legenda sugerida.',
    secoes: [
      {
        tipo: 'stories', label: 'Stories do dia',
        items: [
          {
            ordem: 1, gancho: 'Anúncio do material',
            copy: '"Coordenadoras e coordenadores, seu card chegou."',
            visual: 'Fundo creme. "seu card chegou" em manuscrita rosa, grande. Em cima: "Coordenadoras e coordenadores," pequeno em verde-petróleo. Fitinhas coloridas.',
            ctaSticker: 'Sem sticker'
          },
          {
            ordem: 2, gancho: 'Mostra um card-exemplo',
            copy: '"Cada GT aprovado recebeu um card próprio. Verifique sua DM."',
            visual: 'Mockup de um card individual de GT (com título, número, coordenador, ementa) no centro do story. Fundo creme. Texto verde-petróleo embaixo.',
            ctaSticker: 'Sticker "Ver mais" linkando para o post de 11/05 no feed'
          }
        ]
      },
      {
        tipo: 'card', label: 'Card individual de GT (1 por coordenador, enviado via DM)',
        copy: 'GT [NÚMERO]\n[Título completo do GT]\nCoordenação: [Nome completo]\nInstituição: [Sigla]\nEmenta resumida (máx. 280 caracteres): [Resumo]\nXV CONINTER · 13 a 17 de outubro de 2026 · UFBA',
        visual: 'Fundo creme. "GT [NÚMERO]" em rosa, grande, no topo. Título do GT em verde-petróleo, em destaque. Coordenação e instituição em fonte média. Ementa em fonte regular. Logo XV CONINTER no rodapé. Fitinhas em UMA cor (escolher 1 cor por eixo temático para coerência).',
        legendaSugerida: 'Texto que vai junto na DM, para o coordenador postar:\n\n"Tenho o prazer de anunciar que nosso GT [Título] foi aprovado para o XV CONINTER, em Salvador, de 13 a 17 de outubro de 2026.\n\nAs submissões de resumos expandidos abrem em 18 de maio.\n\nConvido pesquisadoras, pesquisadores e estudantes de pós-graduação interessados nas temáticas do GT a submeterem seus trabalhos.\n\nMais informações no site oficial: [link]\n\n@coninteroficial"'
      }
    ],
    checklist: [
      'Manhã — Designer prepara cards individuais (1 por GT aprovado)',
      'Manhã — Publicar 2 stories anunciando que os cards chegaram',
      'Tarde — Enviar via DM para cada coordenador o card dele + legenda sugerida',
      'Salvar stories no destaque "GTs"'
    ]
  },
  {
    id: 'p13-05', date: '2026-05-13', dateLabel: '13 de maio', weekday: 'Quarta',
    bloco: 2, blocoCor: 'blue', titulo: 'Marcação dos coordenadores',
    formato: 'Sequência de stories', destaqueStory: 'GTs (laranja)',
    importancia: 'Networking pós-anúncio. Aumenta alcance pegando carona na rede dos coordenadores.',
    cta: 'Marcar @ de cada coordenador (ou do PPG dele) nos stories.',
    secoes: [
      {
        tipo: 'stories', label: 'Sequência ao longo do dia',
        items: [
          {
            ordem: 1, gancho: 'Abertura',
            copy: '"Conheça quem está por trás dos GTs do XV CONINTER."',
            visual: 'Fundo verde-petróleo. Tipografia condensed branca. "Conheça quem está" pequeno. "por trás dos GTs" em destaque rosa, grande. "do XV CONINTER" em amarelo. Fitinhas coloridas.',
            ctaSticker: 'Sem sticker — story de abertura'
          },
          {
            ordem: '2 a N', gancho: 'Story-template para cada coordenador (replicar)',
            copy: '"GT [NÚMERO] [Título] / Coordenação: @usuario / [Sigla da Instituição]"',
            visual: 'Fundo creme. "GT [NÚMERO]" no topo, na cor do eixo. Título em verde-petróleo, em destaque. "@usuário" em caixa rosa com canto arredondado. Sigla da instituição embaixo. Fitinha lateral na cor do eixo.',
            ctaSticker: 'Marcação @ visível e clicável'
          },
          {
            ordem: 'final', gancho: 'Fechamento',
            copy: '"São [X] GTs. [X] coordenadoras e coordenadores de todo o Brasil. Uma rede que se conecta em outubro, em Salvador."',
            visual: 'Fundo verde-petróleo. Texto branco com "São [X] GTs" em destaque rosa. Pequeno mapa do Brasil estilizado no fundo (decorativo, baixa opacidade). Fitinhas coloridas.',
            ctaSticker: 'Sem sticker'
          }
        ]
      }
    ],
    nota: 'Distribuir stories ao longo do dia: 1 abertura pela manhã, 5-7 stories de coordenadores ao longo do dia, 1 de fechamento à noite. Não passar de 10 stories no total para não cansar a audiência.',
    checklist: [
      'Confirmar @ do Instagram de cada coordenador (ou pedir via DM se ainda não tiver)',
      'Manhã — Publicar story de abertura',
      'Manhã/tarde/noite — Distribuir stories de coordenadores',
      'Noite — Publicar story de fechamento',
      'Salvar todos no destaque "GTs"'
    ]
  },
  {
    id: 'p14-05', date: '2026-05-14', dateLabel: '14 de maio', weekday: 'Quinta',
    bloco: 2, blocoCor: 'blue', titulo: 'Depoimento de coordenador',
    formato: 'Reels ou feed estático com fala', destaqueStory: 'Sobre (amarelo)',
    importancia: 'Voz humana legitima o evento. Quebra o tom institucional dos posts anteriores.',
    cta: 'Direcionar para o site via link na bio',
    secoes: [
      {
        tipo: 'opcao', label: 'Opção 1 — Reels (preferida se tiver disponibilidade de gravação)',
        copy: 'Duração: 30 a 45 segundos.\n\nRoteiro:\n0–5s: Apresentação ("Sou [nome], coordeno o PPG em [área] da [instituição]")\n5–15s: Por que o XV CONINTER importa para a área dele(a)\n15–30s: Convite direto ("Submeta seu trabalho", "Venha para Salvador em outubro")\n30–45s: Encerramento curto + "Te espero lá"\n\nLegendas (subtitles) embutidas no vídeo (acessibilidade + alcance sem áudio).',
        visual: 'Vídeo gravado em ambiente próprio do coordenador (não em estúdio). Falas curtas, naturais, sem decorar. Legendas nas cores da identidade (rosa para destaque, branco para corpo). Logo XV CONINTER no canto inferior direito o tempo todo. Fitinha colorida cruzando a parte superior do vídeo, baixa opacidade.'
      },
      {
        tipo: 'opcao', label: 'Opção 2 — Feed estático com citação',
        copy: '"[Citação literal do coordenador, máx. 30 palavras]"\n— [Nome completo]\nCoordenação do GT [Número] · [Sigla da instituição]\nXV CONINTER · 13 a 17 de outubro de 2026',
        visual: 'Fundo creme. Citação grande em tipografia serifada (única peça que foge do condensed — para ter cara de "fala humana"). Aspas decorativas em rosa, gigantes, atrás do texto. Atribuição em verde-petróleo, fonte regular, abaixo. Logo no rodapé. Fitinhas suaves nas bordas.'
      },
      {
        tipo: 'legenda', label: 'Legenda do post',
        copy: '"[Citação principal do coordenador]"\n\n[Nome] coordena o GT [Número] do XV CONINTER e nos contou um pouco sobre o que esperar das discussões em Salvador.\n\nO XV CONINTER acontece de 13 a 17 de outubro de 2026, na UFBA. Submissões de trabalhos abrem em 18 de maio.\n\nLink na bio para mais informações.\n\n#XVCONINTER #CONINTER2026 #Interdisciplinaridade'
      }
    ],
    checklist: [
      'Decidir formato (reels ou feed estático)',
      'Combinar gravação ou citação com 1 coordenador (preferência: GT de tema central)',
      'Reels: gravar, legendar, editar com identidade visual',
      'Feed: pegar citação por escrito + diagramar',
      'Publicar (manhã ou começo de tarde)',
      'Republicar no story com sticker "Ver post"'
    ]
  },
  {
    id: 'p17-05', date: '2026-05-17', dateLabel: '17 de maio', weekday: 'Sábado',
    bloco: 2, blocoCor: 'blue', titulo: 'Reforço de prazos — véspera das submissões',
    formato: 'Sequência de stories', destaqueStory: 'Datas (rosa)',
    importancia: 'Constrói antecipação para o segundo pico do mês (18/05).',
    cta: 'Countdown para 18/05',
    secoes: [
      {
        tipo: 'stories', label: 'Stories do dia',
        items: [
          {
            ordem: 1, gancho: 'Aviso da véspera',
            copy: '"Amanhã. Abrem as submissões de trabalhos para o XV CONINTER."',
            visual: 'Fundo verde-petróleo. "Amanhã." gigante, em rosa, ocupando o topo. "Abrem as submissões de trabalhos" em branco, condensed. "para o XV CONINTER" em amarelo. Fitinhas nas bordas.',
            ctaSticker: 'Countdown sticker para 18/05 (hora oficial de abertura)'
          },
          {
            ordem: 2, gancho: 'Lembrete operacional',
            copy: '"O que você precisa ter em mãos: → Resumo expandido / → GT escolhido / → Inscrição feita"',
            visual: 'Fundo creme. Lista com setas em rosa. Itens em verde-petróleo. Tipografia regular, espaçamento generoso. Fitinhas verde e azul na lateral.',
            ctaSticker: 'Sticker "Saiba mais" linkando para o site'
          },
          {
            ordem: 3, gancho: 'Fechamento + acionável',
            copy: '"Está tudo pronto? Se ainda não fez sua inscrição, agora é a hora."',
            visual: 'Fundo verde-petróleo. "Está tudo pronto?" em destaque amarelo. "agora é a hora" em rosa. Tipografia condensed branca para o resto.',
            ctaSticker: 'Botão "Inscreva-se" linkando para o site'
          }
        ]
      }
    ],
    checklist: [
      'Confirmar com a comissão a hora exata da abertura das submissões em 18/05',
      'Manhã — Publicar story 1 (countdown)',
      'Tarde — Publicar story 2 (lembrete operacional)',
      'Noite — Publicar story 3 (fechamento)',
      'Salvar no destaque "Datas"'
    ]
  },
  {
    id: 'p18-05', date: '2026-05-18', dateLabel: '18 de maio', weekday: 'Segunda',
    bloco: 3, blocoCor: 'amber', titulo: 'Abertura oficial das submissões',
    formato: 'Feed (post estático) + stories', destaqueStory: 'Datas (rosa)',
    isPico: true,
    importancia: 'Segundo grande pico de feed do mês. Marco objetivo da abertura.',
    cta: 'Submissões abrem agora — link na bio',
    secoes: [
      {
        tipo: 'feed', label: 'Post estático de feed',
        copy: 'SUBMISSÕES ABERTAS / XV CONINTER / Resumos expandidos até [data limite] / Link na bio →',
        visual: 'Fundo creme. "SUBMISSÕES ABERTAS" em condensed gigante, ocupando o centro do post, em verde-petróleo. "XV CONINTER" em amarelo, abaixo. "Resumos expandidos até [data limite]" em rosa, médio. "Link na bio →" em caixa amarela com seta, no rodapé. Fitinhas coloridas nas 4 quinas formando moldura assimétrica. Logo pequeno no topo.',
        nota: 'Confirmar a data limite de submissão com a comissão antes de publicar.'
      },
      {
        tipo: 'legenda', label: 'Legenda do post',
        copy: 'É hoje.\n\nAs submissões de trabalhos para o XV CONINTER estão oficialmente abertas. Pesquisadoras e pesquisadores podem submeter seus resumos expandidos para os [X] Grupos de Trabalho aprovados, até [data limite].\n\nO XV CONINTER acontece de 13 a 17 de outubro de 2026, na UFBA, em Salvador, com o tema "Ativismos, democracia e cultura: desafios do campo interdisciplinar".\n\nRegras de submissão, lista completa de GTs e formulário de inscrição: link na bio.\n\nXV CONINTER · UFBA · Salvador/BA\n\n#XVCONINTER #CONINTER2026 #SubmissõesAbertas #PesquisaCientífica #PósGraduação'
      },
      {
        tipo: 'stories', label: 'Stories do dia',
        items: [
          {
            ordem: 'manhã', gancho: 'Anúncio',
            copy: '"É HOJE. As submissões de trabalhos abriram para o XV CONINTER."',
            visual: 'Fundo creme. "É HOJE." gigante, em rosa, ocupando metade do story. Texto explicativo em verde-petróleo, condensed. Fitinhas coloridas nas 4 bordas.',
            ctaSticker: 'Botão "Submeta agora" linkando para o site'
          },
          { ordem: 'tarde 1', gancho: 'Replica feed', descricao: 'Republica o post estático no story com sticker "Ver post" linkando para o feed.' },
          {
            ordem: 'tarde 2', gancho: 'Caixa de dúvidas',
            copy: '"Tem dúvida sobre submissão? Manda aqui 👇"',
            visual: 'Fundo verde-petróleo. Tipografia condensed branca. "Tem dúvida sobre submissão?" no topo. Sticker de caixa de pergunta nativa centralizado. "Manda aqui" em amarelo embaixo.',
            ctaSticker: 'Caixa de pergunta nativa do Instagram'
          },
          {
            ordem: 'noite', gancho: 'Reforço final',
            copy: '"Submissões abertas até [data limite]. Você tem [X] dias para submeter seu trabalho."',
            visual: 'Fundo verde-petróleo. "[X] dias" em destaque amarelo, grande. Texto restante em branco, condensed. Fitinha rosa cruzando o story.',
            ctaSticker: 'Botão "Saiba mais" para o site'
          }
        ]
      }
    ],
    checklist: [
      'Confirmar com a comissão a data limite final de submissão',
      'Manhã — Publicar story de abertura',
      'Manhã/tarde — Publicar post no feed (sincronizar com horário oficial)',
      'Tarde — Republicar feed no story + caixa de dúvidas',
      'Tarde — Responder dúvidas que vierem na caixinha',
      'Noite — Publicar story de reforço com countdown',
      'Atualizar link na bio para a página de submissão direta',
      'Salvar tudo no destaque "Datas"'
    ]
  },
  {
    id: 'p19-05', date: '2026-05-19', dateLabel: '19 de maio', weekday: 'Terça',
    bloco: 4, blocoCor: 'teal', titulo: 'Importância da publicação no Lattes',
    formato: 'Feed (carrossel) + tutorial em stories', destaqueStory: 'Dúvidas (verde)',
    importancia: 'Argumento racional para submissão. Move pesquisadores que pensam em "vale a pena?".',
    cta: 'Comece sua submissão — link na bio',
    secoes: [
      {
        tipo: 'carrossel', label: 'Carrossel de feed (4 slides)',
        items: [
          { slide: '1 — Capa', copy: 'O que sua submissão no XV CONINTER faz pelo seu Lattes?', visual: 'Fundo creme. Pergunta em condensed grande, verde-petróleo. "Lattes" em destaque rosa. Fitinhas coloridas. Logo pequeno.' },
          { slide: '2 — O que conta', copy: 'Resumo expandido apresentado em GT do XV CONINTER → Conta como produção em evento internacional → Pode virar trabalho completo nos Anais com ISSN', visual: 'Fundo creme. Lista com setas em rosa. Texto em verde-petróleo. Hierarquização clara.' },
          { slide: '3 — Peso do evento', copy: 'Capes valoriza: → Eventos internacionais / → Anais com ISSN / → Diversidade de coautoria / → Interdisciplinaridade. O XV CONINTER entrega os 4.', visual: 'Fundo creme. Lista clean com setas. "O XV CONINTER entrega os 4" em destaque rosa, no rodapé. Fitinhas em uma cor só.' },
          { slide: '4 — CTA', copy: 'Submissões abertas até [data limite]. Link na bio →', visual: 'Fundo verde-petróleo. Texto branco. "Link na bio →" em caixa amarela. Logo @coninteroficial.' }
        ]
      },
      {
        tipo: 'legenda', label: 'Legenda',
        copy: 'Submissão acadêmica não é só uma linha no currículo. É posicionamento.\n\nApresentar um trabalho no XV CONINTER significa:\n\n→ Produção em evento internacional\n→ Possibilidade de publicação nos Anais com ISSN\n→ Inserção em uma rede interdisciplinar de pesquisa\n→ Diálogo direto com pesquisadoras e pesquisadores de todo o país\n\nA Capes valoriza esses indicadores. Sua trajetória também.\n\nSubmissões abertas até [data limite]. Link na bio.\n\nXV CONINTER · 13 a 17 de outubro de 2026 · UFBA · Salvador/BA\n\n#XVCONINTER #Lattes #PesquisaCientífica #PósGraduação #Capes'
      },
      {
        tipo: 'stories', label: 'Tutorial Lattes em stories (tarde)',
        copy: 'Sequência simples (2 ou 3 stories) ensinando como cadastrar a apresentação no Lattes depois do evento — adiantando a próxima etapa. Salvar no destaque "Dúvidas".'
      }
    ],
    checklist: [
      'Confirmar a informação sobre Anais com ISSN (verificar edital ou pedir confirmação à comissão)',
      'Diagramar 4 slides do carrossel',
      'Publicar no feed (manhã)',
      'Publicar tutorial Lattes em stories (tarde)',
      'Salvar tutorial no destaque "Dúvidas"'
    ]
  },
  {
    id: 'p20-05', date: '2026-05-20', dateLabel: '20 de maio', weekday: 'Quarta',
    bloco: 4, blocoCor: 'teal', titulo: 'Visibilidade acadêmica do CONINTER',
    formato: 'Feed (carrossel)', destaqueStory: 'Sobre (amarelo)',
    importancia: 'Argumento institucional. Mostra peso histórico do evento.',
    cta: 'Conheça mais — link na bio',
    secoes: [
      {
        tipo: 'carrossel', label: 'Carrossel de feed (4 slides)',
        items: [
          { slide: '1 — Capa', copy: '15 edições. Uma rede que conecta o pensamento interdisciplinar brasileiro.', visual: 'Fundo creme. "15 edições." em rosa, gigante. Texto restante em verde-petróleo, condensed. Fitinhas coloridas.' },
          { slide: '2 — Histórico', copy: 'O CONINTER acontece desde [ano da primeira edição], realizado pela ANINTER-SH em parceria com PPGs de todo o Brasil. Em 2026, é a vez da UFBA.', visual: 'Fundo creme. Texto em verde-petróleo, fonte regular. "Em 2026, é a vez da UFBA" em destaque amarelo, no rodapé. Fitinhas em verde e azul (cores institucionais).', nota: 'Confirmar o ano da primeira edição com a ANINTER ou no site oficial. Não inventar.' },
          { slide: '3 — O que vem na XV', copy: '→ ~28 GTs aprovados / → Mesas e debates com convidados internacionais / → Lançamento de livros / → Minicursos e oficinas / → Anais com ISSN', visual: 'Fundo creme. Lista com setas em rosa. Texto verde-petróleo. Layout limpo, espaçoso.' },
          { slide: '4 — Convite institucional', copy: 'Estar no XV CONINTER é estar na conversa que define o pensamento interdisciplinar do nosso tempo. 13 a 17 de outubro · UFBA · Salvador', visual: 'Fundo verde-petróleo. Tipografia branca condensed. Datas e local em amarelo. Logo XV CONINTER central. Fitinhas coloridas.' }
        ]
      },
      {
        tipo: 'legenda', label: 'Legenda',
        copy: 'O CONINTER chega à sua 15ª edição em 2026.\n\nDesde sua primeira edição, o congresso se consolidou como um dos espaços mais importantes do pensamento interdisciplinar em Sociais e Humanidades no Brasil. Cada edição reúne pesquisadoras e pesquisadores de PPGs de todo o país, com convidados internacionais, e produz Anais com ISSN — material que circula na produção acadêmica nacional há mais de uma década.\n\nEm 2026, o XV CONINTER é realizado pela ANINTER-SH em parceria com o PósCult/IHAC da UFBA, em Salvador.\n\nEstar aqui é estar na conversa que define o pensamento interdisciplinar do nosso tempo.\n\nLink na bio para programação completa e submissões.\n\nXV CONINTER · 13 a 17 de outubro de 2026\n\n#XVCONINTER #CONINTER2026 #ANINTER #UFBA #Interdisciplinaridade'
      }
    ],
    checklist: [
      'Confirmar ano da primeira edição (não inventar)',
      'Confirmar que terá convidados internacionais (rever edital)',
      'Diagramar 4 slides',
      'Publicar no feed (manhã)',
      'Republicar capa em story com sticker "Ver post"'
    ]
  },
  {
    id: 'p21-05', date: '2026-05-21', dateLabel: '21 de maio', weekday: 'Quinta',
    bloco: 4, blocoCor: 'teal', titulo: 'Parcerias com PPGs filiados (cupom 100%)',
    formato: 'Feed (carrossel)', destaqueStory: 'Edital (verde-claro)',
    importancia: 'Conversão direta para coordenadores. Informação que pouca gente sabe.',
    cta: 'Coordenação filiada? Solicite o cupom à Secretaria ANINTER',
    secoes: [
      {
        tipo: 'carrossel', label: 'Carrossel de feed (4 slides)',
        items: [
          { slide: '1 — Capa (gancho forte)', copy: 'Coordenação de PPG filiado à ANINTER? Sua inscrição é 100% gratuita.', visual: 'Fundo creme. "100% gratuita" em rosa, gigante, no centro. Demais elementos em verde-petróleo, condensed. Fitinhas coloridas.' },
          { slide: '2 — Como funciona', copy: 'PPGs filiados à ANINTER-SH têm direito a cupom de isenção total para coordenação no XV CONINTER. É um benefício institucional da filiação.', visual: 'Fundo creme. Texto em verde-petróleo, fonte regular. "100%" e "isenção total" em destaque rosa.' },
          { slide: '3 — Como solicitar', copy: 'Entre em contato com a Secretaria da ANINTER para receber seu cupom. → E-mail: anintersh@gmail.com / → Instagram: @anintersh', visual: 'Fundo creme. Contatos em destaque, com setas. Logo da ANINTER discreto no rodapé.' },
          { slide: '4 — CTA institucional', copy: 'PPG ainda não filiado? Esta é uma boa oportunidade. Filiação institucional → link na bio', visual: 'Fundo verde-petróleo. Texto branco. "Filiação institucional" em destaque amarelo. CTA em caixa amarela.' }
        ]
      },
      {
        tipo: 'legenda', label: 'Legenda',
        copy: 'Você sabia?\n\nProgramas de Pós-Graduação filiados à ANINTER-SH têm direito a cupom de isenção total (100%) para inscrição da coordenação no XV CONINTER.\n\nÉ um dos benefícios institucionais da filiação à Associação Nacional de Pesquisa e Pós-Graduação Interdisciplinar em Sociais e Humanidades.\n\nPara solicitar seu cupom, entre em contato com a Secretaria da ANINTER pelo e-mail anintersh@gmail.com.\n\nPPG ainda não filiado? Esta é uma boa oportunidade. Mais informações sobre filiação institucional no link da bio (site da ANINTER-SH).\n\nXV CONINTER · 13 a 17 de outubro de 2026 · UFBA · Salvador/BA\n\n#XVCONINTER #ANINTER #PósGraduação #FiliaçãoInstitucional'
      }
    ],
    checklist: [
      'Confirmar com a Secretaria ANINTER o procedimento exato para solicitação do cupom',
      'Confirmar que o e-mail anintersh@gmail.com é o canal correto',
      'Diagramar 4 slides',
      'Publicar no feed (manhã)',
      'Atualizar destaque "Edital" com link para filiação ANINTER'
    ]
  },
  {
    id: 'p22-05', date: '2026-05-22', dateLabel: '22 de maio', weekday: 'Sexta',
    bloco: 5, blocoCor: 'coral', titulo: 'Repostagem das divulgações dos coordenadores',
    formato: 'Sequência de stories', destaqueStory: 'GTs (laranja)',
    importancia: 'Dá visibilidade ao movimento orgânico. Reforça que a divulgação está acontecendo.',
    cta: 'Compartilhe seu post — sempre republicamos',
    secoes: [
      {
        tipo: 'stories', label: 'Stories do dia',
        items: [
          { ordem: 1, gancho: 'Abertura curatorial', copy: '"O que vocês estão postando esta semana."', visual: 'Fundo verde-petróleo. Tipografia condensed branca, médio. Sem fitinhas excessivas — story de transição.', ctaSticker: 'Sem sticker' },
          { ordem: '2 a N', gancho: 'Republicações', descricao: 'Republicar 5 a 8 posts/stories de coordenadores divulgando seus GTs. Sempre marcando o autor original com sticker @. Adicionar comentário curto (ex: "GT [X] já está mobilizando").', visual: 'Republicações nativas. Adicionar identidade visual mínima por cima — fitinha colorida na borda inferior, logo XV CONINTER pequeno no canto.' },
          { ordem: 'final', gancho: 'Convite ao engajamento', copy: '"Postou sobre seu GT? Marca @coninteroficial. A gente sempre republica."', visual: 'Fundo creme. "Marca @coninteroficial" em destaque rosa. Tipografia condensed, verde-petróleo.', ctaSticker: 'Sem sticker' }
        ]
      }
    ],
    nota: 'Esta peça depende de coordenadores estarem postando. Se não houver material suficiente, pivotar para "stories de bastidores": fotos da preparação, equipe organizadora, contagem de inscritos. Monitorar ao longo da semana antes de decidir.',
    checklist: [
      'Acompanhar tag @coninteroficial e #XVCONINTER ao longo da semana',
      'Selecionar 5-8 republicações de qualidade até quinta à noite',
      'Manhã — Story de abertura',
      'Manhã/tarde/noite — Republicar conforme distribuição',
      'Noite — Story de fechamento'
    ]
  },
  {
    id: 'p25-05', date: '2026-05-25', dateLabel: '25 de maio', weekday: 'Segunda',
    bloco: 5, blocoCor: 'coral', titulo: 'Dicas para aprovação dos trabalhos',
    formato: 'Feed (carrossel)', destaqueStory: 'Dúvidas (verde)',
    importancia: 'Conteúdo de utilidade prática. Aumenta percepção de autoridade do canal.',
    cta: 'Submissões até [data limite] — link na bio',
    secoes: [
      {
        tipo: 'carrossel', label: 'Carrossel de feed (7 slides)',
        items: [
          { slide: '1 — Capa', copy: '5 dicas para seu trabalho ser aprovado no XV CONINTER.', visual: 'Fundo creme. "5 dicas" gigante, em rosa. Resto em verde-petróleo, condensed. Fitinhas coloridas.' },
          { slide: '2 — Dica 1', copy: '01 — Escolha o GT certo. Leia a ementa completa antes de submeter. Aderência temática é o critério #1 de aprovação.', visual: 'Fundo creme. "01" gigante, em amarelo. Título em verde-petróleo, médio. Corpo em fonte regular.' },
          { slide: '3 — Dica 2', copy: '02 — Escreva um resumo estruturado: → Problema / → Objetivo / → Método / → Resultados ou hipóteses / → Contribuição', visual: 'Fundo creme. "02" em rosa. Lista de elementos com setas. Espaçamento generoso.' },
          { slide: '4 — Dica 3', copy: '03 — Dialogue com a teoria recente do campo. Referências dos últimos 5 anos pesam mais que clássicos batidos.', visual: 'Fundo creme. "03" em verde. Texto verde-petróleo.' },
          { slide: '5 — Dica 4', copy: '04 — Respeite o formato do edital. Fonte, espaçamento, limite de palavras. Fugir do template é causa comum de reprovação.', visual: 'Fundo creme. "04" em azul. Texto verde-petróleo. Pode ter ícone discreto de "documento" no fundo, baixa opacidade.' },
          { slide: '6 — Dica 5', copy: '05 — Revise antes de submeter. Uma pessoa lê de fora. Erros simples derrubam trabalhos de alto potencial.', visual: 'Fundo creme. "05" em laranja. Texto verde-petróleo.' },
          { slide: '7 — CTA', copy: 'Submissões abertas até [data limite]. Link na bio →', visual: 'Fundo verde-petróleo. Texto branco. CTA em caixa amarela. Fitinhas coloridas.' }
        ]
      },
      {
        tipo: 'legenda', label: 'Legenda',
        copy: '5 dicas práticas para seu trabalho ser aprovado no XV CONINTER:\n\n1. Escolha o GT certo. Aderência temática é o critério #1.\n2. Estruture o resumo: problema, objetivo, método, resultados/hipóteses, contribuição.\n3. Dialogue com teoria recente. Referências dos últimos 5 anos pesam mais.\n4. Respeite o formato do edital. Fugir do template derruba bons trabalhos.\n5. Revise antes de submeter. Peça leitura de fora.\n\nSubmissões abertas até [data limite]. Link na bio.\n\nXV CONINTER · 13 a 17 de outubro de 2026 · UFBA · Salvador/BA\n\n#XVCONINTER #ResumoExpandido #PesquisaCientífica #DicasAcadêmicas'
      }
    ],
    nota: 'Pedir validação da comissão científica antes de publicar — eles podem querer ajustar o critério ou destacar algo específico do edital deste ano.',
    checklist: [
      'Validar as 5 dicas com a comissão científica',
      'Confirmar [data limite] de submissão',
      'Diagramar 7 slides',
      'Publicar no feed (manhã)',
      'Republicar slides em stories ao longo da semana, salvar no destaque "Dúvidas"'
    ]
  },
  {
    id: 'p26-05', date: '2026-05-26', dateLabel: '26 de maio', weekday: 'Terça',
    bloco: 5, blocoCor: 'coral', titulo: 'Regras de submissão e tipos de artigos aceitos',
    formato: 'Feed (carrossel) — FAQ visual', destaqueStory: 'Dúvidas (verde)',
    importancia: 'Tira dúvidas que vão estar acumuladas após uma semana de submissões abertas.',
    cta: 'Edital completo — link na bio',
    secoes: [
      {
        tipo: 'carrossel', label: 'Carrossel de feed (5 slides)',
        items: [
          { slide: '1 — Capa', copy: 'Tudo que você precisa saber antes de submeter.', visual: 'Fundo creme. Tipografia condensed grande, verde-petróleo. "antes de submeter" em destaque rosa. Fitinhas coloridas.' },
          { slide: '2 — Quem pode submeter', copy: 'Quem pode submeter: → Pesquisadoras e pesquisadores com titulação mínima de mestrado / → Estudantes de mestrado e doutorado / → Estudantes de graduação somente como coautores', visual: 'Fundo creme. Lista com setas em rosa. Texto verde-petróleo.', nota: 'Confirmar critérios com o edital atual antes de publicar.' },
          { slide: '3 — Limites de autoria', copy: 'Por participante: → Autor principal: 01 trabalho / → Coautor: ilimitado / → Orientador: só como coautor, se participou da redação', visual: 'Fundo creme. Estrutura clara em 3 blocos.', nota: 'Confirmar com o edital. Em edições anteriores foi essa a regra, mas pode ter mudado.' },
          { slide: '4 — Formato', copy: 'Submissão inicial: Resumo expandido. Após aprovação: Trabalho completo entre 12 e 18 páginas. Anais com ISSN.', visual: 'Fundo creme. Tipografia clara, etapas visíveis.', nota: 'Confirmar dados com o edital. Limite de páginas e ISSN devem vir do edital oficial.' },
          { slide: '5 — CTA', copy: 'Edital completo no site oficial. Link na bio →', visual: 'Fundo verde-petróleo. Texto branco. CTA em caixa amarela.' }
        ]
      },
      {
        tipo: 'legenda', label: 'Legenda',
        copy: 'Tudo que você precisa saber antes de submeter ao XV CONINTER:\n\n→ Quem pode submeter (regras de titulação e nível acadêmico)\n→ Limites de autoria e coautoria\n→ Formato do resumo expandido\n→ Formato do trabalho completo\n→ Publicação nos Anais com ISSN\n\nO edital completo está disponível no link da bio.\n\nSubmissões até [data limite].\n\nXV CONINTER · 13 a 17 de outubro de 2026 · UFBA · Salvador/BA\n\n#XVCONINTER #FAQ #Submissão #PesquisaCientífica'
      }
    ],
    checklist: [
      'IMPORTANTE — Validar TODOS os dados com o edital oficial. Não inventar regras.',
      'Diagramar 5 slides',
      'Publicar no feed (manhã)',
      'Salvar slides no destaque "Dúvidas"',
      'Monitorar comentários e DMs com perguntas adicionais ao longo da semana'
    ]
  },
  {
    id: 'p28-05', date: '2026-05-28', dateLabel: '28 de maio', weekday: 'Quinta',
    bloco: 6, blocoCor: 'purple', titulo: 'Garantia de vaga no 2º lote',
    formato: 'Feed (carrossel curto)', destaqueStory: 'Datas (rosa)',
    importancia: 'Início da pressão de conversão de inscrição. Mostra a diferença real de preço entre lotes.',
    cta: 'Inscreva-se no 2º lote — link na bio',
    secoes: [
      {
        tipo: 'carrossel', label: 'Carrossel de feed (4 slides)',
        items: [
          { slide: '1 — Capa', copy: 'Faltam 33 dias para o 2º lote de inscrições se encerrar. Depois disso, os valores sobem.', visual: 'Fundo creme. "33 dias" gigante em rosa. Texto restante em verde-petróleo. Fitinhas coloridas.' },
          { slide: '2 — Tabela', copy: 'Compare os valores: tabela com 3 colunas (2º lote / 3º lote / 4º lote) para 5 categorias.', visual: 'Fundo creme. Tabela em 3 colunas. Cabeçalho "2º lote (até 30/06)" em verde, "3º lote (a partir 01/07)" em amarelo, "4º lote (a partir 01/09)" em rosa. Linhas alternadas.', dados: 'Graduandas(os): R$ 90 / R$ 100 / R$ 150 — Mestrandas(os): R$ 150 / R$ 200 / R$ 300 — Docentes Ed. Básica: R$ 200 / R$ 250 / R$ 300 — Doutorandas(os): R$ 250 / R$ 300 / R$ 400 — Pós-Doutorandas(os): R$ 350 / R$ 400 / R$ 500' },
          { slide: '3 — Argumento', copy: 'Ao se inscrever no 2º lote, você economiza até R$ 150 em relação ao 4º lote. E garante seu lugar em Salvador.', visual: 'Fundo creme. "R$ 150" em destaque rosa, grande. Texto restante verde-petróleo.', nota: 'A economia exata depende da categoria. R$ 150 é a maior diferença (Pós-Doutorandas: 350→500). Para Mestrandas a economia também é R$ 150 (150→300). Para Graduandas, R$ 60. Conferir antes de bater "até R$ 150".' },
          { slide: '4 — CTA', copy: '2º lote até 30/06. Link na bio →', visual: 'Fundo verde-petróleo. Texto branco. "30/06" em destaque amarelo. CTA em caixa amarela.' }
        ]
      },
      {
        tipo: 'legenda', label: 'Legenda',
        copy: 'Faltam 33 dias para o encerramento do 2º lote de inscrições do XV CONINTER.\n\nA partir de 01/07, os valores sobem em todas as categorias. Pesquisadoras e pesquisadores que se inscrevem no 2º lote economizam até R$ 150 em relação ao 4º lote, e garantem participação no congresso interdisciplinar mais importante do calendário acadêmico de Sociais e Humanidades em 2026.\n\nValores e formulário de inscrição no link da bio.\n\nXV CONINTER · 13 a 17 de outubro de 2026 · UFBA · Salvador/BA\n\n#XVCONINTER #2ºLote #Inscrições #PósGraduação'
      }
    ],
    checklist: [
      'Conferir cálculo da economia exata por categoria',
      'Diagramar 4 slides com tabela legível',
      'Publicar no feed (manhã)',
      'Republicar capa em story',
      'Atualizar destaque "Datas"'
    ]
  },
  {
    id: 'p30-05', date: '2026-05-30', dateLabel: '30 de maio', weekday: 'Sábado',
    bloco: 6, blocoCor: 'purple', titulo: 'Balanço mensal + submissões abertas',
    formato: 'Feed (post estático)', destaqueStory: 'Sobre (amarelo)',
    importancia: 'Recado institucional de fechamento. Reforça que o movimento está acontecendo.',
    cta: 'Você ainda está em tempo — link na bio',
    secoes: [
      {
        tipo: 'feed', label: 'Post estático de feed',
        copy: 'Maio fechou. → [X] GTs aprovados / → Submissões abertas / → 2º lote em andamento / → Comunidade mobilizada. E o XV CONINTER se aproxima.',
        visual: 'Fundo creme. "Maio fechou." em rosa, gigante, no topo. Lista de marcos com setas em rosa, texto verde-petróleo. "E o XV CONINTER se aproxima." em destaque amarelo, no rodapé. Fitinhas coloridas nas 4 quinas.'
      },
      {
        tipo: 'legenda', label: 'Legenda',
        copy: 'Maio fechou.\n\nNeste mês, o XV CONINTER:\n\n→ Anunciou [X] GTs aprovados, de 43 propostas recebidas\n→ Abriu submissões de trabalhos\n→ Avançou no 2º lote de inscrições, ativo até 30/06\n→ Mobilizou uma comunidade interdisciplinar de pesquisadoras e pesquisadores em todo o país\n\nE outubro se aproxima.\n\nSe você ainda não submeteu seu trabalho ou garantiu sua inscrição, este é o momento.\n\nLink na bio.\n\nXV CONINTER · Ativismos, democracia e cultura: desafios do campo interdisciplinar\n13 a 17 de outubro de 2026 · UFBA · Salvador/BA\n\n#XVCONINTER #CONINTER2026 #PósGraduação #Salvador'
      }
    ],
    checklist: [
      'Confirmar números finais (GTs aprovados, total de submissões até a data se possível)',
      'Diagramar post de feed',
      'Publicar (manhã ou começo de tarde)',
      'Republicar em story'
    ]
  }
];

const HOJE = '2026-05-08';

export default function App() {
  const [view, setView] = useState('calendario');
  const [postSelecionado, setPostSelecionado] = useState(null);
  const [checks, setChecks] = useState({});
  const [statusPosts, setStatusPosts] = useState({});

  useEffect(() => {
    try {
      const c = localStorage.getItem('coninter-checks');
      const s = localStorage.getItem('coninter-status');
      if (c) setChecks(JSON.parse(c));
      if (s) setStatusPosts(JSON.parse(s));
    } catch (e) { /* localStorage não disponível */ }
  }, []);

  useEffect(() => {
    try { localStorage.setItem('coninter-checks', JSON.stringify(checks)); } catch (e) {}
  }, [checks]);

  useEffect(() => {
    try { localStorage.setItem('coninter-status', JSON.stringify(statusPosts)); } catch (e) {}
  }, [statusPosts]);

  const toggleCheck = (postId, idx) => {
    const key = `${postId}-${idx}`;
    setChecks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const setStatus = (postId, status) => {
    setStatusPosts(prev => ({ ...prev, [postId]: status }));
  };

  const getProgresso = (postId, total) => {
    const feitos = Array.from({ length: total }, (_, i) => checks[`${postId}-${i}`]).filter(Boolean).length;
    return { feitos, total, pct: total ? Math.round((feitos / total) * 100) : 0 };
  };

  const postsOrdenados = [...posts].sort((a, b) => a.date.localeCompare(b.date));
  const postsHoje = postsOrdenados.filter(p => p.date === HOJE);
  const postsProximos = postsOrdenados.filter(p => p.date > HOJE).slice(0, 5);
  const postsPassados = postsOrdenados.filter(p => p.date < HOJE);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#FAF6EE',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      color: '#1a3d3a'
    }}>
      <Header view={view} setView={setView} />

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 20px 80px' }}>
        {view === 'calendario' && (
          <Calendario
            posts={postsOrdenados}
            statusPosts={statusPosts}
            onSelectPost={(p) => { setPostSelecionado(p); setView('post'); }}
            getProgresso={getProgresso}
          />
        )}
        {view === 'hoje' && (
          <Hoje
            postsHoje={postsHoje}
            postsProximos={postsProximos}
            postsPassados={postsPassados}
            statusPosts={statusPosts}
            onSelectPost={(p) => { setPostSelecionado(p); setView('post'); }}
          />
        )}
        {view === 'post' && postSelecionado && (
          <PostDetalhe
            post={postSelecionado}
            checks={checks}
            toggleCheck={toggleCheck}
            status={statusPosts[postSelecionado.id]}
            setStatus={(s) => setStatus(postSelecionado.id, s)}
            voltar={() => setView('calendario')}
          />
        )}
        {view === 'sobre' && <Sobre />}
      </main>

      <Footer />
    </div>
  );
}

function Header({ view, setView }) {
  const tabs = [
    { id: 'calendario', label: 'Calendário' },
    { id: 'hoje', label: 'Hoje' },
    { id: 'sobre', label: 'Sobre' }
  ];
  return (
    <header style={{
      background: '#1a3d3a',
      color: '#FAF6EE',
      padding: '20px 0 0',
      borderBottom: '4px solid #D4537E'
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{
              fontSize: 28, margin: 0, fontWeight: 700, letterSpacing: '-0.02em',
              fontFamily: 'Georgia, "Times New Roman", serif'
            }}>
              Painel de redes — XV CONINTER
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: 13, opacity: 0.75, letterSpacing: '0.02em' }}>
              Maio de 2026 · 17 posts · uso pessoal
            </p>
          </div>
          <FitasMini />
        </div>
        <nav style={{ display: 'flex', gap: 0, marginTop: 24, borderBottom: '1px solid rgba(250,246,238,0.15)' }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setView(t.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: view === t.id ? '#FFC107' : '#FAF6EE',
                padding: '12px 20px',
                fontSize: 14,
                fontWeight: view === t.id ? 600 : 400,
                cursor: 'pointer',
                borderBottom: view === t.id ? '3px solid #FFC107' : '3px solid transparent',
                marginBottom: -1,
                fontFamily: 'inherit',
                letterSpacing: '0.02em'
              }}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

function FitasMini() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {['#D4537E', '#1D9E75', '#FFC107', '#378ADD'].map((c, i) => (
        <div key={i} style={{
          width: 28, height: 6, background: c, borderRadius: 3
        }} />
      ))}
    </div>
  );
}

function Calendario({ posts, statusPosts, onSelectPost, getProgresso }) {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{
          fontSize: 22, fontWeight: 700, margin: '0 0 6px',
          fontFamily: 'Georgia, "Times New Roman", serif',
          letterSpacing: '-0.01em'
        }}>
          Calendário de maio
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: '#5F5E5A' }}>
          Todos os posts organizados por data. Clique em qualquer um para ver os detalhes.
        </p>
      </div>

      <Legenda />

      <div style={{ display: 'grid', gap: 12, marginTop: 24 }}>
        {posts.map(p => {
          const c = cores[p.blocoCor];
          const total = p.checklist?.length || 0;
          const prog = getProgresso(p.id, total);
          const status = statusPosts[p.id];
          const isPassado = p.date < HOJE;
          const isHoje = p.date === HOJE;

          return (
            <button
              key={p.id}
              onClick={() => onSelectPost(p)}
              style={{
                background: '#fff',
                border: `1px solid ${isHoje ? c.border : 'rgba(0,0,0,0.08)'}`,
                borderLeft: `6px solid ${c.border}`,
                borderRadius: 8,
                padding: '16px 20px',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
                color: 'inherit',
                transition: 'transform 0.15s, box-shadow 0.15s',
                opacity: isPassado && status !== 'publicado' ? 0.55 : 1,
                position: 'relative',
                boxShadow: isHoje ? `0 4px 12px ${c.bg}` : '0 1px 2px rgba(0,0,0,0.04)'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <div style={{
                  minWidth: 80,
                  background: c.bg,
                  border: `1px solid ${c.border}`,
                  borderRadius: 6,
                  padding: '8px 6px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: 11, color: c.text, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                    {p.weekday}
                  </div>
                  <div style={{ fontSize: 22, color: c.text, fontWeight: 700, lineHeight: 1, margin: '2px 0' }}>
                    {p.date.split('-')[2]}
                  </div>
                  <div style={{ fontSize: 10, color: c.text, opacity: 0.75 }}>maio</div>
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                    {p.isPico && (
                      <span style={{
                        fontSize: 10, background: '#D4537E', color: '#fff',
                        padding: '2px 8px', borderRadius: 4, fontWeight: 600,
                        letterSpacing: '0.05em', textTransform: 'uppercase'
                      }}>
                        Pico
                      </span>
                    )}
                    {isHoje && (
                      <span style={{
                        fontSize: 10, background: '#FFC107', color: '#1a3d3a',
                        padding: '2px 8px', borderRadius: 4, fontWeight: 600,
                        letterSpacing: '0.05em', textTransform: 'uppercase'
                      }}>
                        Hoje
                      </span>
                    )}
                    {status === 'publicado' && (
                      <span style={{
                        fontSize: 10, background: '#1D9E75', color: '#fff',
                        padding: '2px 8px', borderRadius: 4, fontWeight: 600
                      }}>
                        ✓ Publicado
                      </span>
                    )}
                  </div>
                  <h3 style={{ margin: '4px 0 6px', fontSize: 17, fontWeight: 600, color: '#1a3d3a' }}>
                    {p.titulo}
                  </h3>
                  <div style={{ fontSize: 13, color: '#5F5E5A', marginBottom: 8 }}>
                    {p.formato}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12 }}>
                    <span style={{ color: c.text, fontWeight: 500 }}>{blocos.find(b => b.id === p.bloco)?.nome}</span>
                    {total > 0 && (
                      <>
                        <span style={{ color: '#B4B2A9' }}>·</span>
                        <span style={{ color: '#5F5E5A' }}>
                          {prog.feitos}/{prog.total} no checklist
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div style={{ alignSelf: 'center', color: '#B4B2A9', fontSize: 18 }}>›</div>
              </div>

              {total > 0 && (
                <div style={{
                  marginTop: 12, height: 3, background: 'rgba(0,0,0,0.05)', borderRadius: 2, overflow: 'hidden'
                }}>
                  <div style={{ height: '100%', width: `${prog.pct}%`, background: c.border, transition: 'width 0.3s' }} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Legenda() {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid rgba(0,0,0,0.06)',
      borderRadius: 8,
      padding: '14px 18px'
    }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: '#5F5E5A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>
        Blocos do mês
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {blocos.map(b => {
          const c = cores[b.cor];
          return (
            <div key={b.id} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: c.bg, border: `1px solid ${c.border}`,
              padding: '4px 10px', borderRadius: 4, fontSize: 12, color: c.text
            }}>
              <div style={{ width: 8, height: 8, background: c.border, borderRadius: '50%' }} />
              {b.nome}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Hoje({ postsHoje, postsProximos, postsPassados, statusPosts, onSelectPost }) {
  const naoPublicados = postsPassados.filter(p => statusPosts[p.id] !== 'publicado');

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{
          fontSize: 22, fontWeight: 700, margin: '0 0 6px',
          fontFamily: 'Georgia, "Times New Roman", serif',
          letterSpacing: '-0.01em'
        }}>
          Hoje · 8 de maio
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: '#5F5E5A' }}>
          O que está em jogo agora.
        </p>
      </div>

      {postsHoje.length === 0 && naoPublicados.length === 0 && (
        <div style={{
          background: '#fff', border: '1px dashed rgba(0,0,0,0.15)', borderRadius: 8,
          padding: 24, textAlign: 'center', color: '#5F5E5A'
        }}>
          Sem post programado para hoje. Próximo post: {postsProximos[0]?.dateLabel}.
        </div>
      )}

      {postsHoje.length > 0 && (
        <Section titulo="Posts de hoje">
          {postsHoje.map(p => <CardPost key={p.id} post={p} onClick={() => onSelectPost(p)} statusPosts={statusPosts} />)}
        </Section>
      )}

      {naoPublicados.length > 0 && (
        <Section titulo="Posts pendentes (datas passadas)" alerta>
          {naoPublicados.map(p => <CardPost key={p.id} post={p} onClick={() => onSelectPost(p)} statusPosts={statusPosts} />)}
        </Section>
      )}

      <Section titulo="Próximos posts">
        {postsProximos.map(p => <CardPost key={p.id} post={p} onClick={() => onSelectPost(p)} statusPosts={statusPosts} />)}
      </Section>
    </div>
  );
}

function Section({ titulo, alerta, children }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h3 style={{
        fontSize: 13, fontWeight: 600, color: alerta ? '#993556' : '#5F5E5A',
        textTransform: 'uppercase', letterSpacing: '0.06em',
        margin: '0 0 12px', borderLeft: alerta ? '3px solid #D4537E' : '3px solid #1D9E75',
        paddingLeft: 10
      }}>
        {titulo}
      </h3>
      <div style={{ display: 'grid', gap: 10 }}>{children}</div>
    </div>
  );
}

function CardPost({ post, onClick, statusPosts }) {
  const c = cores[post.blocoCor];
  const status = statusPosts[post.id];
  return (
    <button onClick={onClick} style={{
      background: '#fff', border: `1px solid rgba(0,0,0,0.08)`,
      borderLeft: `6px solid ${c.border}`,
      borderRadius: 8, padding: '14px 18px', cursor: 'pointer',
      textAlign: 'left', fontFamily: 'inherit', color: 'inherit',
      display: 'flex', alignItems: 'center', gap: 14
    }}>
      <div style={{ minWidth: 60, fontSize: 12, color: c.text, fontWeight: 600 }}>
        {post.dateLabel.replace(' de maio', '/05')}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{post.titulo}</div>
        <div style={{ fontSize: 12, color: '#5F5E5A' }}>{post.formato}</div>
      </div>
      {post.isPico && <span style={{ fontSize: 10, background: '#D4537E', color: '#fff', padding: '2px 8px', borderRadius: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pico</span>}
      {status === 'publicado' && <span style={{ fontSize: 16, color: '#1D9E75' }}>✓</span>}
      <span style={{ color: '#B4B2A9' }}>›</span>
    </button>
  );
}

function PostDetalhe({ post, checks, toggleCheck, status, setStatus, voltar }) {
  const c = cores[post.blocoCor];
  const [copiado, setCopiado] = useState(null);

  const copiar = (texto, id) => {
    try {
      navigator.clipboard.writeText(texto);
      setCopiado(id);
      setTimeout(() => setCopiado(null), 1500);
    } catch (e) { /* clipboard não disponível */ }
  };

  return (
    <div>
      <button onClick={voltar} style={{
        background: 'transparent', border: 'none', color: '#5F5E5A',
        cursor: 'pointer', fontSize: 13, padding: '4px 0', marginBottom: 16, fontFamily: 'inherit'
      }}>
        ‹ Voltar ao calendário
      </button>

      <div style={{
        background: '#fff', border: `1px solid ${c.border}`,
        borderTop: `8px solid ${c.border}`,
        borderRadius: 8, padding: '24px 28px', marginBottom: 16
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap', marginBottom: 4 }}>
          <span style={{ fontSize: 13, color: c.text, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {post.weekday}, {post.dateLabel}
          </span>
          {post.isPico && (
            <span style={{ fontSize: 10, background: '#D4537E', color: '#fff', padding: '3px 10px', borderRadius: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pico do mês</span>
          )}
        </div>
        <h2 style={{
          fontSize: 26, margin: '6px 0 10px', fontWeight: 700,
          fontFamily: 'Georgia, "Times New Roman", serif',
          letterSpacing: '-0.01em'
        }}>
          {post.titulo}
        </h2>
        <div style={{ fontSize: 14, color: '#5F5E5A', marginBottom: 16 }}>
          {post.formato} · Destaque: {post.destaqueStory}
        </div>

        <div style={{
          background: c.bg, border: `1px solid ${c.border}`, borderRadius: 6,
          padding: '12px 16px', fontSize: 13, color: c.text, marginBottom: 12
        }}>
          <strong>Por que importa:</strong> {post.importancia}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
          {['planejamento', 'em-producao', 'pronto', 'publicado'].map(s => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              style={{
                padding: '6px 14px', fontSize: 12, borderRadius: 4,
                border: status === s ? `2px solid ${c.border}` : '1px solid rgba(0,0,0,0.15)',
                background: status === s ? c.bg : '#fff',
                color: status === s ? c.text : '#5F5E5A',
                fontWeight: status === s ? 600 : 400,
                cursor: 'pointer', fontFamily: 'inherit',
                textTransform: 'capitalize'
              }}
            >
              {s.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {post.checklist && post.checklist.length > 0 && (
        <SecaoChecklist post={post} checks={checks} toggleCheck={toggleCheck} cor={c} />
      )}

      <div style={{
        background: '#fff', border: '1px solid rgba(0,0,0,0.06)',
        borderRadius: 8, padding: '20px 24px', marginBottom: 16
      }}>
        <SecaoHeader>CTA principal</SecaoHeader>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>{post.cta}</p>
      </div>

      {post.secoes && post.secoes.map((sec, i) => (
        <SecaoConteudo key={i} secao={sec} cor={c} copiar={copiar} copiado={copiado} />
      ))}

      {post.nota && (
        <div style={{
          background: '#FAEEDA', border: '1px solid #EF9F27',
          borderRadius: 6, padding: '14px 18px', fontSize: 13, color: '#633806',
          marginBottom: 16
        }}>
          <strong>Nota operacional:</strong> {post.nota}
        </div>
      )}
    </div>
  );
}

function SecaoChecklist({ post, checks, toggleCheck, cor }) {
  return (
    <div style={{
      background: '#fff', border: `1px solid ${cor.border}`,
      borderRadius: 8, padding: '20px 24px', marginBottom: 16
    }}>
      <SecaoHeader>Checklist do dia</SecaoHeader>
      <div style={{ display: 'grid', gap: 8 }}>
        {post.checklist.map((item, i) => {
          const key = `${post.id}-${i}`;
          const marcado = checks[key];
          return (
            <label
              key={i}
              style={{
                display: 'flex', alignItems: 'flex-start', gap: 10,
                padding: '8px 10px', borderRadius: 4,
                background: marcado ? cor.bg : 'transparent',
                cursor: 'pointer', transition: 'background 0.15s'
              }}
            >
              <input
                type="checkbox"
                checked={!!marcado}
                onChange={() => toggleCheck(post.id, i)}
                style={{ marginTop: 3, accentColor: cor.border, width: 16, height: 16, cursor: 'pointer' }}
              />
              <span style={{
                fontSize: 14, lineHeight: 1.5,
                textDecoration: marcado ? 'line-through' : 'none',
                color: marcado ? '#5F5E5A' : '#1a3d3a'
              }}>
                {item}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

function SecaoHeader({ children }) {
  return (
    <h4 style={{
      fontSize: 12, fontWeight: 600, color: '#5F5E5A',
      textTransform: 'uppercase', letterSpacing: '0.06em',
      margin: '0 0 12px'
    }}>
      {children}
    </h4>
  );
}

function SecaoConteudo({ secao, cor, copiar, copiado }) {
  return (
    <div style={{
      background: '#fff', border: '1px solid rgba(0,0,0,0.06)',
      borderRadius: 8, padding: '20px 24px', marginBottom: 16
    }}>
      <SecaoHeader>{secao.label}</SecaoHeader>

      {secao.tipo === 'stories' && secao.items && (
        <div style={{ display: 'grid', gap: 14 }}>
          {secao.items.map((item, i) => (
            <ItemCriativo key={i} item={item} cor={cor} copiar={copiar} copiado={copiado} idBase={`${secao.label}-${i}`} />
          ))}
        </div>
      )}

      {secao.tipo === 'stories' && secao.copy && !secao.items && (
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: '#5F5E5A' }}>{secao.copy}</p>
      )}

      {secao.tipo === 'carrossel' && secao.items && (
        <div style={{ display: 'grid', gap: 14 }}>
          {secao.items.map((item, i) => (
            <ItemCarrossel key={i} item={item} cor={cor} copiar={copiar} copiado={copiado} idBase={`${secao.label}-${i}`} />
          ))}
        </div>
      )}

      {secao.tipo === 'feed' && (
        <ItemSimples item={secao} cor={cor} copiar={copiar} copiado={copiado} idBase={secao.label} />
      )}

      {secao.tipo === 'card' && (
        <div>
          <ItemSimples item={secao} cor={cor} copiar={copiar} copiado={copiado} idBase={secao.label} />
          {secao.legendaSugerida && (
            <div style={{
              marginTop: 14, background: cor.bg, border: `1px solid ${cor.border}`,
              borderRadius: 6, padding: '12px 14px'
            }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: cor.text, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                Legenda sugerida (para enviar na DM)
              </div>
              <pre style={{
                margin: 0, fontFamily: 'inherit', fontSize: 13, lineHeight: 1.6,
                whiteSpace: 'pre-wrap', color: cor.text
              }}>{secao.legendaSugerida}</pre>
              <button
                onClick={() => copiar(secao.legendaSugerida, `${secao.label}-leg`)}
                style={{
                  marginTop: 10, fontSize: 11, padding: '4px 10px',
                  background: cor.border, color: '#fff', border: 'none',
                  borderRadius: 3, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600
                }}
              >
                {copiado === `${secao.label}-leg` ? '✓ Copiado' : 'Copiar legenda'}
              </button>
            </div>
          )}
        </div>
      )}

      {secao.tipo === 'opcao' && (
        <ItemSimples item={secao} cor={cor} copiar={copiar} copiado={copiado} idBase={secao.label} />
      )}

      {secao.tipo === 'legenda' && (
        <div>
          <pre style={{
            margin: 0, fontFamily: 'inherit', fontSize: 14, lineHeight: 1.65,
            whiteSpace: 'pre-wrap', color: '#1a3d3a',
            background: '#FAF6EE', padding: '14px 16px', borderRadius: 6,
            border: '1px solid rgba(0,0,0,0.06)'
          }}>{secao.copy}</pre>
          <button
            onClick={() => copiar(secao.copy, `${secao.label}-leg`)}
            style={{
              marginTop: 10, fontSize: 12, padding: '6px 14px',
              background: cor.border, color: '#fff', border: 'none',
              borderRadius: 4, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600
            }}
          >
            {copiado === `${secao.label}-leg` ? '✓ Copiado' : 'Copiar legenda'}
          </button>
        </div>
      )}

      {secao.tipo === 'planoB' && (
        <div style={{
          background: '#FAEEDA', border: '1px solid #EF9F27',
          borderRadius: 6, padding: '12px 14px', fontSize: 13, color: '#633806', lineHeight: 1.6
        }}>
          {secao.copy}
        </div>
      )}
    </div>
  );
}

function ItemCriativo({ item, cor, copiar, copiado, idBase }) {
  return (
    <div style={{
      borderLeft: `3px solid ${cor.border}`,
      paddingLeft: 14
    }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: cor.text, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        Story {item.ordem} — {item.gancho}
      </div>
      {item.copy && (
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: '#5F5E5A', marginBottom: 4, fontWeight: 600 }}>Copy:</div>
          <pre style={{
            margin: 0, fontFamily: 'inherit', fontSize: 13.5, lineHeight: 1.55,
            whiteSpace: 'pre-wrap', background: '#FAF6EE', padding: '10px 12px',
            borderRadius: 4, border: '1px solid rgba(0,0,0,0.05)'
          }}>{item.copy}</pre>
          <button
            onClick={() => copiar(item.copy, idBase)}
            style={{
              marginTop: 6, fontSize: 11, padding: '3px 10px',
              background: 'transparent', color: cor.text, border: `1px solid ${cor.border}`,
              borderRadius: 3, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 500
            }}
          >
            {copiado === idBase ? '✓ Copiado' : 'Copiar copy'}
          </button>
        </div>
      )}
      {item.descricao && (
        <p style={{ margin: '0 0 8px', fontSize: 13, color: '#5F5E5A', fontStyle: 'italic' }}>
          {item.descricao}
        </p>
      )}
      {item.visual && (
        <div style={{ marginBottom: 6 }}>
          <div style={{ fontSize: 11, color: '#5F5E5A', marginBottom: 4, fontWeight: 600 }}>Brief visual:</div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: '#1a3d3a' }}>{item.visual}</p>
        </div>
      )}
      {item.ctaSticker && (
        <div style={{ fontSize: 12, color: cor.text, fontWeight: 500, marginTop: 4 }}>
          → CTA: {item.ctaSticker}
        </div>
      )}
    </div>
  );
}

function ItemCarrossel({ item, cor, copiar, copiado, idBase }) {
  return (
    <div style={{
      background: '#FAF6EE', border: `1px solid rgba(0,0,0,0.06)`,
      borderRadius: 6, padding: '14px 16px'
    }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: cor.text, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        Slide {item.slide}
      </div>
      {item.copy && (
        <>
          <div style={{ fontSize: 11, color: '#5F5E5A', marginBottom: 4, fontWeight: 600 }}>Copy:</div>
          <pre style={{
            margin: '0 0 10px', fontFamily: 'inherit', fontSize: 13.5, lineHeight: 1.55,
            whiteSpace: 'pre-wrap', background: '#fff', padding: '10px 12px',
            borderRadius: 4, border: '1px solid rgba(0,0,0,0.05)'
          }}>{item.copy}</pre>
          <button
            onClick={() => copiar(item.copy, idBase)}
            style={{
              fontSize: 11, padding: '3px 10px',
              background: 'transparent', color: cor.text, border: `1px solid ${cor.border}`,
              borderRadius: 3, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 500,
              marginBottom: 10
            }}
          >
            {copiado === idBase ? '✓ Copiado' : 'Copiar copy'}
          </button>
        </>
      )}
      {item.visual && (
        <div style={{ marginBottom: 6 }}>
          <div style={{ fontSize: 11, color: '#5F5E5A', marginBottom: 4, fontWeight: 600 }}>Brief visual:</div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: '#1a3d3a' }}>{item.visual}</p>
        </div>
      )}
      {item.dados && (
        <div style={{ marginTop: 8, padding: '8px 12px', background: '#fff', borderRadius: 4, border: '1px solid rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: 11, color: '#5F5E5A', marginBottom: 4, fontWeight: 600 }}>Dados para a tabela:</div>
          <p style={{ margin: 0, fontSize: 12, lineHeight: 1.6, color: '#1a3d3a', fontFamily: 'monospace' }}>{item.dados}</p>
        </div>
      )}
      {item.nota && (
        <div style={{ marginTop: 8, padding: '8px 12px', background: '#FAEEDA', border: '1px solid #EF9F27', borderRadius: 4, fontSize: 12, color: '#633806' }}>
          <strong>Atenção:</strong> {item.nota}
        </div>
      )}
    </div>
  );
}

function ItemSimples({ item, cor, copiar, copiado, idBase }) {
  return (
    <div>
      {item.copy && (
        <>
          <div style={{ fontSize: 11, color: '#5F5E5A', marginBottom: 4, fontWeight: 600 }}>Copy:</div>
          <pre style={{
            margin: '0 0 10px', fontFamily: 'inherit', fontSize: 14, lineHeight: 1.6,
            whiteSpace: 'pre-wrap', background: '#FAF6EE', padding: '12px 14px',
            borderRadius: 4, border: '1px solid rgba(0,0,0,0.05)'
          }}>{item.copy}</pre>
          <button
            onClick={() => copiar(item.copy, idBase)}
            style={{
              fontSize: 12, padding: '5px 12px',
              background: cor.border, color: '#fff', border: 'none',
              borderRadius: 4, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
              marginBottom: 12
            }}
          >
            {copiado === idBase ? '✓ Copiado' : 'Copiar copy'}
          </button>
        </>
      )}
      {item.visual && (
        <div>
          <div style={{ fontSize: 11, color: '#5F5E5A', marginBottom: 4, fontWeight: 600 }}>Brief visual:</div>
          <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: '#1a3d3a' }}>{item.visual}</p>
        </div>
      )}
      {item.nota && (
        <div style={{ marginTop: 10, padding: '10px 12px', background: '#FAEEDA', border: '1px solid #EF9F27', borderRadius: 4, fontSize: 12, color: '#633806' }}>
          <strong>Atenção:</strong> {item.nota}
        </div>
      )}
    </div>
  );
}

function Sobre() {
  return (
    <div style={{ maxWidth: 720 }}>
      <h2 style={{
        fontSize: 22, fontWeight: 700, margin: '0 0 16px',
        fontFamily: 'Georgia, "Times New Roman", serif'
      }}>
        Sobre o painel
      </h2>
      <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 8, padding: '20px 24px', marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 8px' }}>Como usar</h3>
        <p style={{ fontSize: 14, lineHeight: 1.65, color: '#444', margin: '0 0 10px' }}>
          O painel guarda 17 posts planejados para maio de 2026 da rede social do XV CONINTER. Cada post tem copy completa, brief visual, CTA, legenda e checklist de execução.
        </p>
        <p style={{ fontSize: 14, lineHeight: 1.65, color: '#444', margin: '0 0 10px' }}>
          Marque itens do checklist conforme avança. O progresso é salvo automaticamente no seu navegador (uso pessoal).
        </p>
        <p style={{ fontSize: 14, lineHeight: 1.65, color: '#444', margin: 0 }}>
          Use os botões de status (planejamento, em produção, pronto, publicado) para acompanhar onde cada peça está.
        </p>
      </div>

      <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 8, padding: '20px 24px', marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 8px' }}>Estrutura do mês</h3>
        <ul style={{ fontSize: 14, lineHeight: 1.7, color: '#444', margin: 0, paddingLeft: 20 }}>
          <li>17 posts no total</li>
          <li>2 picos de feed: 11/05 (anúncio dos GTs) e 18/05 (abertura das submissões)</li>
          <li>6 blocos temáticos com cores distintas</li>
          <li>Identidade visual: fitas coloridas, fundo creme, verde-petróleo, Pelourinho</li>
        </ul>
      </div>

      <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 8, padding: '20px 24px' }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 8px' }}>Atenção</h3>
        <p style={{ fontSize: 14, lineHeight: 1.65, color: '#444', margin: '0 0 10px' }}>
          Vários posts contêm placeholders entre colchetes (ex: <code style={{ background: '#FAF6EE', padding: '2px 6px', borderRadius: 3 }}>[X]</code>, <code style={{ background: '#FAF6EE', padding: '2px 6px', borderRadius: 3 }}>[data limite]</code>). Esses dados precisam ser confirmados no edital ou com a comissão antes da publicação.
        </p>
        <p style={{ fontSize: 14, lineHeight: 1.65, color: '#444', margin: 0 }}>
          O calendário foi construído sobre o cronograma original aprovado, com itens reposicionados para datas que conflitavam com os marcos reais do evento (GTs em 11/05 e submissões em 18/05).
        </p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{
      background: '#1a3d3a', color: 'rgba(250,246,238,0.6)',
      padding: '24px 20px', textAlign: 'center', fontSize: 12,
      borderTop: '4px solid #FFC107'
    }}>
      <div style={{ marginBottom: 6 }}>{eventoInfo.nome} · {eventoInfo.tema}</div>
      <div>{eventoInfo.data} · {eventoInfo.local}</div>
    </footer>
  );
}
