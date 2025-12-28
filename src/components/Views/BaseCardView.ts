import { cloneTemplate } from "../../utils/dom";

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

  protected constructor(templateId: string) {
    this.element = cloneTemplate(templateId);
    this.titleEl = this.element.querySelector(".card__title")!;
    this.priceEl = this.element.querySelector(".card__price")!;
  }

  protected setTitle(title: string): void {
    this.titleEl.textContent = title;
  }

  protected setPrice(price: number | null): void {
    this.priceEl.textContent =
      price === null ? "Бесценно" : `${price} синапсов`;
  }

  getElement(): HTMLElement {
    return this.element;
  }
}
