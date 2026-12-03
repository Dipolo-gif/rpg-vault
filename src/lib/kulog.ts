/**
 * Terras de Kulog: o que a ficha precisa para seguir o Livro do Jogador e a
 * Expansão. Gerado a partir do PDF do livro; os textos são do próprio livro.
 *
 * Regras que a ficha aplica para Kulog:
 *  - modificador: +1 a cada 2 pontos acima de 10 (igual ao D&D);
 *  - perícia treinada soma metade do nível, arredondado para baixo;
 *  - Defesa = 10 + mod. de Constituição + armadura;
 *  - Vida = (20 + mod. CON x 2) x nível (nível 1 conta como 1,5);
 *  - Mana = mod. do atributo-chave da classe x 5.
 */
import type { ClasseCatalogo } from "@/lib/classes";
import type { SkillDef } from "@/lib/systems";
import type { TalentoCatalogo } from "@/lib/talents";

/** Item do guia com um selo próprio, como "raça" ou "tribo". */
export type ItemGuia = TalentoCatalogo & { selo?: string };

/** Livro do Jogador (cap. 6) mais as perícias da Expansão (cap. 9.1). */
export const PERICIAS_KULOG: SkillDef[] = [
  {
    "key": "atletismo",
    "label": "Atletismo",
    "attribute": "for"
  },
  {
    "key": "acrobacias",
    "label": "Acrobacias",
    "attribute": "des"
  },
  {
    "key": "reflexos",
    "label": "Reflexos",
    "attribute": "des"
  },
  {
    "key": "furtividade",
    "label": "Furtividade",
    "attribute": "des"
  },
  {
    "key": "pontaria",
    "label": "Pontaria",
    "attribute": "des"
  },
  {
    "key": "magia",
    "label": "Magia",
    "attribute": "int"
  },
  {
    "key": "investigacao",
    "label": "Investigação",
    "attribute": "int"
  },
  {
    "key": "historia",
    "label": "História",
    "attribute": "int"
  },
  {
    "key": "engenharia_arcana",
    "label": "Engenharia Arcana",
    "attribute": "int"
  },
  {
    "key": "percepcao",
    "label": "Percepção",
    "attribute": "sab"
  },
  {
    "key": "sobrevivencia",
    "label": "Sobrevivência",
    "attribute": "sab"
  },
  {
    "key": "sintonia_natural",
    "label": "Sintonia Natural",
    "attribute": "sab"
  },
  {
    "key": "atuacao",
    "label": "Atuação",
    "attribute": "car"
  },
  {
    "key": "enganacao",
    "label": "Enganação",
    "attribute": "car"
  },
  {
    "key": "intimidacao",
    "label": "Intimidação",
    "attribute": "car"
  },
  {
    "key": "persuasao",
    "label": "Persuasão",
    "attribute": "car"
  },
  {
    "key": "etiqueta_tribal",
    "label": "Etiqueta Tribal",
    "attribute": "car"
  },
  {
    "key": "resistencia",
    "label": "Resistência",
    "attribute": "con"
  },
  {
    "key": "armas",
    "label": "Armas",
    "attribute": "for"
  },
  {
    "key": "controle_corporal",
    "label": "Controle Corporal",
    "attribute": "des"
  },
  {
    "key": "montaria",
    "label": "Montaria",
    "attribute": "des"
  },
  {
    "key": "natacao",
    "label": "Natação",
    "attribute": "for"
  },
  {
    "key": "prestidigitacao",
    "label": "Prestidigitação",
    "attribute": "des"
  },
  {
    "key": "disfarce",
    "label": "Disfarce",
    "attribute": "car"
  },
  {
    "key": "infiltracao",
    "label": "Infiltração",
    "attribute": "des"
  },
  {
    "key": "arrombamento",
    "label": "Arrombamento",
    "attribute": "des"
  },
  {
    "key": "armadilhas",
    "label": "Armadilhas",
    "attribute": "int"
  },
  {
    "key": "conducao",
    "label": "Condução",
    "attribute": "des"
  },
  {
    "key": "conhecimento_titanico",
    "label": "Conhecimento Titânico",
    "attribute": "int"
  },
  {
    "key": "alquimia",
    "label": "Alquimia",
    "attribute": "int"
  },
  {
    "key": "mecanica",
    "label": "Mecânica",
    "attribute": "int"
  },
  {
    "key": "cultura_estrangeira",
    "label": "Cultura Estrangeira",
    "attribute": "int"
  },
  {
    "key": "religiao",
    "label": "Religião",
    "attribute": "int"
  },
  {
    "key": "medicina",
    "label": "Medicina",
    "attribute": "int"
  },
  {
    "key": "criptografia",
    "label": "Criptografia",
    "attribute": "int"
  },
  {
    "key": "navegacao",
    "label": "Navegação",
    "attribute": "sab"
  },
  {
    "key": "percepcao_espiritual",
    "label": "Percepção Espiritual",
    "attribute": "sab"
  },
  {
    "key": "rastreamento",
    "label": "Rastreamento",
    "attribute": "sab"
  },
  {
    "key": "sobrevivencia_extrema",
    "label": "Sobrevivência Extrema",
    "attribute": "sab"
  },
  {
    "key": "controle_de_chi",
    "label": "Controle de Chi",
    "attribute": "sab"
  },
  {
    "key": "materializacao",
    "label": "Materialização",
    "attribute": "int"
  },
  {
    "key": "canalizacao_divina",
    "label": "Canalização Divina",
    "attribute": "sab"
  },
  {
    "key": "sintonia_de_artefato",
    "label": "Sintonia de Artefato",
    "attribute": "sab"
  },
  {
    "key": "comercio",
    "label": "Comércio",
    "attribute": "car"
  },
  {
    "key": "lideranca",
    "label": "Liderança",
    "attribute": "car"
  },
  {
    "key": "diplomacia",
    "label": "Diplomacia",
    "attribute": "car"
  },
  {
    "key": "intuicao",
    "label": "Intuição",
    "attribute": "sab"
  },
  {
    "key": "etiqueta",
    "label": "Etiqueta",
    "attribute": "car"
  }
];

