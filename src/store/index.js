import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export const store = new Vuex.Store({
  state: {
    page_title: "",
    city: localStorage.getItem("city") ? localStorage.getItem("city") : "",
    categories: [],
    backet: {
      items: localStorage.getItem("items")
        ? JSON.parse(localStorage.getItem("items"))
        : [],
      count: localStorage.getItem("count")
        ? Number(localStorage.getItem("count"))
        : 0,
    },
    favorites: {
      items: localStorage.getItem("favorites-items")
        ? JSON.parse(localStorage.getItem("favorites-items"))
        : [],
      count: localStorage.getItem("favorites-count")
        ? Number(localStorage.getItem("favorites-count"))
        : 0,
    },
  },
  getters: {
    page_title: (state) => {
      return state.page_title;
    },
    categories: (state) => {
      return state.categories;
    },
    backet_items: (state) => {
      return state.backet.items;
    },
    backet_count: (state) => {
      return state.backet.count;
    },
    favorites_items: (state) => {
      return state.favorites.items;
    },
    favorites_count: (state) => {
      return state.favorites.count;
    },
    city: (state) => {
      return state.city;
    },
  },
  mutations: {
    set_title: (state, payload) => {
      state.page_title = payload;
    },
    set_city: (state, payload) => {
      state.city = payload;
    },
    set_categories: (state, payload) => {
      state.categories = payload;
    },
    add_item: (state, payload) => {
      state.backet.count++;
      state.backet.items.push(payload);
    },
    changeCount: (state, payload) => {
      state.backet.items.find((el) => el.id == payload.id).count +=
        payload.count;
    },
    item_minus_count: (state, payload) => {
      state.backet.items.find((el) => el.id == payload.id).count--;

      let breakFor = false;
      payload.sale_price = payload.price;

      if (payload.sale_price == payload.price) {
        payload.sale_price = "";
      }

      payload.sales.forEach((s) => {
        if (payload.count >= s.count) {
          if (breakFor) return;
          payload.sale_price = s.price;
          breakFor = true;
        }
      });
    },
    item_plus_count: (state, payload) => {
      state.backet.items.find((el) => el.id == payload.id).count++;
      let breakFor = false;
      payload.sale_price = payload.price;

      if (payload.sale_price == payload.price) {
        payload.sale_price = "";
      }

      payload.sales.forEach((s) => {
        if (payload.count >= s.count) {
          if (breakFor) return;
          payload.sale_price = s.price;
          breakFor = true;
        }
      });
    },
    delete_item: (state, payload) => {
      state.backet.count--;
      state.backet.items = state.backet.items.filter(
        (el) => el.id !== payload.id
      );
      if (state.backet.items.length == 0) {
        state.backet.count = 0;
      }
    },
    updateLocalStorage: (state) => {
      if (localStorage.getItem("items")) {
        let items = localStorage.getItem("items");
        let count = localStorage.getItem("count");

        items = state.backet.items;
        count = state.backet.count;

        localStorage.setItem("items", JSON.stringify(items));
        localStorage.setItem("count", JSON.stringify(count));
      } else {
        localStorage.setItem("items", JSON.stringify(state.backet.items));
        localStorage.setItem("count", JSON.stringify(state.backet.count));
      }
    },
    delete_all_items: (state) => {
      state.backet.items = [];
      state.backet.count = 0;
    },
    toogle_favorites_item: (state, payload) => {
      let item = state.favorites.items.find((el) => el.id == payload.id);
      if (item) {
        state.favorites.items = state.favorites.items.filter(
          (el) => el.id !== payload.id
        );
      } else {
        state.favorites.items.push(payload);
      }
      localStorage.setItem(
        "favorites-items",
        JSON.stringify(state.favorites.items)
      );
      state.favorites.count = state.favorites.items.length;
      localStorage.setItem("favorites-count", state.favorites.items.length);
    },
  },
  actions: {
    set_title: (context, payload) => {
      context.commit("set_title", payload);
    },
    set_city: (context, payload) => {
      context.commit("set_city", payload);
      localStorage.setItem("city", payload);
    },
    get_categories: async (context) => {
      let res = await fetch("")
        .then((res) => res.json())
        .then((data) => {
          return data;
        })
        .catch((err) => {
          console.error(err);
          return [
            {
              id: 1,
              title: "Магнитные материалы",
              subCat: [
                {
                  id: 1,
                  title: "Магнитный винил с клеем",
                  img: require("@/assets/img/gib_mag (1).png"),
                },
                {
                  id: 2,
                  title: "Магнитный винил без клея",
                  img: require("@/assets/img/gib_mag (1).png"),
                },
                {
                  id: 3,
                  title: "Магнитный винил с ПВХ",
                  img: require("@/assets/img/gib_mag (1).png"),
                },
                {
                  id: 4,
                  title: "Феропленка",
                  img: require("@/assets/img/gib_mag (1).png"),
                },
                {
                  id: 5,
                  title: "Магнитное железо",
                  img: require("@/assets/img/gib_mag (1).png"),
                },
                {
                  id: 6,
                  title: "Магнитная лента с клеем",
                  img: require("@/assets/img/gib_mag (1).png"),
                },
                {
                  id: 7,
                  title: "Магнитная лента без клея",
                  img: require("@/assets/img/gib_mag (1).png"),
                },
              ],
              img: "./assets/img/magnit.png",
            },
            {
              id: 2,
              title: "Широкоформатные материалы",
              subCat: [
                {
                  id: 1,
                  title: "Ферропленка",
                  img: require("@/assets/img/gib_mag (2).png"),
                },
                {
                  id: 2,
                  title: "Магнитный винил с ПВХ",
                  img: require("@/assets/img/gib_mag (2).png"),
                },
                {
                  id: 3,
                  title: "Пленка самоклеящаяся",
                  img: require("@/assets/img/gib_mag (2).png"),
                },
              ],
              img: "./assets/img/magnit.png",
            },
            {
              id: 3,
              title: "Пленка для ламинации",
              subCat: [
                {
                  id: 1,
                  title: "Матовая",
                  img: require("@/assets/img/gib_mag (3).png"),
                },
                {
                  id: 2,
                  title: "Глянцевая",
                  img: require("@/assets/img/gib_mag (3).png"),
                },
                {
                  id: 3,
                  title: "Soft-Touch",
                  img: require("@/assets/img/gib_mag (3).png"),
                },
                {
                  id: 4,
                  title: "Digi-Melt",
                  img: require("@/assets/img/gib_mag (3).png"),
                },
                {
                  id: 5,
                  title: "Металлизированная",
                  img: require("@/assets/img/gib_mag (3).png"),
                },
              ],
              img: "./assets/img/magnit.png",
            },
          ];
        });

      context.commit("set_categories", res);
    },
    add_item_in_backet: (context, payload) => {
      let item = context.state.backet.items.find((el) => el.id == payload.id);
      if (item) {
        context.commit("changeCount", payload);
      } else {
        context.commit("add_item", payload);
      }
      context.commit("updateLocalStorage");
    },
    item_minus_count: (context, payload) => {
      let item = context.state.backet.items.find((el) => el.id == payload.id);
      if (item.count == 1) {
        context.commit("delete_item", payload);
      } else {
        context.commit("item_minus_count", payload);
      }
      context.commit("updateLocalStorage");
    },
    item_plus_count: (context, payload) => {
      context.commit("item_plus_count", payload);
      context.commit("updateLocalStorage");
    },
    delete_item: (context, payload) => {
      context.commit("delete_item", payload);
      context.commit("updateLocalStorage");
    },
    delete_all_items: (context) => {
      context.commit("delete_all_items");
      context.commit("updateLocalStorage");
    },
    toogle_favorites_item: (context, payload) => {
      context.commit("toogle_favorites_item", payload);
    },
  },
  modules: {},
});
