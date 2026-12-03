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

/* ------------------------------------------------------------------ */
/* Os Poderes de Kulog (Expansão, cap. 6, e Habilidades Divinas)        */
/* ------------------------------------------------------------------ */

/**
 * Mana por escola e custo, técnicas de Chi, Bênçãos e Materialização.
 * Entram na aba Poderes como habilidades ativas; a busca aceita "custo 4",
 * "escola fogo", "chi", "bênção".
 */
export const PODERES_KULOG: ItemGuia[] = [
  {
    "key": "kulog_mana_bola_de_fogo",
    "nome": "Bola de Fogo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 2 de Mana.  4d4 de dano de Fogo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_chama_persistente",
    "nome": "Chama Persistente",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 2 de Mana.  2d4 de dano de Fogo + 1d4 por 2 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_arma_flamejante",
    "nome": "Arma Flamejante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 2 de Mana.  +2d4 de dano de Fogo nos ataques.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_cinzas_ofuscantes",
    "nome": "Cinzas Ofuscantes",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 2 de Mana.  Desvantagem no próximo ataque do inimigo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_jato_de_agua",
    "nome": "Jato de Água",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 2 de Mana.  4d4 de dano de Água.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_correnteza",
    "nome": "Correnteza",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 2 de Mana.  2d4 de dano de Água e empurra 4 metros.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_respiracao_aquatica",
    "nome": "Respiração Aquática",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 2 de Mana.  Permite respirar debaixo d'água.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_nevoa_aquatica",
    "nome": "Névoa Aquática",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 2 de Mana.  Ataques à distância possuem desvantagem na área.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_bola_de_gelo",
    "nome": "Bola de Gelo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 2 de Mana.  4d4 de dano de Gelo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_armadura_de_gelo",
    "nome": "Armadura de Gelo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 2 de Mana.  +2 de Armadura.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_geada",
    "nome": "Geada",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 2 de Mana.  Pode derrubar criaturas na área.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_toque_congelante",
    "nome": "Toque Congelante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 2 de Mana.  +2d4 de dano de Gelo no próximo ataque corpo a corpo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_faisca",
    "nome": "Faísca",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 2 de Mana.  4d4 de dano Elétrico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_arma_eletrificada",
    "nome": "Arma Eletrificada",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 2 de Mana.  +2d4 de dano Elétrico nos ataques.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_passo_relampago",
    "nome": "Passo Relâmpago",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 2 de Mana.  Teleporte de até 6 metros.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_sobrecarga",
    "nome": "Sobrecarga",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 2 de Mana.  3d4 de dano Elétrico ou 5d4 contra alvo Molhado.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_vinhas",
    "nome": "Vinhas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 2 de Mana.  Imobiliza o alvo por 1 turno",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_espinhos_da_floresta",
    "nome": "Espinhos da Floresta",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 2 de Mana.  3d4 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_casca_viva",
    "nome": "Casca Viva",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 2 de Mana.  +2 de Armadura e vantagem contra empurrões e quedas.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_flores_revigorantes",
    "nome": "Flores Revigorantes",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 2 de Mana.  Recupera 2d4 de Vida.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_lamina_de_terra",
    "nome": "Lâmina de Terra",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 2 de Mana.  4d4 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_muralha_rochosa",
    "nome": "Muralha Rochosa",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 2 de Mana.  Cria uma barreira.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_punhos_de_granito",
    "nome": "Punhos de Granito",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 2 de Mana.  +2d4 de dano Físico em ataques desarmados.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_tremor_local",
    "nome": "Tremor Local",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 2 de Mana.  2d4 de dano Físico e pode derrubar.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_tiro_de_luz",
    "nome": "Tiro de Luz",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 2 de Mana.  4d4 de dano de Luz.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_purificacao_menor",
    "nome": "Purificação Menor",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 2 de Mana.  Remove um efeito negativo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_marca_solar",
    "nome": "Marca Solar",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 2 de Mana.  Impede invisibilidade e revela ilusões simples.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_clarao_divino",
    "nome": "Clarão Divino",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 2 de Mana.  Pode causar Cegueira por 1 turno",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_dardo_sombrio",
    "nome": "Dardo Sombrio",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 2 de Mana.  4d4 de dano de Trevas.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_eco_sombrio",
    "nome": "Eco Sombrio",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 2 de Mana.  50% de chance de evitar o primeiro ataque.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_passos_silenciosos",
    "nome": "Passos Silenciosos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 2 de Mana.  Vantagem em Furtividade.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_toque_da_escuridao",
    "nome": "Toque da Escuridão",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 2 de Mana.  3d4 de dano de Trevas e recupera metade do dano causado.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_sopro_venenoso",
    "nome": "Sopro Venenoso",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 2 de Mana.  2d4 de dano de Veneno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_nevoa_toxica",
    "nome": "Névoa Tóxica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 2 de Mana.  1d4 de dano de Veneno por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_veneno_enfraquecedor",
    "nome": "Veneno Enfraquecedor",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 2 de Mana.  -2 em testes de Força.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_antidoto_natural",
    "nome": "Antídoto Natural",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 2 de Mana.  Remove venenos e concede vantagem contra venenos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_rajada_de_vento",
    "nome": "Rajada de Vento",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 2 de Mana.  3d4 de dano Físico e empurra 3 metros.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_passos_do_vendaval",
    "nome": "Passos do Vendaval",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 2 de Mana.  Movimento dobrado.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_escudo_de_ar",
    "nome": "Escudo de Ar",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 2 de Mana.  +2 de Armadura contra-ataques à distância.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_salto_ascendente",
    "nome": "Salto Ascendente",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 2 de Mana.  Salto ampliado.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_cura_menor",
    "nome": "Cura Menor",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 2 de Mana.  Recupera 2d4 de Vida.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_toque_revigorante",
    "nome": "Toque Revigorante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 2 de Mana.  Recupera 1d6 de Vida e remove Cansado.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_estabilizar",
    "nome": "Estabilizar",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 2 de Mana.  Estabiliza um aliado.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_transferencia_vital",
    "nome": "Transferência Vital",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 2 de Mana.  Perde 1d4 de Vida e recupera 2d4 no alvo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_fortalecer_defesa",
    "nome": "Fortalecer Defesa",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 2 de Mana.  +2 de Armadura.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_barreira_arcana",
    "nome": "Barreira Arcana",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 2 de Mana.  Reduz o próximo dano em 2d4.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_resistencia_elemental",
    "nome": "Resistência Elemental",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 2 de Mana.  Concede resistência a um elemento.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_guarda_magica",
    "nome": "Guarda Mágica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 2 de Mana.  +2 de Armadura e reduz 1d4 do primeiro dano de cada turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_fortalecimento_de_forca_menor",
    "nome": "Fortalecimento de Força Menor",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 2 de Mana.  +2d4 de dano Físico no próximo ataque.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_foco_de_batalha",
    "nome": "Foco de Batalha",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 2 de Mana.  +2 em ataques.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_velocidade_menor",
    "nome": "Velocidade Menor",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 2 de Mana.  +2 metros de movimento e vantagem em Agilidade.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_inspiracao_magica",
    "nome": "Inspiração Mágica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 2 de Mana.  +2 em testes de resistência mental.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_imagem_falsa",
    "nome": "Imagem Falsa",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 2 de Mana.  50% de chance do primeiro ataque atingir a ilusão.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_som_fantasma",
    "nome": "Som Fantasma",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 2 de Mana.  Desvantagem em Percepção.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_invisibilidade_menor",
    "nome": "Invisibilidade Menor",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 2 de Mana.  Invisibilidade por 1 minuto.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_disfarce_ilusorio",
    "nome": "Disfarce Ilusório",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 2 de Mana.  Altera visualmente aparência, voz e roupas",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 2"
  },
  {
    "key": "kulog_mana_ciclone_de_fogo",
    "nome": "Ciclone de Fogo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 4 de Mana.  5d8 de dano de Fogo + 2d8 por turno na área.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_explosao_solar",
    "nome": "Explosão Solar",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 4 de Mana.  6d8 de dano de Fogo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_onda_gigante",
    "nome": "Onda Gigante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 4 de Mana.  5d8 de dano de Água.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_prisao_aquatica",
    "nome": "Prisão Aquática",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 4 de Mana.  3d8 de dano de Água por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_nevasca",
    "nome": "Nevasca",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 4 de Mana.  5d8 de dano de Gelo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_lanca_glacial",
    "nome": "Lança Glacial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 4 de Mana.  7d8 de dano de Gelo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_explosao_eletrica",
    "nome": "Explosão Elétrica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 4 de Mana.  5d8 de dano Elétrico + 2d8 contra Molhados.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_lanca_de_trovao",
    "nome": "Lança de Trovão",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 4 de Mana.  6d8 de dano Elétrico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_raizes_colossais",
    "nome": "Raízes Colossais",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 4 de Mana.  3d8 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_floresta_instantanea",
    "nome": "Floresta Instantânea",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 4 de Mana.  Cria uma floresta que camufla você e os aliados",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_terremoto_local",
    "nome": "Terremoto Local",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 4 de Mana.  4d8 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_prisao_de_pedra",
    "nome": "Prisão de Pedra",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 4 de Mana.  Imobiliza e possui 30 PV.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_lanca_de_luz",
    "nome": "Lança de Luz",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 4 de Mana.  6d8 de dano de Luz + 2d8 contra Sombras/corrompidos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_explosao_radiante",
    "nome": "Explosão Radiante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 4 de Mana.  5d8 de dano de Luz.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_manto_das_sombras",
    "nome": "Manto das Sombras",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 4 de Mana.  Vantagem em Furtividade e desvantagem nos ataques contra o usuário.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_laminas_da_escuridao",
    "nome": "Lâminas da Escuridão",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 4 de Mana.  4d8 de dano de Trevas por alvo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_chuva_acida",
    "nome": "Chuva Ácida",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 4 de Mana.  3d8 de dano de Veneno por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_nevoa_mortal",
    "nome": "Névoa Mortal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 4 de Mana.  5d8 de dano de Veneno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_lamina_de_vendaval",
    "nome": "Lâmina de Vendaval",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 4 de Mana.  6d8 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_grande_tornado",
    "nome": "Grande Tornado",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 4 de Mana.  5d8 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_cura_maior",
    "nome": "Cura Maior",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 4 de Mana.  Recupera 5d8 de Vida.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_cura_em_area",
    "nome": "Cura em Área",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 4 de Mana.  Recupera 3d8 de Vida de até 3 aliados.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_barreira_arcana_maior",
    "nome": "Barreira Arcana Maior",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 4 de Mana.  40 PV temporários.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_fortalecimento_supremo",
    "nome": "Fortalecimento Supremo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 4 de Mana.  +4 Força e +3d8 de dano.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_forca_superior",
    "nome": "Força Superior",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 4 de Mana.  +4 Força e +3d8 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_reflexos_aprimorados",
    "nome": "Reflexos Aprimorados",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 4 de Mana.  +4 Agilidade e reação adicional.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_exercito_fantasma",
    "nome": "Exército Fantasma",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 4 de Mana.  50% de chance de ataques errarem.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_labirinto_mental",
    "nome": "Labirinto Mental",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 4 de Mana.  Deixa o alvo Confuso.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_lanca_sanguinea",
    "nome": "Lança Sanguínea",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sangue. Custo 4 de Mana.  6d8 de dano de Sangue.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_correntes_de_sangue",
    "nome": "Correntes de Sangue",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sangue. Custo 4 de Mana.  3d8 de dano de Sangue e reduz movimento a zero.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_laminas_metalicas",
    "nome": "Lâminas Metálicas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Metal. Custo 4 de Mana.  5d8 de dano Físico por alvo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_pele_de_ferro",
    "nome": "Pele de Ferro",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Metal. Custo 4 de Mana.  +6 de Armadura e resistência a dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 4"
  },
  {
    "key": "kulog_mana_armadura_flamejante",
    "nome": "Armadura Flamejante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 5 de Mana.  2d8 de dano de Fogo contra quem atacar corpo a corpo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_chamas_eternas",
    "nome": "Chamas Eternas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 5 de Mana.  8d8 de dano de Fogo + 3d8 por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_corpo_fluido",
    "nome": "Corpo Fluido",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 5 de Mana.  Reduz dano Físico em 50%.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_mare_restauradora",
    "nome": "Maré Restauradora",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 5 de Mana.  Recupera 5d8 de Vida de até 5 aliados.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_prisao_de_gelo",
    "nome": "Prisão de Gelo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 5 de Mana.  Paralisa o alvo por 2 turnos",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_espelho_congelante",
    "nome": "Espelho Congelante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 5 de Mana.  Reduz dano Físico em 50% e reflete 25% do dano reduzido.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_campo_eletromagnetico",
    "nome": "Campo Eletromagnético",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 5 de Mana.  Reduz ataques e movimento de usuários com metal.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_velocidade_do_relampago",
    "nome": "Velocidade do Relâmpago",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 5 de Mana.  Movimento dobrado, +4 Agilidade e movimentação adicional.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_regeneracao_natural",
    "nome": "Regeneração Natural",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 5 de Mana.  4d8 de cura + 2d8 por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_guardiao_da_floresta",
    "nome": "Guardião da Floresta",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 5 de Mana.  +5 de Armadura e 1d8 de cura por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_corpo_de_aco",
    "nome": "Corpo de Aço",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 5 de Mana.  +8 de Armadura.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_muralha_titanica",
    "nome": "Muralha Titânica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 5 de Mana.  Muralha com 100 PV.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_campo_de_purificacao",
    "nome": "Campo de Purificação",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 5 de Mana.  Remove efeitos negativos e causa 3d8 de Luz por turno contra Sombras.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_corpo_celestial",
    "nome": "Corpo Celestial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 5 de Mana.  +5 de Armadura e +2d8 de dano de Luz.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_prisao_sombria",
    "nome": "Prisão Sombria",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 5 de Mana.  3d8 de dano de Trevas por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_roubo_de_energia",
    "nome": "Roubo de Energia",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 5 de Mana.  6d8 de dano de Trevas e recupera metade como Vida.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_veneno_paralisante",
    "nome": "Veneno Paralisante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 5 de Mana.  6d8 de dano de Veneno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_sangue_corrosivo",
    "nome": "Sangue Corrosivo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 5 de Mana.  4d8 de dano de Veneno por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_corpo_do_vendaval",
    "nome": "Corpo do Vendaval",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 5 de Mana.  Movimento triplicado e +5 Agilidade.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_prisao_de_ar",
    "nome": "Prisão de Ar",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 5 de Mana.  3d8 de dano Físico por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_purificacao_maior",
    "nome": "Purificação Maior",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 5 de Mana.  Remove Veneno, Doenças, Maldições menores e efeitos negativos mágicos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_regeneracao_superior",
    "nome": "Regeneração Superior",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 5 de Mana.  Recupera 3d8 de Vida por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_campo_de_protecao",
    "nome": "Campo de Proteção",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 5 de Mana.  +4 de Armadura e resistência elemental.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_corpo_indestrutivel",
    "nome": "Corpo Indestrutível",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 5 de Mana.  Reduz dano recebido em 50%.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_sincronia_de_mana",
    "nome": "Sincronia de Mana",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 5 de Mana.  Recupera 1d8 mana por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_inspiracao_suprema",
    "nome": "Inspiração Suprema",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 5 de Mana.  Imunidade a medo, +3 em testes e +2d8 de dano.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_realidade_falsa",
    "nome": "Realidade Falsa",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 5 de Mana.  Desvantagem em ataques e -4 Percepção.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_reflexo_perfeito",
    "nome": "Reflexo Perfeito",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 5 de Mana.  50% dos ataques atingem a cópia.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_fortalecimento_hematico",
    "nome": "Fortalecimento Hemático",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sangue. Custo 5 de Mana.  +5 Força, +5 Constituição e 2d8 de cura por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_roubo_vital",
    "nome": "Roubo Vital",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sangue. Custo 5 de Mana.  8d8 de dano de Sangue e recupera metade como Vida.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_controle_magnetico",
    "nome": "Controle Magnético",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Metal. Custo 5 de Mana.  Manipula objetos e equipamentos metálicos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_armamento_vivo",
    "nome": "Armamento Vivo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Metal. Custo 5 de Mana.  +4 de dano e ignora 3 de Armadura.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_peso_aumentado",
    "nome": "Peso Aumentado",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gravidade. Custo 5 de Mana.  Reduz movimento pela metade e -4 Agilidade.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_campo_gravitacional",
    "nome": "Campo Gravitacional",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gravidade. Custo 5 de Mana.  Reduz movimento e causa 4d8 de dano Físico ao movimento rápido.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_passo_espacial",
    "nome": "Passo Espacial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Espaço. Custo 5 de Mana.  Teleporte de até 20 metros.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_corte_espacial",
    "nome": "Corte Espacial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Espaço. Custo 5 de Mana.  8d10 de dano Espacial e ignora Armadura Física.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_aceleracao_temporal",
    "nome": "Aceleração Temporal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Tempo. Custo 5 de Mana.  Ação adicional, movimento dobrado e +3 Agilidade.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_lentidao_temporal",
    "nome": "Lentidão Temporal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Tempo. Custo 5 de Mana.  Reduz ações, movimento e Agilidade do alvo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 5"
  },
  {
    "key": "kulog_mana_forma_elemental",
    "nome": "Forma Elemental",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  Fogo: +4d8 de dano de Fogo, imunidade a Fogo e +5 Armadura.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_rei_dos_mares",
    "nome": "Rei dos Mares",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  6d10 de dano de Água e reduz movimento pela metade.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_era_do_gelo",
    "nome": "Era do Gelo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  10d10 de dano de Gelo e pode Congelar.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_tempestade_dos_ceus",
    "nome": "Tempestade dos Céus",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  10d10 de dano Elétrico +5d10 contra Molhados.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_avatar_da_natureza",
    "nome": "Avatar da Natureza",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  +4d8 de dano Natural e regeneração.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_colapso_da_montanha",
    "nome": "Colapso da Montanha",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  12d10 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_avatar_solar",
    "nome": "Avatar Solar",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  +5d8 de dano de Luz e +6 Armadura.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_forma_sombria",
    "nome": "Forma Sombria",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  +5d8 de dano de Trevas e redução de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_praga_ancestral",
    "nome": "Praga Ancestral",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  10d10 de dano de Veneno + 3d10 por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_senhor_dos_ceus",
    "nome": "Senhor dos Céus",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  +5d10 de dano de Vento e capacidade de voar.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_milagre_da_vida",
    "nome": "Milagre da Vida",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  Recupera metade da Vida máxima e remove efeitos negativos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_fortaleza_celestial",
    "nome": "Fortaleza Celestial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  Reduz dano dos aliados em 75%.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_legado_dos_herois",
    "nome": "Legado dos Heróis",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  +5 em atributos de combate e +5d8 de dano.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_mundo_dos_sonhos",
    "nome": "Mundo dos Sonhos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  5d10 de dano Psíquico por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_coracao_escarlate",
    "nome": "Coração Escarlate",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  +5d10 de dano de Sangue e 5d8 de regeneração.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_tita_de_ferro",
    "nome": "Titã de Ferro",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  +12 Armadura e +5d10 de dano Metálico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_impacto_gravitacional",
    "nome": "Impacto Gravitacional",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  10d10 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_inversao_gravitacional",
    "nome": "Inversão Gravitacional",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  6d10 de dano Físico após queda.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_exercito_espiritual",
    "nome": "Exército Espiritual",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  5 espíritos, cada um causando 2d10 de dano Espiritual.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_dobra_de_distancia",
    "nome": "Dobra de Distância",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  Dobra movimento dos aliados e reduz pela metade o dos inimigos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_prisao_dimensional",
    "nome": "Prisão Dimensional",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  Remove o alvo do espaço por 2 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_retrocesso_breve",
    "nome": "Retrocesso Breve",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  Restaura Vida, posição ou condições de até 1 turno atrás.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_paradoxo_temporal",
    "nome": "Paradoxo Temporal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 6 de Mana.  5d10 de dano Temporal por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 6"
  },
  {
    "key": "kulog_mana_cataclismo_flamejante",
    "nome": "Cataclismo Flamejante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 7 de Mana.  15d10 de dano de Fogo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_coracao_da_fornalha",
    "nome": "Coração da Fornalha",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Fogo. Custo 7 de Mana.  +6d10 de dano de Fogo e imunidade a Fogo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_furia_dos_mares",
    "nome": "Fúria dos Mares",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 7 de Mana.  14d10 de dano de Água.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_corpo_do_oceano",
    "nome": "Corpo do Oceano",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Água. Custo 7 de Mana.  Reduz dano Físico em 75% e regenera 5d10 Vida por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_prisao_glacial_eterna",
    "nome": "Prisão Glacial Eterna",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 7 de Mana.  Congela por 3 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_reino_do_inverno",
    "nome": "Reino do Inverno",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gelo. Custo 7 de Mana.  5d10 de dano de Gelo por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_julgamento_do_trovao",
    "nome": "Julgamento do Trovão",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 7 de Mana.  12d10 de dano Elétrico por alvo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_corpo_do_relampago",
    "nome": "Corpo do Relâmpago",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Raio. Custo 7 de Mana.  +6d10 de dano Elétrico e imunidade a Eletricidade.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_floresta_ancestral",
    "nome": "Floresta Ancestral",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 7 de Mana.  5d10 de dano Natural por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_renascimento_da_vida",
    "nome": "Renascimento da Vida",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Natureza. Custo 7 de Mana.  Restaura 100% da Vida.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_ruina_sismica",
    "nome": "Ruína Sísmica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 7 de Mana.  15d10 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_corpo_da_montanha",
    "nome": "Corpo da Montanha",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Terra. Custo 7 de Mana.  +15 Armadura e +6d10 de dano Terrestre.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_coluna_celestial",
    "nome": "Coluna Celestial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 7 de Mana.  15d10 de dano de Luz.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_ressurreicao_radiante",
    "nome": "Ressurreição Radiante",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Luz. Custo 7 de Mana.  Revive com 50% da Vida máxima.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_eclipse_sombrio",
    "nome": "Eclipse Sombrio",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 7 de Mana.  5d10 de dano de Trevas por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_devorador_de_sombras",
    "nome": "Devorador de Sombras",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sombras. Custo 7 de Mana.  12d10 de dano de Trevas e recupera metade como Vida.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_praga_negra",
    "nome": "Praga Negra",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 7 de Mana.  8d10 de dano de Veneno por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_metamorfose_toxica",
    "nome": "Metamorfose Tóxica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Veneno. Custo 7 de Mana.  +6d10 de dano de Veneno e imunidade a Veneno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_furacao_ancestral",
    "nome": "Furacão Ancestral",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 7 de Mana.  8d10 de dano Físico por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_corte_dos_mil_ventos",
    "nome": "Corte dos Mil Ventos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Vento. Custo 7 de Mana.  15d10 de dano Físico e ignora 5 de Armadura.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_milagre_da_restauracao",
    "nome": "Milagre da Restauração",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 7 de Mana.  Restaura 100% da Vida de até 6 criaturas.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_jardim_da_vida",
    "nome": "Jardim da Vida",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Cura. Custo 7 de Mana.  8d10 de cura por turno na área.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_muralha_celestial",
    "nome": "Muralha Celestial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 7 de Mana.  Barreira com 300 PV.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_escudo_absoluto",
    "nome": "Escudo Absoluto",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Proteção. Custo 7 de Mana.  Imunidade a dano e efeitos negativos por 3 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_bencao_dos_campeoes",
    "nome": "Bênção dos Campeões",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 7 de Mana.  +8 atributos físicos e +5d10 de dano.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_sinfonia_do_mana",
    "nome": "Sinfonia do Mana",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Suporte. Custo 7 de Mana.  Recupera 5d10 de Mana por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_mundo_falso",
    "nome": "Mundo Falso",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 7 de Mana.  -8 em ataques e 50% de chance de agir contra ilusões.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_mil_rostos",
    "nome": "Mil Rostos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Ilusão. Custo 7 de Mana.  Assume qualquer aparência humanoide conhecida.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_mar_vermelho",
    "nome": "Mar Vermelho",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sangue. Custo 7 de Mana.  15d10 de dano de Sangue.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_corpo_imortal",
    "nome": "Corpo Imortal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Sangue. Custo 7 de Mana.  10d10 de regeneração por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_tempestade_de_laminas",
    "nome": "Tempestade de Lâminas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Metal. Custo 7 de Mana.  15d10 de dano Físico e ignora 8 de Armadura.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_corpo_de_aco_divino",
    "nome": "Corpo de Aço Divino",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Metal. Custo 7 de Mana.  +20 Armadura e +8d10 de dano Metálico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_singularidade",
    "nome": "Singularidade",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gravidade. Custo 7 de Mana.  10d10 de dano Gravitacional por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_campo_de_gravidade_absoluta",
    "nome": "Campo de Gravidade Absoluta",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Gravidade. Custo 7 de Mana.  6d10 de dano Gravitacional por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_guardiao_ancestral",
    "nome": "Guardião Ancestral",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Invocação. Custo 7 de Mana.  8d10 de dano Espiritual.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_exercito_dos_antigos",
    "nome": "Exército dos Antigos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Invocação. Custo 7 de Mana.  10 Guerreiros Espirituais, cada um causando 4d10.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_teleporte_supremo",
    "nome": "Teleporte Supremo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Espaço. Custo 7 de Mana.  Teleporta até 6 criaturas por até 1 km.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_ruptura_espacial",
    "nome": "Ruptura Espacial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Espaço. Custo 7 de Mana.  18d10 de dano Espacial e ignora Armadura.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_segundo_extra",
    "nome": "Segundo Extra",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Tempo. Custo 7 de Mana.  Ação adicional e duas reações por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_parada_temporal",
    "nome": "Parada Temporal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Escola Tempo. Custo 7 de Mana.  Impede inimigos de agir durante 1 turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 7"
  },
  {
    "key": "kulog_mana_sol_incandescente",
    "nome": "Sol Incandescente",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  20d10 de dano de Fogo no primeiro turno + 5d10 por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_diluvio_primordial",
    "nome": "Dilúvio Primordial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  18d10 de dano de Água.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_era_glacial",
    "nome": "Era Glacial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  20d10 de dano de Gelo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_tempestade_celestial",
    "nome": "Tempestade Celestial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  8d10 de dano Elétrico por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_avatar_primordial_da_natureza",
    "nome": "Avatar Primordial da Natureza",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  +8d10 de dano Natural e 10d10 de regeneração.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_fim_das_montanhas",
    "nome": "Fim das Montanhas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  25d10 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_dominio_solar",
    "nome": "Domínio Solar",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  8d10 de dano de Luz por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_abismo_eterno",
    "nome": "Abismo Eterno",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  10d10 de dano de Trevas por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_morte_silenciosa",
    "nome": "Morte Silenciosa",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  20d10 de dano de Veneno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_corpo_do_vendaval_supremo",
    "nome": "Corpo do Vendaval Supremo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  +8d10 de dano de Vento.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_retorno_da_alma",
    "nome": "Retorno da Alma",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  Revive uma criatura morta há até 7 dias.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_fortaleza_dos_antigos",
    "nome": "Fortaleza dos Antigos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  Reduz 90% do dano recebido pelos aliados.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_lenda_viva",
    "nome": "Lenda Viva",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  Todos os atributos +10 e dano dobrado.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_realidade_absoluta",
    "nome": "Realidade Absoluta",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  10d10 de dano Psíquico por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_rei_escarlate",
    "nome": "Rei Escarlate",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  10d10 de dano de Sangue por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_forja_da_criacao",
    "nome": "Forja da Criação",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  Cria armas, armaduras e estruturas metálicas.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_colapso_gravitacional",
    "nome": "Colapso Gravitacional",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  25d10 de dano Gravitacional.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_manifestacao_titanica",
    "nome": "Manifestação Titânica",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  Invoca entidade com 1000 PV, +20 Armadura e 15d10 de dano.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_prisao_dimensional_eterna",
    "nome": "Prisão Dimensional Eterna",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  Remove uma criatura da realidade por 10 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_reescrever_momento",
    "nome": "Reescrever Momento",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo 8 de Mana.  Altera um acontecimento ocorrido nos últimos 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · custo 8"
  },
  {
    "key": "kulog_mana_chama_eterna",
    "nome": "Chama Eterna",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Fogo. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  40d20 de dano de Fogo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_chama_da_criacao",
    "nome": "Chama da Criação",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Fogo. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +10d20 de dano de Fogo nos ataques por 5 turnos",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_julgamento_da_chama_primordial",
    "nome": "Julgamento da Chama Primordial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Fogo. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Até 50d20 de dano de Fogo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_oceano_infinito",
    "nome": "Oceano Infinito",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Água. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  45d20 de dano de Água.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_das_mares_primordiais",
    "nome": "Avatar das Marés Primordiais",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Água. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +10d20 de dano de Água por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_julgamento_das_profundezas",
    "nome": "Julgamento das Profundezas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Água. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  60d20 de dano de Água.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_coracao_da_era_glacial",
    "nome": "Coração da Era Glacial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Gelo. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  50d20 de dano de Gelo + 10d20 por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_do_inverno_eterno",
    "nome": "Avatar do Inverno Eterno",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Gelo. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +12d20 de dano de Gelo por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_silencio_da_ultima_neve",
    "nome": "Silêncio da Última Neve",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Gelo. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  70d20 de dano de Gelo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_trovao_do_primeiro_ceu",
    "nome": "Trovão do Primeiro Céu",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Raio. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  60d20 de dano Elétrico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_corpo_do_relampago_eterno",
    "nome": "Corpo do Relâmpago Eterno",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Raio. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +15d20 de dano Elétrico por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_julgamento_do_ceu_partido",
    "nome": "Julgamento do Céu Partido",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Raio. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  80d20 de dano Elétrico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_coracao_da_floresta_primordial",
    "nome": "Coração da Floresta Primordial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Natureza. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  40d20 de dano Natural.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_vida_eterna",
    "nome": "Avatar da Vida Eterna",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Natureza. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +15d20 de dano Natural por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_julgamento_da_floresta_eterna",
    "nome": "Julgamento da Floresta Eterna",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Natureza. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  70d20 de dano Natural.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_colapso_do_primeiro_continente",
    "nome": "Colapso do Primeiro Continente",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Terra. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  70d20 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_montanha_eterna",
    "nome": "Avatar da Montanha Eterna",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Terra. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +20d20 de dano Físico por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_julgamento_do_mundo_antigo",
    "nome": "Julgamento do Mundo Antigo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Terra. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  100d20 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_julgamento_do_primeiro_sol",
    "nome": "Julgamento do Primeiro Sol",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Luz. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  80d20 de dano de Luz.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_do_primeiro_sol",
    "nome": "Avatar do Primeiro Sol",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Luz. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +20d20 de dano de Luz por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_veredito_da_luz_primordial",
    "nome": "Veredito da Luz Primordial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Luz. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  120d20 de dano de Luz.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_eclipse_do_vazio",
    "nome": "Eclipse do Vazio",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Sombras. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  70d20 de dano Sombrio.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_do_vazio_eterno",
    "nome": "Avatar do Vazio Eterno",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Sombras. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +20d20 de dano Sombrio por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_apagamento_absoluto",
    "nome": "Apagamento Absoluto",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Sombras. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  100d20 de dano Sombrio.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_praga_do_fim",
    "nome": "Praga do Fim",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Veneno. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  50d20 de dano de Veneno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_praga_eterna",
    "nome": "Avatar da Praga Eterna",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Veneno. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +20d20 de dano Venenoso por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_julgamento_da_decadencia",
    "nome": "Julgamento da Decadência",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Veneno. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  100d20 de dano Venenoso.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_tempestade_dos_ceus_antigos",
    "nome": "Tempestade dos Céus Antigos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Vento. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  60d20 de dano de Vento.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_do_ceu_infinito",
    "nome": "Avatar do Céu Infinito",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Vento. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +20d20 de dano de Vento por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_silencio_do_ultimo_vento",
    "nome": "Silêncio do Último Vento",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Vento. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  120d20 de dano Físico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_coracao_escarlate_2",
    "nome": "Coração Escarlate",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Sangue. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  70d20 de dano de Sangue.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_do_sangue_primordial",
    "nome": "Avatar do Sangue Primordial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Sangue. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +25d20 de dano de Sangue por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_julgamento_do_coracao",
    "nome": "Julgamento do Coração",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Sangue. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  120d20 de dano de Sangue.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_forja_do_primeiro_metal",
    "nome": "Forja do Primeiro Metal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Metal. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  60d20 de dano Metálico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_forja_celestial",
    "nome": "Avatar da Forja Celestial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Metal. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +25d20 de dano Metálico por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_julgamento_da_forja_eterna",
    "nome": "Julgamento da Forja Eterna",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Metal. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  130d20 de dano Metálico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_coracao_da_singularidade",
    "nome": "Coração da Singularidade",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Gravidade. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  80d20 de dano Gravitacional.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_forca_universal",
    "nome": "Avatar da Força Universal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Gravidade. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +30d20 de dano Gravitacional por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_colapso_do_horizonte",
    "nome": "Colapso do Horizonte",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Gravidade. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  150d20 de dano Gravitacional.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_chamado_do_primeiro_guardiao",
    "nome": "Chamado do Primeiro Guardião",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Invocação. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Invoca entidade com 2000 PV e 30d20 de dano.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_primeira_entidade",
    "nome": "Avatar da Primeira Entidade",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Invocação. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +30d20 de dano Espiritual por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_manifestacao_final",
    "nome": "Manifestação Final",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Invocação. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  150d20 de dano Espiritual.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_milagre_da_primeira_vida",
    "nome": "Milagre da Primeira Vida",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Cura. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Restaura 100% da Vida.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_vida_eterna_2",
    "nome": "Avatar da Vida Eterna",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Cura. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: 50d20 de regeneração por turno por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_retorno_da_primeira_alma",
    "nome": "Retorno da Primeira Alma",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Cura. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Restaura 100% da Vida dos aliados e pode trazer mortos recentes de volta.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_santuario_dos_antigos",
    "nome": "Santuário dos Antigos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Proteção. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Reduz 90% do dano recebido.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_fortaleza_celestial",
    "nome": "Avatar da Fortaleza Celestial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Proteção. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +20 Armadura por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_ultima_muralha",
    "nome": "Última Muralha",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Proteção. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Anula completamente dano e efeitos negativos por 1 turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_ascensao_dos_campeoes",
    "nome": "Ascensão dos Campeões",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Suporte. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  +20 em todos os atributos e +50% de dano.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_inspiracao_primordial",
    "nome": "Avatar da Inspiração Primordial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Suporte. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: concede ação adicional aos aliados por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_chamado_dos_herois",
    "nome": "Chamado dos Heróis",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Suporte. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Permite que aliados derrotados retornem temporariamente.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_mundo_dos_mil_sonhos",
    "nome": "Mundo dos Mil Sonhos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Ilusão. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  20d20 de dano Psíquico por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_da_realidade_imaginada",
    "nome": "Avatar da Realidade Imaginada",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Ilusão. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +20d20 de dano Psíquico por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_verdade_impossivel",
    "nome": "Verdade Impossível",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Ilusão. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  150d20 de dano Psíquico.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_corte_da_realidade",
    "nome": "Corte da Realidade",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Espaço. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  100d20 de dano Espacial.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_avatar_do_espaco_infinito",
    "nome": "Avatar do Espaço Infinito",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Espaço. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: +30d20 de dano Espacial por 5 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_separacao_da_existencia",
    "nome": "Separação da Existência",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Espaço. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  200d20 de dano Espacial.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_ultimo_segundo",
    "nome": "Último Segundo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Tempo. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Altera um evento ocorrido nos últimos 10 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_senhor_do_fluxo_temporal",
    "nome": "Senhor do Fluxo Temporal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Tempo. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Despertar Divino: permite agir duas vezes por turno por 10 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_mana_fim_da_linha_temporal",
    "nome": "Fim da Linha Temporal",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina · Escola Tempo. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  250d20 de dano Temporal.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_divina_meteoro",
    "nome": "Meteoro",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina do Livro do Jogador. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Área de 6 metros. Sofre 20d20 de dano de fogo.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_divina_era_glacial",
    "nome": "Era Glacial",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina do Livro do Jogador. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Área de 10 metros. Causa 10d20 de dano de gelo em área.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_divina_toque_de_deus",
    "nome": "Toque de Deus",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina do Livro do Jogador. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Permite reviver qualquer ser que não tenha morrido há mais de 24 horas.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_divina_chamado_do_tita",
    "nome": "Chamado do Titã",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina do Livro do Jogador. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Um Titã manifesta sua presença. Inimigos fazem teste de resistência. Sucesso: ficam aterrorizados e incapazes de agir por 1 turno. Falha: sofrem 15d20 de dano.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_divina_reescrever_destino",
    "nome": "Reescrever Destino",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina do Livro do Jogador. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Um evento ocorrido nos últimos 3 turnos pode ser anulado.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_divina_juizo_final",
    "nome": "Juízo Final",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Habilidade Divina do Livro do Jogador. Custa 10 de Mana e só pode ser re-conjurada após 3 turnos. Para aprender: 7 de XP e destruir uma habilidade de custo 7.  Todos os inimigos com menos de 25% da vida devem testar resistência; se falharem, morrem instantaneamente.",
    "effects": {},
    "avisos": [],
    "selo": "Mana · divina"
  },
  {
    "key": "kulog_chi_palmas_ardente",
    "nome": "Palmas ardente",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Fortalecimento. O usuário concentra Chi nas mãos, aumentando temporariamente sua força.  Custo: 1 Chi  Duração: Ativa  Efeito: O usuário recebe +4d12 de dano em ataques corpo a corpo e vantagem em testes de Força.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_impulso_de_vento",
    "nome": "Impulso de Vento",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Fortalecimento. O usuário concentra Chi nas pernas e articulações, tornando seus movimentos mais rápidos e precisos.  Custo: 1 Chi  Duração: Ativa  Efeito: A velocidade do usuário aumenta ignorando 25% da defesa do inimigo.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_corpo_de_pedra",
    "nome": "Corpo De Pedra",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Fortalecimento. O Chi percorre todo o corpo e endurece temporariamente músculos, ossos e pele.  Custo: 1 Chi  Duração: Ativa  Efeito: O usuário recebe +2 de Defesa e reduz em 4 pontos o dano físico recebido.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_palmas_de_chamas",
    "nome": "Palmas de chamas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Fortalecimento. O usuário libera uma quantidade maior de Chi dentro dos músculos, fazendo seu corpo ultrapassar temporariamente seus limites naturais.  Custo: 3 Chi  Duração: 3 turnos  Efeito: O usuário recebe +6d12 de dano em ataques corpo a corpo, vantagem em testes de Força.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 3"
  },
  {
    "key": "kulog_chi_corpo_do_golem",
    "nome": "Corpo do Golem",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Fortalecimento. O Chi circula continuamente pelo corpo, reforçando músculos, ossos e órgãos enquanto mantém o usuário em combate.  Custo: 3 Chi  Duração: 3 turnos  Efeito: O usuário recebe +5 de Defesa, reduz em 5 pontos de todo dano físico recebido e não pode ser derrubado por efeitos comuns.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 3"
  },
  {
    "key": "kulog_chi_aguas_curativa",
    "nome": "Águas curativa",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Fortalecimento. O usuário direciona o Chi para suas feridas, acelerando drasticamente a recuperação do corpo.  Custo: 3 Chi  Duração: 3 turnos  Efeito: Recupera 3d12 Pontos de Vida no início de cada turno. Remove sangramento e intoxicações.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 3"
  },
  {
    "key": "kulog_chi_palmas_de_lava",
    "nome": "Palmas de Lava",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Fortalecimento. O usuário libera todo o potencial físico armazenado em seu Chi. Durante alguns instantes, seu corpo funciona muito além dos limites de um ser comum.  Custo: 5 Chi  Duração: 3 turnos  Efeito: O usuário recebe +8d12 de dano em ataques corpo a corpo, vantagem em testes de Força e seus ataques ignoram 10 pontos de Defesa. Além disso, pode realizar um ataque corpo a corpo adicional por turno.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_corpo_da_rocha_moldada",
    "nome": "Corpo da Rocha Moldada",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Fortalecimento. O Chi envolve completamente o corpo do usuário.  Custo: 5 Chi  Duração: 3 turnos  Efeito: O usuário recebe +10 de Defesa, reduz em 50% todo dano físico recebido, é imune a empurrões, quedas e derrubadas e não pode ter seus movimentos fisicamente impedidos por efeitos de nível comuns.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_aguas_da_vida",
    "nome": "Águas da vida",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Fortalecimento. O usuário concentra todo o seu Chi no processo de regeneração, fazendo o corpo reconstruir suas próprias forças em uma velocidade extraordinária.  Custo: 5 Chi  Duração: Ativa  Efeito: Recupera 8d12 Pontos de Vida e remove sangramento, veneno e efeitos físicos negativos comuns. Enquanto a habilidade durar, o usuário não pode ter sua regeneração reduzida por efeitos comuns.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_palma_do_fogo",
    "nome": "Palma do fogo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Manifestação. O usuário concentra Chi na palma de sua mão e o libera como uma pequena rajada de fogo.  Custo: 1 Chi  Alcance: 12 metros  Duração: Instantânea  Resistência: Agilidade  Área: Individual  Efeito: O alvo sofre 4d12 de dano de Fogo. Se estiver molhado, o dano é reduzido pela metade.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_correntes_de_agua",
    "nome": "Correntes de Água",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Manifestação. O usuário concentra Chi na palma da mão, cria e dispara uma corrente de água.  Custo: 1 Chi  Alcance: 15 metros  Duração: Instantânea  Resistência: Agilidade  Área: Individual  Efeito: O alvo sofre 4d12 de dano de Água e fica molhado e se o alvo estiver em chamas, o efeito de Fogo é imediatamente encerrado.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_punho_de_pedra",
    "nome": "Punho de Pedra",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Manifestação. O usuário concentra Chi no braço, revestindo o punho com uma camada de pedra antes de desferir o golpe.  Custo: 1 Chi  Alcance: Corpo a corpo  Duração: Até o final do turno  Resistência: Defesa  Área: Individual  Efeito: O próximo ataque corpo a corpo causa 4d12 de dano de Terra. O golpe ignora 4 pontos de Defesa do alvo.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_lamina_de_vento",
    "nome": "Lâmina de Vento",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Manifestação. O usuário lança uma pequena lâmina de ar comprimido através de um movimento rápido da mão.  Custo: 1 Chi  Alcance: 15 metros  Duração: Instantânea  Resistência: Agilidade  Área: Individual  Efeito: O alvo sofre 4d12 de dano de Ar. O ataque ignora 2 pontos de Defesa.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_chao_de_lava",
    "nome": "Chão de Lava",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Manifestação. O usuário libera seu Chi contra o solo, fazendo o terreno ao seu redor derreter e transformar-se em lava.  Custo: 5 Chi  Alcance: 20 metros  Duração: 3 turnos  Resistência: Agilidade  Área: Círculo de 12 metros  Efeito: O terreno da área se transforma em lava. Criaturas que iniciarem o turno sobre ela sofrem 6d12 de dano de Fogo e têm seu deslocamento reduzido pela metade. Estruturas comuns dentro da área começam a derreter.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_mare_devastadora",
    "nome": "Maré Devastadora",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Manifestação. O usuário manifesta uma enorme massa de água e a lança contra seus inimigos como uma onda.  Custo: 5 Chi  Alcance: 25 metros  Duração: Instantânea  Resistência: Força  Área: Cone de 12 metros  Efeito: Criaturas na área sofrem 6d12 de dano de Água e são empurrados 8 metros. Alvos que falharem na resistência também ficam caídos. Se a habilidade for usada em ambiente fechado, a água pode encher a sala",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_coluna_do_tita",
    "nome": "Coluna do Titã",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Manifestação. O usuário golpeia o chão e faz uma enorme coluna de pedra surgir violentamente abaixo de um ponto escolhido.  Custo: 5 Chi  Alcance: 30 metros  Duração: 3 turnos  Resistência: Agilidade  Área: Círculo de 5 metros  Efeito: Criaturas na área sofrem 8d12 de dano de Terra e são lançadas 6 metros para o alto. Criaturas que falharem na resistência ficam caídas. A coluna permanece no campo por 3 turnos, podendo ser utilizada como cobertura ou terreno elevado.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_tempestade_do_guerreiro",
    "nome": "Tempestade do Guerreiro",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Manifestação. O usuário libera seu Chi ao redor do corpo e do ambiente, criando uma violenta tempestade elétrica.  Custo: 5 Chi  Alcance: Pessoal  Duração: Instântanea  Resistência: Agilidade  Área: Círculo de 8 metros  Efeito: Criaturas dentro da área sofrem 6d12 de dano de Elétrico. Se o inimigo estiver molhado sofre dano dobrado. Usuário não sofre dano da própria tempestade.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_forja_do_guerreiro",
    "nome": "Forja do Guerreiro",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Especial. Tipo: Metal.  O usuário exterioriza seu Chi sobre o metal, fazendo-o surgir e se moldar instantaneamente conforme sua vontade.  Custo: 7 Chi  Alcance: 15 metros  Duração: 5 turnos  Resistência: Defesa  Área: Individual ou objeto  Efeito: O usuário pode criar ou manipular armas e estruturas de metal dentro do alcance. Uma arma criada dessa forma recebe +5 de dano por dado e +3 de Defesa quando utilizada como escudo. O usuário também pode lançar fragmentos metálicos contra até 3 alvos, causando 6d12 de dano de Metal em cada um. Conceito: Diferente da Terra, que manipula matéria bruta, o Chi de Metal representa precisão, dureza e domínio sobre uma matéria já refinada.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 7"
  },
  {
    "key": "kulog_chi_prisao_do_inverno",
    "nome": "Prisão do Inverno",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Especial. Tipo: Gelo.  O usuário libera seu Chi e congela instantaneamente a umidade ao redor de um alvo, envolvendo-o em uma gigantesca estrutura de gelo.  Custo: 7 Chi  Alcance: 20 metros  Duração: 3 turnos  Resistência: Constituição  Área: Individual  Efeito: O alvo sofre 6d12 de dano de Gelo e realiza um teste de resistência de constituição se falhar, fica congelado por até 2 turnos. Enquanto estiver congelado, não pode se mover ou realizar ações, mas recebe 50% de redução de danos. A prisão possui 100 PV e pode ser destruída por ataques externos. Conceito: Gelo não representa apenas frio. Ele representa o controle e a interrupção do movimento.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 7"
  },
  {
    "key": "kulog_chi_punho_do_sol",
    "nome": "Punho do Sol",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Especial. Tipo: Solar.  O usuário concentra seu Chi em um único golpe, fazendo seu corpo irradiar uma explosão de energia solar no momento do impacto. Só pode ser usado durante o dia.  Custo: 7 Chi  Alcance: Corpo a corpo  Duração: Instantânea  Resistência: Constituição  Área: Círculo de 5 metros ao redor do alvo  Efeito: O ataque causa 8d12 de dano Solar ao alvo e 6d10 às demais criaturas na área. Criaturas atingidas ficam ofuscadas por 1 turno. Criaturas de Sombras, mortos-vivos ou seres diretamente ligados à escuridão sofrem +100% de dano. Conceito: O Sol é a manifestação da energia, presença e vitalidade, sendo naturalmente mais explosivo e concentrado que o Fogo.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 7"
  },
  {
    "key": "kulog_chi_eclipse_lunar",
    "nome": "Eclipse Lunar",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Elemento · Especial. Tipo: Escuridão.  O usuário manifesta seu Chi no céu, criando uma região de penumbra sobrenatural que distorce a percepção daqueles dentro dela.  Custo: 5 Chi  Alcance: 30 metros  Duração: 3 turnos  Resistência: Sabedoria  Área: Círculo de 10 metros  Efeito: A área fica coberta por uma luz lunar sobrenatural. Inimigos dentro dela sofrem 4d12 de dano Lunar no início de cada turno e recebem desvantagem em ataques e testes de percepção. O usuário se torna invisível durante a duração do eclipse, tendo seu acerto garantido contra criaturas que não o vê. Conceito: Enquanto o Sol representa presença e energia, a Lua representa silêncio, percepção, ciclo e mistério.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_foco_absoluto",
    "nome": "Foco Absoluto",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Espírito. O usuário concentra seu Chi na mente, eliminando distrações e tornando cada movimento deliberado.  Custo: 1 Chi  Duração: 3 turnos  Alcance: Pessoal  Área: Individual  Efeito: O usuário recebe +4 em jogadas de ataques, não sofre desvantagem por condições de distração e recebe vantagem em testes de Percepção e Concentração.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_sentido_espiritual",
    "nome": "Sentido Espiritual",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Espírito. O usuário expande seu Chi para além do corpo, percebendo presenças através de sua energia espiritual.  Custo: 1 Chi  Duração: 3 turnos  Alcance: 15 metros  Área: Esfera ao redor do usuário  Efeito: O usuário percebe criaturas dentro da área mesmo que estejam invisíveis, escondidas ou atrás de obstáculos. Não revela ilusões automaticamente, mas permite perceber que existe uma presença onde os sentidos normais não detectariam nada.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_manipulacao_de_dor",
    "nome": "Manipulação de Dor",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Espírito. O usuário utiliza seu Chi para impedir que a dor interfira em seus movimentos.  Custo: 1 Chi  Duração: 3 turnos  Efeito: O usuário ignora penalidades causadas por dor, ferimentos ou efeitos físicos menores. Enquanto a habilidade estiver ativa, recebe +4 em testes de Constituição e não pode ser interrompido por dor comum. Além de poder sugar para si a dor ou efeito negativo de outros seres vivos",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 1"
  },
  {
    "key": "kulog_chi_instinto_de_combate",
    "nome": "Instinto de Combate",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Espírito. O Chi começa a agir antes mesmo que a mente processe conscientemente o perigo. O corpo do usuário reage por puro instinto.  Custo: 3 Chi  Duração: 3 turnos  Alcance: Pessoal  Área: Individual  Efeito: O usuário recebe +3 de Defesa, vantagem em testes de Agilidade para evitar ataques e pode realizar 1 reação por turno exclusivamente para esquivar, bloquear ou contra-atacar.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 3"
  },
  {
    "key": "kulog_chi_vontade_inquebravel",
    "nome": "Vontade Inquebrável",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Espírito. O usuário transforma sua determinação em uma barreira espiritual capaz de impedir que forças externas dominem sua mente.  Custo: 3 Chi  Duração: 3 turnos  Efeito: O usuário recebe vantagem contra medo, encantamento, controle mental e efeitos que alterem suas emoções. Uma vez durante a duração, pode ignorar completamente esses efeitos sem realizar o teste de resistência. Pode ser usado para se livrar de controles mentais",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 3"
  },
  {
    "key": "kulog_chi_golpe_do_espirito",
    "nome": "Golpe do Espírito",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Espírito. O usuário concentra todo o seu Chi em um único ataque, fazendo o golpe atingir não apenas o corpo, mas também a energia espiritual do alvo.  Custo: 3 Chi  Alcance: Corpo a corpo  Duração: Instantânea  Resistência: Constituição  Efeito: O próximo ataque corpo a corpo causa 5d12 de dano físico + 3d8 de dano espiritual. Se o alvo falhar na resistência perde 5 pontos de Chi",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 3"
  },
  {
    "key": "kulog_chi_olhos_do_espirito",
    "nome": "Olhos do Espírito",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Espírito · Especial. O usuário abandona temporariamente a dependência de seus sentidos físicos e passa a perceber o mundo através do próprio Chi.  Custo: 5 Chi  Duração: 5 turnos  Alcance: 30 metros  Área: Esfera ao redor do usuário  Efeito: O usuário percebe todas as criaturas e fontes de energia dentro da área, mesmo através de paredes, invisibilidade, escuridão ou ilusões. Não pode ser surpreendido enquanto a habilidade estiver ativa e recebe vantagem em todos os ataques contra criaturas percebidas pelo Chi e em testes de esquiva",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_alma_inquebravel",
    "nome": "Alma Inquebrável",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Espírito · Especial. O usuário transforma sua força de vontade em uma manifestação espiritual que impede seu corpo de sucumbir.  Custo: 5 Chi  Duração: 5 turnos  Efeito: O usuário fica imune a medo, controle mental, encantamento e efeitos que forcem sua vontade. Enquanto possuir pelo menos 1 PV, não pode ficar inconsciente. Ao chegar a 0 PV durante a duração, permanece consciente até o fim do turno e pode realizar uma última ação antes de cair.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 5"
  },
  {
    "key": "kulog_chi_projecao_espiritual",
    "nome": "Projeção Espiritual",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Classe Espírito · Especial. O usuário libera parte de sua essência para fora do corpo, criando uma manifestação espiritual capaz de lutar ao seu lado.  Custo: 7 Chi  Duração: 3 turnos  Alcance: 10 metros  Área: Individual  Efeito: O usuário cria uma projeção de seu próprio espírito em um espaço desocupado dentro do alcance. A projeção possui 50% dos PV do usuário, Defesa igual à do usuário e pode realizar um ataque por turno, causando 10d12 de dano espiritual. A projeção pode atravessar criaturas e objetos comuns, mas não pode atravessar barreiras mágicas ou espirituais. O usuário pode controlar a projeção livremente enquanto permanecer a até 30 metros dela. Fora de Combate o usuário pode utilizar +13 pontos de Chi para mandar a projeção a longas distancias, podendo ver e ouvir através da mesma.",
    "effects": {},
    "avisos": [],
    "selo": "Chi · custo 7"
  },
  {
    "key": "kulog_chi_classe_deus",
    "nome": "Classe Deus (Despertar do Chi)",
    "fonte": "campanha",
    "requisito": null,
    "texto": "O ÁPICE DO CHI A Classe Deus representa o estágio mais elevado que um usuário de Chi pode alcançar. Um indivíduo desse nível não simplesmente utiliza Chi. Ele compreende o Chi em sua totalidade. REQUISITOS: Requisito I - Domínio do Corpo O usuário precisa ter alcançado um nível Soberano na Classe Elemento. Ele deve provar que seu corpo consegue suportar e controlar Chi sem se destruir. Requisito II - Domínio do Espírito O usuário precisa ter alcançado um nível avançado na Classe Espírito. Sua mente e sua essência precisam ser capazes de controlar o Chi mesmo sob condições extremas. Requisito III - Conhecer o Próprio Chi Este é o requisito mais importante. O personagem precisa descobrir o que seu Chi representa. Não existe uma resposta universal. Para alguns, o Chi pode representar: • liberdade; • determinação; • proteção; • vingança; • esperança; • honra; • sobrevivência; • conhecimento; • amor; • justiça; • conquista; • equilíbrio; • destruição. O Chi de cada indivíduo nasce de sua própria existência. Por isso, dois Mestres Deus nunca precisam possuir poderes semelhantes. Requisito IV - A Provação do Chi O candidato precisa enfrentar uma provação capaz de colocar em risco seu corpo, sua mente e sua essência simultaneamente. A provação deve exigir que o personagem utilize tudo aquilo que aprendeu. Não basta vencer uma batalha. Ele precisa superar aquilo que anteriormente acreditava ser seu próprio limite. A natureza da provação depende da história do personagem. Requisito V - O Despertar do Chi Depois de cumprir todos os requisitos, o usuário precisa realizar algo que nenhum usuário comum consegue: manifestar seu Chi sem depender completamente de seu corpo físico. Nesse momento, o Chi deixa de ser apenas energia interna. Ele passa a responder diretamente à vontade e à identidade do usuário. Esse momento é chamado de: DESPERTAR DO CHI A partir daqui, solicite ao mestre o conceito do seu despertar!!",
    "effects": {},
    "avisos": [],
    "selo": "Chi · Classe Deus"
  },
  {
    "key": "kulog_bencao_a_bencao_da_vida",
    "nome": "A Bênção da Vida",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Só com autorização do Mestre: a Bênção é concedida por uma entidade divina e não gasta Mana.  Divindade: Aelora, a Mãe da Vida Aelora representa a criação, a vida, a renovação e a preservação. Seus escolhidos são capazes de restaurar aquilo que foi destruído e proteger aqueles que ainda possuem vida.  Habilidades da Bênção  Toque da Vida: ao tocar uma criatura viva, o usuário restaura uma grande quantidade de seus ferimentos.  Renascimento: uma criatura que tenha acabado de morrer pode ser trazida de volta à vida através do poder divino. Quanto mais tempo tiver passado desde a morte, mais difícil será para a divindade responder.  Purificação Divina: remove doenças, venenos, maldições e outros efeitos negativos que afetam o corpo de uma criatura.  Vigor Sagrado: uma criatura recebe uma explosão de vitalidade, recuperando forças e podendo continuar lutando mesmo após sofrer ferimentos graves.  Jardim da Vida: o usuário manifesta uma área de energia divina onde criaturas escolhidas recuperam ferimentos continuamente enquanto permanecerem dentro dela. A Bênção de Aelora representa a preservação da vida. Seus poderes são especialmente fortes quando utilizados para proteger ou salvar alguém.",
    "effects": {},
    "avisos": [],
    "selo": "Bênção"
  },
  {
    "key": "kulog_bencao_a_bencao_da_guerra",
    "nome": "A Bênção da Guerra",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Só com autorização do Mestre: a Bênção é concedida por uma entidade divina e não gasta Mana.  Divindade: Kaeron, o Deus da Guerra Kaeron representa conflito, coragem, conquista e força. Seus escolhidos transformam sua própria presença em uma arma.  Habilidades da Bênção  Golpe Divino: o próximo ataque do usuário é revestido pelo poder de Kaeron, causando enorme dano adicional.  Fúria do Guerreiro: o usuário aumenta drasticamente sua força, velocidade e agressividade durante o combate.  Arma Sagrada: uma arma empunhada pelo escolhido recebe energia divina, tornando seus ataques capazes de atravessar defesas sobrenaturais.  Desafio de Kaeron: o usuário pode desafiar uma criatura diretamente. Enquanto o desafio permanecer, os dois são atraídos para um confronto direto, dificultando que terceiros interfiram.  Exército de Um: durante um momento de extremo conflito, o usuário manifesta uma presença tão poderosa que seus ataques parecem vir de vários guerreiros simultaneamente, atingindo diversos inimigos próximos. A Bênção de Kaeron não foi criada para evitar conflitos. Ela existe para aqueles que aceitam entrar neles.",
    "effects": {},
    "avisos": [],
    "selo": "Bênção"
  },
  {
    "key": "kulog_bencao_a_bencao_dos_ceus",
    "nome": "A Bênção dos Céus",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Só com autorização do Mestre: a Bênção é concedida por uma entidade divina e não gasta Mana.  Divindade: Seraphiel, o Senhor dos Céus Seraphiel representa o céu, a luz, a liberdade e a ordem celestial. Seus escolhidos manifestam poderes associados à luz e ao domínio dos espaços superiores.  Habilidades da Bênção  Asas Celestiais: o usuário manifesta asas de energia divina e pode voar livremente.  Lança de Luz: dispara uma lança de energia celestial contra um alvo, causando grande dano luminoso.  Cúpula Celestial: cria uma barreira de luz capaz de proteger criaturas dentro de uma determinada área.  Olhar dos Céus: permite enxergar através de grandes distâncias, perceber criaturas ocultas e observar locais que normalmente estariam fora do alcance dos sentidos.  Queda Celestial: o usuário desaparece momentaneamente do campo de batalha e retorna de cima, atingindo uma área com uma poderosa explosão de energia celestial. Essa Bênção representa liberdade e superioridade sobre o espaço físico.",
    "effects": {},
    "avisos": [],
    "selo": "Bênção"
  },
  {
    "key": "kulog_bencao_a_bencao_das_sombras",
    "nome": "A Bênção das Sombras",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Só com autorização do Mestre: a Bênção é concedida por uma entidade divina e não gasta Mana.  Divindade: Nyxara, a Senhora do Véu Nyxara representa mistério, noite, segredo, silêncio e aquilo que existe além da percepção comum.  Habilidades da Bênção  Passo Sombrio: o usuário desaparece dentro de uma sombra e reaparece em outra localizada a uma distância considerável.  Véu da Noite: envolve uma área em escuridão sobrenatural que dificulta a percepção de todos aqueles que não forem escolhidos.  Forma das Sombras: o corpo do usuário se transforma parcialmente em sombra, permitindo atravessar pequenas aberturas e tornando ataques físicos muito menos eficazes.  Roubo da Presença: o usuário pode apagar temporariamente sua presença, tornando-se extremamente difícil de perceber mesmo estando próximo de outras criaturas.  Eclipse: cria uma área de escuridão absoluta onde os sentidos comuns deixam de funcionar corretamente e os poderes da própria Nyxara se tornam mais fortes. A Bênção de Nyxara não representa necessariamente o mal. Suas sombras também representam aquilo que deve permanecer oculto .",
    "effects": {},
    "avisos": [],
    "selo": "Bênção"
  },
  {
    "key": "kulog_bencao_a_bencao_do_conhecimento",
    "nome": "A Bênção do Conhecimento",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Só com autorização do Mestre: a Bênção é concedida por uma entidade divina e não gasta Mana.  Divindade: Itharel, o Guardião do Conhecimento Ithar representa conhecimento, memória, descoberta e compreensão. Seus escolhidos recebem acesso a uma percepção que ultrapassa aquilo que uma pessoa poderia aprender durante uma única vida.  Habilidades da Bênção  Olhos do Conhecimento: permite compreender imediatamente informações sobre uma criatura, objeto ou local observado.  Memória Perfeita: o usuário pode recordar perfeitamente qualquer coisa que tenha visto, ouvido ou aprendido.  Linguagem Universal: permite compreender e se comunicar em qualquer idioma conhecido ou desconhecido.  Visão da Verdade: permite perceber ilusões, disfarces mágicos e alterações sobrenaturais da realidade.  Conhecimento Proibido: por um breve momento, Ithar permite que seu escolhido compreenda uma informação que normalmente estaria além de sua capacidade. O personagem pode descobrir uma verdade escondida, compreender um fenômeno desconhecido ou encontrar uma solução para um problema aparentemente impossível. A Bênção de Ithar é especialmente poderosa fora do combate, pois transforma conhecimento em uma ferramenta capaz de alterar o rumo de uma aventura.",
    "effects": {},
    "avisos": [],
    "selo": "Bênção"
  },
  {
    "key": "kulog_bencao_a_bencao_da_natureza",
    "nome": "A Bênção da Natureza",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Só com autorização do Mestre: a Bênção é concedida por uma entidade divina e não gasta Mana.  Divindade: Vaelith, o Espírito Primordial Vaelith representa a natureza, os ciclos da existência, os animais, as plantas e a força indomável do mundo natural.  Habilidades da Bênção  Voz da Natureza: permite conversar com animais e compreender as manifestações naturais ao redor.  Raízes do Mundo: faz raízes e vegetação surgirem do solo para prender criaturas e controlar uma área.  Forma Primordial: o usuário assume temporariamente uma forma ligada à natureza, adquirindo características físicas de uma criatura ou manifestação natural.  Fúria da Floresta: árvores, raízes, pedras e plantas próximas respondem à vontade do escolhido e atacam inimigos.  Renascimento Natural: ao sofrer ferimentos extremos, o usuário pode ser envolvido por energia natural e recuperar seu corpo, desde que exista vida natural ao seu redor. Aelora representa a vida individual. Vaelith representa a própria vida do mundo.",
    "effects": {},
    "avisos": [],
    "selo": "Bênção"
  },
  {
    "key": "kulog_bencao_a_bencao_da_realidade",
    "nome": "A Bênção da Realidade",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Só com autorização do Mestre: a Bênção é concedida por uma entidade divina e não gasta Mana.  Divindade: Oryn, o Deus do Equilíbrio Oryn representa equilíbrio, destino, espaço, tempo e as forças que mantêm a realidade funcionando. Sua Bênção é considerada uma das mais incomuns porque não se concentra em um elemento ou aspecto físico.  Habilidades da Bênção  Dobra Espacial: permite alterar momentaneamente a distância entre dois pontos, aproximando locais que normalmente estariam separados.  Instante Roubado: o usuário pode alterar brevemente o fluxo de um acontecimento, fazendo uma ação parecer acontecer antes ou depois do momento em que deveria ocorrer.  Peso do Destino: força uma criatura a enfrentar diretamente as consequências de uma ação realizada contra o usuário ou seus aliados.  Equilíbrio Absoluto: interrompe temporariamente um efeito sobrenatural extremamente poderoso, anulando sua influência sobre uma área ou criatura.  Reescrever o Instante: o usuário pode retornar alguns segundos no fluxo dos acontecimentos, desfazendo uma ação que acabou de acontecer e permitindo que ela seja realizada novamente. A Bênção de Oryn é extremamente rara porque interfere diretamente na estrutura da realidade. Seus escolhidos são frequentemente vistos como indivíduos que caminham entre aquilo que aconteceu, aquilo que está acontecendo e aquilo que poderia ter acontecido.",
    "effects": {},
    "avisos": [],
    "selo": "Bênção"
  },
  {
    "key": "kulog_mat_regras",
    "nome": "Materialização da Mana: regras",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Transforma a própria Mana em matéria temporária: armas, escudos e armaduras (técnica conhecida entre os guerreiros de Quin-Hua). Dura no máximo 3 turnos; ao fim desaparece, mesmo com pontos de vida sobrando. Quanto mais Mana, mais forte. No começo é preciso escolher entre ataque OU defesa.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · regra"
  },
  {
    "key": "kulog_mat_arma",
    "nome": "Arma de Mana",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Modo Arma. Cria uma arma física à sua escolha (espada, lança, machado, martelo, arco...).  Custo: 5 de Mana.  Dano: 4d12 por turno enquanto estiver ativa.  Dura no máximo 3 turnos; ao fim desaparece, mesmo com pontos de vida sobrando.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · 5 Mana"
  },
  {
    "key": "kulog_mat_arma_maior",
    "nome": "Arma de Mana poderosa",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Modo Arma, versão forte.  Custo: 10 de Mana.  Dano: 8d20 por turno enquanto estiver ativa.  Dura no máximo 3 turnos; ao fim desaparece, mesmo com pontos de vida sobrando.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · 10 Mana"
  },
  {
    "key": "kulog_mat_prop_chamas",
    "nome": "Arma de Mana: Chamas",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Propriedade para a Arma de Mana.  Custo: +1 de Mana por propriedade.  Efeito: dano de fogo; pode incendiar objetos ou criaturas atingidas.  Cada ponto extra também soma +1d12 de dano por turno. O dano e o efeito exatos são decididos pelo Mestre.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +1 Mana"
  },
  {
    "key": "kulog_mat_prop_gelo",
    "nome": "Arma de Mana: Gelo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Propriedade para a Arma de Mana.  Custo: +1 de Mana por propriedade.  Efeito: dano de gelo; pode reduzir a movimentação do alvo.  Cada ponto extra também soma +1d12 de dano por turno. O dano e o efeito exatos são decididos pelo Mestre.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +1 Mana"
  },
  {
    "key": "kulog_mat_prop_eletricidade",
    "nome": "Arma de Mana: Eletricidade",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Propriedade para a Arma de Mana.  Custo: +1 de Mana por propriedade.  Efeito: dano elétrico; pode atingir ou afetar criaturas próximas.  Cada ponto extra também soma +1d12 de dano por turno. O dano e o efeito exatos são decididos pelo Mestre.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +1 Mana"
  },
  {
    "key": "kulog_mat_prop_veneno",
    "nome": "Arma de Mana: Veneno",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Propriedade para a Arma de Mana.  Custo: +1 de Mana por propriedade.  Efeito: propriedade venenosa; pode intoxicar o alvo.  Cada ponto extra também soma +1d12 de dano por turno. O dano e o efeito exatos são decididos pelo Mestre.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +1 Mana"
  },
  {
    "key": "kulog_mat_prop_vampirismo",
    "nome": "Arma de Mana: Vampirismo",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Propriedade para a Arma de Mana.  Custo: +1 de Mana por propriedade.  Efeito: parte do dano vira recuperação de Vida para você.  Cada ponto extra também soma +1d12 de dano por turno. O dano e o efeito exatos são decididos pelo Mestre.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +1 Mana"
  },
  {
    "key": "kulog_mat_prop_vento",
    "nome": "Arma de Mana: Vento",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Propriedade para a Arma de Mana.  Custo: +1 de Mana por propriedade.  Efeito: propriedade de corte; pode empurrar o alvo.  Cada ponto extra também soma +1d12 de dano por turno. O dano e o efeito exatos são decididos pelo Mestre.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +1 Mana"
  },
  {
    "key": "kulog_mat_prop_terra",
    "nome": "Arma de Mana: Terra",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Propriedade para a Arma de Mana.  Custo: +1 de Mana por propriedade.  Efeito: ataques mais pesados, de grande impacto físico.  Cada ponto extra também soma +1d12 de dano por turno. O dano e o efeito exatos são decididos pelo Mestre.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +1 Mana"
  },
  {
    "key": "kulog_mat_prop_luz",
    "nome": "Arma de Mana: Luz",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Propriedade para a Arma de Mana.  Custo: +1 de Mana por propriedade.  Efeito: emite energia luminosa; afeta criaturas vulneráveis à luz.  Cada ponto extra também soma +1d12 de dano por turno. O dano e o efeito exatos são decididos pelo Mestre.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +1 Mana"
  },
  {
    "key": "kulog_mat_prop_sombras",
    "nome": "Arma de Mana: Sombras",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Propriedade para a Arma de Mana.  Custo: +1 de Mana por propriedade.  Efeito: envolve a arma em energia sombria; dificulta perceber você ou seus ataques.  Cada ponto extra também soma +1d12 de dano por turno. O dano e o efeito exatos são decididos pelo Mestre.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +1 Mana"
  },
  {
    "key": "kulog_mat_escudo",
    "nome": "Escudo de Mana",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Modo Defesa.  Custo: 5 de Mana.  Vida do escudo: 80.  Recebe o dano no seu lugar enquanto tiver vida; em 0, é destruído.  Dura no máximo 3 turnos; ao fim desaparece, mesmo com pontos de vida sobrando.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · 5 Mana"
  },
  {
    "key": "kulog_mat_escudo_maior",
    "nome": "Escudo de Mana poderoso",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Modo Defesa, versão forte.  Custo: 10 de Mana.  Vida do escudo: 200.  Recebe o dano no seu lugar enquanto tiver vida; em 0, é destruído.  Dura no máximo 3 turnos; ao fim desaparece, mesmo com pontos de vida sobrando.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · 10 Mana"
  },
  {
    "key": "kulog_mat_escudo_reparo",
    "nome": "Reparar Escudo de Mana",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo: 1 de Mana.  Recupera 20% da vida máxima do Escudo de Mana.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · 1 Mana"
  },
  {
    "key": "kulog_mat_armadura",
    "nome": "Armadura de Mana",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Modo Defesa. Envolve o seu corpo.  Custo: 5 de Mana.  Vida da armadura: 100.  Defesa: +4.  Em 0 de vida a proteção some, mas a técnica segue contando os 3 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · 5 Mana"
  },
  {
    "key": "kulog_mat_armadura_maior",
    "nome": "Armadura de Mana poderosa",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Modo Defesa, versão forte.  Custo: 10 de Mana.  Vida da armadura: 200.  Defesa: +5.  Em 0 de vida a proteção some, mas a técnica segue contando os 3 turnos.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · 10 Mana"
  },
  {
    "key": "kulog_mat_armadura_reforco",
    "nome": "Reforçar Armadura de Mana",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Custo: +3 de Mana, quantas vezes quiser.  Cada reforço dá +1 de Defesa e +50 de vida à Armadura de Mana.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · +3 Mana"
  },
  {
    "key": "kulog_mat_simultaneo",
    "nome": "Ataque e Defesa Simultâneos",
    "fonte": "campanha",
    "requisito": null,
    "texto": "Domínio avançado da Materialização: manter uma Arma de Mana e, ao mesmo tempo, um Escudo ou uma Armadura de Mana. Iniciantes precisam escolher um só (ataque ou defesa) para a Mana ficar estável.",
    "effects": {},
    "avisos": [],
    "selo": "Materialização · avançado"
  }
];

