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
              :class="item.img == targetImage ? 'galery-active' : ''"
            >
              <img @click="targetImage = item.img" :src="item.img" alt="" />
            </div>
          </div>
        </div>
        <v-tabs v-model="tab" align-with-title>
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
        <div class="description" v-if="tab == 1">2</div>
      </div>
      <div class="pageItem-right"></div>
    </div>
  </div>
</template>

<script>
import router from "../router";

export default {
  name: "Item",
  data: () => ({
    title: "Магнитный винил без клеевого слоя, рулон 0.62х30 м, толщина 0.4 мм", // Получаю от бэка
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
    column-gap: 40px;
    .pageItem-left {
      width: 50%;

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
          }

          h6 {
            background: #fff;
            display: inline;
            float: right;
            font-weight: normal;
          }
        }
      }
    }
    .pageItem-right {
      width: 50%;
    }
  }
}
</style>
