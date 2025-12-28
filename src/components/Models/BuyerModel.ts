import { IBuyer, TPayment } from "../../types";

type ValidationResult = {
  valid: boolean;
  errors: Partial<Record<keyof IBuyer, string>>;
};

export default class BuyerModel {
  private _payment: TPayment | null = null;
  private _address = "";
  private _email = "";
  private _phone = "";

  setData(data: Partial<IBuyer>): void {
    if (data.payment !== undefined) this._payment = data.payment;
    if (data.address !== undefined) this._address = data.address;
    if (data.email !== undefined) this._email = data.email;
    if (data.phone !== undefined) this._phone = data.phone;
  }

  getData(): IBuyer {
    return {
      payment: this._payment as TPayment,
      address: this._address,
      email: this._email,
      phone: this._phone,
    };
  }

  clear(): void {
    this._payment = null;
    this._address = "";
    this._email = "";
    this._phone = "";
  }

  validateOrder(): ValidationResult {
    const errors: ValidationResult["errors"] = {};

    if (!this._payment) {
      errors.payment = "Выберите способ оплаты";
    }

    if (!this._address.trim()) {
      errors.address = "Введите адрес доставки";
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  }

  validateContacts(): ValidationResult {
    const errors: ValidationResult["errors"] = {};

    if (!this._email.trim()) {
      errors.email = "Введите email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this._email)) {
      errors.email = "Некорректный email";
    }

    if (!this._phone.trim()) {
      errors.phone = "Введите номер телефона";
    } else if (!/^\+?\d[\d\s\-()]{8,}$/.test(this._phone)) {
      errors.phone = "Некорректный номер телефона";
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  }
}
