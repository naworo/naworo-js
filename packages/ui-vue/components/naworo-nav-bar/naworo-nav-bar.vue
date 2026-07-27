<template>
  <view class="naworo-nav-bar-host">
    <view
        v-if="showPlaceholder"
        class="naworo-nav-bar__placeholder"
        :style="placeholderStyle"
    ></view>

    <naworo-container
        :class="customClass"
        :style="hostStyle"
    >
      <view
          class="naworo-nav-bar"
          :class="navBarClass"
      >
        <view
            v-if="resolvedSafeAreaInsetTop > 0"
            class="naworo-nav-bar__safe-area"
            :style="safeAreaStyle"
        ></view>

        <view
            class="naworo-nav-bar__main"
            :style="mainStyle"
        >
          <view class="naworo-nav-bar__side naworo-nav-bar__side--left">
            <slot name="left">
              <view
                  v-if="showBack"
                  class="naworo-nav-bar__action"
                  :class="{ 'is-disabled': disabled }"
                  @click="handleBack"
              >
                <slot name="back-icon">
                  <view class="naworo-nav-bar__default-icon naworo-nav-bar__default-icon--back"></view>
                </slot>
              </view>

              <view
                  v-else-if="showHome"
                  class="naworo-nav-bar__action"
                  :class="{ 'is-disabled': disabled }"
                  @click="handleHome"
              >
                <slot name="home-icon">
                  <view class="naworo-nav-bar__default-icon naworo-nav-bar__default-icon--home">
                    <view class="naworo-nav-bar__home-line naworo-nav-bar__home-line--roof-left"></view>
                    <view class="naworo-nav-bar__home-line naworo-nav-bar__home-line--roof-right"></view>
                    <view class="naworo-nav-bar__home-line naworo-nav-bar__home-line--wall-left"></view>
                    <view class="naworo-nav-bar__home-line naworo-nav-bar__home-line--wall-right"></view>
                    <view class="naworo-nav-bar__home-line naworo-nav-bar__home-line--base"></view>
                  </view>
                </slot>
              </view>
            </slot>
          </view>

          <view class="naworo-nav-bar__center">
            <slot name="title">
              <view class="naworo-nav-bar__title-wrap">
                <text v-if="title" class="naworo-nav-bar__title">
                  {{ title }}
                </text>
                <text v-if="subtitle" class="naworo-nav-bar__subtitle">
                  {{ subtitle }}
                </text>
              </view>
            </slot>
          </view>

          <view class="naworo-nav-bar__side naworo-nav-bar__side--right">
            <slot name="right"></slot>
          </view>
        </view>
      </view>
    </naworo-container>
  </view>
</template>

<script>
import tool from "@naworo-js/tool";
import NaworoContainer from "../naworo-container/index.ts";

function getDefaultMenuButtonRect() {
  return {
    top: 6,
    bottom: 38,
    left: 0,
    right: 88,
    height: 32,
    width: 88
  };
}

