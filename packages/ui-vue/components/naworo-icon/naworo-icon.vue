<template>
  <view
      class="naworo-icon"
      :class="iconClass"
      :style="iconStyle"
  >
    <component
        v-if="rendersAsUrl"
        :is="imageTag"
        class="naworo-icon__image"
        :src="iconUrl"
        v-bind="imageProps"
    />
    <view
        v-else
        class="naworo-icon__html"
        v-html="svgMarkup"
    ></view>
  </view>
</template>

<script>
import uiJs from "@naworo-js/ui-js";
import tool from "@naworo-js/tool";

export default {
  name: "naworo-icon",
  props: {
    name: {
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
  computed: {
    iconContent() {
      return uiJs.uiIcon.getIcon(this.name, {
        size: this.resolvedSize,
        color: this.color,
        customClass: this.customClass,
        customStyle: this.customStyle
      }) || "";
    },
    normalizedIconContent() {
      return typeof this.iconContent === "string" ? this.iconContent.trim() : "";
    },
    rendersAsUrl() {
      return !!this.normalizedIconContent && !this.normalizedIconContent.startsWith("<svg");
    },
    isUniappEnvironment() {
      return tool.adaptation.isUniapp();
    },
    imageTag() {
      return this.isUniappEnvironment ? "image" : "img";
    },
    imageProps() {
      return this.isUniappEnvironment ? { mode: "aspectFit" } : { alt: this.name };
    },
    iconUrl() {
      if (this.rendersAsUrl) {
        return this.normalizedIconContent;
      }
      return uiJs.uiIcon.getIconUrl(this.name) || "";
    },
    svgMarkup() {
      return this.rendersAsUrl ? "" : this.iconContent;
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

.naworo-icon__image {
  display: block;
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
