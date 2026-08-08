import { Pizza, SearchPizzaParams } from "../redux/pizza/types";

const image = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&h=640&q=85`;

export const demoPizzas: Pizza[] = [
  { id: "margherita", title: "Маргарита", price: 490, imageUrl: image("photo-1574071318508-1cdbab80d002"), category: 2, sizes: [26, 30, 40], types: [0, 1], rating: 9.4 },
  { id: "pepperoni", title: "Пепперони", price: 650, imageUrl: image("photo-1565299624946-b28f40a0ae38"), category: 1, sizes: [26, 30, 40], types: [0, 1], rating: 9.8 },
  { id: "four-cheeses", title: "Четыре сыра", price: 720, imageUrl: image("photo-1579751626657-72bc17010498"), category: 2, sizes: [26, 30, 40], types: [0, 1], rating: 9.2 },
  { id: "bbq-chicken", title: "Цыплёнок барбекю", price: 760, imageUrl: image("photo-1594007654729-407eedc4be65"), category: 3, sizes: [30, 40], types: [0, 1], rating: 8.9 },
  { id: "diablo", title: "Диабло", price: 790, imageUrl: image("photo-1548365328-8b849e6f7a98"), category: 4, sizes: [26, 30, 40], types: [0], rating: 9.1 },
  { id: "meat-feast", title: "Мясной пир", price: 850, imageUrl: image("photo-1574071318508-1cdbab80d002"), category: 1, sizes: [30, 40], types: [0, 1], rating: 9.5 },
  { id: "vegetable-grill", title: "Овощи гриль", price: 610, imageUrl: image("photo-1579751626657-72bc17010498"), category: 3, sizes: [26, 30, 40], types: [0], rating: 8.7 },
  { id: "calzone", title: "Кальцоне", price: 590, imageUrl: image("photo-1594007654729-407eedc4be65"), category: 5, sizes: [30], types: [0], rating: 8.8 },
  { id: "ham-mushrooms", title: "Ветчина и грибы", price: 690, imageUrl: image("photo-1565299624946-b28f40a0ae38"), category: 1, sizes: [26, 30, 40], types: [0, 1], rating: 9 },
  { id: "spicy-beef", title: "Острая говядина", price: 820, imageUrl: image("photo-1548365328-8b849e6f7a98"), category: 4, sizes: [30, 40], types: [0, 1], rating: 9.3 },
  { id: "mushroom-truffle", title: "Грибы и трюфель", price: 780, imageUrl: image("photo-1579751626657-72bc17010498"), category: 2, sizes: [26, 30], types: [0], rating: 8.9 },
  { id: "closed-chicken", title: "Закрытая с курицей", price: 640, imageUrl: image("photo-1594007654729-407eedc4be65"), category: 5, sizes: [30], types: [0], rating: 8.6 },
];

const sortableFields = {
  price: (pizza: Pizza) => pizza.price,
  rating: (pizza: Pizza) => pizza.rating,
  title: (pizza: Pizza) => pizza.title,
};

export const queryDemoPizzas = (params: SearchPizzaParams) => {
  const { category, currentPage, order, search, sortBy } = params;
  const normalizedSearch = search.trim().toLocaleLowerCase("ru");
  const selector = sortableFields[sortBy as keyof typeof sortableFields] ?? sortableFields.rating;

  const matches = demoPizzas
    .filter((pizza) => !category || pizza.category === Number(category))
    .filter((pizza) => !normalizedSearch || pizza.title.toLocaleLowerCase("ru").includes(normalizedSearch))
    .sort((left, right) => {
      const leftValue = selector(left);
      const rightValue = selector(right);
      const comparison = typeof leftValue === "string"
        ? leftValue.localeCompare(String(rightValue), "ru")
        : leftValue - Number(rightValue);

      return order === "asc" ? comparison : -comparison;
    });

  const page = Math.max(1, Number(currentPage) || 1);
  return matches.slice((page - 1) * 4, page * 4);
};

export const getDemoPizza = (id?: string) =>
  demoPizzas.find((pizza) => pizza.id === id);