export default {
  name: "naworo-nav-bar",
  components: {NaworoContainer},
  options: {
    styleIsolation: "shared"
  },
  props: {
    title: {
      type: String,
      default: ""
    },
    subtitle: {
      type: String,
      default: ""
    },
    fixed: {
      type: Boolean,
      default: true
    },
    placeholder: {
      type: Boolean,
      default: true
    },
    safeAreaInsetTop: {
      type: Boolean,
      default: true
    },
    showBack: {
      type: Boolean,
      default: false
    },
    showHome: {
      type: Boolean,
      default: false
    },
    autoBack: {
      type: Boolean,
      default: true
    },
    autoHome: {
      type: Boolean,
      default: false
    },
    homeUrl: {
      type: String,
      default: ""
    },
    border: {
      type: Boolean,
      default: false
    },
    shadow: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    },
    backgroundColor: {
      type: String,
      default: ""
    },
    textColor: {
      type: String,
      default: ""
    },
    iconColor: {
      type: String,
      default: ""
    },
    zIndex: {
      type: Number,
      default: 1000
    },
    height: {
      type: [String, Number],
      default: ""
    },
    paddingX: {
      type: [String, Number],
      default: ""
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
  emits: ["back", "home", "left-click", "right-click"],
  data() {
    return {
      isUniapp: false,
      resolvedSafeAreaTop: 0,
      resolvedNavHeight: 48,
      pageCount: 1,
      menuButtonRect: getDefaultMenuButtonRect()
    };
  },
  computed: {
    showPlaceholder() {
      return this.fixed && this.placeholder;
    },
    resolvedHeight() {
      if (typeof this.height === "number") {
        return `${this.height}px`;
      }
      if (typeof this.height === "string" && this.height.trim()) {
        return this.height;
      }
      return `${this.resolvedNavHeight}px`;
    },
    resolvedPaddingX() {
      if (typeof this.paddingX === "number") {
        return `${this.paddingX}px`;
      }
      if (typeof this.paddingX === "string" && this.paddingX.trim()) {
        return this.paddingX;
      }
      return "16px";
    },
    resolvedSafeAreaInsetTop() {
      return this.safeAreaInsetTop ? this.resolvedSafeAreaTop : 0;
    },
    totalHeightPx() {
      return this.resolvedSafeAreaInsetTop + this.resolvedNavHeight;
    },
    navBarClass() {
      return {
        "is-fixed": this.fixed,
        "has-border": this.border,
        "has-shadow": this.shadow,
        "has-leading-action": this.showBack || this.showHome
      };
    },
    hostStyle() {
      return {
        ...this.customStyle,
        "--naworo-nav-bar-bg": this.backgroundColor || "var(--naworo-color-surface)",
        "--naworo-nav-bar-text-color": this.textColor || "var(--naworo-color-text-primary)",
        "--naworo-nav-bar-icon-color": this.iconColor || this.textColor || "var(--naworo-color-text-primary)",
        "--naworo-nav-bar-height": this.resolvedHeight,
        "--naworo-nav-bar-padding-x": this.resolvedPaddingX,
        "--naworo-nav-bar-safe-area-top": `${this.resolvedSafeAreaInsetTop}px`,
        "--naworo-nav-bar-total-height": `${this.totalHeightPx}px`,
        "--naworo-nav-bar-z-index": `${this.zIndex}`
      };
    },
    placeholderStyle() {
      return {
        height: `${this.totalHeightPx}px`
      };
    },
    safeAreaStyle() {
      return {
        height: `${this.resolvedSafeAreaInsetTop}px`
      };
    },
    mainStyle() {
      return {
        height: this.resolvedHeight
      };
    }
  },
  created() {
    this.isUniapp = tool.adaptation.isUniapp();
    this.resolveEnvironmentMetrics();
  },
  methods: {
    resolveEnvironmentMetrics() {
      this.resolvePageCount();

      if (this.isUniapp && typeof uni !== "undefined" && uni.getSystemInfoSync) {
        try {
          const systemInfo = uni.getSystemInfoSync();
          this.resolvedSafeAreaTop = Number(systemInfo.statusBarHeight) || 0;
          this.resolvedNavHeight = 44;

          // #ifdef MP-WEIXIN
          if (typeof wx !== "undefined" && wx.getMenuButtonBoundingClientRect) {
            const rect = wx.getMenuButtonBoundingClientRect();
            if (rect && rect.height) {
              this.menuButtonRect = rect;
              const gap = rect.top - this.resolvedSafeAreaTop;
              this.resolvedNavHeight = Math.max(
                  44,
                  Math.round(rect.height + (gap * 2))
              );
            }
          }
          // #endif

          return;
        } catch (error) {
          console.warn("获取导航栏系统信息失败", error);
        }
      }

      this.resolvedSafeAreaTop = 0;
      this.resolvedNavHeight = 56;
    },
    resolvePageCount() {
      if (typeof getCurrentPages === "function") {
        try {
          this.pageCount = getCurrentPages().length || 1;
          return;
        } catch (error) {
          this.pageCount = 1;
          return;
        }
      }
      this.pageCount = 1;
    },
    canNavigateBack() {
      return this.pageCount > 1;
    },
    handleBack(event) {
      if (this.disabled) {
        return;
      }

      this.$emit("left-click", event);
      this.$emit("back", event);

      if (!this.autoBack) {
        return;
      }

      if (this.isUniapp && typeof uni !== "undefined" && uni.navigateBack && this.canNavigateBack()) {
        uni.navigateBack({
          delta: 1
        });
        return;
      }

      if (!this.isUniapp && typeof history !== "undefined" && history.length > 1) {
        history.back();
      }
    },
    handleHome(event) {
      if (this.disabled) {
        return;
      }

      this.$emit("left-click", event);
      this.$emit("home", event);

      if (!this.autoHome || !this.homeUrl) {
        return;
      }

      if (this.isUniapp && typeof uni !== "undefined" && uni.reLaunch) {
        uni.reLaunch({
          url: this.homeUrl
        });
        return;
      }

      if (!this.isUniapp && typeof window !== "undefined") {
        window.location.href = this.homeUrl;
      }
    }
  }
};
</script>

<style lang="scss">
@import "./naworo-nav-bar.css";

.naworo-nav-bar-host {
  width: 100%;
}

.naworo-nav-bar__placeholder {
  width: 100%;
}

.naworo-nav-bar {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  background: var(--naworo-nav-bar-bg);
  color: var(--naworo-nav-bar-text-color);
}

.naworo-nav-bar.is-fixed {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: var(--naworo-nav-bar-z-index);
}

.naworo-nav-bar.has-border {
  border-bottom: 1px solid var(--naworo-nav-bar-border-color);
}

.naworo-nav-bar.has-shadow {
  box-shadow: var(--naworo-nav-bar-shadow);
}

.naworo-nav-bar__safe-area {
  width: 100%;
  flex: 0 0 auto;
}

.naworo-nav-bar__main {
  display: grid;
  grid-template-columns: 0 minmax(0, 1fr) minmax(var(--naworo-nav-bar-right-width), auto);
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 0 var(--naworo-nav-bar-padding-x);
  gap: 0;
}

.naworo-nav-bar.has-leading-action .naworo-nav-bar__main {
  grid-template-columns: minmax(var(--naworo-nav-bar-left-width), auto) minmax(0, 1fr) minmax(var(--naworo-nav-bar-right-width), auto);
}

.naworo-nav-bar__side {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  height: 100%;
}

.naworo-nav-bar__side--left {
  justify-content: flex-start;
}

.naworo-nav-bar__side--right {
  justify-content: flex-end;
}

.naworo-nav-bar__center {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-width: 0;
  height: 100%;
  text-align: left;
}

.naworo-nav-bar__title-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-width: 0;
  max-width: 100%;
  line-height: 1.2;
}

