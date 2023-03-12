<template>
  <div class="backet">
    <h1>
      Корзина
      <a class="backet-clear" v-if="active">
        <img src="../assets/img/refresh.svg" alt="" /> Очистить</a
      >
    </h1>
    <div class="backet_wrapper">
      <div class="backet_main">
        <div class="backet_items" v-if="backet_items">
          <div class="backet-item" v-for="item in backet_items" :key="item.id">
            <img class="backet-item--logo" :src="item.img" alt="" />
            <div class="backet-item--title">
              <h4>
                {{ item.title }}
              </h4>
              <button><img src="../assets/img/heartFav.svg" alt="" /></button>
              <button @click="deleteItem(item)">
                <img src="../assets/img/Trash.svg" alt="" />
              </button>
            </div>
            <div class="backet-item--price">
              <span class="backet-price">
                <b>{{ prettify(item.price) }} ₽</b> /шт</span
              >
              <div class="item-count--wrapper">
                <v-icon class="item-count-icon" @click="countItemMinus(item)"
                  >mdi-minus</v-icon
                >
                <input type="text" class="item-count" :value="item.count" />
                <v-icon class="item-count-icon" @click="countItemPlus(item)"
                  >mdi-plus</v-icon
                >
              </div>
              <span class="backet-item--totalPrice"
                >{{ itemTotalPrice(item.price, item.count) }} ₽
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="backet_total">
        <div class="backet_total-main">
          <h2>Ваш заказ</h2>
          <h5 class="backet_total-headers">Товары</h5>
          <span class="backet_total-value">{{ backet_count }} шт</span>
          <h5 class="backet_total-headers">Доставка</h5>
          <span class="backet_total-value">от 2 000 ₽</span>
          <h5 class="backet_total-headers">Дата</h5>
          <span class="backet_total-value">Согласовывается с менеджером</span>

          <h3>Итого</h3>
          <b class="backet_total-value backet_total-price" v-if="backet_items"
            >{{ backetTotalPrice() }} ₽</b
          >
          <button class="btn">Оформить заказ</button>
          <span class="backet_total-main--hint">
            Нажимая на кнопку, вы даёте согласие на обработку персональных
            данных и соглашаетесь с <a href=""> политикой конфиденциальности</a>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "Backet",
  computed: {
    ...mapGetters(["backet_items", "backet_count"]),
  },
  data: () => ({
    active: true,
  }),
  methods: {
    itemTotalPrice(price, count) {
      return this.prettify(price * count);
    },
    prettify(num) {
      var n = num.toString();
      var separator = " ";
      return n.replace(/(\d{1,3}(?=(?:\d\d\d)+(?!\d)))/g, "$1" + separator);
    },
    deleteItem(item) {
      this.$store.dispatch("delete_item", item);
    },
    backetTotalPrice() {
      let sum = 0;

      this.backet_items.forEach((e) => {
        console.log(e);
        sum += e.price * e.count;
      });

      return this.prettify(sum);
    },
    countItemMinus(item) {
      this.$store.dispatch("item_minus_count", item);
    },
    countItemPlus(item) {
      this.$store.dispatch("item_plus_count", item);
    },
  },
  components: {},
  mounted() {
    console.log(this.backet_items);
  },
};
</script>
<style lang="scss">
.backet {
  h1 {
    display: flex;
    column-gap: 10px;
    align-items: center;
  }
  .backet-clear {
    font-size: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    column-gap: 5px;
    color: #afafaf;
  }

  .backet_wrapper {
    display: flex;
    column-gap: 30px;
    justify-content: space-between;

    .backet_main {
      width: calc(100% - 350px);
    }
    .backet_total {
      width: 320px;

      &-main {
        display: flex;
        flex-wrap: wrap;
        row-gap: 15px;
        background: #ffffff;
        box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.15);
        border-radius: 4px;
        padding: 20px;

        h2 {
          width: 100%;
          font-style: normal;
          font-weight: 700;
          font-size: 20px;
          line-height: 25px;
        }

        h3 {
          width: 40%;
          font-size: 18px;
        }
        .backet_total-price {
          font-size: 22px;
        }

        .backet_total-headers {
          color: #7e7e7e;
          font-size: 14px;
          display: flex;
          width: 40%;
          font-weight: normal;
        }
        .backet_total-value {
          font-weight: bold;
          width: 60%;
        }
        .btn {
          width: 100%;
          margin: 0;
        }
      }
    }
  }

  .backet-item {
    display: flex;
    align-items: center;
    column-gap: 20px;
    border-bottom: 2px solid rgba(0, 0, 0, 0.12);
    padding-top: 20px;
    padding-bottom: 30px;

    .backet-item--logo {
      width: 90px;
    }

    .backet-item--title {
      display: flex;
      flex-wrap: wrap;
      row-gap: 15px;
      column-gap: 10px;
      flex-shrink: 1;

      h4 {
        width: 100%;
      }
    }

    .backet-item--price {
      flex-grow: 1;
      display: flex;
      align-items: center;
      column-gap: 15px;

      .backet-price {
        text-align: right;
        width: 100px;
        color: #9e9e9e;

        b {
          color: #000;
        }
      }

      .backet-item--totalPrice {
        min-width: 80px;
      }
    }
  }

  .item-count--wrapper {
    display: flex;
    justify-content: center;
    column-gap: 5px;
    border: 2px solid #e4e4e4;
    border-radius: 4px;
    height: 40px;
    flex-grow: 1;

    input {
      text-align: center;
      width: 40px;
      outline: none;
    }

    .item-count-icon {
      cursor: pointer;
    }
  }
}
</style>
