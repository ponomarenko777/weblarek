import { BaseCardView, CardViewData } from "./BaseCardView";
import { categoryMap } from "../../utils/constants";
import { resolveImagePath } from "../../utils/utils";
import { events } from "../base/Events";

export class CatalogCardView extends BaseCardView {
  private imageEl: HTMLImageElement;
  private categoryEl: HTMLElement;

  constructor(private data: CardViewData) {
    super("card-catalog");

    this.imageEl = this.element.querySelector(".card__image")!;
    this.categoryEl = this.element.querySelector(".card__category")!;

    this.render();
    this.attachEvents();
  }

  render() {
    this.setTitle(this.data.title);
    this.setPrice(this.data.price);

    this.imageEl.src = resolveImagePath(this.data.image);
    this.imageEl.alt = this.data.title;

    this.setCategory(this.data.category);
  }

  private attachEvents() {
    this.element.addEventListener("click", () => {
      events.emit("card:select", { id: this.data.id });
    });
  }

  private setCategory(category: string) {
    const entry = Object.values(categoryMap).find((c) => c.mod === category);
    this.categoryEl.textContent = entry?.label || category;
    this.categoryEl.className = `card__category card__category_${
      entry?.mod || "other"
    }`;
  }
}
