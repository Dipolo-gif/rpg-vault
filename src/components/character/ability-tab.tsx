"use client";

import { useState } from "react";
import { BookMarked, Plus } from "lucide-react";

import { AbilityList } from "@/components/character/ability-list";
import { AbilitySheet } from "@/components/character/ability-sheet";
import { ClassPicker } from "@/components/character/class-picker";
import { TalentPicker } from "@/components/character/talent-picker";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { AbilityRow } from "@/lib/database.types";
import {
  GRUPOS_PODER,
  grupoDoPoder,
  ORIGENS_KULOG,
  PODERES_KULOG,
  TALENTOS_KULOG,
} from "@/lib/kulog";
import type { SystemDef } from "@/lib/systems";

const TEXTOS = {
  classe: {
    titulo: "Habilidades de classe",
    descricao:
      "O que a classe dá em cada nível. Passiva vale sempre, ativa você liga na hora do uso.",
    botao: "Adicionar habilidade",
    vazio: "Nenhuma habilidade de classe ainda.",
  },
  fluxo: {
    titulo: "Fluxo",
    descricao:
      "Habilidades que o personagem tem por si, sem depender de item. Nem todo personagem tem.",
    botao: "Adicionar fluxo",
    vazio: "Este personagem não tem habilidades de fluxo.",
  },
  cla: {
    titulo: "Clã",
    descricao:
      "Habilidades que o personagem herda do clã, da linhagem ou da família. Passiva vale sempre, ativa você liga na hora do uso.",
    botao: "Adicionar habilidade de clã",
    vazio: "Nenhuma habilidade de clã ainda.",
  },
  talento: {
    titulo: "Talentos",
    descricao: "Talentos adquiridos ao longo da campanha.",
    botao: "Adicionar talento",
    vazio: "Nenhum talento ainda.",
  },
} as const;

export function AbilityTab({
  characterId,
  source,
  system,
  abilities,
  onToggle,
  onSaved,
  onDelete,
  onRecharge,
}: {
  characterId: string;
  source: "fluxo" | "talento" | "classe" | "cla";
  system: SystemDef;
  /** Lista completa: a aba filtra pela própria fonte. */
  abilities: AbilityRow[];
  onToggle: (ability: AbilityRow, next: boolean) => void;
  onSaved: (ability: AbilityRow, created: boolean) => void;
  onDelete: (ability: AbilityRow) => void;
  onRecharge: (ability: AbilityRow) => void;
}) {
  const [editing, setEditing] = useState<AbilityRow | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<AbilityRow | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const kulog = system.regras === "kulog";
  const texto =
    kulog && source === "fluxo"
      ? {
          titulo: "Poderes",
          descricao:
            "Mana por escola e custo, técnicas de Chi, Bênçãos e Materialização. Use \"Do guia\" para buscar por nome, escola ou custo (ex.: \"custo 4\", \"fogo\", \"chi\").",
          botao: "Adicionar à mão",
          vazio: "Nenhum poder ainda.",
        }
      : kulog && source === "cla"
      ? {
          titulo: "Raça e Tribo",
          descricao:
            "O Fortalecimento Racial e a Característica Tribal do personagem. Use \"Do guia\" para escolher entre as raças e tribos de Kulog.",
          botao: "Adicionar à mão",
          vazio: "Nenhuma raça ou tribo ainda.",
        }
      : TEXTOS[source];
  /** Clã só tem guia em Kulog, onde vira raça e tribo. */
  const temGuia =
    source === "talento" ||
    source === "classe" ||
    ((source === "cla" || source === "fluxo") && kulog);
  const todas = abilities.filter((ability) => ability.source === source);
  /** Kulog separa os Poderes em Mana, Chi, Bênção e Materialização. */
  const poderes = system.regras === "kulog" && source === "fluxo";
  const [grupo, setGrupo] = useState<string>("Mana");
  const contagem = new Map<string, number>();
  for (const ability of poderes ? todas : []) {
    const g = grupoDoPoder(ability.name, ability.description_text);
    contagem.set(g, (contagem.get(g) ?? 0) + 1);
  }
  const abas = poderes
    ? [...GRUPOS_PODER, ...(contagem.get("Outros") ? ["Outros"] : [])]
    : [];
  const minhas = poderes
    ? todas.filter(
        (ability) =>
          grupoDoPoder(ability.name, ability.description_text) === grupo,
      )
    : todas;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start gap-3">
        <div className="mr-auto">
          <h2 className="text-display text-lg font-semibold">
            {texto.titulo}
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              {todas.length}
            </span>
          </h2>
          <p className="mt-0.5 max-w-lg text-sm text-muted-foreground">
            {texto.descricao}
          </p>
        </div>
        <div className="flex gap-2">
          {temGuia && (
            <Button variant="outline" onClick={() => setPickerOpen(true)}>
              <BookMarked />
              Do guia
            </Button>
          )}
          <Button
            onClick={() => {
              setEditing(null);
              setSheetOpen(true);
            }}
          >
            <Plus />
            {texto.botao}
          </Button>
        </div>
      </div>

      {poderes && (
        <div className="flex flex-wrap gap-1.5 border-b border-border pb-3">
          {abas.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGrupo(g)}
              className={
                grupo === g
                  ? "rounded-full border border-primary bg-primary/15 px-3 py-1 text-sm text-primary"
                  : "rounded-full border border-border px-3 py-1 text-sm text-muted-foreground hover:text-foreground"
              }
            >
              {g === "Bênção" ? "Bênçãos" : g}
              <span className="ml-1.5 text-xs opacity-70">
                {contagem.get(g) ?? 0}
              </span>
            </button>
          ))}
        </div>
      )}

      <AbilityList
        abilities={minhas}
        onToggle={onToggle}
        onEdit={(ability) => {
          setEditing(ability);
          setSheetOpen(true);
        }}
        onDelete={setPendingDelete}
        onRecharge={onRecharge}
        emptyHint={texto.vazio}
      />

      <AbilitySheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        characterId={characterId}
        source={source}
        system={system}
        ability={editing}
        onSaved={onSaved}
      />

      {(source === "talento" ||
        ((source === "cla" || source === "fluxo") && kulog)) && (
        <TalentPicker
          open={pickerOpen}
          onOpenChange={setPickerOpen}
          characterId={characterId}
          jaTenho={todas.map((ability) => ability.name)}
          grupoInicial={poderes && grupo !== "Outros" ? grupo : undefined}
          onAdded={(ability) => onSaved(ability, true)}
          source={source}
          kind={source === "fluxo" ? "active" : "passive"}
          catalogo={
            kulog
              ? source === "cla"
                ? ORIGENS_KULOG
                : source === "fluxo"
                  ? PODERES_KULOG
                  : TALENTOS_KULOG
              : undefined
          }
          titulo={
            source === "fluxo"
              ? "Poderes de Kulog"
              : source === "cla"
              ? "Raças e tribos de Kulog"
              : kulog
                ? "Talentos de Kulog"
                : "Talentos do guia"
          }
        />
      )}

      {source === "classe" && (
        <ClassPicker
          open={pickerOpen}
          onOpenChange={setPickerOpen}
          characterId={characterId}
          system={system}
          existentes={minhas}
          onSaved={onSaved}
        />
      )}

      <AlertDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remover {pendingDelete?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Os efeitos dela saem da conta de combate. Não dá para desfazer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (pendingDelete) onDelete(pendingDelete);
                setPendingDelete(null);
              }}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              Remover
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
