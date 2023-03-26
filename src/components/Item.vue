<template>
  <div class="pageItem">
    <div class="breadcrumbs">
      <v-breadcrumbs :items="breadcrumbs"></v-breadcrumbs>
    </div>
    <h1>{{ title }}</h1>
    <div class="pageItem-panel">
      <span class="pageItem-panel--favorites"
        ><img
          v-if="itemFavorites"
          src="../assets/img/heartFavActive.svg"
          alt=""
        /><img v-else src="../assets/img/heartFav.svg" alt="" />
        В избранное
      </span>
      <span class="pageItem-panel--share"
        ><img src="../assets/img/Share.svg" alt="" />
        Поделиться
      </span>
    </div>
    <div class="pageItem-wrapper">
      <div class="pageItem-left">
        <div class="pageItem-photos">
          <div class="pageItem-mainPhoto">
            <img :src="targetImage" alt="" />
          </div>
          <div class="pageItem-galery">
            <div
              class="pageItem-galery--item"
              v-for="item in images"
              :key="item.id"
              :class="
                require('@/assets/img/' + item.image) == targetImage
                  ? 'galery-active'
                  : ''
              "
            >
              <img
                @click="targetImage = require('@/assets/img/' + item.image)"
                :src="require('@/assets/img/' + item.image)"
                alt=""
              />
            </div>
          </div>
        </div>
        <div class="pageItem-info">
          <v-tabs class="pageItem-tabs" v-model="tab" align-with-title>
            <v-tabs-slider color="black"></v-tabs-slider>

            <v-tab value=""> Характеристики </v-tab>
            <v-tab> Описание </v-tab>
          </v-tabs>
          <div class="pageItem-characteristics" v-if="tab == 0">
            <div
              class="pageItem-characteristics--item"
              v-for="item in itemChar"
              :key="item.id"
            >
              <h5>{{ item.name }}</h5>
              <h6>{{ item.value }}</h6>
            </div>
          </div>
          <div class="description" v-if="tab == 1">
            <p>
              {{ description }}
            </p>
          </div>
        </div>
      </div>
      <div class="pageItem-right">
        <div class="pageItem-actions">
          <div class="pageItem-hasIs">
            <img v-if="hasIs" src="../assets/img/tick.svg" />
            <img v-else src="../assets/img/tick_grey.svg" />
            <span v-if="hasIs">В наличии</span>
            <span v-else>Отсутсвует</span>
          </div>
          <div class="pageItem-variable">
            <v-select
              label="Длина (мм)"
              outlined
              :items="dlina"
              dense
            ></v-select>
            <v-select
              label="Толщина (мм)"
              outlined
              :items="tolshina"
              dense
            ></v-select>

            <h6>Наличие клеевого слоя</h6>
            <div class="pageItem-variable-buttons">
              <button
                class="btn btn-invert"
                @click="haveClue = true"
                :active="haveClue"
              >
                Да
              </button>
              <button
                class="btn btn-invert"
                @click="haveClue = false"
                :active="!haveClue"
              >
                Нет
              </button>
            </div>

            <div class="pageItem-variable--count">
              <div class="item-count--wrapper">
                <v-icon class="item-count-icon" @click="itemMinusCount"
                  >mdi-minus</v-icon
                >
                <input
                  @keypress="onlyNumber"
                  type="text"
                  class="item-count"
                  v-model="count"
                />
                <v-icon class="item-count-icon" @click="itemPlusCount"
                  >mdi-plus</v-icon
                >
              </div>

              <div class="pageItem-variable--price">
                <h2>
                  <span>Итого </span> <b>{{ prettify(totalPrice) }}</b> ₽
                </h2>
                <h3>цена за {{ count }} шт * {{ price }} руб.</h3>
              </div>

              <div class="pageItem-variable--backet">
                <button class="btn flex-grow-1">
                  <img src="../assets/img/cartW.svg" alt="" class="mr-2" /> В
                  корзину
                </button>
                <button class="btn btn-invert">Купить в 1 клик</button>

                <div class="pageItem-variable--salePrice">
                  <ul class="item-bottom-price">
                    <li
                      class="item-bottom-el"
                      v-for="sale in sales"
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
        </div>

        <div class="pageItem-delivery">
          <h3>Доставка</h3>

          <h5>Москва (в предалх МКАД)</h5>
          <h5>Санкт-Петербург (в предалх КАД)</h5>
          <h5>Екатеринбург</h5>
          <p>
            Подробнее смотрите на странице
            <router-link to="/delivery"> доставки</router-link>
          </p>
        </div>
      </div>

      <div class="pageItem-items">
        <h2>Похожие товары</h2>
        <div
          class="pageItem-items-item product-item"
          v-for="item in dopItems"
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
          <img :src="require('@/assets/img/' + item.image)" alt="" />
          <h5 class="item-title">
            <router-link :to="'/item?id=' + item.id">{{
              item.name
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
              <v-icon
                class="item-count-icon"
                @click="itemMinusCountForItems(item)"
                >mdi-minus</v-icon
              >
              <input
                @keypress="onlyNumber"
                type="text"
                class="item-count"
                v-model="item.count"
                @change="checkSaleForItems(item)"
              />
              <v-icon
                class="item-count-icon"
                @click="itemPlusCountForItems(item)"
                >mdi-plus</v-icon
              >
            </div>
          </div>
          <button class="btn">Купить в 1 клик</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import router from "../router";

export default {
  name: "Item",
  watch: {
    count() {
      this.checkSale();
    },
  },
  data: () => ({
    count: 10,
    hasIs: true,
    haveClue: false,
    initPrice: 5900,
    price: 5900,
    totalPrice: 59000,
    sales: [
      {
        id: 1,
        count: 8,
        price: 395,
      },
      {
        id: 2,
        count: 14,
        price: 370,
      },
      {
        id: 3,
        count: 31,
        price: 320,
      },
      {
        id: 4,
        count: 100,
        price: 300,
      },
    ],
    title: "Магнитный винил без клеевого слоя, рулон 0.62х30 м, толщина 0.4 мм", // Получаю от бэка
    description: "asd test test stets sdf sdfsdf \n asasd",
    itemFavorites: false,
    targetImage: require("@/assets/img/magnit.png"),
    tab: "",
    images: [
      {
        id: 1,
        img: require("@/assets/img/magnit.png"),
      },
      {
        id: 2,
        img: require("@/assets/img/gib_mag (1).png"),
      },
      {
        id: 3,
        img: require("@/assets/img/gib_mag (2).png"),
      },
      {
        id: 4,
        img: require("@/assets/img/gib_mag (3).png"),
      },
    ],
    itemChar: [
      {
        id: 1,
        name: "Длина, мм",
        value: "30000",
      },
      {
        id: 2,
        name: "Ширина, мм",
        value: "620",
      },
      {
        id: 3,
        name: "Толщина/Высота, мм",
        value: "0.4",
      },
    ],
    category_id: 1,
    subcategory_id: 1,
    item_id: router.history.current.query.id,
    dopItems: [
      {
        id: 1,
        count: 1,
        sale_price: "",
        title:
          "Магнитный винил без клеевого слоя, рулон 0.62х30 м, толщина 0.7 мм",
        img: require("@/assets/img/magnit.png"),
        price: 1870,
        status: "",
        favorites: false,
        sales: [
          {
            id: 1,
            count: 4,
            price: 395,
          },
          {
            id: 2,
            count: 8,
            price: 370,
          },
          {
            id: 3,
            count: 12,
            price: 320,
          },
          {
            id: 4,
            count: 18,
            price: 300,
          },
        ],
      },
      {
        id: 2,
        count: 1,
        title:
          "Магнитный винил без клеевого слоя, рулон 0.62х30 м, толщина 0.7 мм",
        img: require("@/assets/img/magnit.png"),
        price: 2870,
        sale_price: "",
        status: "new",
        status1: "sale",
        favorites: true,
        sales: [
          {
            id: 1,
            count: 8,
            price: 395,
          },
          {
            id: 2,
            count: 14,
            price: 370,
          },
          {
            id: 3,
            count: 31,
            price: 320,
          },
          {
            id: 4,
            count: 100,
            price: 300,
          },
        ],
      },
      {
        id: 3,
        count: 1,
        title:
          "Магнитный asd asdas dasвинил без клеевого слоя, рулон 0.62х30 м, толщина 0.7 мм",
        img: require("@/assets/img/magnit.png"),
        price: 2870,
        sale_price: "",
        status: "new",
        status1: "sale",
        favorites: true,
        sales: [
          {
            id: 1,
            count: 8,
            price: 395,
          },
          {
            id: 2,
            count: 14,
            price: 370,
          },
          {
            id: 3,
            count: 31,
            price: 320,
          },
          {
            id: 4,
            count: 100,
            price: 300,
          },
        ],
      },
      {
        id: 4,
        count: 1,
        title:
          "Магнитный asd asdas dasвинил без клеевого слоя, рулон 0.62х30 м, толщина 0.7 мм",
        img: require("@/assets/img/magnit.png"),
        price: 2870,
        sale_price: "",
        status: "new",
        status1: "sale",
        favorites: true,
        sales: [
          {
            id: 1,
            count: 8,
            price: 395,
          },
          {
            id: 2,
            count: 14,
            price: 370,
          },
          {
            id: 3,
            count: 31,
            price: 320,
          },
          {
            id: 4,
            count: 100,
            price: 300,
          },
        ],
      },
      {
        id: 5,
        count: 1,
        title:
          "Магнитный asd asdas dasвинил без клеевого слоя, рулон 0.62х30 м, толщина 0.7 мм",
        img: require("@/assets/img/magnit.png"),
        price: 2870,
        sale_price: "",
        status: "new",
        status1: "sale",
        favorites: true,
        sales: [
          {
            id: 1,
            count: 8,
            price: 395,
          },
          {
            id: 2,
            count: 14,
            price: 370,
          },
          {
            id: 3,
            count: 31,
            price: 320,
          },
          {
            id: 4,
            count: 100,
            price: 300,
          },
        ],
      },
    ],
    dlina: [],
    tolshina: [],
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
    checkSale() {
      let breakFor = false;
      this.price = this.initPrice;
      this.sales.forEach((s) => {
        if (this.count >= s.count) {
          if (breakFor) return;
          this.price = s.price;
          breakFor = true;
        }
      });
      this.totalPrice = this.count * this.price;
    },
    itemPlusCount() {
      if (this.count <= 1) {
        this.count = 1;
      }
      this.count = this.count + 1;
    },
    itemMinusCount() {
      if (this.count <= 1) {
        this.count = 1;
      } else {
        this.count = this.count - 1;
      }
    },
    checkSaleForItems(item) {
      let breakFor = false;
      item.sale_price = item.price;

      if (item.sale_price == item.price) {
        item.sale_price = "";
      }

      item.sales.forEach((s) => {
        if (item.count >= s.count) {
          if (breakFor) return;
          item.sale_price = s.price;
          breakFor = true;
        }
      });
    },
    onlyNumber($event) {
      let keyCode = $event.keyCode ? $event.keyCode : $event.which;
      if ((keyCode < 48 || keyCode > 57) && keyCode !== 46 && keyCode !== 8) {
        $event.preventDefault();
      }
    },
    // функция для создания пробела между тысячами (1 000, 12 000)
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
    itemPlusCountForItems(item) {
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
      this.checkSaleForItems(item);
    },
    itemMinusCountForItems(item) {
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
      this.checkSaleForItems(item);
    },
    changeBtn(e) {
      let elem = e.srcElement;
      elem.innerHTML = "В корзине";
      elem.style.pointerEvents = "none";
      elem.classList.add("btn-invert");
    },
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
    addFavoiteItem(item) {
      this.$store.dispatch("toogle_favorites_item", item);
      item.favorites = !item.favorites;
    },
    checkFavorites(item) {
      let items = JSON.parse(localStorage.getItem("favorites-items"));
      if (items.find((el) => el.id == item.id)) {
        return true;
      }
      return false;
    },
  },
  mounted() {
    this.initBreadCrumbs();
    this.sales.reverse();
    this.checkSale();

    this.dopItems.forEach((i) => {
      i.sales.reverse();
      i.favorites = this.checkFavorites(i);
      if (this.itemInBacket(i)) {
        let items = JSON.parse(localStorage.getItem("items"));
        i.count = items.find((el) => el.id == i.id).count;
        this.checkSaleForItems(i);
      }
    });
  },
  components: {},
};
</script>
<style lang="scss">
.pageItem {
  .pageItem-panel {
    margin-top: 15px;
    margin-bottom: 15px;
    display: flex;
    column-gap: 10px;

    span {
      display: flex;
      align-items: center;
      column-gap: 5px;
    }
  }
  .pageItem-wrapper {
    display: flex;
    flex-wrap: wrap;
    column-gap: 40px;
    .pageItem-left {
      width: 45%;
      flex-grow: 1;

      .pageItem-photos {
        .pageItem-mainPhoto {
          height: 440px;
          img {
            object-fit: contain;
            width: 100%;
            height: 100%;
          }
        }
        .pageItem-galery {
          display: flex;
          width: 100%;
          justify-content: space-evenly;

          &--item {
            border-radius: 4px;
            width: 80px;
            height: 80px;

            cursor: pointer;

            img {
              width: 100%;
              height: 100%;
              object-fit: contain;
            }
          }

          .galery-active {
            border: 2px solid #1c472f;
          }
        }
      }

      .pageItem-tabs {
        margin-top: 20px;
        .v-slide-group__content {
          .v-tab {
            margin-left: 0 !important;
            color: #000;
            text-transform: none;
          }
        }
      }

      .pageItem-characteristics {
        margin-top: 20px;
        display: flex;
        flex-direction: column;
        row-gap: 20px;
        &--item {
          display: block;
          overflow-x: hidden;

          &:before {
            float: left;
            width: 0;
            white-space: nowrap;
            content: ". . . . . . . . . . . . . . . . . . . . "
              ". . . . . . . . . . . . . . . . . . . . "
              ". . . . . . . . . . . . . . . . . . . . "
              ". . . . . . . . . . . . . . . . . . . . ";
          }

          h5 {
            display: inline;
            padding: 0;
            overflow: hidden;
            background: #fff;
            color: rgba(34, 38, 45, 0.7);
            font-weight: 400;
            font-size: 16px;
            line-height: 30px;
          }

          h6 {
            background: #fff;
            display: inline;
            float: right;
            color: rgba(34, 38, 45, 1);
            font-weight: 400;
            font-size: 16px;
            line-height: 30px;
          }
        }
      }
      .description {
        margin-top: 20px;
      }
    }
    .pageItem-right {
      width: 45%;
      flex-grow: 1;

      .pageItem-actions {
        padding: 20px;
        box-shadow: 0px 0px 9px rgba(0, 0, 0, 0.1);
        display: flex;
        flex-direction: column;

        .pageItem-hasIs {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          column-gap: 5px;
          margin-bottom: 25px;
        }

        .pageItem-variable {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;

          h6 {
            width: 100%;
          }
          .pageItem-variable-buttons {
            width: 100%;
            display: flex;
            column-gap: 10px;

            .btn {
              margin: 0;

              color: #a5a5ad;
              border-color: #a5a5ad;

              &:hover,
              &[active] {
                background: transparent;
                color: var(--color);
                font-weight: bold;
                border-color: var(--color);
              }
            }
          }

          .pageItem-variable--count {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;

            .item-count--wrapper {
              width: 180px;
              display: flex;
              justify-content: center;
              column-gap: 5px;
              border: 2px solid #e4e4e4;
              border-radius: 4px;
              height: 50px;

              input {
                text-align: center;
                width: 40px;
                outline: none;
              }

              .item-count-icon {
                cursor: pointer;

                &::after {
                  display: none;
                }
              }
            }

            .pageItem-variable--price {
              margin-bottom: 20px;
              span,
              h3 {
                font-weight: 300;
                font-size: 16px;
                line-height: 19px;
                color: #1f2021;
              }

              b {
                font-size: 36px;
                line-height: 43px;
              }
            }

            .pageItem-variable--backet {
              width: 100%;
              display: flex;
              flex-wrap: wrap;
              column-gap: 20px;

              .btn {
                height: 50px;
              }

              .pageItem-variable--salePrice {
                width: 100%;
                margin-top: 20px;

                .item-bottom-price {
                  display: flex;
                  flex-direction: column;
                  row-gap: 3px;
                  .item-bottom-el {
                    padding: 0px 8px;
                    display: flex;
                    justify-content: space-between;
                    border: 1px solid #e4e4e4;
                    border-radius: 4px;
                    color: #969696;
                  }
                }
              }
            }
          }
        }

        .primary--text {
          color: var(--color) !important;
        }
      }
      .pageItem-delivery {
        margin-top: 30px;
        padding: 20px;
        box-shadow: 0px 0px 9px rgba(0, 0, 0, 0.1);
        display: flex;
        flex-direction: column;

        h5 {
          color: rgba(34, 38, 45, 0.8);
        }
      }
    }

    .pageItem-items {
      margin-top: 55px;
      width: 100%;
      display: flex;
      column-gap: 15px;
      flex-wrap: wrap;

      h2 {
        width: 100%;
        margin-bottom: 25px;
      }

      .pageItem-items-item {
        width: 19%;
      }
    }
  }
}

@media screen and (max-width: 1500px) {
  .pageItem .pageItem-wrapper .pageItem-items .pageItem-items-item {
    width: 24%;
  }
}
@media screen and (max-width: 1265px) {
  .pageItem .pageItem-wrapper .pageItem-items .pageItem-items-item {
    width: 30%;
  }
}
@media screen and (max-width: 960px) {
  .pageItem
    .pageItem-wrapper
    .pageItem-right
    .pageItem-actions
    .pageItem-variable
    .pageItem-variable--count
    .pageItem-variable--backet {
    row-gap: 20px;
  }
  .pageItem
    .pageItem-wrapper
    .pageItem-right
    .pageItem-actions
    .pageItem-variable
    .pageItem-variable--count
    .pageItem-variable--backet
    .btn {
    width: 100%;
  }
  .pageItem-info {
    .v-slide-group.v-item-group > .v-slide-group__prev {
      display: none !important;
    }
  }
  .pageItem
    .pageItem-wrapper
    .pageItem-left
    .pageItem-tabs
    .v-slide-group__content
    .v-tab {
    font-size: 12px;
  }
}
@media screen and (max-width: 760px) {
  .pageItem .pageItem-wrapper .pageItem-left {
    width: 100%;
  }
  .pageItem .pageItem-wrapper .pageItem-right {
    width: 100%;
    margin-top: 30px;
  }
  .pageItem .pageItem-wrapper .pageItem-items .pageItem-items-item {
    width: 48%;
  }
  .pageItem-variable--price {
    margin-top: 20px;
  }
  .pageItem-variable-buttons {
    .btn {
      flex-grow: 1;
    }
  }
  .pageItem
    .pageItem-wrapper
    .pageItem-right
    .pageItem-actions
    .pageItem-variable
    .pageItem-variable--count
    .item-count--wrapper {
    width: 100%;
  }
}
@media screen and (max-width: 420px) {
  .pageItem .pageItem-wrapper .pageItem-items .pageItem-items-item {
    width: 100%;
  }
}
</style>
