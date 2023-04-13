<template>
  <div class="pageItem">
    <div class="breadcrumbs">
      <v-breadcrumbs :items="breadcrumbs"></v-breadcrumbs>
    </div>
    <div class="category__panels">
      <vue-horizontal responsive>
        <a
          :href="'/item?id=' + item.id"
          v-for="item in sub_cateogrys"
          :key="item.id"
        >
          <div class="category__panels-item">
            <img :src="url + 'images/' + item.image" alt="" />
            <h2>{{ item.name }}</h2>
          </div>
        </a>
      </vue-horizontal>
    </div>
    <h1>
      {{ title }}
    </h1>
    <div class="pageItem-panel">
      <!-- <span class="pageItem-panel--favorites"
        ><img
          v-if="itemFavorites"
          src="../assets/img/heartFavActive.svg"
          alt=""
        /><img v-else src="../assets/img/heartFav.svg" alt="" />
        В избранное
      </span> -->
      <!-- <span class="pageItem-panel--share"
        ><img src="../assets/img/Share.svg" alt="" />
        Поделиться
      </span> -->
    </div>
    <div class="pageItem-wrapper">
      <div class="pageItem-left">
        <div class="pageItem-photos">
          <div class="pageItem-mainPhoto">
            <img :src="url + 'images/' + targetImage" alt="" />
          </div>
          <div class="pageItem-galery">
            <div
              class="pageItem-galery--item"
              v-for="item in images"
              :key="item.id"
              :class="item.name == targetImage ? 'galery-active' : ''"
            >
              <img
                @click="targetImage = item.name"
                :src="url + 'images/' + item.name"
                alt=""
              />
            </div>
          </div>
        </div>
        <div class="pageItem-info">
          <div class="description">
            <p>
              {{ description }}
            </p>
          </div>
          <div class="pageItem-characteristics">
            <div
              class="pageItem-characteristics--item"
              v-for="item in itemChar"
              :key="item.id"
            >
              <h5>{{ item.name }}</h5>
              <h6>{{ item.value }}</h6>
            </div>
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
              style="width: 100%"
              v-if="init_length_arr.length > 1"
              :label="nameLen + ' (' + unitLen + ')'"
              outlined
              :items="length_arr"
              v-model="target_length"
              dense
              :disabled="disSelcet1"
              @change="changeParam(1)"
            ></v-select>
            <v-select
              style="width: 100%"
              v-if="init_wide_arr.length > 1"
              :label="nameWide + ' (' + unitWide + ')'"
              outlined
              :items="wide_arr"
              v-model="target_wide"
              dense
              :disabled="disSelcet2"
              @change="changeParam(2)"
            ></v-select>
            <v-select
              style="width: 100%"
              v-if="init_thickness_arr.length > 1"
              :label="nameThick + ' (' + unitThick + ')'"
              outlined
              :items="thickness_arr"
              v-model="target_thickness"
              dense
              :disabled="disSelcet3"
              @change="changeParam(3)"
            ></v-select>

            <h6 v-if="additionalInfoClue" style="width: 100%">
              Наличие клеевого слоя
            </h6>
            <div v-if="additionalInfoClue" class="pageItem-variable-buttons">
              <button
                :disabled="disSelcet4"
                class="btn btn-invert"
                :active="additionalValue == 'Есть'"
                @click="additionalValue = 'Есть'"
              >
                Да
              </button>
              <button
                :disabled="disSelcet4"
                class="btn btn-invert"
                :active="additionalValue == 'Нет'"
                @click="additionalValue = 'Нет'"
              >
                Нет
              </button>
            </div>

            <h6 v-if="additionalInfoType" style="width: 100%">Тип</h6>
            <div v-if="additionalInfoType" class="pageItem-variable-buttons">
              <button
                :disabled="disSelcet4"
                class="btn btn-invert"
                :active="additionalValue == 'А'"
                @click="additionalValue = 'А'"
              >
                Тип A
              </button>
              <button
                :disabled="disSelcet4"
                class="btn btn-invert"
                :active="additionalValue == 'В'"
                @click="additionalValue = 'В'"
              >
                Тип B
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
                <button class="btn flex-grow-1" @click="addItem()">
                  <!-- changeBtn($event); -->
                  <img src="../assets/img/cartW.svg" alt="" class="mr-2" /> В
                  корзину
                </button>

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

          <div class="pageItem-delivery--item">
            <img src="../assets/img/time.svg" alt="" />
            <h6>
              Бесплатная доставка по Москве в пределах МКАД при заказе от 40
              тыс.рублей
            </h6>
          </div>
          <div class="pageItem-delivery--item mt-5">
            <h6>
              Бесплатная доставка по СПБ (в пределах 20 км) при заказе от 10
              тыс.рублей
            </h6>
          </div>
          <div class="pageItem-delivery--item mt-5">
            <h6 class="mb-4">Отправка транспортными компаниями:</h6>
            <h6 class="logotips">
              Байкал сервис <img src="../assets/img/baikal.png" alt="" />
            </h6>
            <h6 class="logotips">
              ПЭК <img src="../assets/img/pek.png" alt="" />
            </h6>
            <h6 class="logotips">
              СДЭК <img src="../assets/img/cdek.png" alt="" />
            </h6>
            <h6 class="logotips">
              Деловые ЛИНИИ
              <img src="../assets/img/business_lines.png" alt="" />
            </h6>
          </div>
          <p class="mt-5">
            Подробнее смотрите на странице
            <router-link to="/delivery"> доставки</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import router from "../router";
