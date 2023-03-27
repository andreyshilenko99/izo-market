<template>
  <section class="home">
    <div class="banners">
      <v-carousel height="400" hide-delimiter-background show-arrows-on-hover>
        <v-carousel-item v-for="banner in banners" :key="banner.id">
          <v-sheet height="100%" class="banner">
            <a :href="banner.link">
              <img :src="banner.img" alt="" />
            </a>
          </v-sheet>
        </v-carousel-item>
      </v-carousel>
    </div>
    <div class="home_categories">
      <div
        class="home_categories-item"
        v-for="category in categories"
        :key="category.id"
      >
        <h2>{{ category.name }}</h2>
        <div class="home_categories-list">
          <div
            class="home_categories-list--item"
            v-for="item in category.subcategories"
            :key="item.id"
          >
            <a :href="'/category?id=' + category.id + '&sub=' + item.id">
              <h5>{{ item.name }}</h5>
              <img
                :src="'data:' + item.image.mime + ';base64,' + item.image.image"
                alt=""
              />
            </a>
          </div>
        </div>
      </div>
    </div>
    <div class="home_hits">
      <div class="home_hits_left">
        <h2>Хиты продаж</h2>
        <div class="home_hits_list">
          <div
            class="home_hits-item product-item"
            v-for="item in items"
            :key="item.id"
          >
            <div class="item-panel">
              <div class="item-panel--wrapper">
                <span class="item-status--sale" v-if="item.status1 == 'sale'">
                  <img src="../assets/img/fireRed.svg" class="mr-2" alt="" />
                  Акция</span
                >
                <span
                  class="item-status--new"
                  v-if="item.status == 'new'"
                  :style="item.status1 == 'sale' ? 'left: 100px' : 'left: 0px'"
                  >Новинка</span
                >
              </div>

              <span class="item-favorites" @click="addFavoiteItem(item)"
                ><img
                  v-if="item.favorites"
                  src="../assets/img/heartFavActive.svg"
                  alt="" /><img v-else src="../assets/img/heartFav.svg" alt=""
              /></span>
            </div>
            <img
              :src="'data:' + item.image.mime + ';base64,' + item.image.image"
              alt=""
            />
            <h5 class="item-title">
              <router-link :to="'/item?id=' + item.id">{{
                item.title +
                " " +
                item.wide +
                " мм" +
                " х " +
                item.length +
                " м, толщина " +
                item.thickness +
                " мм"
              }}</router-link>
            </h5>
            <p class="item-price">
              {{ item.sale_price ? item.sale_price : prettify(item.price) }} ₽
              <span class="item-sale-price" v-if="item.sale_price"
                >{{ item.price }} ₽</span
              >
            </p>
            <div class="item-buttons-wrapper">
              <button
                v-if="itemInBacket(item)"
                class="btn btn-invert"
                @click="addItem(item)"
              >
                В корзине
              </button>
              <button
                v-else
                class="btn"
                @click="
                  addItem(item);
                  changeBtn($event);
                "
              >
                В корзину
              </button>
              <div class="item-count--wrapper">
                <v-icon class="item-count-icon" @click="itemMinusCount(item)"
                  >mdi-minus</v-icon
                >
                <input
                  @keypress="onlyNumber"
                  type="text"
                  class="item-count"
                  v-model="item.count"
                  @change="checkSale(item)"
                />
                <v-icon class="item-count-icon" @click="itemPlusCount(item)"
                  >mdi-plus</v-icon
                >
              </div>
            </div>
            <!-- <button class="btn">Купить в 1 клик</button> -->

            <div class="item-bottom">
              <ul class="item-bottom-price">
                <li
                  class="item-bottom-el"
                  v-for="sale in item.sales"
                  :key="sale.id"
                >
                  <span>от {{ sale.count }} шт. </span>
                  <span>{{ sale.price }} ₽ / шт.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="home_hits_right"></div>
    </div>
  </section>
</template>

<script>
import { mapGetters } from "vuex";
import api from "../api";

