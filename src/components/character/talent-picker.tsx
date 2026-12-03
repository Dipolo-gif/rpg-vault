"use client";

import { useEffect, useMemo, useState } from "react";
import { BookMarked, Check, Loader2, Search, TriangleAlert } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { apiFetch, apiJson } from "@/lib/client-api";
import type { AbilityRow } from "@/lib/database.types";
import { describeEffects, readEffects } from "@/lib/effects";
import { grupoDoSelo, type ItemGuia } from "@/lib/kulog";
import { buscaTalentos, type TalentoCatalogo } from "@/lib/talents";
import { cn } from "@/lib/utils";

/**
 * Escolher um talento do guia da mesa.
 *
 * O que dá para ligar sozinho (aumento de atributo, proficiência em perícia)
 * já vem preenchido, então a aba Perícias e a aba Combate mudam na hora que o
 * talento entra. O que depende de escolha sua aparece como aviso.
 */
export function TalentPicker({
  open,
  onOpenChange,
  characterId,
  jaTenho,
  onAdded,
  catalogo,
  source = "talento",
  kind = "passive",
  titulo = "Talentos do guia",
  grupoInicial,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  characterId: string;
  /** Nomes que o personagem já tem, para não repetir. */
  jaTenho: string[];
  onAdded: (ability: AbilityRow) => void;
  /** Lista própria do sistema. Sem ela, vale o guia de talentos de D&D. */
  catalogo?: ItemGuia[];
  /** Aba onde o item entra. */
  source?: "talento" | "cla" | "fluxo";
  /** Poderes entram como ativos; talentos e origens, como passivos. */
  kind?: "active" | "passive";
  titulo?: string;
  /** Abre já filtrado num grupo do selo, como "Chi". */
  grupoInicial?: string;
}) {
  const [busca, setBusca] = useState("");
  const [salvando, setSalvando] = useState<string | null>(null);

  const total = catalogo ? catalogo.length : buscaTalentos("").length;
  const grupos = useMemo(() => {
    const vistos = new Set<string>();
    for (const item of catalogo ?? []) vistos.add(grupoDoSelo(item.selo));
    return [...vistos].filter(Boolean);
  }, [catalogo]);
  const [grupo, setGrupo] = useState<string>("");
  useEffect(() => {
    if (open) setGrupo(grupoInicial ?? "");
  }, [open, grupoInicial]);

  const resultados = useMemo<ItemGuia[]>(() => {
    if (!catalogo) return buscaTalentos(busca);
    const termo = busca.trim().toLowerCase();
    const base = grupo
      ? catalogo.filter((t) => grupoDoSelo(t.selo) === grupo)
      : catalogo;
    if (!termo) return base;
    return base.filter(
      (t) =>
        t.nome.toLowerCase().includes(termo) ||
        t.texto.toLowerCase().includes(termo),
    );
  }, [busca, catalogo, grupo]);
  const tenho = useMemo(
    () => new Set(jaTenho.map((nome) => nome.toLowerCase())),
    [jaTenho],
  );

  async function adicionar(talento: TalentoCatalogo) {
    setSalvando(talento.key);
    try {
      const payload = await apiFetch<{ ability: AbilityRow }>(
        `/api/characters/${characterId}/abilities`,
        apiJson("POST", {
          source,
          kind,
          name: talento.nome,
          effects: talento.effects,
          description_html: paragrafos(talento),
          description_text: talento.texto,
        }),
      );
      onAdded(payload.ability);
      toast.success(`${talento.nome} adicionado`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Falha ao adicionar");
    } finally {
      setSalvando(null);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[80vh] flex-col sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-display flex items-center gap-2">
            <BookMarked className="size-4 text-primary" />
            {titulo}
          </DialogTitle>
          <DialogDescription>
            {resultados.length} de {total}. O que dá para calcular entra
            sozinho na ficha.
          </DialogDescription>
        </DialogHeader>

        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={busca}
            onChange={(event) => setBusca(event.target.value)}
            placeholder="Buscar por nome ou pelo que o talento faz"
            className="pl-8"
            autoFocus
          />
        </div>

        {grupos.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {["", ...grupos].map((g) => (
              <button
                key={g || "todos"}
                type="button"
                onClick={() => setGrupo(g)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs transition-colors",
                  grupo === g
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {g || "Todos"}
              </button>
            ))}
          </div>
        )}

        <div className="-mx-2 flex-1 space-y-2 overflow-y-auto px-2">
          {resultados.length === 0 && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Nada com esse termo.
            </p>
          )}

          {resultados.map((talento) => {
            const chips = describeEffects(readEffects(talento.effects));
            const possuo = tenho.has(talento.nome.toLowerCase());

            return (
              <div
                key={talento.key}
                className={cn(
                  "rounded-xl border border-border bg-card/60 p-3",
                  possuo && "opacity-60",
                )}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-display text-sm font-semibold">
                    {talento.nome}
                  </h4>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[0.65rem]",
                      talento.fonte === "campanha"
                        ? "border-primary/40 text-primary"
                        : "border-border text-muted-foreground",
                    )}
                  >
                    {talento.selo ??
                      (talento.fonte === "campanha" ? "guia da mesa" : "compêndio")}
                  </Badge>
                  {talento.requisito && (
                    <span className="text-[0.65rem] text-muted-foreground">
                      requer {talento.requisito}
                    </span>
                  )}

                  <Button
                    size="xs"
                    variant={possuo ? "ghost" : "outline"}
                    className="ml-auto"
                    disabled={possuo || salvando !== null}
                    onClick={() => adicionar(talento)}
                  >
                    {salvando === talento.key ? (
                      <Loader2 className="size-3 animate-spin" />
                    ) : possuo ? (
                      <Check className="size-3" />
                    ) : null}
                    {possuo ? "Já tenho" : "Adicionar"}
                  </Button>
                </div>

                {chips.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[0.7rem] text-emerald-300"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                )}

                {/* Espaço duplo separa partes do texto: custo, efeito, duração. */}
                <div className="mt-2 space-y-1 text-xs leading-relaxed text-muted-foreground">
                  {talento.texto
                    .split(/\s{2,}/)
                    .filter(Boolean)
                    .map((trecho, i) => (
                      <p key={i}>{trecho}</p>
                    ))}
                </div>

                {talento.avisos.map((aviso) => (
                  <p
                    key={aviso}
                    className="mt-1.5 flex items-start gap-1.5 text-[0.7rem] text-amber-300"
                  >
                    <TriangleAlert className="mt-0.5 size-3 shrink-0" />
                    {aviso}. Ajuste na mão depois de adicionar.
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** O texto do PDF vem com marcadores virando espaço duplo. */
function paragrafos(talento: TalentoCatalogo): string {
  return talento.texto
    .split(/\s{2,}/)
    .map((trecho) => trecho.trim())
    .filter(Boolean)
    .map((trecho) => `<p>${escapa(trecho)}</p>`)
    .join("");
}

function escapa(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
