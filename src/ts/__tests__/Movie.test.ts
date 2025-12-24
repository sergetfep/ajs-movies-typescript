import Cart from "../domain/Cart";
import Movie from "../domain/Movie";

test("movie can be added to cart", () => {
  const cart = new Cart();
  const movie = new Movie(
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

  cart.add(movie);

  expect(cart.getItems()).toEqual([movie]);
});
