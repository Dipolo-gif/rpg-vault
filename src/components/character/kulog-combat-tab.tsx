"use client";

import { useMemo, useState } from "react";
import {
  Flame,
  HeartPulse,
  Loader2,
  Plus,
  Save,
  Shield,
  Swords,
  Trash2,
  Wind,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { apiFetch, apiJson } from "@/lib/client-api";
import type {
  AbilityRow,
  CharacterStatsRow,
  MagicItemWithUrl,
} from "@/lib/database.types";
import {
  diceProblems,
  diceRange,
  formatDice,
  mergeDice,
  parseDice,
} from "@/lib/dice";
import {
  attributeMod,
  collectActiveSources,
  effectiveAttributes,
  formatMod,
  listWeapons,
  readCombat,
  type CombatBlock,
  type LooseWeapon,
} from "@/lib/effects";
import { bonusDoTexto, custoDoPoder } from "@/lib/kulog";
import type { SystemDef } from "@/lib/systems";
import { cn } from "@/lib/utils";
import { readVital, type VitalValue } from "@/lib/vitals";

/**
 * Combate de Terras de Kulog. Só é usado por fichas do sistema Kulog: os
 * outros sistemas continuam com a aba Combate de sempre.
 *
 * Regras do Livro do Jogador:
 *  - ataque: 1d20 + atributo contra a Defesa do alvo (FOR corpo a corpo,
 *    DES armas leves ou à distância, atributo mágico nas magias);
 *  - dano: dado da arma (sem arma, 1d10 base da classe) + poderes ligados;
 *  - iniciativa: 1d20 + Destreza;
 *  - Ação Bônus e Esquiva custam 1 de Mana;
 *  - Estado de Chi dura 15 turnos, e 1 ponto de Chi vira 1 dado extra;
 *  - Vida em 0: o personagem cai incapacitado.
 */

const MODOS = [
  { key: "for", titulo: "Corpo a corpo", ajuda: "Força" },
  { key: "des", titulo: "Leve ou à distância", ajuda: "Destreza" },
  { key: "int", titulo: "Mágico (INT)", ajuda: "Inteligência" },
  { key: "sab", titulo: "Mágico (SAB)", ajuda: "Sabedoria" },
  { key: "car", titulo: "Mágico (CAR)", ajuda: "Carisma" },
] as const;

const DANO_BASE = "1d10";
const TURNOS_CHI = 15;

export function KulogCombatTab({
  characterId,
  system,
  stats,
  onStatsChange,
  items,
  abilities,
}: {
  characterId: string;
  system: SystemDef;
  stats: CharacterStatsRow;
  onStatsChange: (stats: CharacterStatsRow) => void;
  items: MagicItemWithUrl[];
  abilities: AbilityRow[];
}) {
  const [combat, setCombat] = useState<CombatBlock>(() =>
    readCombat(stats.combat),
  );
  const [saving, setSaving] = useState(false);
  const [gravandoVital, setGravandoVital] = useState(false);
  const [dano, setDano] = useState("");
  /** Turnos que faltam no Estado de Chi. Vale para a sessão aberta. */
  const [turnosChi, setTurnosChi] = useState(0);
  /** Pontos de Chi convertidos em dados para o próximo golpe. */
  const [dadosChi, setDadosChi] = useState(0);
  /** Modo de ataque de um poder "escolha uma arma", como a Maestria Armada. */
  const [modoPoder, setModoPoder] = useState<string | null>(null);

  const dirty =
    JSON.stringify(combat) !== JSON.stringify(readCombat(stats.combat));

  const fontes = useMemo(
    () => collectActiveSources(items, abilities),
    [items, abilities],
  );
  const atributos = useMemo(
    () => effectiveAttributes(stats.attributes ?? {}, fontes),
    [stats.attributes, fontes],
  );
  const mod = (key: string) => attributeMod(atributos[key]);

  /**
   * Poderes ativos ligados: o que o texto do guia diz que soma (dado no
   * golpe, acerto, Defesa) entra sozinho, a não ser que a habilidade já
   * tenha esse número preenchido à mão nos efeitos.
   */
  const ligados = useMemo(
    () =>
      abilities
        .filter(
          (a) => a.source !== "item" && a.kind === "active" && a.is_active,
        )
        .map((a) => {
          const efeitos = (a.effects ?? {}) as {
            dano?: unknown[];
            acerto?: number;
            ca?: number;
          };
          const lido = bonusDoTexto(a.description_text);
          return {
            id: a.id,
            nome: a.name,
            custo: custoDoPoder(a.description_text),
            dano: efeitos.dano?.length ? [] : lido.dano,
            acerto: typeof efeitos.acerto === "number" ? 0 : lido.acerto,
            defesa: typeof efeitos.ca === "number" ? 0 : lido.defesa,
            proprio: lido.proprio,
            porArma: lido.porArma,
          };
        }),
    [abilities],
  );

  const def = (key: string) =>
    system.vitals.find((v) => v.key === key) ?? {
      key,
      label: key,
      hasMax: false,
      bar: "",
    };
  const vida = readVital(stats.vitals, def("vida"));
  const mana = readVital(stats.vitals, def("mana"));
  const chi = readVital(stats.vitals, def("chi"));
  const incapacitado = readVital(stats.vitals, def("incapacitado"));

  /* ---------------- números ---------------- */

  const especiais = ligados.filter((l) => l.porArma);
  const especial = especiais.find((l) => l.id === modoPoder) ?? null;
  /** Bônus que valem agora: os gerais, mais o do modo especial escolhido. */
  const valendo = ligados.filter((l) => !l.porArma || l.id === especial?.id);

  const somaFontes = (campo: "acerto" | "ca") => [
    ...fontes
      .filter((f) => typeof f.effects[campo] === "number")
      .map((f) => ({ label: f.label, valor: f.effects[campo] as number })),
    ...valendo
      .filter((l) => (campo === "ca" ? l.defesa : l.acerto) !== 0)
      .map((l) => ({
        label: l.nome,
        valor: campo === "ca" ? l.defesa : l.acerto,
      })),
  ];

  const defesaFontes = somaFontes("ca");
  const defesa =
    combat.ca_base + defesaFontes.reduce((t, f) => t + f.valor, 0);

  const iniciativa = combat.iniciativa_base || mod("des");

  const armas = listWeapons(combat, items).filter((a) => a.disponivel);
  const armaAtiva =
    armas.find((a) => a.key === combat.arma_ativa) ?? armas[0] ?? null;

  const modoKey = armaAtiva?.atributo || combat.atributo_ataque || "for";
  const modo = MODOS.find((m) => m.key === modoKey) ?? MODOS[0];
  const acertoFontes = somaFontes("acerto");
  const acertoBonus =
    mod(modo.key) +
    combat.acerto_base +
    acertoFontes.reduce((t, f) => t + f.valor, 0);

  const dadoArma = armaAtiva?.dados?.trim() || DANO_BASE;
  const ladoChi = parseDice(dadoArma).dice[0]?.sides ?? 10;
  const parcelasDano = [
    {
      label: armaAtiva ? armaAtiva.nome || "Arma" : "Dano base da classe",
      dados: dadoArma,
    },
    ...fontes.flatMap((f) =>
      (f.effects.dano ?? [])
        .filter((p) => p.dados?.trim())
        .map((p) => ({ label: f.label, dados: p.dados })),
    ),
    ...valendo.flatMap((l) =>
      l.dano.map((p) => ({
        label: `${l.nome}${p.tipo ? ` (${p.tipo})` : ""}`,
        dados: p.dados,
      })),
    ),
    ...(dadosChi > 0
      ? [{ label: `Chi (${dadosChi} ponto${dadosChi > 1 ? "s" : ""})`, dados: `${dadosChi}d${ladoChi}` }]
      : []),
  ];
  const expressao = mergeDice(...parcelasDano.map((p) => parseDice(p.dados)));
  const faixa = diceRange(expressao);

  /* ---------------- gravação ---------------- */

  async function gravarVitais(
    mudancas: Record<string, VitalValue>,
    aviso?: string,
  ) {
    setGravandoVital(true);
    try {
      const payload = await apiFetch<{ stats: CharacterStatsRow }>(
        `/api/characters/${characterId}/stats`,
        apiJson("PUT", { vitals: { ...(stats.vitals ?? {}), ...mudancas } }),
      );
      onStatsChange(payload.stats);
      if (aviso) toast.success(aviso);
      return true;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Falha ao salvar");
      return false;
    } finally {
      setGravandoVital(false);
    }
  }

  function gastar(recurso: "mana" | "chi", valor: VitalValue, qtd: number, oque: string) {
    if (valor.current < qtd) {
      toast.error(`${recurso === "mana" ? "Mana" : "Chi"} insuficiente para ${oque}`);
      return Promise.resolve(false);
    }
    return gravarVitais(
      { [recurso]: { ...valor, current: valor.current - qtd } },
      `${oque}: −${qtd} ${recurso === "mana" ? "Mana" : "Chi"}`,
    );
  }

  async function aplicarDano(sinal: 1 | -1) {
    const valor = Math.abs(Number(dano));
    if (!Number.isFinite(valor) || valor === 0) return;
    const nova = vida.current - sinal * valor;
    const limitada = vida.max != null ? Math.min(nova, vida.max) : nova;
    const caiu = sinal === 1 && vida.current > 0 && limitada <= 0;
    const ok = await gravarVitais(
      {
        vida: { ...vida, current: limitada },
        ...(caiu
          ? { incapacitado: { ...incapacitado, current: incapacitado.current + 1 } }
          : {}),
      },
      caiu
        ? `Vida em ${limitada}: incapacitado (${incapacitado.current + 1}ª vez)`
        : sinal === 1
          ? `−${valor} de Vida`
          : `+${valor} de Vida`,
    );
    if (ok) setDano("");
  }

  async function save() {
    setSaving(true);
    try {
      const payload = await apiFetch<{ stats: CharacterStatsRow }>(
        `/api/characters/${characterId}/stats`,
        apiJson("PUT", { combat }),
      );
      onStatsChange(payload.stats);
      toast.success("Combate salvo");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Falha ao salvar");
    } finally {
      setSaving(false);
    }
  }

  function setWeapon(index: number, patch: Partial<LooseWeapon>) {
    setCombat((current) => {
      const lista = [...current.armas];
      lista[index] = { ...lista[index], ...patch };
      return { ...current, armas: lista };
    });
  }

  /* ---------------- tela ---------------- */

  const barra = (v: VitalValue, cor: string) =>
    v.max ? (
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all", cor)}
          style={{ width: `${Math.max(0, Math.min(100, (v.current / v.max) * 100))}%` }}
        />
      </div>
    ) : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Swords className="size-4 text-primary" />
        <h2 className="text-display mr-auto text-lg font-semibold">
          Combate · Kulog
        </h2>
        <Button onClick={save} disabled={saving || !dirty} size="sm">
          {saving ? <Loader2 className="animate-spin" /> : <Save className="size-3.5" />}
          Salvar
        </Button>
      </div>

      {/* Defesa, iniciativa e ataque */}
      <section className="grid gap-3 sm:grid-cols-3">
        <div className="vault-panel rounded-2xl border border-border bg-card p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs tracking-widest text-muted-foreground uppercase">
              Defesa
            </span>
            <span className="text-display text-3xl font-semibold text-primary">
              {defesa}
            </span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {combat.ca_base} na aba Ficha (10 + CON + armadura)
            {defesaFontes.map((f) => (
              <span key={f.label} className="block">
                {f.label} {formatMod(f.valor)}
              </span>
            ))}
          </p>
          <p className="mt-1 text-[0.7rem] text-muted-foreground">
            É o número que o inimigo precisa tirar para te acertar.
          </p>
        </div>

        <div className="vault-panel rounded-2xl border border-border bg-card p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs tracking-widest text-muted-foreground uppercase">
              Iniciativa
            </span>
            <span className="text-display text-2xl font-semibold text-primary">
              1d20 {formatMod(iniciativa)}
            </span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            1d20 + Destreza. Maior resultado age primeiro.
          </p>
        </div>

        <div className="vault-panel rounded-2xl border border-primary/40 bg-card p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs tracking-widest text-muted-foreground uppercase">
              Ataque
            </span>
            <span className="text-display text-2xl font-semibold text-primary">
              1d20 {formatMod(acertoBonus)}
            </span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {especial && (
              <span className="mr-1 text-amber-300">
                ⚔ {especial.nome.replace(/^.+?\d+:\s*/, "")} ·
              </span>
            )}
            {modo.ajuda} {formatMod(mod(modo.key))}
            {combat.acerto_base !== 0 && ` · bônus ${formatMod(combat.acerto_base)}`}
            {acertoFontes.map((f) => ` · ${f.label} ${formatMod(f.valor)}`).join("")}
          </p>
          <p className="mt-1 text-[0.7rem] text-muted-foreground">
            Acerta se igualar ou passar a Defesa do alvo.
          </p>
        </div>
      </section>

      {/* Recursos e ações rápidas */}
      <section className="vault-panel rounded-2xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center gap-2">
          <h3 className="text-display mr-auto text-base font-semibold">
            Recursos do turno
          </h3>
          {gravandoVital && <Loader2 className="size-3.5 animate-spin text-muted-foreground" />}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {(
            [
              ["Vida", vida, "bg-rose-500"],
              ["Mana", mana, "bg-sky-500"],
              ["Chi", chi, "bg-amber-500"],
            ] as const
          ).map(([nome, v, cor]) => (
            <div key={nome} className="rounded-xl border border-border p-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm">{nome}</span>
                <span className="font-mono text-sm">
                  {v.current}
                  {v.max != null && <span className="text-muted-foreground"> / {v.max}</span>}
                </span>
              </div>
              {barra(v, cor)}
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Input
            type="number"
            min={0}
            value={dano}
            onChange={(e) => setDano(e.target.value)}
            placeholder="valor"
            className="w-24 font-mono"
            aria-label="Valor de dano ou cura"
          />
          <Button size="sm" variant="outline" disabled={gravandoVital} onClick={() => aplicarDano(1)}>
            <HeartPulse className="size-3.5" />
            Tomar dano
          </Button>
          <Button size="sm" variant="outline" disabled={gravandoVital} onClick={() => aplicarDano(-1)}>
            <Plus className="size-3.5" />
            Curar
          </Button>
          <span className="ml-auto text-xs text-muted-foreground">
            Incapacitado: <b className="font-mono text-foreground">{incapacitado.current}</b> de 5
          </span>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <Button
            variant="secondary"
            disabled={gravandoVital}
            onClick={() => gastar("mana", mana, 1, "Ação Bônus")}
            className="h-auto flex-col items-start gap-0.5 py-2 text-left"
          >
            <span className="flex items-center gap-1.5 font-semibold">
              <Zap className="size-3.5" /> Ação Bônus · 1 Mana
            </span>
            <span className="text-[0.7rem] font-normal text-muted-foreground">
              segunda ação, fortalecer ataque ou ação rápida
            </span>
          </Button>
          <Button
            variant="secondary"
            disabled={gravandoVital}
            onClick={() => gastar("mana", mana, 1, "Esquiva")}
            className="h-auto flex-col items-start gap-0.5 py-2 text-left"
          >
            <span className="flex items-center gap-1.5 font-semibold">
              <Wind className="size-3.5" /> Esquiva · 1 Mana
            </span>
            <span className="text-[0.7rem] font-normal text-muted-foreground">
              teste 1d20 {formatMod(mod("des"))} (Destreza); não vale contra área
            </span>
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              if (turnosChi > 0) {
                setTurnosChi((t) => Math.max(0, t - 1));
                if (turnosChi === 1) toast("Estado de Chi terminou");
              } else {
                setTurnosChi(TURNOS_CHI);
                toast.success("Estado de Chi ativado: 15 turnos");
              }
            }}
            className={cn(
              "h-auto flex-col items-start gap-0.5 py-2 text-left",
              turnosChi > 0 && "ring-1 ring-amber-500/60",
            )}
          >
            <span className="flex items-center gap-1.5 font-semibold">
              <Flame className="size-3.5" />
              {turnosChi > 0 ? `Estado de Chi · ${turnosChi} turnos` : "Ativar Estado de Chi"}
            </span>
            <span className="text-[0.7rem] font-normal text-muted-foreground">
              {turnosChi > 0
                ? "clique ao fim de cada turno para descontar"
                : "ação bônus; uma vez por descanso longo"}
            </span>
          </Button>
          <Button
            variant="secondary"
            disabled={gravandoVital || turnosChi === 0}
            onClick={async () => {
              if (await gastar("chi", chi, 1, "Chi em dado")) setDadosChi((n) => n + 1);
            }}
            className="h-auto flex-col items-start gap-0.5 py-2 text-left"
          >
            <span className="flex items-center gap-1.5 font-semibold">
              <Shield className="size-3.5" /> Chi em dado · 1 Chi
            </span>
            <span className="text-[0.7rem] font-normal text-muted-foreground">
              {turnosChi === 0
                ? "ative o Estado de Chi primeiro"
                : `+1d${ladoChi} no próximo golpe`}
            </span>
          </Button>
        </div>
      </section>

      {/* Modo de ataque */}
      <section>
        <h3 className="text-display mb-2 text-base font-semibold">Modo de ataque</h3>
        <div className="flex flex-wrap gap-1.5">
          {MODOS.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => setCombat((c) => ({ ...c, atributo_ataque: m.key }))}
              className={cn(
                "rounded-full border px-3 py-1 text-sm",
                (combat.atributo_ataque || "for") === m.key
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {m.titulo}
              <span className="ml-1.5 font-mono text-xs opacity-70">
                {formatMod(mod(m.key))}
              </span>
            </button>
          ))}
        </div>
        {especiais.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground">Modos de poder:</span>
            {especiais.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setModoPoder((atual) => (atual === l.id ? null : l.id))}
                className={cn(
                  "rounded-full border px-3 py-1 text-sm",
                  especial?.id === l.id
                    ? "border-amber-500 bg-amber-500/15 text-amber-300"
                    : "border-amber-500/40 text-amber-300/80 hover:text-amber-200",
                )}
              >
                ⚔ {l.nome.replace(/^.+?\d+:\s*/, "")}
                <span className="ml-1.5 font-mono text-xs opacity-80">
                  {[
                    l.acerto && `${formatMod(l.acerto)} acerto`,
                    ...l.dano.map((d) => `+${d.dados}`),
                  ]
                    .filter(Boolean)
                    .join(" ")}
                </span>
              </button>
            ))}
            <span className="text-[0.7rem] text-muted-foreground">
              vale só para a arma ou o alvo escolhido; clique de novo para sair
            </span>
          </div>
        )}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Bônus de acerto</span>
          <Input
            type="number"
            value={combat.acerto_base}
            onChange={(e) =>
              setCombat((c) => ({ ...c, acerto_base: Number(e.target.value) || 0 }))
            }
            className="w-20 text-center font-mono"
            aria-label="Bônus de acerto"
          />
          <span className="text-xs text-muted-foreground">
            Fortalecimento (+1 por compra de 2 XP) e outros bônus fixos.
          </span>
        </div>
      </section>

      {/* Dano */}
      <section className="vault-panel rounded-2xl border border-primary/40 bg-card p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-display mr-auto text-base font-semibold">
            Dano
            {especial && (
              <span className="ml-2 text-sm font-normal text-amber-300">
                ⚔ {especial.nome.replace(/^.+?\d+:\s*/, "")}
              </span>
            )}
          </h3>
          {armas.length > 1 && (
            <select
              value={armaAtiva?.key ?? ""}
              onChange={(e) => setCombat((c) => ({ ...c, arma_ativa: e.target.value }))}
              className="h-8 rounded-md border border-border bg-background px-2 text-sm"
              aria-label="Arma em uso"
            >
              {armas.map((a) => (
                <option key={a.key} value={a.key}>
                  {a.nome || "Arma sem nome"} ({a.dados})
                </option>
              ))}
            </select>
          )}
        </div>
        <p className="text-display mt-2 font-mono text-3xl font-semibold text-primary">
          {formatDice(expressao) || DANO_BASE}
        </p>
        <p className="text-xs text-muted-foreground">
          de {faixa.min} a {faixa.max}
        </p>
        <ul className="mt-3 space-y-0.5 text-xs text-muted-foreground">
          {parcelasDano.map((p, i) => (
            <li key={i} className="flex justify-between gap-2">
              <span className="truncate">{p.label}</span>
              <span className="font-mono">{p.dados}</span>
            </li>
          ))}
        </ul>
        {dadosChi > 0 && (
          <Button size="xs" variant="ghost" className="mt-2" onClick={() => setDadosChi(0)}>
            Golpe dado: zerar dados de Chi
          </Button>
        )}
        <p className="mt-3 text-[0.7rem] text-muted-foreground">
          Sem arma, vale o dano base da classe ({DANO_BASE}). Poderes ligados na
          aba Poderes, e itens equipados, somam aqui. Rank e propriedades da
          Materialização entram como o Mestre combinar.
        </p>
      </section>

      {/* Poderes ligados */}
      <section className="vault-panel rounded-2xl border border-border bg-card p-4">
        <h3 className="text-display text-base font-semibold">Poderes ligados</h3>
        {ligados.length === 0 ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Nenhum poder ativo agora. Ligue nas abas Poderes ou Classe: o custo
            sai da Mana ou do Chi na hora, e o bônus aparece aqui.
          </p>
        ) : (
          <ul className="mt-2 space-y-1.5 text-sm">
            {ligados.map((l) => (
              <li key={l.id} className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-medium">{l.nome}</span>
                {l.custo && (
                  <span className="text-xs text-muted-foreground">
                    {l.custo.valor} {l.custo.recurso === "chi" ? "Chi" : "Mana"}
                  </span>
                )}
                <span className="ml-auto font-mono text-xs text-primary">
                  {[
                    l.proprio && `${l.proprio.dados}${l.proprio.tipo ? ` ${l.proprio.tipo}` : ""}`,
                    ...l.dano.map((d) => `+${d.dados} no golpe`),
                    l.acerto && `${formatMod(l.acerto)} acerto`,
                    l.defesa && `${formatMod(l.defesa)} Defesa`,
                  ]
                    .filter(Boolean)
                    .join(" · ") || "efeito no texto"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Armas */}
      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <h3 className="text-display mr-auto text-base font-semibold">Armas</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setCombat((c) => ({
                ...c,
                armas: [...c.armas, { id: crypto.randomUUID(), nome: "", dados: "", tipo: "" }],
              }))
            }
          >
            <Plus className="size-3.5" />
            Arma
          </Button>
        </div>
        {combat.armas.length === 0 && (
          <p className="text-xs text-muted-foreground">
            Pelo livro, todo ser vivo começa com uma arma simples (1d12) e
            armadura leve (+2 de Defesa). Itens do Inventário marcados como arma
            já aparecem no Dano.
          </p>
        )}
        {combat.armas.map((weapon, index) => {
          const problemas = diceProblems(weapon.dados);
          return (
            <div key={weapon.id} className="rounded-xl border border-border bg-card p-3">
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  value={weapon.nome}
                  onChange={(e) => setWeapon(index, { nome: e.target.value })}
                  placeholder="Arma simples"
                  className="w-44"
                  aria-label="Nome da arma"
                />
                <Input
                  value={weapon.dados}
                  onChange={(e) => setWeapon(index, { dados: e.target.value })}
                  placeholder="1d12"
                  className="w-24 font-mono"
                  aria-label="Dado de dano"
                />
                <Input
                  value={weapon.tipo}
                  onChange={(e) => setWeapon(index, { tipo: e.target.value })}
                  placeholder="físico"
                  className="w-32"
                  aria-label="Tipo do dano"
                />
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Remover arma"
                  onClick={() =>
                    setCombat((c) => ({
                      ...c,
                      armas: c.armas.filter((w) => w.id !== weapon.id),
                      arma_ativa: c.arma_ativa === `avulsa:${weapon.id}` ? null : c.arma_ativa,
                    }))
                  }
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
              {problemas.length > 0 && (
                <p className="mt-1 text-xs text-destructive">Não entendi: {problemas.join(", ")}</p>
              )}
              <Textarea
                value={weapon.descricao ?? ""}
                onChange={(e) => setWeapon(index, { descricao: e.target.value })}
                placeholder="Leve, média ou pesada; alcance; o que a mesa combinou"
                maxLength={2000}
                className="mt-2 min-h-12 text-sm"
                aria-label="Descrição da arma"
              />
            </div>
          );
        })}
      </section>
    </div>
  );
}
