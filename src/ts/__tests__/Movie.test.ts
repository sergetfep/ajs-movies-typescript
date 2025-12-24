import Cart from "../domain/Cart";
import Movie from "../domain/Movie";

describe("Cart functionality", () => {
  let cart: Cart;
  let movie1: Movie;
  let movie2: Movie;

  beforeEach(() => {
    cart = new Cart();
    movie1 = new Movie(
      1,
      "Мстители",
      2012,
      "США",
      "Avengers Assemble!",
      "фантастика",
      137,
      8.0,
      500
    );
    movie2 = new Movie(
      2,
      "Черная вдова",
      2021,
      "США",
      "Black Widow",
      "фантастика, боевик",
      134,
      7.0,
      600
    );
  });

  test("should add movie to cart", () => {
    cart.add(movie1);
    expect(cart.getItems()).toEqual([movie1]);
  });

  test("should calculate total price without discount", () => {
    cart.add(movie1);
    cart.add(movie2);
    expect(cart.getTotalPrice()).toBe(500 + 600);
  });

  test("should calculate total price with discount", () => {
    cart.add(movie1);
    cart.add(movie2);
    const discount = 10;
    const totalWithDiscount = (500 + 600) * (1 - discount / 100);
    expect(cart.getTotalPriceWithDiscount(discount)).toBe(totalWithDiscount);
  });

  test("should remove item by id", () => {
    cart.add(movie1);
    cart.add(movie2);
    cart.removeItemById(1);
    expect(cart.getItems()).toEqual([movie2]);
  });
});
