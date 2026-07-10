import { App, TFile, TFolder, setIcon } from "obsidian";
import { dailySummariesFolderPath } from "../utils/dateUtils";

export class DailyPrepLink {
  private containerEl: HTMLElement;
  private app: App;
  private onClick: (file: TFile) => void;

  constructor(
    parentEl: HTMLElement,
    app: App,
    onClick: (file: TFile) => void,
  ) {
    this.containerEl = parentEl.createDiv({ cls: "rays-daily-prep-link" });
    this.app = app;
    this.onClick = onClick;
  }

  async update(dateStr: string) {
    this.containerEl.empty();
    this.containerEl.removeClass("rays-daily-prep-link-visible");

    const folder = this.app.vault.getAbstractFileByPath(dailySummariesFolderPath());
    if (!(folder instanceof TFolder)) return;

    const file = folder.children.find(
      (f): f is TFile => f instanceof TFile && f.extension === "md" && f.basename.startsWith(dateStr)
    );
    if (!file) return;

    this.containerEl.addClass("rays-daily-prep-link-visible");
    const link = this.containerEl.createEl("a", { cls: "rays-daily-prep-link-anchor" });
    const iconSpan = link.createSpan({ cls: "rays-daily-prep-link-icon" });
    setIcon(iconSpan, "clipboard-list");
    link.createSpan({ text: "Daily Prep" });
    link.addEventListener("click", (e) => {
      e.preventDefault();
      this.onClick(file);
    });
  }

  destroy() {
    this.containerEl.remove();
  }
}
