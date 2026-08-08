import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Pizza, SearchPizzaParams } from "./types";
import pickBy from "lodash/pickBy";
import identity from "lodash/identity";
import { PIZZA_API_URL } from "../../config/api";
import { queryDemoPizzas } from "../../data/pizzas";

export const fetchPizzas = createAsyncThunk<Pizza[], SearchPizzaParams>(
  "pizza/fetchPizzasStatus",
  async (params) => {
    if (!PIZZA_API_URL) {
      return queryDemoPizzas(params);
    }

    const { sortBy, order, category, search, currentPage } = params;
    try {
      const { data } = await axios.get<Pizza[]>(PIZZA_API_URL, {
        params: pickBy(
          {
            page: currentPage,
            limit: 4,
            category,
            sortBy,
            order,
            search,
          },
          identity
        ),
      });

      return data;
    } catch {
      return queryDemoPizzas(params);
    }
  }
);
