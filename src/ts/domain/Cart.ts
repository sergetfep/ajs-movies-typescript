import Buyable from "./Buyable";

export default class Cart {
  private items: Buyable[] = [];

  add(item: Buyable): void {
    this.items.push(item);
  }

  getItems(): Buyable[] {
    return this.items;
  }

  getTotalPrice(): number {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

  getTotalPriceWithDiscount(discount: number): number {
    const total = this.getTotalPrice();
    return total - (total * discount) / 100;
  }

  removeItemById(id: number): void {
    this.items = this.items.filter((item) => item.id !== id);
  }
}
