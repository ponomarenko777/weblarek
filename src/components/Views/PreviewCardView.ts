import { BaseCardView, CardViewData } from "./BaseCardView";
import { events } from "../base/Events";

export type PreviewCardData = CardViewData & {
  inCart: boolean;
};

export class PreviewCardView extends BaseCardView {
  private buttonEl: HTMLButtonElement;

  constructor() {
    super("card-preview");

    this.buttonEl = this.element.querySelector(".card__button")!;
  }

  render(data: PreviewCardData): HTMLElement {
    this.setTitle(data.title);
    this.setPrice(data.price);
    this.setImage(data.image, data.title);

    if (data.price === null) {
      this.buttonEl.disabled = true;
      this.buttonEl.textContent = "Недоступно";
      this.buttonEl.onclick = null;
      return this.element;
    }

    this.buttonEl.disabled = false;

    if (data.inCart) {
      this.buttonEl.textContent = "Удалить из корзины";
      this.buttonEl.onclick = () =>
        events.emit("cart:remove-by-id", { id: data.id });
    } else {
      this.buttonEl.textContent = "Купить";
      this.buttonEl.onclick = () => events.emit("cart:add", data);
    }

    return this.element;
  }
}