/** As quatro famílias de poder, na ordem das abas. */
export const GRUPOS_PODER = ["Mana", "Chi", "Bênção", "Materialização"] as const;
export type GrupoPoder = (typeof GRUPOS_PODER)[number];

/** "Mana · custo 4" vira "Mana". */
export function grupoDoSelo(selo: string | undefined): string {
  return (selo ?? "").split(" · ")[0];
}

const SELO_POR_NOME = new Map(
  PODERES_KULOG.map((p) => [p.nome.toLowerCase(), p.selo ?? ""]),
);

/** Família de um poder já na ficha: pelo nome do guia, ou pelo texto. */
export function grupoDoPoder(nome: string, texto: string | null): string {
  const doGuia = SELO_POR_NOME.get(nome.toLowerCase());
  if (doGuia) return grupoDoSelo(doGuia);
  const t = `${nome} ${texto ?? ""}`.toLowerCase();
  if (t.includes("bênção") || t.includes("bencao")) return "Bênção";
  if (t.includes("materializ")) return "Materialização";
  if (/\bchi\b/.test(t)) return "Chi";
  if (t.includes("mana")) return "Mana";
  return "Outros";
}

/* ------------------------------------------------------------------ */
/* Custos e bônus lidos do texto do poder                               */
/* ------------------------------------------------------------------ */

