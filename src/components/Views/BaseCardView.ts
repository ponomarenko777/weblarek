import { cloneTemplate } from "../../utils/dom";
import { resolveImagePath } from "../../utils/utils";

export interface CardViewData {
  id: string;
  title: string;
  price: number | null;
  category: string;
  image: string;
}

export abstract class BaseCardView {
  protected element: HTMLElement;
  protected titleEl: HTMLElement;
  protected priceEl: HTMLElement;
  protected imageEl: HTMLImageElement | null;

  protected constructor(templateId: string) {
    this.element = cloneTemplate(templateId);

    this.titleEl = this.element.querySelector(".card__title")!;
    this.priceEl = this.element.querySelector(".card__price")!;
    this.imageEl = this.element.querySelector(".card__image");
  }

  protected setTitle(title: string): void {
    this.titleEl.textContent = title;
  }

  protected setPrice(price: number | null): void {
    this.priceEl.textContent =
      price === null ? "Бесценно" : `${price} синапсов`;
  }

  protected setImage(image: string, alt = ""): void {
    if (!this.imageEl) return;

    this.imageEl.src = resolveImagePath(image);
    this.imageEl.alt = alt;
  }

  getElement(): HTMLElement {
    return this.element;
  }
}
