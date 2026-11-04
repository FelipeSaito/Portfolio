"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { HYPERSPACE_EVENT } from "@/components/ui/Hyperspace/Hyperspace";
import { Icon } from "@/components/ui/Icon/Icon";
import { getProjects, getSite, profile } from "@/data";
import { homePath, projectPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { IconName } from "@/types";
import styles from "./CommandPalette.module.scss";

type CommandGroup = "navigation" | "projects" | "actions" | "social";

/** O que acontece ao escolher o comando. */
type CommandAction =
  | { type: "navigate"; href: string }
  | { type: "external"; href: string }
  | { type: "download"; href: string }
  | { type: "copy"; text: string }
  | { type: "event"; name: string };

interface Command {
  id: string;
  label: string;
  group: CommandGroup;
  icon: IconName;
  /** Palavras extras que também encontram o comando na busca. */
  keywords?: string;
  action: CommandAction;
}

const GROUP_ORDER: CommandGroup[] = ["navigation", "projects", "actions", "social"];

// Lista montada a partir de src/data: adicionar um projeto ou uma rede
// social já cria o comando automaticamente nos dois idiomas.
function buildCommands(locale: Locale): Command[] {
  const dict = getDictionary(locale);
  const site = getSite(locale);
  const t = dict.palette;

  const sections = [
    { label: dict.nav.home, id: dict.ids.home },
    { label: dict.nav.projects, id: dict.ids.projects },
    { label: dict.nav.education, id: dict.ids.education },
    { label: dict.nav.contact, id: dict.ids.contact },
  ];

  return [
    ...sections.map<Command>((section) => ({
      id: `nav-${section.id}`,
      label: section.label,
      group: "navigation",
      icon: "arrow-right",
      action: { type: "navigate", href: homePath(locale, section.id) },
    })),
    ...getProjects(locale).map<Command>((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      group: "projects",
      icon: "file",
      keywords: `${t.caseStudyKeywords} ${project.stack.join(" ")}`,
      action: { type: "navigate", href: projectPath(locale, project.slug) },
    })),
    {
      id: "copy-email",
      label: t.copyEmail,
      group: "actions",
      icon: "copy",
      keywords: `${t.copyEmailKeywords} ${profile.email}`,
      action: { type: "copy", text: profile.email },
    },
    {
      id: "resume",
      label: t.resume,
      group: "actions",
      icon: "download",
      keywords: t.resumeKeywords,
      action: { type: "download", href: site.resumeUrl },
    },
    {
      id: "hyperspace",
      label: t.hyperspace,
      group: "actions",
      icon: "rocket",
      keywords: t.hyperspaceKeywords,
      action: { type: "event", name: HYPERSPACE_EVENT },
    },
    ...profile.socials.map<Command>((social) => ({
      id: `social-${social.icon}`,
      label: social.label,
      group: "social",
      icon: social.icon,
      action: { type: "external", href: social.href },
    })),
  ];
}

const COMMANDS: Record<Locale, Command[]> = {
  pt: buildCommands("pt"),
  en: buildCommands("en"),
};

/** Remove acentos e deixa minúsculo: "formacoes" encontra "Formações". */
function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function filterCommands(commands: Command[], query: string): Command[] {
  const term = normalize(query.trim());
  const matches = term
    ? commands.filter((command) => normalize(`${command.label} ${command.keywords ?? ""}`).includes(term))
    : commands;
  // Mantém a ordem dos grupos para as setas seguirem a ordem da tela
  return GROUP_ORDER.flatMap((group) => matches.filter((command) => command.group === group));
}

function subscribeNothing() {
  return () => {};
}

/** Detecta Mac/iOS para mostrar ⌘ em vez de Ctrl. */
function useIsApple(): boolean {
  return useSyncExternalStore(
    subscribeNothing,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false,
  );
}

interface CommandPaletteProps {
  locale: Locale;
}

