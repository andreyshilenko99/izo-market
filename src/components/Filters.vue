<template>
  <div class="filters">
    <div class="filters_top">
      <h4>Фильтры</h4>
      <a class="filters-clear" v-if="active">
        <img src="../assets/img/refresh.svg" alt="" /> Очистить</a
      >

      <button
        class="btn btn-invert btn-filters d-block d-md-none"
        @click="closeFilters"
      >
        <img src="../assets/img/close.svg" alt="" />
      </button>
    </div>
    <div class="filters_availability">
      <v-checkbox label="В наличии"></v-checkbox>
    </div>
    <div class="filters_price">
      <h4>Цена, руб</h4>
      <div class="filters_price-inputs">
        <label class="filters_price-label">
          от
          <input type="text" class="filters_price-count" :value="barMinValue" />
        </label>
        <label class="filters_price-label">
          до
          <input type="text" class="filters_price-count" :value="barMaxValue" />
        </label>
      </div>
      <MultiRangeSlider
        baseClassName="multi-range-slider-bar-only"
        :min="minPrice"
        :max="maxPrice"
        :ruler="true"
        :label="true"
        :minValue="barMinValue"
        :maxValue="barMaxValue"
        @input="UpdateValues"
      />
    </div>

    <div class="filters_categories">
      <div
        class="filters_categories-item"
        v-for="item in filters"
        :key="item.id"
      >
        <h6>{{ item.title }}</h6>
        <div class="filters_categories-item--list">
          <v-checkbox
            v-model="item.values"
            :label="filter.title"
            v-for="filter in item.filters"
            :value="filter.id"
            :key="filter.id"
            hide-details
          ></v-checkbox>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MultiRangeSlider from "multi-range-slider-vue";
import "../../node_modules/multi-range-slider-vue/MultiRangeSliderBarOnly.css";

export default {
  name: "Filters",
  data: () => ({
    active: true,
    barMinValue: 1000,
    barMaxValue: 90000,
    maxPrice: 10000,
    minPrice: 900,
    availability: false,
    filters: [
      {
        id: 1,
        title: "Категория",
        filters: [
          {
            id: 1,
            title: "С ПВХ слоем",
          },
          {
            id: 2,
            title: "Винил с клеевым слоем",
          },
          {
            id: 3,
            title: "Без клеевого слоя",
          },
          {
            id: 4,
            title: "Толщиной 0.4 - 0.5 мм",
          },
        ],
        values: [],
      },
      {
        id: 2,
        title: "Тип",
        filters: [
          {
            id: 1,
            title: "Без покрытия",
          },
          {
            id: 2,
            title: "С клеевым слоем",
          },
          {
            id: 3,
            title: "С матовым ПВХ слоем",
          },
          {
            id: 4,
            title: "Усиленные",
          },
        ],
        values: [],
      },
    ],
  }),
  components: {
    MultiRangeSlider,
  },
  methods: {
    UpdateValues(e) {
      this.barMinValue = e.minValue;
      this.barMaxValue = e.maxValue;
    },
    closeFilters() {
      let filters = document.querySelector(".filters");

      if (filters.classList.contains("active")) {
        filters.classList.remove("active");
      }
    },
  },
};
</script>
<style lang="scss">
.filters {
  .multi-range-slider-bar-only {
    padding: 0;
    .bar {
      height: 4px;
    }

    .bar-inner {
      box-shadow: none;
      background: var(--color);
    }

    .bar-left,
    .bar-right {
      padding: 0;
      background: #fff;
      box-shadow: none;
      border: 1px solid var(--color);
    }
    .thumb {
      .caption {
        display: none;
      }

      &-left {
        transform: translateX(-8px);
      }
      &-right {
        transform: translateX(-8px);
      }
      &::before {
        width: 16px;
        height: 16px;
        border-width: 0;
        background: #f9fafb;
        box-shadow: 0px 1px 2px rgba(145, 158, 171, 0.7);
        margin: 0;
        top: -6px;
      }
    }
  }

  .filters_top {
    display: flex;
    column-gap: 10px;
    align-items: center;
    a {
      font-size: 12px;
      display: flex;
      justify-content: center;
      align-items: center;
      column-gap: 5px;
      color: #afafaf;
    }
    .btn-filters {
      margin-right: 0;
      margin-left: auto;
    }
  }

  .v-input--checkbox {
    .primary--text {
      color: var(--color) !important;
    }
    .v-input--selection-controls__ripple {
      display: none;
      &::after,
      &::before {
        content: none;
      }
    }
  }

  .filters_price-inputs {
    display: flex;
    margin-top: 15px;
    margin-bottom: 20px;
    justify-content: space-between;
    column-gap: 10px;

    .filters_price-label {
      display: flex;
      column-gap: 10px;
      width: 100%;

      background: #ffffff;
      border: 1px solid #e4e4e4;
      border-radius: 4px;
      padding: 10px;

      input {
        outline: none;
        width: 50px;
        text-align: center;
      }
    }
  }

  .filters_categories {
    height: 100%;
    overflow: auto;
    margin-top: 25px;

    .filters_categories-item {
      margin-bottom: 25px;

      .v-input--selection-controls {
        margin-top: 5px;
      }
    }
  }
}

.multi-range-slider-bar-only {
  width: 90%;
  margin: 0 auto;
}
</style>
