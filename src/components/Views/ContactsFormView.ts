import { cloneTemplate } from "../../utils/dom";
import { events } from "../base/Events";

export interface ContactsData {
  email: string;
  phone: string;
}

export class ContactsFormView {
  private element: HTMLFormElement;
  private emailInput: HTMLInputElement;
  private phoneInput: HTMLInputElement;
  private errorsEl: HTMLElement;
  private submitBtn: HTMLButtonElement;

  constructor() {
    this.element = cloneTemplate<HTMLFormElement>("contacts");

    this.emailInput = this.element.querySelector('input[name="email"]')!;
    this.phoneInput = this.element.querySelector('input[name="phone"]')!;
    this.errorsEl = this.element.querySelector(".form__errors")!;
    this.submitBtn = this.element.querySelector('button[type="submit"]')!;

    this.emailInput.addEventListener("input", () => {
      events.emit("contacts:change", {
        field: "email",
        value: this.emailInput.value.trim(),
      });
    });

    this.phoneInput.addEventListener("input", () => {
      events.emit("contacts:change", {
        field: "phone",
        value: this.phoneInput.value.trim(),
      });
    });

    this.element.addEventListener("submit", (e) => {
      e.preventDefault();
      events.emit<ContactsData>("order:confirm", {
        email: this.emailInput.value.trim(),
        phone: this.phoneInput.value.trim(),
      });
    });
  }

  /* ===== ПУБЛИЧНЫЙ API ДЛЯ PRESENTER ===== */

  getElement(): HTMLFormElement {
    return this.element;
  }

  setErrors(errors: string[]): void {
    this.errorsEl.textContent = errors.join(", ");
  }

  setSubmitEnabled(enabled: boolean): void {
    this.submitBtn.disabled = !enabled;
  }
}