export function CommandPalette({ locale }: CommandPaletteProps) {
  const router = useRouter();
  const isApple = useIsApple();
  const t = getDictionary(locale).palette;
  const baseId = useId();
  const listId = `${baseId}-list`;
  const optionId = (command: Command) => `${baseId}-${command.id}`;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  /** Elemento que tinha o foco antes de abrir, para devolver ao fechar. */
  const returnFocus = useRef<HTMLElement | null>(null);

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState("");

  const filtered = filterCommands(COMMANDS[locale], query);
  const safeIndex = filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);
  const activeCommand = safeIndex >= 0 ? filtered[safeIndex] : undefined;
  const activeId = activeCommand ? optionId(activeCommand) : undefined;

  const close = useCallback(() => dialogRef.current?.close(), []);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setActiveIndex(0);
    dialog.showModal();
    inputRef.current?.focus();
  }, []);

  function showToast(message: string) {
    window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(""), 2500);
  }

  function runCommand(command: Command) {
    close();
    const { action } = command;

    switch (action.type) {
      case "navigate":
        router.push(action.href);
        break;
      case "external":
        window.open(action.href, "_blank", "noopener,noreferrer");
        break;
      case "download":
        window.location.href = action.href;
        break;
      case "copy":
        navigator.clipboard
          .writeText(action.text)
          .then(() => showToast(t.copied))
          .catch(() => showToast(t.copyFailed(action.text)));
        break;
      case "event":
        window.dispatchEvent(new CustomEvent(action.name));
        break;
    }
  }

  // Atalho global: Ctrl + K (Windows/Linux) ou ⌘ + K (Mac)
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, close]);

  // Mantém a opção ativa visível ao navegar com as setas
  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (filtered.length === 0) return;
    const last = filtered.length - 1;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex(safeIndex >= last ? 0 : safeIndex + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex(safeIndex <= 0 ? last : safeIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(last);
        break;
      case "Enter":
        event.preventDefault();
        if (activeCommand) runCommand(activeCommand);
        break;
    }
  }

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={open}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
      >
        <Icon name="search" size={16} />
        <span className={styles.trigger__label}>{t.button}</span>
        <kbd className={styles.trigger__kbd}>{isApple ? "⌘ K" : "Ctrl K"}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.palette}
        aria-label={t.dialogLabel}
        onClose={() => {
          // Devolve o foco para onde estava (ou tira do campo escondido)
          if (returnFocus.current && returnFocus.current !== document.body) returnFocus.current.focus();
          else inputRef.current?.blur();
        }}
        onClick={(event) => {
          // Clique no fundo escurecido fecha a paleta
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className={styles.palette__search}>
          <Icon name="search" size={18} className={styles["palette__search-icon"]} />
          <input
            ref={inputRef}
            className={styles.palette__input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            aria-label={t.inputLabel}
            placeholder={t.placeholder}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
          />
          <kbd className={styles.palette__esc}>Esc</kbd>
        </div>

        <div id={listId} role="listbox" aria-label={t.results} className={styles.palette__list}>
          {GROUP_ORDER.map((group) => {
            const items = filtered.filter((command) => command.group === group);
            if (items.length === 0) return null;
            const groupId = `${baseId}-group-${group}`;

            return (
              <div key={group} role="group" aria-labelledby={groupId} className={styles.palette__group}>
                <p id={groupId} className={styles["palette__group-title"]}>
                  {t.groups[group]}
                </p>
                {items.map((command) => {
                  const isActive = command === activeCommand;
                  return (
                    <div
                      key={command.id}
                      id={optionId(command)}
                      role="option"
                      aria-selected={isActive}
                      className={`${styles.palette__option} ${isActive ? styles["palette__option--active"] : ""}`}
                      onMouseMove={() => {
                        if (!isActive) setActiveIndex(filtered.indexOf(command));
                      }}
                      onClick={() => runCommand(command)}
                    >
                      <Icon name={command.icon} size={16} className={styles["palette__option-icon"]} />
                      <span className={styles["palette__option-label"]}>{command.label}</span>
                      {command.action.type === "external" && (
                        <span className={styles["palette__option-hint"]}>
                          <span aria-hidden="true">↗</span>
                          <span className="sr-only">{t.opensNewTab}</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}

          {filtered.length === 0 && <p className={styles.palette__empty}>{t.empty(query)}</p>}
        </div>

        <footer className={styles.palette__footer} aria-hidden="true">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> {t.hintNavigate}
          </span>
          <span>
            <kbd>Enter</kbd> {t.hintOpen}
          </span>
          <span>
            <kbd>Esc</kbd> {t.hintClose}
          </span>
        </footer>
      </dialog>

      <p
        className={`${styles.toast} ${toast ? styles["toast--visible"] : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </p>
    </>
  );
}
