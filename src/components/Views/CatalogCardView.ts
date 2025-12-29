import { BaseCardView, CardViewData } from "./BaseCardView";
import { categoryMap } from "../../utils/constants";
import { events } from "../base/Events";

export class CatalogCardView extends BaseCardView {
  private categoryEl: HTMLElement;
  private id: string | null = null;

  constructor() {
    super("card-catalog");

    this.categoryEl = this.element.querySelector(".card__category")!;

    this.attachEvents();
  }

  render(data: CardViewData): HTMLElement {
    this.id = data.id;

    this.setTitle(data.title);
    this.setPrice(data.price);

    this.setImage(data.image, data.title);

    this.setCategory(data.category);

    return this.element;
  }

  private attachEvents(): void {
    this.element.addEventListener("click", () => {
      if (this.id) {
        events.emit("card:select", { id: this.id });
      }
    });
  }

  private setCategory(category: string): void {
    const entry = categoryMap[category];

    this.categoryEl.textContent = entry?.label || category;
    this.categoryEl.className = `card__category card__category_${
      entry?.mod || "other"
    }`;
  }
}
