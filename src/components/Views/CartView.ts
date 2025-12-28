import { cloneTemplate } from "../../utils/dom";
import { events } from "../base/Events";

export class CartView {
  private element: HTMLElement;
  private listEl: HTMLElement;
  private totalEl: HTMLElement;
  private orderButton: HTMLButtonElement;

  constructor() {
    this.element = cloneTemplate<HTMLElement>("basket");
    this.listEl = this.element.querySelector(".basket__list")!;
    this.totalEl = this.element.querySelector(".basket__price")!;
    this.orderButton = this.element.querySelector(".basket__button")!;

    this.orderButton.addEventListener("click", () => {
      events.emit("cart:order");
    });
  }

  render(cards: HTMLElement[], total: number): void {
    this.listEl.innerHTML = "";
    cards.forEach((card) => this.listEl.append(card));

    this.totalEl.textContent = `${total} синапсов`;
    this.orderButton.disabled = cards.length === 0;
  }

  getElement(): HTMLElement {
    return this.element;
  }
}
