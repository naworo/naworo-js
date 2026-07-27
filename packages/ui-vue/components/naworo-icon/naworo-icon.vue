<template>
  <view
      class="naworo-icon"
      :class="iconClass"
      :style="iconStyle"
  >
    <view
        v-if="!isUniapp"
        class="naworo-icon__html"
        v-html="svgMarkup"
    ></view>
    <view v-else class="naworo-icon__html">
      <image
          mode="aspectFill"
          :style="{
            width: resolvedSize,
            height: resolvedSize
          }"
          :src="iconUrl"></image>
    </view>
  </view>
</template>

<script>
import uiJs from "@naworo-js/ui-js";
import tool from "@naworo-js/tool";

export default {
  name: "naworo-icon",
  props: {
    code: {
      type: String,
      required: true
    },
    size: {
      type: [String, Number],
      default: "md"
    },
    color: {
      type: String,
      default: "currentColor"
    },
    customClass: {
      type: [String, Object, Array],
      default: ""
    },
    customStyle: {
      type: Object,
      default() {
        return {};
      }
    }
  },
  data() {
    return {
      isUniapp: false,
      iconUrl: ""
    };
  },
  created() {
    this.isUniapp = tool.adaptation.isUniapp();
    if(this.isUniapp){
      // 必须得用项目中设置了全局的$uiJs获取
      this.iconUrl = this.$uiJs?.uiIcon.getIconUrl(this.code,{
        size: this.size,
        color: this.color
      });
    }
  },
  computed: {
    svgMarkup() {
      return uiJs.uiIcon.getIconSVG(this.code) || "";
    },
    resolvedSize() {
      if (typeof this.size === "number") {
        return `${this.size}px`;
      }
      if (typeof this.size === "string" && this.size.includes("px")) {
        return this.size;
      }
      const sizeMap = {
        xs: "var(--naworo-icon-size-xs)",
        sm: "var(--naworo-icon-size-sm)",
        md: "var(--naworo-icon-size-md)",
        lg: "var(--naworo-icon-size-lg)",
        xl: "var(--naworo-icon-size-xl)"
      };
      return sizeMap[this.size] || this.size || sizeMap.md;
    },
    iconClass() {
      return this.customClass;
    },
    iconStyle() {
      return {
        "--naworo-icon-current-size": this.resolvedSize,
        color: this.color,
        ...this.customStyle
      };
    }
  }
};
</script>

<style lang="scss">
@import "./naworo-icon.css";

.naworo-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: var(--naworo-icon-current-size);
  height: var(--naworo-icon-current-size);
  min-width: 0;
  min-height: 0;
  line-height: 0;
  color: inherit;
}

.naworo-icon__html {
  display: inline-flex;
  width: 100%;
  height: 100%;
}

.naworo-icon :deep(svg) {
  width: 100%;
  height: 100%;
  display: block;
  fill: currentColor;
  stroke: currentColor;
}
</style>
