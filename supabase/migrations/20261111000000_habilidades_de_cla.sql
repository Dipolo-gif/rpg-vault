-- =====================================================================
-- RPG VAULT :: habilidades de clã
-- =====================================================================

-- Habilidade de clã entra como mais uma fonte, ao lado de item, fluxo,
-- talento e classe. Soma do mesmo jeito: passiva vale sempre, ativa
-- precisa ser ligada. Só acrescenta um valor ao enum.
alter type public.ability_source add value if not exists 'cla';
