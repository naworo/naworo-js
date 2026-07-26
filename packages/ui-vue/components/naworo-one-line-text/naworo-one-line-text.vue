<template>
  <naworo-container
      :custom-class="customClass"
      :custom-style="mergedCustomStyle"
  >
    <view
        class="naworo-one-line-text"
        :class="{
          'is-ready': isReady,
          'is-scrolling': shouldScroll
        }"
        :style="hostStyle"
    >
      <view
          class="naworo-one-line-text__viewport"
          :class="viewportClass"
      >
        <view
            v-if="shouldScroll"
            class="naworo-one-line-text__track"
            :style="trackStyle"
        >
          <text class="naworo-one-line-text__segment">{{ displayText }}</text>
          <view class="naworo-one-line-text__spacer"></view>
          <text class="naworo-one-line-text__segment is-clone">{{ displayText }}</text>
        </view>

        <text
            v-else
            class="naworo-one-line-text__content naworo-one-line-text__content--static"
        >
          {{ displayText }}
        </text>
      </view>

      <view class="naworo-one-line-text__measure">
        <text
            class="naworo-one-line-text__content naworo-one-line-text__content--measure"
            :class="measureClass"
        >
          {{ displayText }}
        </text>
      </view>
    </view>
  </naworo-container>
</template>

<script>
import tool from "@naworo-js/tool";
import NaworoContainer from "../naworo-container/naworo-container.vue";