export type CustoPoder = { recurso: "mana" | "chi"; valor: number };

/**
 * Custo do poder, lido do texto que veio do guia: "Custo 4 de Mana",
 * "Custa 10 de Mana", "Custo: 3 Chi", "Custo: +1 de Mana".
 */
export function custoDoPoder(texto: string | null | undefined): CustoPoder | null {
  if (!texto) return null;
  const m =
    /Cust[oa]:?\s*\+?(\d+)\s*(?:de\s+)?(Mana|Chi)\b/i.exec(texto) ??
    /(\d+)\s+de\s+(Mana|Chi)\s+para\s+ser\s+conjurad/i.exec(texto);
  if (!m) return null;
  const valor = Number(m[1]);
  if (!Number.isFinite(valor) || valor <= 0) return null;
  return { recurso: m[2].toLowerCase() === "chi" ? "chi" : "mana", valor };
}

export type BonusPoder = {
  /** "Escolha uma arma" ou "contra um alvo": o bônus vale num modo de ataque só dele. */
  porArma: boolean;
  /** Dados que somam ao golpe, como "+2d4 de dano de Fogo nos ataques". */
  dano: { dados: string; tipo: string }[];
  acerto: number;
  defesa: number;
  /** O dano do próprio poder, como a Bola de Fogo (4d4 de Fogo). */
  proprio: { dados: string; tipo: string } | null;
};

