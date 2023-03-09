import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export const store = new Vuex.Store({
  state: {
    page_title: "",
    categories: [],
  },
  getters: {
    page_title: (state) => {
      return state.page_title;
    },
    categories: (state) => {
      return state.categories;
    },
  },
  mutations: {
    set_title: (state, payload) => {
      state.page_title = payload;
    },
    set_categories: (state, payload) => {
      state.categories = payload;
    },
  },
  actions: {
    set_title: (context, payload) => {
      context.commit("set_title", payload);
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
  },
  modules: {},
});
