<script>
import {uiStyle} from "@naworo-js/ui-js"

export default {
  name: "naworo-container",
  options: {
    styleIsolation: "shared"
  },
  data() {
    return {
      width: 0,
      fontScale: "sm",
      clazzArr: [],
    };
  },
  props: {
    customClass: {
      type: [String, Object, Array],
      default: ""
    },
    customStyle: {
      type: Object,
      default: {}
    },
  },
  watch: {
    customClass: {
      deep: true,
      handler() {
        this.clazzArr = this.getClass();
      }
    }
  },
  created() {
    this.clazzArr = this.getClass();
  },
  mounted() {
    uiStyle.changeOn("changeFontScale", (fontScale) => {
      this.clazzArr = this.getClass();
    });
  },
  methods: {
    getTypeClass() {
      return `naworo-button-${this.type}`;
    },
    getClass(){
      return [
        `naworo-font-scale-${uiStyle.getFontScale()}`,
          ...this.handleCustomClass(this.customClass)
      ];
    },
    handleCustomClass(customClass) {
      let inClass = [];
      if (!customClass) {
        return inClass;
      }
      // 如果是json或者字符串，则转为数组
      if (typeof customClass === "string") {
        inClass = customClass.split(" ").filter(Boolean);
      }
      if (typeof customClass === "object") {
        // 如果是数组，就直接获取
        if (Array.isArray(customClass)) {
          inClass = customClass.filter(Boolean);
        }else{
          // 如果是json，就获取值为true的key，如果是数组，就直接获取
          inClass = Object.keys(customClass).filter(key => customClass[key]);
        }
      }
      return inClass
    }
  }
}
</script>

<template>
  <view
      ref="container"
      class="naworo-container"
      :style="customStyle"
      :class="clazzArr">
    <slot></slot>
  </view>
</template>

<style>
.naworo-container {
}
</style>