/** Talentos do Livro do Jogador (cap. 7) e da Expansão (cap. 9.2). */
export const TALENTOS_KULOG: ItemGuia[] = [
  {
    "selo": "livro",
    "key": "kulog_atleta_nascido",
    "nome": "Atleta Nascido",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Aumenta Força ou Destreza em +2 (máx. 20).",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: Força ou Destreza (+2)"
    ]
  },
  {
    "selo": "livro",
    "key": "kulog_resistencia_titanica",
    "nome": "Resistência Titânica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Aumenta Constituição em +2 (máx. 20).",
    "effects": {
      "atributos": {
        "con": 2
      }
    },
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_corpo_endurecido",
    "nome": "Corpo Endurecido",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de resistência física.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_reflexos_afiados",
    "nome": "Reflexos Afiados",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de esquiva.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_erudito",
    "nome": "Erudito",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Aumenta Inteligência em +2 (máx. 20).",
    "effects": {
      "atributos": {
        "int": 2
      }
    },
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_memoria_antiga",
    "nome": "Memória Antiga",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem em testes de História",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_aprendiz_arcano",
    "nome": "Aprendiz Arcano",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Aprende uma magia básica adicional, independentemente de classe.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_mente_analitica",
    "nome": "Mente Analítica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Investigação.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_presenca_marcante",
    "nome": "Presença Marcante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Aumenta Carisma em +2 (máx. 20).",
    "effects": {
      "atributos": {
        "car": 2
      }
    },
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_orador_experiente",
    "nome": "Orador Experiente",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Persuasão.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_rosto_fechado",
    "nome": "Rosto Fechado",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Intimidação.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_mentiroso_convincente",
    "nome": "Mentiroso Convincente",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Enganação.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_alquimista",
    "nome": "Alquimista",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Pode criar poções simples com acesso a ingredientes.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_armadilheiro",
    "nome": "Armadilheiro",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem em testes para detectar ou desarmar armadilhas.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_cartografo",
    "nome": "Cartógrafo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Nunca se perde em ambientes mapeáveis e recebe +2 em testes de Sobrevivência para navegação.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_engenheiro_arcano",
    "nome": "Engenheiro Arcano",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Engenharia Arcana e compreende artefatos mágicos simples.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_duelista",
    "nome": "Duelista",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de ataque corpo a corpo quando enfrenta apenas um inimigo.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_atirador_preciso",
    "nome": "Atirador Preciso",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Pontaria.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_defensor",
    "nome": "Defensor",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Aliados adjacentes recebem +1 em defesa enquanto você estiver consciente.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_sintonia_titanica",
    "nome": "Sintonia Titânica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem em testes envolvendo titânicos.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_curandeiro",
    "nome": "Curandeiro",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Curas realizadas por você restauram +1d4 adicional.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_domador",
    "nome": "Domador",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem em testes para lidar com animais e criaturas naturais.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "livro",
    "key": "kulog_escoteiro",
    "nome": "Escoteiro",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe uma perícia adicional à escolha e +2 em Sobrevivência.",
    "effects": {},
    "avisos": [
      "Perícia adicional à escolha"
    ]
  },
  {
    "selo": "livro",
    "key": "kulog_lider_nato",
    "nome": "Líder Nato",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Uma vez por cena, pode conceder +2 no próximo teste de um aliado.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_discipulo_do_chi",
    "nome": "Discípulo do Chi",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +10 pontos de Chi.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_sentido_espiritual",
    "nome": "Sentido Espiritual",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe Percepção Espiritual.",
    "effects": {
      "pericias": {
        "percepcao_espiritual": "proficiente"
      }
    },
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_corpo_disciplinado",
    "nome": "Corpo Disciplinado",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de resistência física enquanto utilizando Chi.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_materializador",
    "nome": "Materializador",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em ataques de Materialização.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_forjador_de_mana",
    "nome": "Forjador de Mana",
    "fonte": "campanha",
    "requisito": null,
    "texto": "pode criar armas, armaduras ou escudos através da Materialização como ação bônus.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_cacador_de_reliquias",
    "nome": "Caçador de Relíquias",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Artefato.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_devoto",
    "nome": "Devoto",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de ataques com bençãos",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_sobrevivente_das_areias",
    "nome": "Sobrevivente das Areias",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem em testes de Sobrevivência realizados em desertos.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_filho_das_montanhas",
    "nome": "Filho das Montanhas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem em testes realizados para escalar, atravessar ou sobreviver em regiões montanhosas.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_viajante_experiente",
    "nome": "Viajante Experiente",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Navegação.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_diplomata",
    "nome": "Diplomata",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de negociação.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_comerciante_nato",
    "nome": "Comerciante Nato",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagens em testes de Comércio.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_lider_natural",
    "nome": "Líder Natural",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Uma vez por cena, pode conceder vantagem no próximo teste realizado por um aliado que possa ouvi-lo.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_conhecimento_estrangeiro",
    "nome": "Conhecimento Estrangeiro",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escolha uma região do mundo. Recebe vantagem em testes de Cultura Estrangeira relacionados a essa região.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_mestre_das_armas",
    "nome": "Mestre das Armas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escolha uma categoria de armas. Recebe +2 nos testes realizados com ela.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_treinamento_espiritual",
    "nome": "Treinamento Espiritual",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes contra efeitos que afetem diretamente a mente ou o espírito.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_vontade_inquebravel",
    "nome": "Vontade Inquebrável",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem em testes contra medo e intimidação.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_adaptabilidade",
    "nome": "Adaptabilidade",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes realizados para aprender ou utilizar uma técnica desconhecida pela primeira vez.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_memoria_perfeita",
    "nome": "Memória Perfeita",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem em testes para recordar informações, símbolos, mapas, rostos ou acontecimentos já observados.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_olhar_do_explorador",
    "nome": "Olhar do Explorador",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Percepção realizados durante exploração.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_artesao_habilidoso",
    "nome": "Artesão Habilidoso",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe +2 em testes de Mecânica ou Artesanato.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_medico_de_campo",
    "nome": "Médico de Campo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Curas realizadas por você restauram +1d4 por nivel de Vida adicional.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_resistencia_elemental",
    "nome": "Resistência Elemental",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escolha um elemento. Recebe +2 em defesa para golpes relacionados a ele.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_sintonia_com_artefatos",
    "nome": "Sintonia com Artefatos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem no primeiro teste realizado para estabelecer contato com um Artefato Titânico desconhecido.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_devoto_exp",
    "nome": "Devoto (expansão)",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Recebe vantagem em testes para compreender símbolos, rituais e manifestações relacionados à entidade à qual serve.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_aprendizado_rapido",
    "nome": "Aprendizado Rápido",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Quando aprende uma nova habilidade, reduz em 1 o custo de XP necessário para adquiri-la, respeitando o valor mínimo determinado pelo sistema.",
    "effects": {},
    "avisos": []
  },
  {
    "selo": "expansão",
    "key": "kulog_especialista",
    "nome": "Especialista",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escolha uma perícia na qual já seja treinado. Recebe vantagem nos testes realizados com ela.",
    "effects": {},
    "avisos": []
  }
];

