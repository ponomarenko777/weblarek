export class HeaderView {
  private basketButton: HTMLButtonElement;
  private basketCounter: HTMLElement;

  constructor(private events: any) {
    const basketButton =
      document.querySelector<HTMLButtonElement>(".header__basket");
    const basketCounter = document.querySelector<HTMLElement>(
      ".header__basket-counter"
    );

    if (!basketButton || !basketCounter) {
      throw new Error("Элементы хедера не найдены");
    }

    this.basketButton = basketButton;
    this.basketCounter = basketCounter;

    this.basketButton.addEventListener("click", () => {
      this.events.emit("basket:open");
    });
  }

  setCounter(count: number): void {
    this.basketCounter.textContent = String(count);
    this.basketCounter.style.display = count > 0 ? "flex" : "none";
  }
}