export default {
  name: "Home",
  components: {},
  computed: {
    ...mapGetters(["categories"]),
  },
  data: () => ({
    banners: [
      {
        id: 1,
        img: require("@/assets/img/banner1.jpg"),
        link: "/",
      },
      {
        id: 2,
        img: require("@/assets/img/banner2.png"),
        link: "/",
      },
    ],
    items: [],
  }),
  mounted() {
    this.initItems();
  },
  methods: {
    async initItems() {
      this.categories.forEach(async (cat) => {
        let loadImg = await api.getCategory(cat.id);

        if (loadImg) {
          cat.subcategories.forEach((el) => {
            let item = loadImg.subcategories.find((i) => i.id == el.id);
            el.image = item.image;
          });
        }
      });

      let res = await api.getLimitsItems(0, 6);

      res.forEach((el) => {
        el.count = 1;
      });

      res.forEach((i) => {
        i.favorites = this.checkFavorites(i);
        if (this.itemInBacket(i)) {
          let items = JSON.parse(localStorage.getItem("items"));
          i.count = items.find((el) => el.id == i.id).count;
          this.checkSale(i);
        }
      });

      this.items = res;
    },
    checkSale(item) {
      let breakFor = false;
      item.sale_price = item.price;

      if (item.sale_price == item.price) {
        item.sale_price = "";
      }
      if (item.sales)
        item.sales.forEach((s) => {
          if (item.count >= s.count) {
            if (breakFor) return;
            item.sale_price = s.price;
            breakFor = true;
          }
        });
      this.totalPrice = this.count * this.price;
    },
    onlyNumber($event) {
      let keyCode = $event.keyCode ? $event.keyCode : $event.which;
      if ((keyCode < 48 || keyCode > 57) && keyCode !== 46 && keyCode !== 8) {
        $event.preventDefault();
      }
    },
    prettify(num) {
      var n = num.toString();
      var separator = " ";
      return n.replace(/(\d{1,3}(?=(?:\d\d\d)+(?!\d)))/g, "$1" + separator);
    },
    addItem(item) {
      this.$store.dispatch("add_item_in_backet", item);
    },
    itemInBacket(item) {
      let items = JSON.parse(localStorage.getItem("items"));
      if (items) {
        if (items.find((el) => el.id == item.id)) {
          return true;
        }
      }
      return false;
    },
    itemPlusCount(item) {
      if (this.itemInBacket(item)) {
        this.$store.dispatch("item_plus_count", item);
        let items = JSON.parse(localStorage.getItem("items"));
        item.count = items.find((el) => el.id == item.id).count;
      } else {
        if (item.count <= 1) {
          item.count = 1;
        }
        item.count = item.count + 1;
      }
      this.checkSale(item);
    },
    itemMinusCount(item) {
      if (this.itemInBacket(item)) {
        if (item.count <= 1) {
          item.count = 1;
        } else {
          this.$store.dispatch("item_minus_count", item);
          let items = JSON.parse(localStorage.getItem("items"));
          item.count = items.find((el) => el.id == item.id).count;
        }
      } else {
        if (item.count <= 1) {
          item.count = 1;
        } else {
          item.count = item.count - 1;
        }
      }
      this.checkSale(item);
    },
    changeBtn(e) {
      let elem = e.srcElement;
      elem.innerHTML = "В корзине";
      elem.style.pointerEvents = "none";
      elem.classList.add("btn-invert");
    },
    addFavoiteItem(item) {
      this.$store.dispatch("toogle_favorites_item", item);
      item.favorites = !item.favorites;
    },
    checkFavorites(item) {
      let items = JSON.parse(localStorage.getItem("favorites-items"));
      if (items)
        if (items.find((el) => el.id == item.id)) {
          return true;
        }
      return false;
    },
  },
};
</script>
<style lang="scss">
.banners {
  .v-carousel {
    border-radius: 8px;
    height: auto !important;
    max-height: 400px;

    .v-carousel__item {
      height: auto !important;
      max-height: 400px;
    }
  }
  .banner {
    img {
      border-radius: 8px;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  .v-window__next,
  .v-window__prev {
    background: var(--color);
  }

  .v-carousel__controls {
    .v-carousel__controls__item {
      color: var(--color);
    }
  }
}

.home_categories {
  .home_categories-item {
    display: flex;
    flex-wrap: wrap;

    h2 {
      width: 100%;
      margin-top: 20px;
    }

    .home_categories-list {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
      margin-top: 20px;
      width: 100%;

      &--item {
        a {
          display: flex;
          width: 100%;
          height: 100%;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          padding: 20px 15px;
          text-align: center;
        }

        background: #f0f2f1;
        border-radius: 4px;
        width: 230px;
        height: 230px;
        transition: 0.3s;

        h5 {
          color: #000;
        }

        img {
          width: 130px;
        }

        &:hover {
          background: #fff;
          box-shadow: 0px 3px 20px rgba(0, 5, 115, 0.1);
        }
      }
    }
  }
}

.home_hits {
  display: flex;
  margin-top: 70px;
  column-gap: 20px;

  h2 {
    margin-bottom: 20px;
  }

  .home_hits_left {
    width: 100%;
  }
  // .home_hits_right {
  //   width: 10%;
  // }

  .home_hits_list {
    display: flex;
    flex-wrap: wrap;

    .home_hits-item {
      width: calc(25% - 20px);
      margin: 10px;

      .item-status--new {
        font-size: 10px;
      }
      .item-status--sale {
        font-size: 10px;
      }
    }
  }
}

@media screen and (max-width: 1225px) {
  .home_categories .home_categories-item .home_categories-list--item {
    width: 32%;
  }
  .btn {
    line-height: 16px;
  }
}
@media screen and (max-width: 1100px) {
  .product-item {
    .item-buttons-wrapper {
      flex-wrap: wrap;

      .btn {
        width: 100%;
        margin-bottom: 5px;
      }
    }

    .item-status--sale,
    .item-status--new {
      font-size: 8px !important;
      padding: 2px 5px;
    }

    .item-bottom {
      .item-bottom-price .item-bottom-el {
      }
    }
  }
  .home_hits .home_hits_list .home_hits-item {
    width: calc(33% - 20px);
  }
}
@media screen and (max-width: 960px) {
  .home_categories .home_categories-item .home_categories-list--item {
    width: 48%;
  }
  .home_hits .home_hits_list .home_hits-item {
    width: calc(48% - 20px);
  }
  .product-item .item-status--sale,
  .product-item .item-status--new {
    font-size: 10px !important;
  }
}
@media screen and (max-width: 600px) {
  .home_categories .home_categories-item .home_categories-list--item {
    width: 100%;
  }
  .home_hits .home_hits_list .home_hits-item {
    width: 100%;
  }

  .banner {
    height: 190px !important;
    a {
      display: block;
      position: relative;
      height: 100%;
    }
  }
}
</style>