const PALAVRA_SEM_TIPO = new Set(["em", "no", "nos", "na", "nas", "por", "ao", "aos", "e", "a", "o", "contra", "até", "para", "durante", "adicional"]);

/** Lê do texto os bônus que dá para somar sozinho quando o poder está ligado. */
export function bonusDoTexto(texto: string | null | undefined): BonusPoder {
  const r: BonusPoder = { porArma: false, dano: [], acerto: 0, defesa: 0, proprio: null };
  if (!texto) return r;
  const t = texto.replace(/\s+/g, " ");
  r.porArma = /escolha uma arma|contra um alvo/i.test(t);

  for (const m of t.matchAll(/(?:\+\s?|adiciona\s+\+?|b[oô]nus\s+de\s+\+?)(\d+d\d+)\s+(?:b[oô]nus\s+)?de\s+dano(?:\s+(?:de\s+)?([A-Za-zÀ-ú]+))?/gi)) {
    const tipo = m[2] && !PALAVRA_SEM_TIPO.has(m[2].toLowerCase()) ? m[2].toLowerCase() : "";
    r.dano.push({ dados: m[1].toLowerCase(), tipo });
  }
  for (const m of t.matchAll(/\+\s?(\d+)\s+(?:em|nas|nos)\s+(?:jogadas\s+de\s+|testes\s+de\s+)?ataques?\b/gi)) {
    r.acerto += Number(m[1]);
  }
  for (const m of t.matchAll(/\+\s?(\d+)\s+de\s+(?:Armadura|Defesa)\b/gi)) r.defesa += Number(m[1]);
  for (const m of t.matchAll(/defesa\s+em\s+\+\s?(\d+)/gi)) r.defesa += Number(m[1]);

  if (r.dano.length === 0) {
    const m = /(?:^|[^+\dd])(\d+d\d+)\s+(?:de\s+)?dano(?:\s+(?:de\s+)?([A-Za-zÀ-ú]+))?/i.exec(t);
    if (m) {
      const tipo = m[2] && !PALAVRA_SEM_TIPO.has(m[2].toLowerCase()) ? m[2].toLowerCase() : "";
      r.proprio = { dados: m[1].toLowerCase(), tipo };
    }
  }
  return r;
}
