import { cloneTemplate } from "../../utils/dom";
import { IBuyer } from "../../types";
import { events } from "../base/Events";

type Payment = IBuyer["payment"];

export class OrderFormView {
  private element: HTMLFormElement;
  private btnCard: HTMLButtonElement;
  private btnCash: HTMLButtonElement;
  private addressInput: HTMLInputElement;
  private submitBtn: HTMLButtonElement;
  private errorEl: HTMLElement;

  constructor() {
    this.element = cloneTemplate<HTMLFormElement>("order");

    this.btnCard = this.element.querySelector('button[name="card"]')!;
    this.btnCash = this.element.querySelector('button[name="cash"]')!;
    this.addressInput = this.element.querySelector('input[name="address"]')!;
    this.submitBtn = this.element.querySelector(".order__button")!;
    this.errorEl = this.element.querySelector(".form__errors")!;

    [this.btnCard, this.btnCash].forEach((btn) => {
      btn.addEventListener("click", () => {
        events.emit("order:change", {
          field: "payment",
          value: btn.getAttribute("name") as Payment,
        });
      });
    });

    this.addressInput.addEventListener("input", () => {
      events.emit("order:change", {
        field: "address",
        value: this.addressInput.value.trim(),
      });
    });

    this.element.addEventListener("submit", (e) => {
      e.preventDefault();
      events.emit("order:next");
    });
  }

  getElement(): HTMLElement {
    return this.element;
  }

  setPayment(payment?: Payment): void {
    const active = "button_alt-active";

    [this.btnCard, this.btnCash].forEach((btn) => {
      btn.classList.toggle(active, btn.getAttribute("name") === payment);
    });
  }

  setAddress(address: string): void {
    this.addressInput.value = address;
  }

  setErrors(errors: string[]): void {
    this.errorEl.textContent = errors.join(". ");
  }

  setSubmitEnabled(enabled: boolean): void {
    this.submitBtn.disabled = !enabled;
  }
}
