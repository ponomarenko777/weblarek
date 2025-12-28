export class CatalogView {
  private container: HTMLElement;

  constructor(containerSelector: string) {
    const container = document.querySelector<HTMLElement>(containerSelector);
    if (!container) {
      throw new Error(`Не найден контейнер: ${containerSelector}`);
    }
    this.container = container;
  }

  render(cards: HTMLElement[]): void {
    this.container.innerHTML = "";
    cards.forEach((card) => this.container.append(card));
  }
}