.naworo-nav-bar__title,
.naworo-nav-bar__subtitle {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.naworo-nav-bar__title {
  font-size: var(--naworo-nav-bar-title-font-size);
  font-weight: 700;
  color: var(--naworo-nav-bar-text-color);
}

.naworo-nav-bar__subtitle {
  margin-top: 2px;
  font-size: var(--naworo-nav-bar-subtitle-font-size);
  color: var(--naworo-nav-bar-subtitle-color);
}

.naworo-nav-bar__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--naworo-nav-bar-action-size);
  height: var(--naworo-nav-bar-action-size);
  color: var(--naworo-nav-bar-icon-color);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.naworo-nav-bar__action.is-disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.naworo-nav-bar__default-icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--naworo-nav-bar-icon-size);
  height: var(--naworo-nav-bar-icon-size);
  color: currentColor;
  box-sizing: border-box;
}

.naworo-nav-bar__default-icon--back::before {
  content: "";
  display: block;
  width: 10px;
  height: 10px;
  border-top: 2px solid currentColor;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  box-sizing: border-box;
}

.naworo-nav-bar__default-icon--home {
  width: 16px;
  height: 16px;
}

.naworo-nav-bar__home-line {
  position: absolute;
  display: block;
  background: currentColor;
  height: 2px;
  border-radius: 0;
}

.naworo-nav-bar__home-line--roof-left {
  top: 0;
  left: 8px;
  width: 10px;
  transform: rotate(135deg);
  transform-origin: left center;
}

.naworo-nav-bar__home-line--roof-right {
  top: 0;
  left: 8px;
  width: 10px;
  transform: rotate(45deg);
  transform-origin: left center;
}

.naworo-nav-bar__home-line--wall-left {
  top: 7px;
  left: 0;
  width: 2px;
  height: 9px;
}

.naworo-nav-bar__home-line--wall-right {
  top: 7px;
  right: 0;
  width: 2px;
  height: 9px;
}

.naworo-nav-bar__home-line--base {
  bottom: 0;
  left: 0;
  width: 16px;
}
</style>