import api from "../api";
import VueHorizontal from "vue-horizontal";

export default {
  name: "Item",
  watch: {
    count() {
      this.checkSale();
    },
    additionalValue() {
      this.changeParam(4);
    },
  },
  data: () => ({
    target_attribute: null,
    target_length: null,
    target_wide: null,
    target_thickness: null,
    url: process.env.VUE_APP_ROOT_API,
    count: 1,
    hasIs: true,
    haveClue: false,
    initPrice: 0,
    price: 0,
    totalPrice: 0,
    sales: [],
    title: "",
    description: "",
    thickness: "",
    wide: "",
    length: "",
    itemFavorites: false,
    targetImage: "",
    tab: "",
    images: [],
    itemChar: [],
    category_id: 0,
    item_id: router.history.current.query.id,
    dopItems: [],
    dlina: [],
    thickness_arr: [],
    wide_arr: [],
    length_arr: [],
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
    sub_cateogrys: [],
    attributes: [],
    init_wide_arr: [],
    init_length_arr: [],
    init_thickness_arr: [],
    additionalInfoClue: false,
    clue_arr: [],
    additionalInfoType: false,
    type_arr: [],
    additionalValue: 0,
    disSelcet1: true,
    disSelcet2: true,
    disSelcet3: true,
    disSelcet4: true,
  }),
  methods: {
    changeParam(change = 0) {
      let item;
      if (change == 0) {
        if (this.init_length_arr.length > 1) {
          this.length_arr = this.init_length_arr;
          this.disSelcet1 = false;
          this.disSelcet2 = true;
          this.disSelcet3 = true;
          this.disSelcet4 = true;
        } else if (this.init_wide_arr.length > 1) {
          this.wide_arr = this.init_wide_arr;
          this.disSelcet1 = true;
          this.disSelcet2 = false;
          this.disSelcet3 = true;
          this.disSelcet4 = true;
        } else if (this.init_thickness_arr.length > 1) {
          this.thickness_arr = this.init_thickness_arr;
          this.disSelcet1 = true;
          this.disSelcet2 = true;
          this.disSelcet3 = false;
          this.disSelcet4 = true;
        }
        if (this.init_wide_arr.length == 1) {
          this.target_wide = this.attributes[0].param.find(
            (el) => el.name == "Ширина"
          ).value;
          if (this.itemChar.find((el) => el.id == 2)) {
            let i = this.itemChar.find((el) => el.id == 2);
            i.name = this.attributes[0].param.find(
              (el) => el.name == "Ширина"
            ).name;
            i.value =
              this.attributes[0].param.find((el) => el.name == "Ширина").value +
              ", " +
              this.attributes[0].param.find((el) => el.name == "Ширина").unit;
          } else {
            this.itemChar.push({
              id: 2,
              name: this.attributes[0].param.find((el) => el.name == "Ширина")
                .name,
              value:
                this.attributes[0].param.find((el) => el.name == "Ширина")
                  .value +
                ", " +
                this.attributes[0].param.find((el) => el.name == "Ширина").unit,
            });
          }
        }
        if (this.init_length_arr.length == 1) {
          this.target_length = this.attributes[0].param.find(
            (el) => el.name == "Длина"
          ).value;
          if (this.itemChar.find((el) => el.id == 1)) {
            let i = this.itemChar.find((el) => el.id == 1);
            i.name = this.attributes[0].param.find(
              (el) => el.name == "Длина"
            ).name;
            i.value =
              this.attributes[0].param.find((el) => el.name == "Длина").value +
              ", " +
              this.attributes[0].param.find((el) => el.name == "Длина").unit;
          } else {
            this.itemChar.push({
              id: 1,
              name: this.attributes[0].param.find((el) => el.name == "Длина")
                .name,
              value:
                this.attributes[0].param.find((el) => el.name == "Длина")
                  .value +
                ", " +
                this.attributes[0].param.find((el) => el.name == "Длина").unit,
            });
          }
        }
        if (this.init_thickness_arr.length == 1) {
          this.target_thickness = this.attributes[0].param.find(
            (el) => el.name == "Толщина"
          ).value;
          if (this.itemChar.find((el) => el.id == 3)) {
            let i = this.itemChar.find((el) => el.id == 3);
            i.name = this.attributes[0].param.find(
              (el) => el.name == "Толщина"
            ).name;
            i.value =
              this.attributes[0].param.find((el) => el.name == "Толщина")
                .value +
              ", " +
              this.attributes[0].param.find((el) => el.name == "Толщина").unit;
          } else {
            this.itemChar.push({
              id: 3,
              name: this.attributes[0].param.find((el) => el.name == "Толщина")
                .name,
              value:
                this.attributes[0].param.find((el) => el.name == "Толщина")
                  .value +
                ", " +
                this.attributes[0].param.find((el) => el.name == "Толщина")
                  .unit,
            });
          }
        }
      }

      if (change == 1) {
        this.target_thickness = "";
        this.target_wide = "";
        this.disSelcet4 = true;
        this.resetData();
        if (this.init_length_arr.length > 1) {
          item = this.attributes.filter(
            (el) =>
              el.param.find((el) => el.name == "Длина").value ==
              this.target_length
          );

          if (
            this.init_thickness_arr.length == 1 &&
            this.init_wide_arr.length == 1
          ) {
            if (this.additionalInfoClue || this.additionalInfoType) {
              this.disSelcet4 = false;
            } else {
              this.disSelcet2 = true;
              this.disSelcet3 = true;

              this.target_thickness = item[0].param.find(
                (el) => el.name == "Толщина"
              ).value;
              this.target_wide = item[0].param.find(
                (el) => el.name == "Ширина"
              ).value;
              this.target_attribute = item[0];
            }
          } else if (
            this.init_thickness_arr.length == 1 &&
            this.init_wide_arr.length > 1
          ) {
            this.disSelcet2 = false;
            this.disSelcet3 = true;

            this.wide_arr = [];
            item.forEach((el) => {
              this.wide_arr.push(
                el.param.find((el) => el.name == "Ширина").value
              );
            });
          } else if (
            this.init_thickness_arr.length > 1 &&
            this.init_wide_arr.length == 1
          ) {
            this.disSelcet2 = true;
            this.disSelcet3 = false;

            this.thickness_arr = [];
            item.forEach((el) => {
              this.thickness_arr.push(
                el.param.find((el) => el.name == "Толщина").value
              );
            });
          } else if (
            this.init_thickness_arr.length > 1 &&
            this.init_wide_arr.length > 1
          ) {
            this.disSelcet2 = false;
            this.disSelcet3 = true;

            this.wide_arr = [];
            item.forEach((el) => {
              this.wide_arr.push(
                el.param.find((el) => el.name == "Ширина").value
              );
            });
          }
        } else {
          this.target_length = this.attributes[0].param.find(
            (el) => el.name == "Длина"
          ).value;
        }
      }
      if (change == 2) {
        this.target_thickness = "";
        this.disSelcet4 = true;
        this.resetData();
        if (this.init_wide_arr.length > 1) {
          item = this.attributes.filter(
            (el) =>
              el.param.find((el) => el.name == "Ширина").value ==
                this.target_wide &&
              el.param.find((el) => el.name == "Длина").value ==
                this.target_length
          );

          if (this.init_thickness_arr.length == 1) {
            if (this.additionalInfoClue || this.additionalInfoType) {
              this.disSelcet4 = false;
            } else {
              this.disSelcet3 = true;

              this.target_thickness = item[0].param.find(
                (el) => el.name == "Толщина"
              ).value;
              this.target_attribute = item[0];
            }
          } else if (this.init_thickness_arr.length > 1) {
            this.disSelcet3 = false;

            this.thickness_arr = [];
            item.forEach((el) => {
              this.thickness_arr.push(
                el.param.find((el) => el.name == "Толщина").value
              );
            });
          }
        } else {
          this.target_wide = this.attributes[0].param.find(
            (el) => el.name == "Ширина"
          ).value;
        }
      }
      if (change == 3) {
        this.additionalValue = "";
        this.disSelcet4 = true;
        if (this.init_thickness_arr.length > 1) {
          item = this.attributes.filter(
            (el) =>
              el.param.find((el) => el.name == "Ширина").value ==
                this.target_wide &&
              el.param.find((el) => el.name == "Длина").value ==
                this.target_length &&
              el.param.find((el) => el.name == "Толщина").value ==
                this.target_thickness
          );
          if (this.additionalInfoClue || this.additionalInfoType) {
            this.resetData();
            this.disSelcet4 = false;
          } else {
            this.target_attribute = item[0];
          }
        } else {
          this.target_thickness = this.attributes[0].param.find(
            (el) => el.name == "Толщина"
          ).value;
        }
      }
      if (change == 4) {
        console.log(this.target_wide);
        console.log(this.target_length);
        console.log(this.target_thickness);
        console.log(this.additionalValue);
        console.log(
          this.attributes.find((el) => el.param.find((el) => el.name == "Клей"))
        );
        if (this.additionalInfoClue)
          item = this.attributes.filter(
            (el) =>
              el.param.find((i) => i.name == "Ширина").value ==
                this.target_wide &&
              el.param.find((i) => i.name == "Длина").value ==
                this.target_length &&
              el.param.find((i) => i.name == "Толщина").value ==
                this.target_thickness &&
              el.param.find((i) => i.name == "Клей").additional ==
                this.additionalValue
          );
        if (this.additionalInfoType)
          item = this.attributes.filter(
            (el) =>
              el.param.find((i) => i.name == "Ширина").value ==
                this.target_wide &&
              el.param.find((i) => i.name == "Длина").value ==
                this.target_length &&
              el.param.find((i) => i.name == "Толщина").value ==
                this.target_thickness &&
              el.param.find((i) => i.name == "Тип").additional ==
                this.additionalValue
          );
        this.target_attribute = item[0];
      }
      if (this.target_attribute) this.changeData();
    },
    changeData() {
      this.itemChar = [
        {
          id: 2,
          name: this.target_attribute.param.find((el) => el.name == "Ширина")
            .name,
          value:
            this.target_attribute.param.find((el) => el.name == "Ширина")
              .value +
            ", " +
            this.target_attribute.param.find((el) => el.name == "Ширина").unit,
        },
        {
          id: 1,
          name: this.target_attribute.param.find((el) => el.name == "Длина")
            .name,
          value:
            this.target_attribute.param.find((el) => el.name == "Длина").value +
            ", " +
            this.target_attribute.param.find((el) => el.name == "Длина").unit,
        },
        {
          id: 3,
          name: this.target_attribute.param.find((el) => el.name == "Толщина")
            .name,
          value:
            this.target_attribute.param.find((el) => el.name == "Толщина")
              .value +
            ", " +
            this.target_attribute.param.find((el) => el.name == "Толщина").unit,
        },
      ];
      this.sales = [];
      if (this.target_attribute.offer)
        this.target_attribute.offer.forEach((el) => {
          this.sales.push({
            id: el.id,
            count: el.offer,
            price: el.offer_price,
          });
        });

      this.initPrice = this.target_attribute.price;
      this.checkSale();
    },
    resetData() {
      this.additionalValue = "";
      this.target_attribute = null;
      this.itemChar = [];
      if (this.init_wide_arr.length == 1) {
        this.target_wide = this.attributes[0].param.find(
          (el) => el.name == "Ширина"
        ).value;
        if (this.itemChar.find((el) => el.id == 2)) {
          let i = this.itemChar.find((el) => el.id == 2);
          i.name = this.attributes[0].param.find(
            (el) => el.name == "Ширина"
          ).name;
          i.value =
            this.attributes[0].param.find((el) => el.name == "Ширина").value +
            ", " +
            this.attributes[0].param.find((el) => el.name == "Ширина").unit;
        } else {
          this.itemChar.push({
            id: 2,
            name: this.attributes[0].param.find((el) => el.name == "Ширина")
              .name,
            value:
              this.attributes[0].param.find((el) => el.name == "Ширина").value +
              ", " +
              this.attributes[0].param.find((el) => el.name == "Ширина").unit,
          });
        }
      }
      if (this.init_length_arr.length == 1) {
        this.target_length = this.attributes[0].param.find(
          (el) => el.name == "Длина"
        ).value;
        if (this.itemChar.find((el) => el.id == 1)) {
          let i = this.itemChar.find((el) => el.id == 1);
          i.name = this.attributes[0].param.find(
            (el) => el.name == "Длина"
          ).name;
          i.value =
            this.attributes[0].param.find((el) => el.name == "Длина").value +
            ", " +
            this.attributes[0].param.find((el) => el.name == "Длина").unit;
        } else {
          this.itemChar.push({
            id: 1,
            name: this.attributes[0].param.find((el) => el.name == "Длина")
              .name,
            value:
              this.attributes[0].param.find((el) => el.name == "Длина").value +
              ", " +
              this.attributes[0].param.find((el) => el.name == "Длина").unit,
          });
        }
      }
      if (this.init_thickness_arr.length == 1) {
        this.target_thickness = this.attributes[0].param.find(
          (el) => el.name == "Толщина"
        ).value;
        if (this.itemChar.find((el) => el.id == 3)) {
          let i = this.itemChar.find((el) => el.id == 3);
          i.name = this.attributes[0].param.find(
            (el) => el.name == "Толщина"
          ).name;
          i.value =
            this.attributes[0].param.find((el) => el.name == "Толщина").value +
            ", " +
            this.attributes[0].param.find((el) => el.name == "Толщина").unit;
        } else {
          this.itemChar.push({
            id: 3,
            name: this.attributes[0].param.find((el) => el.name == "Толщина")
              .name,
            value:
              this.attributes[0].param.find((el) => el.name == "Толщина")
                .value +
              ", " +
              this.attributes[0].param.find((el) => el.name == "Толщина").unit,
          });
        }
      }
      this.sales = [];
      this.initPrice = 0;
      this.checkSale();
    },
    async initItem() {
      let res = await api.getItemById(this.item_id);
      this.title = res.name;
      this.description = res.description;
      this.images = res.image;
      this.targetImage = res.image[0].name;
      this.category_id = res.category_id;
      this.initBreadCrumbs();

      if (res.id == 1 || res.id == 2) {
        this.additionalInfoClue = true;

        this.clue_arr.push("Есть");
        this.clue_arr.push("Нет");
      } else if (res.id == 3) {
        this.additionalInfoType = true;

        this.type_arr.push("Тип А");
        this.type_arr.push("Тип B");
      }

      // console.log(res.attribute);

      this.nameLen = res.attribute[0].param.find(
        (el) => el.name == "Длина"
      ).name;
      this.nameWide = res.attribute[0].param.find(
        (el) => el.name == "Ширина"
      ).name;
      this.nameThick = res.attribute[0].param.find(
        (el) => el.name == "Толщина"
      ).name;

      this.unitLen = res.attribute[0].param.find(
        (el) => el.name == "Длина"
      ).unit;
      this.unitWide = res.attribute[0].param.find(
        (el) => el.name == "Ширина"
      ).unit;
      this.unitThick = res.attribute[0].param.find(
        (el) => el.name == "Толщина"
      ).unit;

      this.attributes = res.attribute;

      res.attribute.forEach((el) => {
        if (el.param.find((el) => el.name == "Толщина"))
          this.init_thickness_arr.push(
            el.param.find((el) => el.name == "Толщина").value
          );
        if (el.param.find((el) => el.name == "Ширина"))
          this.init_wide_arr.push(
            el.param.find((el) => el.name == "Ширина").value
          );
        if (el.param.find((el) => el.name == "Длина"))
          this.init_length_arr.push(
            el.param.find((el) => el.name == "Длина").value
          );
      });

      this.init_thickness_arr = [...new Set(this.init_thickness_arr)];
      this.init_wide_arr = [...new Set(this.init_wide_arr)];
      this.init_length_arr = [...new Set(this.init_length_arr)];

      this.changeParam();

      this.checkSale();
    },
    checkSale() {
      let breakFor = false;
      this.price = this.initPrice;
      if (this.sales) {
        for (var i = this.sales.length - 1; i >= 0; i--) {
          let s = this.sales[i];
          if (this.count >= s.count) {
            if (breakFor) return;
            this.price = s.price;

            this.totalPrice = this.count * this.price;
            breakFor = true;
          }
        }
      }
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
    addItem() {
      let target = this.attributes.find(
        (el) => el.id == this.target_attribute.id
      );
      let item = {
        attribute: target,
        title: this.title,
        id: this.item_id + "-" + target.id,
        category_id: this.category_id,
        image: this.targetImage,
        wide: target.wide,
        price: this.initPrice,
        sale_price: this.price,
        sales: this.sales,
        description: this.description,
        length: target.length,
        thickness: target.thickness,
        count: this.count,
      };
      this.$store.dispatch("add_item_in_backet", item);
    },
    async initBreadCrumbs() {
      if (this.category_id) {
        let res = await api.getCategory(this.category_id);

        if (res) {
          this.sub_cateogrys = res.items;

          this.sub_cateogrys.forEach((i) => {
            if (i.image[0]) {
              i.image = i.image[0].name;
            }
          });

          this.breadcrumbs.push({
            text: res.name,
            disabled: false,
            href: "/category?id=" + res.id,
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
  },
  mounted() {
    this.initItem();
  },
  components: { VueHorizontal },
};
</script>
<style lang="scss">
.pageItem {
  .v-hl-container {
    padding-left: 7px !important;
    padding-right: 7px !important;
  }

  .category__panels-item {
    margin: 10px 0;
    padding: 15px;
    border-radius: 4px;
    display: flex;
    justify-content: center;
    align-items: center;
    column-gap: 15px;
    height: 111px;

    box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.1);
    border: 1px solid transparent;

    &:hover {
      border: 1px solid var(--color);
    }

    h2 {
      font-size: 15px;
      line-height: 20px;
      color: #000;
    }

    img {
      width: 70px;
      height: 70px;
      object-fit: contain;
    }
  }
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
              cursor: pointer;
              border-width: 2px;

              &:hover,
              &[active] {
                background: transparent;
                color: var(--color);
                font-weight: bold;
                border-color: var(--color);
              }
              &:disabled {
                color: rgba(0, 0, 0, 0.2);
                font-weight: normal;
                background: transparent;
                border-width: 1px;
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

        .pageItem-delivery--item {
          .logotips {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
          }
        }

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
  .v-hl-btn-next.v-hl-btn-between {
    transform: translate(20%) !important;
  }
  .v-hl-btn-prev.v-hl-btn-between {
    transform: translate(-20%) !important;
  }
}
@media screen and (max-width: 420px) {
  .pageItem .pageItem-wrapper .pageItem-items .pageItem-items-item {
    width: 100%;
  }
}
</style>
