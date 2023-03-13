<template>
  <div class="catalog">
    <div class="breadcrumbs">
      <v-breadcrumbs :items="breadcrumbs"></v-breadcrumbs>
    </div>
    <h1>Каталог товаров</h1>
  </div>
</template>

<script>
import router from "../router";

export default {
  name: "Item",
  data: () => ({
    category_id: 1,
    subcategory_id: 1,
    item_id: router.history.current.query.id,
    breadcrumbs: [
      {
        text: "Главная",
        disabled: false,
        href: "/",
      },
      {
        text: "Каталог",
        disabled: false,
        href: "/catalog",
      },
    ],
  }),
  methods: {
    initBreadCrumbs() {
      if (this.category_id) {
        this.breadcrumbs.push({
          text: "Гибкие магниты", // получать название катеогрии
          disabled: false,
          href: "/category?id=" + this.category_id,
        });

        if (this.subcategory_id) {
          this.breadcrumbs.push({
            text: "Магнитный винил", // получать название подкатегории
            disabled: false,
            href:
              "/category?id=" +
              this.category_id +
              "&sub=" +
              this.subcategory_id,
          });
        }

        if (this.item_id) {
          this.breadcrumbs.push({
            text: "Лента 1", // получать название подкатегории
            disabled: false,
            href: "",
          });
        }
      } else {
        router.push("/catalog");
      }
    },
  },
  mounted() {
    this.initBreadCrumbs();
  },
  components: {},
};
</script>
