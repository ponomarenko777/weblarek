import { BaseCardView } from "./BaseCardView";
import { CartItemData } from "./CartItemData";
import { events } from "../base/Events";

export class BasketCardView extends BaseCardView {
  private deleteButton: HTMLButtonElement;

  constructor(private data: CartItemData) {
    super("card-basket");

    this.deleteButton = this.element.querySelector(".basket__item-delete")!;
    this.render();
    this.attachEvents();
  }

  render() {
    this.setTitle(this.data.title);
    this.setPrice(this.data.price);
  }

  private attachEvents() {
    this.deleteButton.addEventListener("click", () => {
      events.emit("cart:remove-by-id", { id: this.data.id });
    });
  }
}
