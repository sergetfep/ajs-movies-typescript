import Cart from "./domain/Cart";
import Movie from "./domain/Movie";

const cart = new Cart();

const avengers = new Movie(
  1,
  "Мстители",
  2012,
  "США",
  "Avengers Assemble!",
  "фантастика, боевик, фэнтези, приключения",
  137,
  8.0,
  500
);

cart.add(avengers);
