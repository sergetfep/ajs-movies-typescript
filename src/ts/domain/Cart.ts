import Buyable from "./Buyable";

export default class Cart {
  private items: Buyable[] = [];

  add(item: Buyable): void {
    this.items.push(item);
  }

  getItems(): Buyable[] {
    return this.items;
  }
}
