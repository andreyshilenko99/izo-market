<template>
  <footer class="footer">
    <div class="wrapper">
      <v-row>
        <v-col class="col-3">
          <h3 class="footer-title">Контакты</h3>
          <ul class="footer__nav footer_links">
            <li class="footer__nav-item">
              <img src="../assets/img/phoneFooter.svg" alt="" />
              <a style="font-weight: bold" href="tel:+7(812)327-60-60">
                +7 (812) 327-60-60</a
              >
            </li>
            <li class="footer__nav-item">
              <img src="../assets/img/email.svg" alt="" />info@izoprint.ru
            </li>
            <li class="footer__nav-item">
              <img src="../assets/img/mark.svg" alt="" />195221,
              Санкт-Петербург, <br />
              Кораблестроителей 32
            </li>
            <li class="footer__nav-item">
              <img src="../assets/img/clock.svg" alt="" />Пн-Чт: 9:00 — 18:00
              <br />
              Пт: 9:00 — 17:00
            </li>
            <li class="footer__nav-item"></li>
          </ul>
        </v-col>
        <v-col class="col-3">
          <h3 class="footer-title">Каталог</h3>
          <ul class="footer__nav">
            <li class="footer__nav-item"><a>Магнитный винил</a></li>
            <li class="footer__nav-item"><a>Магнитный винил с ПВХ</a></li>
            <li class="footer__nav-item"><a>Ферропленка</a></li>
            <li class="footer__nav-item"><a>Матовая пленка</a></li>
            <li class="footer__nav-item"><a>Глянцевая пленка</a></li>
            <li class="footer__nav-item"><a>Soft-Touch пленка</a></li>
          </ul>
        </v-col>
        <v-col class="col-3">
          <h3 class="footer-title">Покупателям</h3>
          <ul class="footer__nav">
            <li class="footer__nav-item"><a>Акции</a></li>
            <li class="footer__nav-item"><a>Оплата</a></li>
            <li class="footer__nav-item"><a>Доставка</a></li>
            <li class="footer__nav-item"><a>Обмен и возврат</a></li>
            <li class="footer__nav-item"><a>Статьи</a></li>
          </ul>
        </v-col>
        <v-col class="col-3">
          <h3 class="footer-title">Компания</h3>
          <ul class="footer__nav">
            <li class="footer__nav-item"><a>О нас</a></li>
            <li class="footer__nav-item"><a>Преимущества</a></li>
            <li class="footer__nav-item"><a>Реквизиты</a></li>
            <li class="footer__nav-item"><a>Правовая информация</a></li>
            <li class="footer__nav-item"><a>Контакты</a></li>
          </ul>
        </v-col>
        <p class="footer_bottom">
          2023 © Все права защищены. IZOPRINT 1999-2023 г. | Сайт не является
          публичной офертой и носит информационный характер.
        </p>
      </v-row>
    </div>

    <div class="footer__main-mobile" v-if="mobile">
      <div class="footer__main-mobile--bottom">
        <div class="footer-icon">
          <a
            class="footer-icon-link footer-icon-backet"
            @click="openMenu = !openMenu"
          >
            <img src="../assets/img/List.svg" alt="" />
            <span>Каталог</span>
            <i>{{ backet_count }}</i>
          </a>
        </div>

        <div class="footer-icon">
          <router-link
            to="/favorites"
            class="footer-icon-link footer-icon-favotite"
          >
            <img src="../assets/img/Heart.svg" alt="" />
            <span>Избранное</span>
            <i>{{ favorites_count }}</i>
          </router-link>
        </div>
        <div class="footer-icon">
          <router-link to="/backet" class="footer-icon-link footer-icon-backet">
            <img src="../assets/img/cart.svg" alt="" />
            <span>Корзина</span>
            <i>{{ backet_count }}</i>
          </router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",

  data: () => ({
    dialog: false,
    dialog_thanks: false,
    mobile: false,
  }),
  mounted() {
    this.mobile =
      /Mobile|webOS|BlackBerry|IEMobile|MeeGo|mini|Fennec|Windows Phone|Android|iP(ad|od|hone)/i.test(
        navigator.userAgent
      );
  },
};
</script>
<style lang="scss">
footer.footer {
  margin-top: 20px;
  background: #f5f5f5;
  padding: 40px 0;

  .footer-title {
    margin-bottom: 20px;
    font-weight: 500;
  }
  .footer_links {
    .footer__nav-item {
      margin-bottom: 20px;
    }
  }

  .footer__nav-item {
    display: flex;
    align-items: center;
    margin-bottom: 10px;

    img {
      margin-right: 12px;
    }

    a {
      color: #000;
    }
  }
  .footer_bottom {
    margin-top: 20px;
    font-weight: 400;
    font-size: 14px;
    line-height: 20px;
    color: #8a8a8a;
  }
}
@media screen and (max-width: 1000px) {
  footer.footer .footer_links .footer__nav-item {
    font-size: 14px;
  }
}
.footer__main-mobile {
  position: fixed;
  bottom: 0;
  width: 100%;
  background-color: #fff;
  box-shadow: 0 3px 20px rgb(0 5 115 / 8%);

  .footer__main-mobile--bottom {
    padding: 5px 0;
    display: flex;
    justify-content: space-evenly;

    .footer-icon a {
      img {
        width: 22px;
      }
      display: flex;
      align-items: center;
      flex-direction: column;
      span {
        color: #696969;
      }
    }
  }
}
</style>
