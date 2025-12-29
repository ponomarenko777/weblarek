import { Api } from "../base/Api";
import { Communication } from "../Models/Communication";
import ProductCatalogModel from "../Models/ProductCatalogModel";
import CartModel from "../Models/CartModel";
import BuyerModel from "../Models/BuyerModel";

import { ModalView } from "../Views/ModalView";
import { CatalogView } from "../Views/CatalogView";
import { CartView } from "../Views/CartView";
import { PreviewCardView } from "../Views/PreviewCardView";
import { BasketCardView } from "../Views/BasketCardView";
import { CatalogCardView } from "../Views/CatalogCardView";
import { OrderFormView } from "../Views/OrderFormView";
import { ContactsFormView } from "../Views/ContactsFormView";
import { SuccessView } from "../Views/SuccessView";
import { HeaderView } from "../Views/HeaderView";

import { API_URL } from "../../utils/constants";
import { IProduct } from "../../types";
import { events } from "../base/Events";
import { EventNames } from "../../utils/utils";

export class AppPresenter {
  private catalog = new ProductCatalogModel();
  private cart = new CartModel();
  private buyer = new BuyerModel();

  private api = new Api(API_URL);
  private communication = new Communication(this.api);

  private catalogView = new CatalogView(".gallery");
  private cartView = new CartView();
  private modal = new ModalView("#modal-container");
  private headerView = new HeaderView(events);

  private previewCardView = new PreviewCardView();
  private orderFormView = new OrderFormView();
  private contactsFormView = new ContactsFormView();
  private successView = new SuccessView();

  private previewProductId: string | null = null;

  public init(): void {
    this.loadProducts();
    this.initEvents();
    this.headerView.setCounter(this.cart.getCount());
  }

  private async loadProducts(): Promise<void> {
    try {
      const products = await this.communication.getProductList();
      this.catalog.setItems(products);
      this.renderCatalog();
    } catch (err) {
      console.error("Ошибка загрузки каталога:", err);
    }
  }

  private initEvents(): void {
    events.on("cart:changed", () => {
      this.headerView.setCounter(this.cart.getCount());

      if (this.previewProductId) {
        const product = this.catalog.getById(this.previewProductId);
        if (product) {
          this.previewCardView.render({
            ...product,
            inCart: this.cart.has(product.id),
          });
        }
      }
    });

    events.on<{ id: string }>("card:select", ({ id }) => {
      const product = this.catalog.getById(id);
      if (!product) return;

      this.previewProductId = product.id;

      this.modal.open(
        this.previewCardView.render({
          ...product,
          inCart: this.cart.has(product.id),
        })
      );
    });

    events.on("basket:open", () => {
      this.previewProductId = null;
      this.modal.open(this.cartView.getElement());
    });

    events.on<IProduct>("cart:add", (product) => {
      this.cart.add(product);
      this.renderCart();
      events.emit("cart:changed");
    });

    events.on<{ id: string }>("cart:remove-by-id", ({ id }) => {
      this.cart.remove(id);
      this.renderCart();
      events.emit("cart:changed");
    });

    events.on("cart:order", () => {
      this.previewProductId = null;
      this.modal.open(this.orderFormView.getElement());
    });

    events.on<{ field: "payment" | "address"; value: string }>(
      "order:change",
      ({ field, value }) => {
        this.buyer.setData({ [field]: value });

        const result = this.buyer.validateOrder();
        const messages = Object.values(result.errors).filter(
          (msg): msg is string => Boolean(msg)
        );

        this.orderFormView.setErrors(messages);
        this.orderFormView.setSubmitEnabled(result.valid);
        this.orderFormView.setPayment(this.buyer.getData().payment);
      }
    );

    events.on(EventNames.OrderNext, () => {
      this.modal.open(this.contactsFormView.getElement());
    });

    events.on<{ field: "email" | "phone"; value: string }>(
      "contacts:change",
      ({ field, value }) => {
        this.buyer.setData({ [field]: value });

        const result = this.buyer.validateContacts();
        const messages = Object.values(result.errors).filter(
          (msg): msg is string => Boolean(msg)
        );

        this.contactsFormView.setErrors(messages);
        this.contactsFormView.setSubmitEnabled(result.valid);
      }
    );

    events.on<{ email: string; phone: string }>(
      "order:confirm",
      async ({ email, phone }) => {
        this.buyer.setData({ email, phone });

        const order = {
          ...this.buyer.getData(),
          items: this.cart.getItems().map((p) => p.id),
          total: this.cart.getTotal(),
        };

        try {
          const result = await this.communication.sendOrder(order);

          this.modal.open(this.successView.render(result.total));

          this.cart.clear();
          this.renderCart();
          events.emit("cart:changed");
        } catch (err) {
          console.error("Ошибка при заказе:", err);
        }
      }
    );

    events.on("success:close", () => {
      this.modal.close();
    });
  }

  private renderCatalog(): void {
    const cards = this.catalog.getItems().map((product) => {
      const card = new CatalogCardView();

      card.render({
        id: product.id,
        title: product.title,
        price: product.price,
        category: product.category,
        image: product.image,
      });

      return card.getElement();
    });

    this.catalogView.render(cards);
  }

  private renderCart(): void {
    const cards = this.cart.getItems().map((item, index) => {
      const card = new BasketCardView({
        id: item.id,
        title: item.title,
        price: item.price ?? 0,
      });

      card.getElement().querySelector(".basket__item-index")!.textContent =
        String(index + 1);

      return card.getElement();
    });

    this.cartView.render(cards, this.cart.getTotal());
  }
}