/** Raças (Expansão, cap. 4) e Tribos (Livro do Jogador, cap. 11). */
export const ORIGENS_KULOG: ItemGuia[] = [
  {
    "key": "kulog_raca_alados",
    "nome": "Raça: Alados",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Humanoides de aparência elegante e marcados por um par de asas funcionais que nasce de suas costas, os Alados são conhecidos por sua forte ligação com os conceitos de liberdade, honra e autossuperação. Suas asas variam em tamanho, formato e coloração entre indivíduos, sendo consideradas muito mais do que uma característica física: para os Alados, representam identidade, responsabilidade e independência. Desde cedo, seus jovens são incentivados a dominar o voo e compreender seus próprios limites.  Fortalecimento Racial: Herança dos Céus  • Possui asas funcionais e pode voar.  • +2 em Destreza.  • Vantagem em testes relacionados ao equilíbrio, movimentação aérea ou controle durante o voo.",
    "effects": {
      "atributos": {
        "des": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_anoes",
    "nome": "Raça: Anões",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Robustos e resistentes, os Anões são conhecidos por sua habilidade artesanal, força física e profundo respeito pelas tradições. Sua cultura valoriza a família, os ancestrais e a palavra dada, considerando a honra pessoal um dos pilares de sua existência. São reconhecidos por seus conhecimentos em mineração, metalurgia e engenharia, sendo capazes de transformar matérias-primas em ferramentas, armas e estruturas de grande qualidade.  Fortalecimento Racial: Sangue das Montanhas  • +2 em Constituição.  • Vantagem em testes relacionados à resistência física.  • Reduz qualquer dano causado por efeitos ambientais.",
    "effects": {
      "atributos": {
        "con": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_automatos",
    "nome": "Raça: Autômatos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres artificiais dotados de consciência própria, os Autômatos possuem corpos mecânicos que podem assumir inúmeras formas. Muitos deles surgiram através de um antigo ritual capaz de transferir a mente e a alma de um indivíduo para um corpo mecânico, preservando suas memórias, personalidade e conhecimentos. Como não envelhecem naturalmente, alguns Autômatos carregam décadas ou até séculos de experiências, tornando-se verdadeiros registros vivos de diferentes períodos da história.  Fortalecimento Racial: Corpo Mecânico  • Não envelhece naturalmente.  • Não precisa realizar necessidades fisiológicas comuns.  • +2 em Constituição ou Inteligência.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Constituição ou Inteligência"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_centauros",
    "nome": "Raça: Centauros",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Criaturas cuja parte superior possui forma humanoide enquanto a inferior apresenta características equinas, os Centauros combinam força, velocidade e mobilidade. Seu corpo permite que percorram grandes distâncias rapidamente e utilizem seu próprio movimento como parte de seus ataques.  Fortalecimento Racial: Corpo Equino  • +2 em Força ou Destreza.  • Deslocamento aumentado.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Força ou Destreza"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_djinn",
    "nome": "Raça: Djinn",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Entidades conscientes formadas pela concentração extrema de energia elemental, os Djinn possuem corpos capazes de alternar entre matéria e energia. Diferentemente dos espíritos, cuja existência está ligada a manifestações elementais naturais, os Djinn possuem consciência e individualidade altamente desenvolvidas, podendo aprender, evoluir e dominar diferentes formas de poder.  Fortalecimento Racial: Corpo Elemental  • +2 em Inteligência ou Carisma.  • Escolha um elemento para representar sua essência.  • Pode assumir parcialmente uma forma energética relacionada ao elemento escolhido, recebendo resistência ao seu dano.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Inteligência ou Carisma"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_demi_humano_kelpir",
    "nome": "Raça: Demi-Humano: Kelpir",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os Kelpir são Meio-Humanos de grande porte, associados a animais robustos e de elevada força física. Sua constituição resistente e presença marcante fazem deles indivíduos naturalmente preparados para suportar esforços físicos intensos.  Fortalecimento Racial: Constituição Robusta  • +2 em Força ou Constituição.  • Vantagem em testes para empurrar, carregar ou quebrar objetos.  • Aumenta sua capacidade de carga.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Força ou Constituição"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_demi_humano_lagur",
    "nome": "Raça: Demi-Humano: Lagur",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os Lagur possuem características de animais voadores, apresentando corpos leves, grande agilidade e percepção espacial desenvolvida. Sua natureza está fortemente associada ao movimento e à liberdade, sendo comum que possuam habilidades relacionadas à mobilidade.  Fortalecimento Racial: Instinto Aéreo  • +2 em Destreza.  • Vantagem em testes de Percepção relacionados ao espaço ao seu redor.  • Pode reduzir o dano causado por quedas.",
    "effects": {
      "atributos": {
        "des": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_demi_humano_mikelin",
    "nome": "Raça: Demi-Humano: Mikelin",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os Mikelin representam a linhagem mais equilibrada entre os Meio-Humanos, possuindo características de animais de porte semelhante ao humano. Sua estrutura permite grande diversidade física e comportamental, tornando-os especialmente adaptáveis a diferentes sociedades.  Fortalecimento Racial:Adaptabilidade  • +2 em qualquer atributo, à escolha.  • Escolha 1 perícia adicional.  • Vantagem em testes para se adaptar a situações sociais ou ambientais desconhecidas.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em qualquer atributo, à escolha",
      "Escolha 1 perícia adicional"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_demi_humano_piklep",
    "nome": "Raça: Demi-Humano: Piklep",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Pequenos e ágeis, os Piklep possuem características de animais como roedores, lebres e outras criaturas de pequeno porte. São conhecidos por sua velocidade, astúcia e capacidade de se deslocar por espaços onde indivíduos maiores teriam dificuldade.  Fortalecimento Racial: Pequeno e Veloz  • +2 em Destreza.  • Vantagem em testes de Furtividade.  • Pode atravessar espaços estreitos.",
    "effects": {
      "atributos": {
        "des": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_demi_humano_tritoes",
    "nome": "Raça: Demi-Humano: Tritões",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Completamente adaptados ao ambiente aquático, os Tritões possuem características de criaturas marinhas e corpos preparados para sobreviver nas profundezas. Sua fisiologia permite suportar a pressão das águas profundas e sua cultura está profundamente ligada aos oceanos e às civilizações submersas.  Fortalecimento Racial: Filhos do Oceano  • +2 em Constituição ou Destreza.  • Respiraram debaixo d'água.  • Possui deslocamento aquático igual ao seu deslocamento terrestre.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Constituição ou Destreza"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_dragonoides",
    "nome": "Raça: Dragonoides",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Descendentes de uma antiga linhagem ligada aos dragões, os Dragonoides carregam em seus corpos características dracônicas que podem incluir escamas, chifres, garras, caudas e outras alterações físicas. A aparência varia consideravelmente entre indivíduos, assim como a intensidade de suas características. Para muitos Dragonoides, sua linhagem representa um legado que deve ser preservado, fazendo com que histórias familiares, força de caráter e honra tenham grande importância.  Fortalecimento Racial: Herança Dracônica  • +2 em Força ou Constituição.  • Possui resistência natural a um tipo de dano elemental, escolhido de acordo com sua linhagem.  • Pode manifestar uma característica física dracônica adicional, como garras, chifres ou cauda.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Força ou Constituição"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_elfos",
    "nome": "Raça: Elfos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Uma das raças mais antigas do mundo, os Elfos são conhecidos por sua longevidade, sentidos aguçados e profunda conexão com a natureza e as forças mágicas. Sua aparência costuma apresentar traços delicados, orelhas alongadas e grande variedade física entre diferentes linhagens. Ao longo das gerações, diferentes grupos élficos desenvolveram maneiras próprias de compreender o mundo, dando origem a diversas subraças e tradições.  Fortalecimento Racial: Sangue Ancestral  • +2 em Sabedoria.  • Escolha 1 perícia adicional entre Sobrevivência, Percepção ou Furtividade.  • Possui sentidos naturalmente aguçados.",
    "effects": {
      "atributos": {
        "sab": 2
      }
    },
    "avisos": [
      "Escolha 1 perícia adicional entre Sobrevivência, Percepção ou Furtividade"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_elfos_da_floresta",
    "nome": "Raça: Elfos da Floresta",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habitantes das florestas ancestrais, os Elfos da Floresta possuem uma forte ligação com plantas, animais e magia natural. Muitos dedicam suas vidas à proteção dos ecossistemas e ao domínio de técnicas que permitem atravessar ambientes naturais sem serem percebidos.  Fortalecimento Racial: Sangue Verde  • +2 em Sabedoria.  • Escolha 1 perícia adicional entre Sobrevivência, Percepção ou Furtividade.  • Vantagem em testes para interagir ou se orientar em ambientes naturais.",
    "effects": {
      "atributos": {
        "sab": 2
      }
    },
    "avisos": [
      "Escolha 1 perícia adicional entre Sobrevivência, Percepção ou Furtividade"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_elfos_do_mar",
    "nome": "Raça: Elfos do Mar",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Adaptados à vida próxima ou dentro dos oceanos, os Elfos do Mar desenvolveram grande afinidade com a água e com as correntes marítimas. Sua cultura está ligada à navegação, aos ciclos naturais e à comunicação através de grandes distâncias.  Fortalecimento Racial: Filhos das Marés  • +2 em Sabedoria ou Destreza.  • Pode respirar normalmente debaixo d'água.  • Possui deslocamento aquático igual ao seu deslocamento terrestre.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Sabedoria ou Destreza"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_elfos_do_sol",
    "nome": "Raça: Elfos do Sol",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Adaptados a regiões abertas e fortemente iluminadas, os Elfos do Sol valorizam disciplina, honra e expansão cultural. Sua energia mágica costuma apresentar características luminosas e agressivas, sendo comum sua utilização em técnicas guerreiras e rituais solares.  Fortalecimento Racial: Herança Solar  • +2 em Inteligência ou Carisma.  • Resistência a dano de Luz.  • Pode enxergar normalmente sob luz intensa sem sofrer penalidades.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Inteligência ou Carisma"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_elfos_da_lua",
    "nome": "Raça: Elfos da Lua",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Misteriosos e introspectivos, os Elfos da Lua são associados à magia ilusória, à espiritualidade e ao conhecimento oculto. Muitos assumem posições de estudiosos, oráculos ou guardiões de conhecimentos que permaneceram escondidos por gerações.  Fortalecimento Racial: Véu Lunar  • +2 em Inteligência ou Sabedoria.  • Vantagem em testes para perceber ilusões.  • Pode enxergar normalmente em ambientes de baixa luminosidade.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Inteligência ou Sabedoria"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_elfos_do_gelo",
    "nome": "Raça: Elfos do Gelo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habitantes de regiões frias e inóspitas, os Elfos do Gelo desenvolveram uma elevada resistência ao frio e uma cultura marcada pela disciplina e pela sobrevivência. Para eles, sobreviver em ambientes extremos depende de respeitar o equilíbrio do próprio ambiente.  Fortalecimento Racial: Sangue Congelado  • +2 em Constituição.  • Imunidade aos efeitos naturais de frio extremo.  • Vantagem em testes realizados para resistir ao frio.",
    "effects": {
      "atributos": {
        "con": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_espiritos",
    "nome": "Raça: Espiritos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os são manifestações conscientes das forças elementais do mundo. Diferentemente de outras raças, sua existência está diretamente ligada à essência de um elemento, fazendo com que cada indivíduo apresente características físicas e energéticas relacionadas à sua natureza. São seres independentes e imprevisíveis, cuja presença pode surgir naturalmente em locais onde as forças elementais se encontram concentradas.  Fortalecimento Racial: Essência Elemental  • Escolha 1 elemento para representar sua essência.  • Possui resistência ao dano causado pelo elemento escolhido.  • Pode manifestar pequenas características físicas relacionadas ao seu elemento.",
    "effects": {},
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_fadas",
    "nome": "Raça: Fadas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Humanoides dotadas de asas semelhantes às de borboletas, as Fadas possuem excelente percepção e grande domínio dos espaços elevados. Sua voz também apresenta propriedades incomuns, podendo ser utilizada para comunicação, intimidação ou manifestações sobrenaturais.  Fortalecimento Racial: Voz dos Céus  • +2 em Destreza ou Carisma.  • Possui asas funcionais e pode voar.  • Pode utilizar sua voz para realizar um canto capaz de hipnotizar brevemente uma criatura próxima uma vez por descanso longo.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Destreza ou Carisma"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_gigantes",
    "nome": "Raça: Gigantes",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres humanoides de proporções extraordinárias, os Gigantes possuem corpos capazes de exercer uma força muito superior à de criaturas comuns. Existem diferentes linhagens entre eles, e suas características podem variar de acordo com sua herança, podendo apresentar afinidades com elementos, ambientes ou formas específicas de poder.  Fortalecimento Racial: Sangue Colossal  • +2 em Força.  • Possui capacidade de carga muito superior à normal.  • Ataques físicos podem causar impacto adicional quando utiliza sua força corporal.",
    "effects": {
      "atributos": {
        "for": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_gnomos",
    "nome": "Raça: Gnomos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Pequenos e extremamente curiosos, os Gnomos possuem uma inteligência voltada para invenção, experimentação e descoberta. São conhecidos por sua capacidade de transformar objetos comuns em ferramentas inesperadas e por sua facilidade em compreender mecanismos, fenômenos mágicos e tecnologias. Para um Gnomo, quase qualquer problema pode ser resolvido quando existe tempo suficiente para observar, testar e tentar novamente.  Fortalecimento Racial: Mente Inventiva  • +2 em Inteligência.  • Escolha 1 perícia adicional entre Investigação, Arcanismo ou Ofício.  • Uma vez por descanso longo, pode obter vantagem em um teste de Inteligência relacionado a um mecanismo, objeto ou fenômeno que esteja analisando.",
    "effects": {
      "atributos": {
        "int": 2
      }
    },
    "avisos": [
      "Escolha 1 perícia adicional entre Investigação, Arcanismo ou Ofício"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_goblins",
    "nome": "Raça: Goblins",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Astutos, engenhosos e imprevisíveis, os Goblins são conhecidos por sua inteligência prática e extraordinária capacidade de adaptação. Embora frequentemente sejam subestimados, conseguem aprender rapidamente com as circunstâncias ao seu redor e encontrar soluções improvisadas para situações que outras raças considerariam impossíveis.  Fortalecimento Racial: Sobrevivência Instintiva  • +2 em Inteligência.  • Uma vez por descanso longo, pode rolar novamente um teste falho, mantendo o novo resultado.  • Vantagem em testes para improvisar, reparar ou utilizar objetos de maneira não convencional.",
    "effects": {
      "atributos": {
        "int": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_orcs",
    "nome": "Raça: Orcs",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Uma linhagem de Goblins de maior porte e força física, os Orcs tradicionalmente desenvolveram sociedades marcadas por hierarquias de combate e valorização da força. Para muitos, a honra está diretamente ligada à capacidade de enfrentar adversidades e conquistar seu espaço através da própria determinação.  Fortalecimento Racial: Força Bruta  • +2 em Força.  • Vantagem em testes de Força.  • Uma vez por descanso longo, pode ignorar temporariamente uma condição que reduza sua capacidade física durante um turno.",
    "effects": {
      "atributos": {
        "for": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_duendes",
    "nome": "Raça: Duendes",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Menores e mais furtivos que outras linhagens Goblin, os Duendes são conhecidos pela astúcia, pelas armadilhas e pela capacidade de manipular situações a seu favor. Frequentemente formam pequenas comunidades escondidas e utilizam sua criatividade para sobreviver sem depender de confronto direto.  Fortalecimento Racial — Pequeno Trapaceiro  • +2 em Destreza.  • Vantagem em testes de Furtividade.  • Pode realizar pequenas ações de manipulação, sabotagem ou preparação de armadilhas com maior rapidez.",
    "effects": {
      "atributos": {
        "des": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_golem",
    "nome": "Raça: Golem",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres cuja carne foi substituída ou transformada em matéria mineral, os Vivos de Pedra possuem corpos extremamente resistentes e grande afinidade com forças terrestres. Apesar de sua aparência rígida, continuam possuindo consciência, emoções e capacidade de aprender como qualquer outro povo.  Fortalecimento Racial: Pele de Pedra  • +2 em Constituição.  • Resistência a dano físico.  • Não sofre efeitos naturais de fadiga relacionados a temperaturas extremas.",
    "effects": {
      "atributos": {
        "con": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_halflings",
    "nome": "Raça: Halflings",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Pequenos humanoides conhecidos por sua agilidade, determinação e capacidade de encontrar oportunidades mesmo em situações desfavoráveis. Apesar de sua aparência frágil, os Halflings possuem uma resistência surpreendente e frequentemente demonstram uma coragem que contrasta com seu tamanho. Sua maior característica, entretanto, parece ser uma combinação incomum de atenção, instinto e sorte.  Fortalecimento Racial: Sorte Inesperada  • +2 em Destreza.  • Vantagem em testes para evitar perigos inesperados.  • Uma vez por descanso longo, pode repetir um resultado de 1 natural em um teste.",
    "effects": {
      "atributos": {
        "des": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_humanos",
    "nome": "Raça: Humanos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Versáteis e adaptáveis, os Humanos não possuem uma característica natural que os limite a um único ambiente, elemento ou estilo de vida. Sua maior força está na capacidade de aprender, inovar e se adaptar rapidamente às circunstâncias. Essa diversidade também permite que existem inúmeras culturas, tradições e formas de desenvolvimento entre indivíduos da mesma raça.  Fortalecimento Racial: Versatilidade Humana  • +2 em dois atributos diferentes, à escolha.  • Escolha 1 perícia adicional.  • Pode aprender e desenvolver diferentes estilos de combate, técnicas e formas de poder sem restrições raciais.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em dois atributos diferentes, à escolha",
      "Escolha 1 perícia adicional"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_kitsune",
    "nome": "Raça: Kitsune",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres dotados de uma natureza espiritual e misteriosa, os Kitsune possuem uma forte ligação com ilusões, energia espiritual e transformação. Sua aparência é normalmente humanoide, mas sua essência pode assumir diferentes manifestações ao longo da vida. Muitos desenvolvem grande habilidade para esconder sua verdadeira natureza.  Fortalecimento Racial: Espírito Ilusório  • +2 em Carisma ou Inteligência.  • Pode criar pequenas ilusões visuais sem gastar Mana.  • Vantagem em testes para enganar ou esconder sua verdadeira identidade.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Carisma ou Inteligência"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_kulak",
    "nome": "Raça: Kulak",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os Kulak são uma raça marcada pela adaptação extrema. Diferente de povos que possuem uma aparência física uniforme, cada Kulak pode apresentar características completamente diferentes, determinadas pelo ambiente e pelas condições em que sua linhagem se desenvolveu. Escamas, pele endurecida, penas, estruturas cristalizadas e outras alterações podem fazer parte de seus corpos, tornando cada indivíduo único.  Fortalecimento Racial: Adaptação Extrema  • +2 em Constituição.  • Reduz qualquer dano causado por efeitos ambientais.  • Ao criar o personagem, escolha um ambiente extremo; possui resistência natural aos efeitos ambientais relacionados a ele.",
    "effects": {
      "atributos": {
        "con": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_lobisomens",
    "nome": "Raça: Lobisomens",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres capazes de transitar entre uma forma humanoide e uma forma bestial, os Lobisomens possuem uma natureza marcada pela força física, pelos instintos e pela capacidade de transformação. A transformação não elimina sua consciência, mas intensifica seus sentidos e instintos, permitindo que utilizem capacidades físicas muito superiores às de sua forma comum. Para alguns, essa dualidade representa uma maldição; para outros, é simplesmente uma parte natural de sua identidade.  Fortalecimento Racial: Herança Lupina  • +2 em Força ou Constituição.  • Possui sentidos extremamente aguçados, recebendo vantagem em testes de Percepção baseados em audição ou olfato.  • Pode assumir uma Forma Lupina durante 10 minutos, recebendo +2 em Força e Destreza e ataques naturais com garras e mordida.  • Possui resistência a dano físico não mágico enquanto estiver em Forma Lupina.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Força ou Constituição"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_meio_demonios",
    "nome": "Raça: Meio Demônios",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres humanoides marcados por uma antiga linhagem associada ao Titã conhecido nas escrituras como Demônio Jakuor, os Meio Demônios apresentam características físicas que podem incluir chifres, caudas, olhos incomuns, marcas naturais e outras alterações. Apesar de sua aparência variar entre indivíduos, continuam possuindo estrutura essencialmente humanoide. Sua existência é frequentemente acompanhada por questões relacionadas à identidade e ao legado de sua linhagem.  Fortalecimento Racial: Herança Infernal  • +2 em Força ou Carisma.  • Resistência a dano de Fogo.  • Possui visão no escuro.",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Força ou Carisma"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_minotauros",
    "nome": "Raça: Minotauros",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres humanoides de aparência bovina, os Minotauros possuem corpos extremamente fortes e grande resistência física. Seus chifres fazem parte natural de sua anatomia e podem ser utilizados tanto para combate quanto para intimidação. Apesar de sua força, muitos desenvolvem grande disciplina para controlar seus instintos e utilizar sua capacidade física de maneira consciente.  Fortalecimento Racial: Chifres do Labirinto  • +2 em Força.  • Pode realizar ataques utilizando seus chifres.  • Vantagem em testes para resistir a empurrões, quedas ou deslocamentos forçados.",
    "effects": {
      "atributos": {
        "for": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_oni",
    "nome": "Raça: Oni",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres humanoides de aparência imponente, os Oni são conhecidos por sua força física, presença intimidante e profunda ligação com energias sobrenaturais. Seus corpos frequentemente apresentam chifres, marcas naturais ou outras características que revelam sua origem, mas sua verdadeira natureza está na enorme quantidade de energia que conseguem manifestar através do próprio corpo.  Fortalecimento Racial: Poder Oni  • +2 em Força.  • Pode utilizar seus chifres como armas naturais.  • Uma vez por descanso longo, pode liberar sua energia sobrenatural, recebendo vantagem em testes de Força durante 3 turnos.",
    "effects": {
      "atributos": {
        "for": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_signur_da_noite",
    "nome": "Raça: Signur da Noite",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres de origem enigmática, os Signur da Noite são conhecidos pela relação incomum entre seu corpo e sua própria sombra. Sua forma pode variar ao longo da vida, e muitos desenvolvem uma aparência escolhida a partir daquilo que observaram ou com que estabeleceram uma forte conexão. Também são capazes de assumir uma manifestação sombria, tornando-se quase intangíveis.  Fortalecimento Racial: Essência Sombria  • +2 em Destreza.  • Enxerga perfeitamente em ambientes de pouca ou nenhuma luz.  • Uma vez por descanso longo, pode assumir sua forma sombria por um período limitado, tornando-se parcialmente intangível e extremamente difícil de perceber.",
    "effects": {
      "atributos": {
        "des": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_trolls",
    "nome": "Raça: Trolls",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Grandes humanoides conhecidos por sua impressionante capacidade de regeneração, os Trolls possuem corpos resistentes e uma fisiologia muito diferente da maioria das raças. Ferimentos que incapacitaram outros indivíduos podem ser suportados ou recuperados por eles, tornando-os adversários extremamente difíceis de derrubar.  Fortalecimento Racial: Regeneração  • +2 em Constituição.  • Recupera uma pequena quantidade de Vida no início de seus turnos quando estiver ferido.  • Vantagem em testes para resistir a efeitos que causem enfraquecimento físico.",
    "effects": {
      "atributos": {
        "con": 2
      }
    },
    "avisos": [],
    "selo": "raça"
  },
  {
    "key": "kulog_raca_vampiros",
    "nome": "Raça: Vampiros",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Seres que transcenderam os limites naturais da vida, os Vampiros são criaturas sustentadas por uma essência vital diferente daquela dos seres vivos comuns. Sua existência está ligada ao sangue, à energia vital e às forças sobrenaturais que os mantêm entre a vida e a morte. Apesar de sua natureza, Vampiros não são necessariamente criaturas irracionais ou malignas, podendo desenvolver sociedades, crenças e objetivos próprios. Muitos possuem grande longevidade e passam séculos aperfeiçoando suas habilidades.  Fortalecimento Racial: Herança Vampírica  • +2 em Constituição ou Carisma.  • Possui visão perfeita em ambientes de pouca ou nenhuma luz.  • Recupera uma pequena quantidade de Vida ao causar dano corpo a corpo a uma criatura viva.  • Não envelhece naturalmente.  • Possui resistência a dano necrótico",
    "effects": {},
    "avisos": [
      "Aumento de atributo à escolha: +2 em Constituição ou Carisma"
    ],
    "selo": "raça"
  },
  {
    "key": "kulog_tribo_verdenkai",
    "nome": "Tribo Verdenkai: Pulso da Vida",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os Filhos da Terra Viva. A tribo Verdenkai vive em cidades orgânicas integradas à natureza, onde a magia flui em harmonia com a vida. Seus membros acreditam que os Titãs ainda respiram através das florestas.  Caminho: natureza, equilíbrio, controle e resistência.  Uma vez por combate, ao lançar uma habilidade ou sofrer dano, você pode como ação bônus:  • Curar a si ou a um aliado em 50% do dano levado",
    "effects": {},
    "avisos": [],
    "selo": "tribo"
  },
  {
    "key": "kulog_tribo_urzak",
    "nome": "Tribo Urzak: Engenho Arcano",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os Forjadores do Impossível. Urzak é uma tribo que funde magia e engenharia. Suas cidades steampunk vibram com engrenagens, autômatos e artefatos alimentados por mana refinada.  Caminho: técnica, versatilidade, preparo.  Uma vez por sessão, você pode:  • Reduzir o custo de uma habilidade em pela metade OU  • Ativar um item ou habilidade sem gastar a ação",
    "effects": {},
    "avisos": [],
    "selo": "tribo"
  },
  {
    "key": "kulog_tribo_venomark",
    "nome": "Tribo Venomark: Chamado das Marés",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os Herdeiros do Abismo Azul. Habitantes das Costas oceânicas e cidades submersas, os Venomark acreditam que os Titãs dormem sob as marés.  Caminho: adaptação, controle, fluidez.  Uma vez por combate, você pode:  • Empurrar ou puxar qualquer criatura em até 10 metros, ou  • Conceder uma esquiva garantida a si ou um aliado",
    "effects": {},
    "avisos": [],
    "selo": "tribo"
  },
  {
    "key": "kulog_tribo_frosthakar",
    "nome": "Tribo Frosthakar: Coração Glacial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os Que Não Caem. Vivendo nas montanhas congeladas, os Frosthakar reverenciam Titãs do gelo e da resistência. Para eles, sobreviver já é uma forma de vitória.  Caminho: resistência, controle, persistência.  Sempre que sua vida cair abaixo de 50%, você:  • Reduz todo dano recebido em 50% e  • Ganha imunidade a efeitos de lentidão e congelamento por 5 turnos ou até sua vida retornar a 75%",
    "effects": {},
    "avisos": [],
    "selo": "tribo"
  },
  {
    "key": "kulog_tribo_nerakai",
    "nome": "Tribo Nerakai: Olho do Deserto",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Os Senhores da Areia Eterna. Os Nerakai dominam os desertos e acreditam que os Titãs observam através do sol e das tempestades de areia.  Caminho: estratégia, precisão, sobrevivência.  Uma vez por combate, você pode:  • Agir novamente no mesmo turno (ação extra sem custo)",
    "effects": {},
    "avisos": [],
    "selo": "tribo"
  }
];

/** Classes do Livro do Jogador (cap. 10) e da Expansão (cap. 5). */
export const CLASSES_KULOG: ClasseCatalogo[] = [
  {
    "key": "kulog_mago",
    "nome": "Mago",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_mago_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_mago_bonus",
        "nivel": 1,
        "nome": "Bônus de classe",
        "kind": "passive",
        "texto": "Bônus de +50% de Mana.",
        "effects": {},
        "avisos": [
          "Aplique o bônus no máximo de Mana, na aba Ficha"
        ]
      },
      {
        "key": "kulog_mago_0_raio_de_fogo",
        "nivel": 1,
        "nome": "Raio de fogo",
        "kind": "active",
        "texto": "3d12 de dano de fogo. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_mago_1_raio_de_gelo",
        "nivel": 1,
        "nome": "Raio de Gelo",
        "kind": "active",
        "texto": "3d12 de dano de gelo. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_mago_2_raio_eletrico",
        "nivel": 1,
        "nome": "Raio elétrico",
        "kind": "active",
        "texto": "3d12 de dano elétrico. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Inteligência. Classe do livro. O Mago canaliza a mana de forma ofensiva, dominando elementos e forças arcanas para destruir seus inimigos à distância."
  },
  {
    "key": "kulog_guerreiro",
    "nome": "Guerreiro",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_guerreiro_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_guerreiro_0_fortalecimento",
        "nivel": 1,
        "nome": "Fortalecimento",
        "kind": "active",
        "texto": "Dobra seu modificador de força por 3 turnos. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_guerreiro_1_marca_do_cacador",
        "nivel": 1,
        "nome": "Marca do Caçador",
        "kind": "active",
        "texto": "Recebe um bônus de +2d8 bônus de dano contra um alvo até que ele morra. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_guerreiro_2_postura_agressiva",
        "nivel": 1,
        "nome": "Postura Agressiva",
        "kind": "active",
        "texto": "concede vantagem em testes de ataque por 5 turnos. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Força. Classe do livro. Especialista em confronto direto, o Combatente confia na força, técnica e brutalidade para dominar o campo de batalha"
  },
  {
    "key": "kulog_guardiao",
    "nome": "Guardião",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_guardiao_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_guardiao_0_fortalecer_defesa",
        "nivel": 1,
        "nome": "Fortalecer Defesa",
        "kind": "active",
        "texto": "Aumenta sua defesa em +2 por 3 turnos. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_guardiao_1_escudo_arcano",
        "nivel": 1,
        "nome": "Escudo Arcano",
        "kind": "active",
        "texto": "reduz o próximo dano recebido em 50%. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_guardiao_2_postura_inabalavel",
        "nivel": 1,
        "nome": "Postura Inabalável",
        "kind": "active",
        "texto": "imunidade a controle de grupo por 5 turno. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Constituição. Classe do livro. O Guardião existe para resistir, proteger e permanecer de pé quando todos os outros caem."
  },
  {
    "key": "kulog_curandeiro",
    "nome": "Curandeiro",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_curandeiro_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_curandeiro_0_cura",
        "nivel": 1,
        "nome": "Cura",
        "kind": "active",
        "texto": "restaura 4d8 de vida. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_curandeiro_1_purificacao",
        "nivel": 1,
        "nome": "Purificação",
        "kind": "active",
        "texto": "remove um efeito negativo. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_curandeiro_2_vigor",
        "nivel": 1,
        "nome": "Vigor",
        "kind": "active",
        "texto": "concede 5d10 de vida temporária. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Sabedoria. Classe do livro. O Acolhido sustenta o grupo, restaurando forças, removendo efeitos negativos e mantendo aliados vivos."
  },
  {
    "key": "kulog_sabio",
    "nome": "Sábio",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_sabio_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_sabio_0_conhecimento_arcano",
        "nivel": 1,
        "nome": "Conhecimento Arcano",
        "kind": "passive",
        "texto": "vantagem em testes de inteligência e sabedoria.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_sabio_1_compreender_linguagens",
        "nivel": 1,
        "nome": "Compreender Linguagens",
        "kind": "passive",
        "texto": "capaz de aprender qualquer idioma que estudar.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_sabio_2_analise_tatica",
        "nivel": 1,
        "nome": "Análise Tática",
        "kind": "passive",
        "texto": "concede +2 em um teste de um aliado.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Inteligência. Classe do livro. O Sábio domina informações, rituais, investigação e magia utilitária. Ele vence conflitos antes mesmo que eles comecem."
  },
  {
    "key": "kulog_andarilho",
    "nome": "Andarilho",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_andarilho_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_andarilho_0_passo_etereo",
        "nivel": 1,
        "nome": "Passo Etéreo",
        "kind": "active",
        "texto": "teleporte curto de até 10 metros. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_andarilho_1_invisibilidade_menor",
        "nivel": 1,
        "nome": "Invisibilidade Menor",
        "kind": "active",
        "texto": "invisível por 1 minuto. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_andarilho_2_reflexos_aprimorados",
        "nivel": 1,
        "nome": "Reflexos Aprimorados",
        "kind": "active",
        "texto": "Vantagens em testes de destreza por 30 minutos. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Destreza. Classe do livro. Rápido, preciso e furtivo, o Andarilho evita golpes, se reposiciona com facilidade e ataca quando ninguém espera."
  },
  {
    "key": "kulog_monge",
    "nome": "Monge",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_monge_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_monge_0_punho_do_monge",
        "nivel": 1,
        "nome": "Punho do Monge",
        "kind": "active",
        "texto": "Canaliza Chi através de um ataque físico, causando 50% de dano adicional no próximo ataque. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_monge_1_corpo_disciplinado",
        "nivel": 1,
        "nome": "Corpo Disciplinado",
        "kind": "active",
        "texto": "Recebe um bônus de 50% de pontos de chi. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_monge_2_estado_consciente",
        "nivel": 1,
        "nome": "Estado consciente",
        "kind": "active",
        "texto": "Consegue alternar entre os estados normais e de ativação do Chi. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Força. Classe da expansão. O Monge transforma o próprio corpo em sua principal ferramenta de combate. Através de disciplina, treinamento e domínio do Chi, ele ultrapassa os limites naturais de força, velocidade e resistência, utilizando técnicas marciais que não dependem da magia convencional."
  },
  {
    "key": "kulog_artifice",
    "nome": "Artífice",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_artifice_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_artifice_0_dispositivo_improvisado",
        "nivel": 1,
        "nome": "Dispositivo Improvisado",
        "kind": "active",
        "texto": "Cria rapidamente um pequeno mecanismo capaz de produzir um efeito simples, como emitir luz, criar uma distração, prender um alvo ou ativar um mecanismo. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_artifice_1_reparo_emergencial",
        "nivel": 1,
        "nome": "Reparo Emergencial",
        "kind": "active",
        "texto": "Restaura 4d12 Pontos de Vida de um Autômato, Golem ou equipamento danificado, desde que possua acesso ao alvo ou objeto. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_artifice_2_modificacao_de_item",
        "nivel": 1,
        "nome": "Modificação de item",
        "kind": "active",
        "texto": "Consegue modificar itens fabricados para evoluilos levemente. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Inteligência. Classe da expansão. O Artífice transforma conhecimento, criatividade e habilidade técnica em ferramentas capazes de alterar o rumo de uma batalha. Diferente do Mago, que manipula diretamente a Mana, o Artífice utiliza equipamentos, mecanismos e objetos preparados para produzir efeitos extraordinários."
  },
  {
    "key": "kulog_sacerdote",
    "nome": "Sacerdote",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_sacerdote_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_sacerdote_0_bencao_divina",
        "nivel": 1,
        "nome": "Bênção Divina",
        "kind": "active",
        "texto": "Toda cura de um sacerdote é aumentada em 50%. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_sacerdote_1_luz_sagrada",
        "nivel": 1,
        "nome": "Luz Sagrada",
        "kind": "active",
        "texto": "Libera energia divina contra um alvo, causando 4d12 de dano. Criaturas associadas a forças sobrenaturais podem sofrer efeitos adicionais determinados pelo Mestre. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_sacerdote_2_protecao_divina",
        "nivel": 1,
        "nome": "Proteção Divina",
        "kind": "active",
        "texto": "Escolhe uma criatura que possa perceber. Durante 3 turnos, ela recebe um escudo que anula 50% do próximo dano. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Sabedoria. Classe da expansão. O Sacerdote é um indivíduo que dedica sua existência à conexão com uma entidade divina. Por meio de fé, devoção e vínculo espiritual, ele pode receber Bênçãos, canalizando diretamente o poder de uma divindade para realizar feitos que ultrapassam as capacidades comuns dos mortais."
  },
  {
    "key": "kulog_invocador",
    "nome": "Invocador",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_invocador_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_invocador_0_invocacao_menor",
        "nivel": 1,
        "nome": "Invocação Menor",
        "kind": "active",
        "texto": "Invoca uma criatura espiritual temporária para auxiliar em combate durante 5 turnos. A criatura possui 20 Pontos de Vida e causa 2d12 de dano por ataque. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_invocador_1_vinculo_do_invocador",
        "nivel": 1,
        "nome": "Vínculo do Invocador",
        "kind": "active",
        "texto": "Estabelece uma conexão com uma criatura invocada, permitindo que ela receba suas ordens sem que o Invocador precise utilizar uma ação para comandá-la durante 3 turnos. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_invocador_2_sacrificio_da_invocacao",
        "nivel": 1,
        "nome": "Sacrifício da Invocação",
        "kind": "active",
        "texto": "O Invocador desfaz uma criatura que tenha invocado para absorver sua energia, recuperando 3d8 Pontos de Vida ou Mana. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Inteligência. Classe da expansão. O Invocador é um usuário especializado em estabelecer vínculos com criaturas, espíritos e entidades capazes de lutar ao seu lado. Em vez de concentrar todo o seu poder diretamente no próprio corpo, ele utiliza sua energia para trazer outras forças ao campo de batalha, controlando-as ou estabelecendo uma relação de cooperação com elas."
  },
  {
    "key": "kulog_alquimista",
    "nome": "Alquimista",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_alquimista_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_alquimista_0_criacao_de_pocoes",
        "nivel": 1,
        "nome": "Criação de poções",
        "kind": "active",
        "texto": "poções criadas por alquimistas são 100% mais eficientes. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_alquimista_1_toxina_alquimica",
        "nivel": 1,
        "nome": "Toxina Alquímica",
        "kind": "active",
        "texto": "Aplica uma substância tóxica em uma arma, os golpes causados por ela causam 2d12 de dano extra e tem suas curas reduzidas em 50%. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_alquimista_2_hidrologista",
        "nivel": 1,
        "nome": "Hidrologista",
        "kind": "active",
        "texto": "Consegue identificar as plantas e frutas para identificar se as mesmas são comestíveis. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Inteligência. Classe da expansão. O Alquimista utiliza conhecimento sobre substâncias, elementos e propriedades naturais para criar compostos capazes de produzir efeitos extraordinários. Seus conhecimentos permitem preparar poções, toxinas, explosivos e outras substâncias que podem ser utilizadas tanto dentro quanto fora de combate."
  },
  {
    "key": "kulog_mestre_das_armas",
    "nome": "Mestre das Armas",
    "dadoDeVida": "—",
    "saves": [],
    "pericias": {
      "escolher": 3,
      "entre": []
    },
    "features": [
      {
        "key": "kulog_mestre_das_armas_pericias",
        "nivel": 1,
        "nome": "Perícias treinadas",
        "kind": "passive",
        "texto": "Todo personagem escolhe 3 perícias treinadas. Nelas o teste soma metade do nível (arredondado para baixo), além do modificador do atributo.",
        "effects": {},
        "escolhas": {
          "quantidade": 3,
          "grau": "proficiente",
          "entre": [],
          "rotulo": "Escolha 3 perícias treinadas"
        },
        "avisos": []
      },
      {
        "key": "kulog_mestre_das_armas_0_maestria_armada",
        "nivel": 1,
        "nome": "Maestria Armada",
        "kind": "active",
        "texto": "Escolha uma arma que esteja utilizando. Durante 5 turnos, recebe +2 nas jogadas de ataque e adiciona 2d12 de dano aos ataques realizados com ela. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_mestre_das_armas_1_troca_rapida",
        "nivel": 1,
        "nome": "Troca Rápida",
        "kind": "active",
        "texto": "Pode trocar de arma instantaneamente e realizar um ataque no mesmo turno sem gastar uma ação adicional. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      },
      {
        "key": "kulog_mestre_das_armas_2_empunhadura_dupla",
        "nivel": 1,
        "nome": "Empunhadura dupla",
        "kind": "active",
        "texto": "Consegue empunhar duas lâminas ao mesmo tempo. Custa 4 de Mana.",
        "effects": {},
        "avisos": []
      }
    ],
    "resumo": "Atributo-chave: Destreza. Classe da expansão. O Mestre das Armas dedica sua vida ao domínio das ferramentas de combate. Lâminas, arcos, lanças, machados e armas ainda desconhecidos podem se tornar extensões de seu próprio corpo. Diferente de outras classes, seu poder não está necessariamente em uma técnica específica, mas na capacidade de compreender, adaptar e utilizar diferentes armas com extrema eficiência."
  }
] as ClasseCatalogo[];

/* ------------------------------------------------------------------ */
/* Ranks (Expansão, cap. 8)                                             */
/* ------------------------------------------------------------------ */

export type RankDef = { rank: string; titulo: string; efeito: string };
export type CaminhoRank = { key: string; nome: string; resumo: string; ranks: RankDef[] };

/** Do mais alto para o mais baixo, como no livro. O Mestre pode alterar qualquer rank. */
export const RANKS_KULOG: CaminhoRank[] = [
  {
    key: "mago",
    nome: "Mago",
    resumo:
      "Só um Mago Supremo nomeia o rank. Cada rank acrescenta dados extras às magias (uma Bola de Fogo de 5d8 ganha os dados do rank).",
    ranks: [
      { rank: "SSS", titulo: "Mago Supremo", efeito: "+5 dados e dano full permanente" },
      { rank: "SS", titulo: "Alto Mago", efeito: "+3 dados e +50% de bônus" },
      { rank: "S", titulo: "Arquimago", efeito: "+3 dados e 1 garantia de dano full" },
      { rank: "A", titulo: "Mestre Arcano", efeito: "+2 dados e 1 reroll de dano" },
      { rank: "B", titulo: "Mago Especialista", efeito: "+2 dados" },
      { rank: "C", titulo: "Adepto de Mago", efeito: "+1 dado e 25% de bônus de mana" },
      { rank: "D", titulo: "Mago Aprendiz", efeito: "0 dados" },
      { rank: "E", titulo: "Iniciado Arcano", efeito: "0 dados" },
    ],
  },
  {
    key: "cavaleiro_ataque",
    nome: "Cavaleiro de ataque (bárbaro)",
    resumo:
      "Converte parte da Defesa em dados extras de dano na habilidade escolhida. Ex.: com 20 de Defesa, 10% vira 2 dados de dano.",
    ranks: [
      { rank: "SSS", titulo: "Cavaleiro Supremo", efeito: "100% da Defesa em dano" },
      { rank: "SS", titulo: "Alto Cavaleiro", efeito: "75% da Defesa em dano" },
      { rank: "S", titulo: "Cavaleiro Arcano", efeito: "50% da Defesa em dano" },
      { rank: "A", titulo: "Mestre Cavaleiro", efeito: "25% da Defesa em dano" },
      { rank: "B", titulo: "Veterano", efeito: "20% da Defesa em dano" },
      { rank: "C", titulo: "Cavaleiro", efeito: "10% da Defesa em dano" },
      { rank: "D", titulo: "Escudeiro", efeito: "—" },
      { rank: "E", titulo: "Aprendiz de Guerreiro", efeito: "—" },
      { rank: "F", titulo: "Recruta", efeito: "—" },
    ],
  },
  {
    key: "cavaleiro_defesa",
    nome: "Cavaleiro de defesa",
    resumo:
      "Causa uma porcentagem a menos de dano e ganha essa porcentagem em Defesa e Vida. Ex.: uma habilidade de 50 de dano com −10% causa 45.",
    ranks: [
      { rank: "SSS", titulo: "Cavaleiro Supremo", efeito: "100% do dano em troca da habilidade Bastião da Humanidade" },
      { rank: "SS", titulo: "Alto Cavaleiro", efeito: "50% do dano em Defesa e Vida" },
      { rank: "S", titulo: "Cavaleiro Arcano", efeito: "25% do dano em Defesa e Vida" },
      { rank: "A", titulo: "Mestre Cavaleiro", efeito: "25% do dano em Defesa" },
      { rank: "B", titulo: "Veterano", efeito: "20% do dano em Defesa e Vida" },
      { rank: "C", titulo: "Cavaleiro", efeito: "10% do dano em Defesa" },
      { rank: "D", titulo: "Escudeiro", efeito: "—" },
      { rank: "E", titulo: "Aprendiz de Guerreiro", efeito: "—" },
      { rank: "F", titulo: "Recruta", efeito: "—" },
    ],
  },
  {
    key: "espadachim",
    nome: "Espadachim",
    resumo: "Velocidade e eficiência em combate; fica mais letal a cada rank.",
    ranks: [
      { rank: "SSS", titulo: "Espadachim Supremo", efeito: "Deus da Lâmina: 10 ataques com acerto garantido (1 uso por descanso)" },
      { rank: "SS", titulo: "Santo da Espada", efeito: "Dança das Mil Lâminas: ao acertar, causa 5 acertos simultâneos (1 uso por descanso)" },
      { rank: "S", titulo: "Mestre da Espada", efeito: "Corte Instantâneo: acerto garantido com dano full (1 uso por descanso)" },
      { rank: "A", titulo: "Grão-Espadachim", efeito: "Ataque duplo em cada ataque; a Infusão dura 3 turnos" },
      { rank: "B", titulo: "Espadachim Veterano", efeito: "Seus ataques têm vantagem" },
      { rank: "C", titulo: "Espadachim", efeito: "10% de bônus de acerto nos ataques" },
      { rank: "D", titulo: "Discípulo da Lâmina", efeito: "Infusão: imbui magias na lâmina para fortalecer o ataque" },
      { rank: "E", titulo: "Aprendiz da Espada", efeito: "—" },
      { rank: "F", titulo: "Iniciado da Lâmina", efeito: "—" },
    ],
  },
  {
    key: "chi",
    nome: "Chi",
    resumo: "Fortalecem corpo, mente e espírito com o próprio Chi.",
    ranks: [
      { rank: "SSS", titulo: "Soberano do Chi", efeito: "Imperador: desativa o Estado de Chi do oponente (3 usos por descanso)" },
      { rank: "SS", titulo: "Santo do Chi", efeito: "Por 5 turnos não consome pontos de Chi" },
      { rank: "S", titulo: "Mestre do Chi", efeito: "+50% de dano nos golpes de Chi" },
      { rank: "A", titulo: "Grão-Lutador", efeito: "Desperta o Chi uma segunda vez por descanso longo, com pontos cheios" },
      { rank: "B", titulo: "Especialista do Chi", efeito: "+20% de pontos de Chi" },
      { rank: "C", titulo: "Adepto do Chi", efeito: "+10% de pontos de Chi" },
      { rank: "D", titulo: "Discípulo do Chi", efeito: "—" },
      { rank: "E", titulo: "Iniciado no Chi", efeito: "—" },
      { rank: "F", titulo: "Não desperto", efeito: "—" },
    ],
  },
];