function createUid() {
  return `naworo-one-line-text-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function toNumber(value, fallback = 0) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export default {
  name: "naworo-one-line-text",
  options: {
    styleIsolation: "shared"
  },
  components: {
    NaworoContainer
  },
  props: {
    text: {
      type: String,
      default: ""
    },
    muted: {
      type: Boolean,
      default: false
    },
    scrollable: {
      type: Boolean,
      default: true
    },
    scrollGap: {
      type: String,
      default: "32px"
    },
    scrollSpeed: {
      type: Number,
      default: 42
    },
    minDuration: {
      type: Number,
      default: 6
    },
    customClass: {
      type: [String, Object, Array],
      default: ""
    },
    customStyle: {
      type: Object,
      default() {
        return {
          width: "100%"
        };
      }
    }
  },
  data() {
    return {
      uid: createUid(),
      viewportWidth: 0,
      textWidth: 0,
      isReady: false,
      measureTimer: null,
      resizeHandler: null,
      measureRetryCount: 0
    };
  },
  computed: {
    viewportClass() {
      return `naworo-one-line-text__viewport--${this.uid}`;
    },
    measureClass() {
      return `naworo-one-line-text__measure--${this.uid}`;
    },
    displayText() {
      return this.text || "";
    },
    shouldScroll() {
      if (!this.scrollable || !this.isReady || !this.displayText) {
        return false;
      }
      return this.textWidth - this.viewportWidth > 1;
    },
    hostStyle() {
      return {
        "--naworo-one-line-text-color": this.muted
            ? "var(--naworo-color-text-secondary)"
            : "var(--naworo-color-text-primary)",
        "--naworo-one-line-text-gap": this.scrollGap
      };
    },
    trackStyle() {
      const gap = toNumber(this.scrollGap, 32);
      const distance = Math.max(this.textWidth + gap, 0);
      const speed = Math.max(this.scrollSpeed, 1);
      const duration = Math.max(distance / speed, this.minDuration);

      return {
        "--naworo-one-line-text-distance": `${distance}px`,
        animationDuration: `${duration}s`
      };
    },
    mergedCustomStyle() {
      return {
        width: "100%",
        ...this.customStyle
      };
    }
  },
  watch: {
    text() {
      this.scheduleMeasure();
    },
    scrollGap() {
      this.scheduleMeasure();
    },
    customStyle: {
      deep: true,
      handler() {
        this.scheduleMeasure();
      }
    }
  },
  mounted() {
    this.scheduleMeasure();
    this.bindResize();
  },
  beforeUnmount() {
    this.cleanup();
  },
  beforeDestroy() {
    this.cleanup();
  },
  methods: {
    isUniEnvironment() {
      return tool.adaptation.isUniapp();
    },
    cleanup() {
      if (this.measureTimer) {
        clearTimeout(this.measureTimer);
        this.measureTimer = null;
      }
      if (this.resizeHandler && this.isUniEnvironment() && uni.offWindowResize) {
        uni.offWindowResize(this.resizeHandler);
      }
      if (this.resizeHandler && typeof window !== "undefined") {
        window.removeEventListener("resize", this.resizeHandler);
      }
      this.resizeHandler = null;
    },
    bindResize() {
      if (this.resizeHandler) {
        return;
      }

      this.resizeHandler = () => {
        this.scheduleMeasure();
      };

      if (this.isUniEnvironment() && uni.onWindowResize) {
        uni.onWindowResize(this.resizeHandler);
        return;
      }

      if (typeof window !== "undefined") {
        window.addEventListener("resize", this.resizeHandler);
      }
    },
    handleFontScaleChange() {
      this.scheduleMeasure();
    },
    scheduleMeasure() {
      this.isReady = false;
      this.measureRetryCount = 0;

      if (this.measureTimer) {
        clearTimeout(this.measureTimer);
      }

      this.measureTimer = setTimeout(() => {
        this.measureTimer = null;
        this.measure();
      }, 16);
    },
    measure() {
      this.$nextTick(() => {
        if (!this.isUniEnvironment()) {
          this.measureForH5Fallback();
          return;
        }

        this.measureForUniapp();
      });
    },
    measureForUniapp() {
      const query = uni.createSelectorQuery().in(this);

      query
          .select(`.${this.viewportClass}`)
          .boundingClientRect((viewportRect) => {
            if (!viewportRect) {
              this.retryMeasureForUniapp();
              return;
            }

            uni.createSelectorQuery()
                .in(this)
                .select(`.${this.measureClass}`)
                .boundingClientRect((measureRect) => {
                  if (!measureRect) {
                    this.retryMeasureForUniapp();
                    return;
                  }

                  this.applyMeasureResult(viewportRect.width, measureRect.width);
                })
                .exec();
          })
          .exec();
    },
    retryMeasureForUniapp() {
      if (this.measureRetryCount >= 6) {
        this.applyMeasureResult(0, 0);
        return;
      }

      this.measureRetryCount += 1;
      this.measureTimer = setTimeout(() => {
        this.measureTimer = null;
        this.measure();
      }, 32);
    },
    measureForH5Fallback() {
      if (typeof document === "undefined") {
        this.applyMeasureResult(0, 0);
        return;
      }

      const viewport = document.getElementsByClassName(this.viewportClass)[0];
      const measure = document.getElementsByClassName(this.measureClass)[0];

      this.applyMeasureResult(
          viewport ? viewport.getBoundingClientRect().width : 0,
          measure ? measure.getBoundingClientRect().width : 0
      );
    },
    applyMeasureResult(viewportWidth, textWidth) {
      this.viewportWidth = Number(viewportWidth) || 0;
      this.textWidth = Number(textWidth) || 0;
      this.isReady = true;
      this.measureRetryCount = 0;
    }
  }
};
</script>

<style lang="scss">
@import "./naworo-one-line-text.css";

.naworo-one-line-text {
  position: relative;
  display: block;
  width: 100%;
  min-width: 0;
  color: var(--naworo-one-line-text-color);
  font-family: var(--naworo-one-line-text-font-family);
  font-size: var(--naworo-one-line-text-font-size);
  font-weight: var(--naworo-one-line-text-font-weight);
  line-height: var(--naworo-one-line-text-line-height);
  letter-spacing: var(--naworo-one-line-text-letter-spacing);
}

.naworo-one-line-text__viewport {
  display: block;
  width: 100%;
  min-width: 0;
  overflow: hidden;
}

.naworo-one-line-text__content,
.naworo-one-line-text__segment {
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  white-space: nowrap;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  line-height: inherit;
}

.naworo-one-line-text__content--static {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
}

.naworo-one-line-text__track {
  display: inline-flex;
  align-items: center;
  min-width: max-content;
  white-space: nowrap;
  will-change: transform;
  animation-name: naworo-one-line-text-marquee;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.naworo-one-line-text__spacer {
  width: var(--naworo-one-line-text-gap);
  height: 1px;
  flex: 0 0 var(--naworo-one-line-text-gap);
}

.naworo-one-line-text__measure {
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  visibility: hidden;
  pointer-events: none;
  opacity: 0;
  overflow: hidden;
}

.naworo-one-line-text__content--measure {
  max-width: none;
}

@keyframes naworo-one-line-text-marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(calc(var(--naworo-one-line-text-distance) * -1));
  }
}
</style>
