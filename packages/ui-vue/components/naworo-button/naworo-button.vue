<template>
  <naworo-container
      :custom-style="{
        position: 'relative',
        display,
        ...handleContainerStyle(customStyle),
        width: containerStyle.width,
        height: containerStyle.height,
      }"
  >
    <view
        class="naworo-button"
        :class="buttonClass"
        :style="handleCustomStyle(customStyle)"
        @click="handleClick"
    >
      <view
          class="naworo-button__state-bg"
          :class="[
            `is-${displayStatus}`,
            {
              'is-visible': hasStatusBackground,
              'is-returning': isReturning
            }
          ]"
      >
      </view>
      <view
          class="naworo-button__content naworo-button__content--default"
          :class="[{ 'is-muted': shouldMuteDefaultContent }]"
      >
        <view v-if="$slots.prefix" class="naworo-button__prefix">
          <slot name="prefix"></slot>
        </view>
        <view class="naworo-button__label">
          <slot></slot>
        </view>
        <view v-if="$slots.suffix" class="naworo-button__suffix">
          <slot name="suffix"></slot>
        </view>
      </view>
      <view
          :key="contentVersion"
          class="naworo-button__content naworo-button__content--status"
          :class="[
            `is-${displayStatus}`,
            {
              'is-visible': showStatusOverlay,
              'is-animated': showStatusOverlay && !isReturning
            }
          ]"
      >
        <text v-if="displayStatus === 'loading'" class="naworo-button__loading">
          {{ statusText }}
        </text>
        <text v-else-if="displayStatus === 'success'" class="naworo-button__status-text">
          {{ statusText }}
        </text>
        <text v-else-if="displayStatus === 'error'" class="naworo-button__status-text">
          {{ statusText }}
        </text>
      </view>
    </view>
  </naworo-container>
</template>

<script>
import tool from "@naworo-js/tool";
import NaworoContainer from "../naworo-container/naworo-container.vue";

export default {
  name: 'naworo-button',
  components: {
    NaworoContainer
  },
  inheritAttrs: false,
  props: {
    display: {
      type: String,
      default: 'inline-block'
    },
    type: {
      type: String,
      default: 'default'
    },
    size: {
      type: String,
      default: 'md'
    },
    block: {
      type: Boolean,
      default: false
    },
    plain: {
      type: Boolean,
      default: false
    },
    round: {
      type: Boolean,
      default: true
    },
    disabled: {
      type: Boolean,
      default: false
    },
    /*
     * loading 方法与 loading prop 不能同名。
     * 推荐通过 ref.loading() 控制；旧的 :loading 写法由 $attrs 兼容。
     */
    customClass: {
      type: [String, Object],
      default: ""
    },
    customStyle: {
      type: [String, Object],
      default: ""
    }
  },
  emits: ['click'],
  data() {
    return {
      uuid: tool.util.generateUUID(),
      containerStyle: {
        display: 'inline-block',
        width: 0,
        height: 0
      },
      measureRetryTimer: null,
      measureRetryCount: 0,
      internalStatus: 'idle',
      displayStatus: 'idle',
      statusText: '',
      statusTimer: null,
      returnTimer: null,
      isReturning: false,
      contentVersion: 0
    };
  },
  computed: {
    externalLoading() {
      const value = this.$attrs && this.$attrs.loading;
      return value === true || value === '' || value === 'true';
    },
    currentStatus() {
      if (this.internalStatus !== 'idle') {
        return this.internalStatus;
      }
      return this.externalLoading ? 'loading' : 'idle';
    },
    isBusy() {
      return this.currentStatus !== 'idle' || this.isReturning;
    },
    showStatusOverlay() {
      return this.displayStatus !== 'idle';
    },
    shouldMuteDefaultContent() {
      return this.currentStatus !== 'idle';
    },
    hasStatusBackground() {
      return this.displayStatus === 'success' || this.displayStatus === 'error';
    },
    resolvedType() {
      return this.type || 'default';
    },
    buttonClass() {
      return [
        `uuid-${this.uuid}`,
        `naworo-button--${this.resolvedType}`,
        `naworo-button--${this.size}`,
        `is-status-${this.displayStatus}`,
        {
          'is-block': this.block,
          'is-plain': this.plain,
          'is-round': this.round,
          'is-disabled': this.disabled,
          'is-busy': this.isBusy,
          'has-prefix': !!this.$slots.prefix,
          'has-suffix': !!this.$slots.suffix
        },
        this.customClass
      ];
    }
  },
  watch: {
    size() {
      this.getContainerStyle();
    },
    plain() {
      this.getContainerStyle();
    },
    round() {
      this.getContainerStyle();
    },
    customClass() {
      this.getContainerStyle();
    },
    customStyle: {
      deep: true,
      handler() {
        this.getContainerStyle();
      }
    },
    externalLoading(value) {
      if (value && this.internalStatus === 'idle') {
        this.displayStatus = 'loading';
        this.statusText = '加载中...';
        this.restartContentAnimation();
      } else if (!value && this.internalStatus === 'idle') {
        this.displayStatus = 'idle';
        this.statusText = '';
      }
    }
  },
  mounted() {
    if (this.externalLoading) {
      this.displayStatus = 'loading';
      this.statusText = '加载中...';
    }
    this.getContainerStyle();
  },
  beforeUnmount() {
    this.clearStatusTimer();
    this.clearMeasureRetryTimer();
  },
  beforeDestroy() {
    this.clearStatusTimer();
    this.clearMeasureRetryTimer();
  },
  methods: {
    clearStatusTimer() {
      if (this.statusTimer) {
        clearTimeout(this.statusTimer);
        this.statusTimer = null;
      }
      if (this.returnTimer) {
        clearTimeout(this.returnTimer);
        this.returnTimer = null;
      }
    },
    clearMeasureRetryTimer() {
      if (this.measureRetryTimer) {
        clearTimeout(this.measureRetryTimer);
        this.measureRetryTimer = null;
      }
    },
    restartContentAnimation() {
      this.contentVersion += 1;
      this.$nextTick(() => this.getContainerStyle());
    },
    setStatus(status, text) {
      this.clearStatusTimer();
      this.isReturning = false;
      this.internalStatus = status;
      this.displayStatus = status;
      this.statusText = text;
      this.restartContentAnimation();
    },
    reset() {
      this.clearStatusTimer();

      if (this.currentStatus === 'idle') {
        return;
      }

      if (this.externalLoading) {
        this.internalStatus = 'loading';
        this.displayStatus = 'loading';
        this.statusText = '加载中...';
        this.restartContentAnimation();
        return;
      }

      this.internalStatus = 'idle';
      this.isReturning = true;

      this.returnTimer = setTimeout(() => {
        this.displayStatus = 'idle';
        this.statusText = '';
        this.isReturning = false;
        this.returnTimer = null;
        this.$nextTick(() => this.getContainerStyle());
      }, 180);
    },
    loading(text = '加载中...') {
      this.setStatus('loading', text);
    },
    success(text = '操作成功', time = 1500) {
      this.setStatus('success', text);
      if (time !== false && Number(time) >= 0) {
        this.statusTimer = setTimeout(() => this.reset(), Number(time));
      }
    },
    error(text = '操作失败', time = 1500) {
      this.setStatus('error', text);
      if (time !== false && Number(time) >= 0) {
        this.statusTimer = setTimeout(() => this.reset(), Number(time));
      }
    },
    handleCustomStyle(customStyle) {
      const styleIn = tool.util.deepCopy(customStyle || {});
      // styleIn.display = "inline-flex";
      if (styleIn.width && styleIn.width.indexOf("%") > -1) {
        styleIn.width = "100%";
      }
      if (styleIn.height && styleIn.height.indexOf("%") > -1) {
        styleIn.height = "100%";
      }
      return styleIn;
    },
    // 容器样式中间部分
    handleContainerStyle(customStyle) {
      const styleIn = tool.util.deepCopy(customStyle || {});
      styleIn.width = null;
      styleIn.height = null;
      return styleIn;
    },

    handleClick(event) {
      if (this.disabled || this.isBusy) {
        return;
      }
      this.$emit('click', event);
    },
    async getContainerStyle() {
      this.clearMeasureRetryTimer();

      const inSetWidth = (width) => {
        if (this.customStyle?.width && this.customStyle.width.indexOf("%") > -1) {
          return this.customStyle.width;
        }
        return width;
      };

      const inSetHeight = (height) => {
        if (this.customStyle?.height && this.customStyle.height.indexOf("%") > -1) {
          return this.customStyle.height;
        }
        return height;
      };

      if (tool.adaptation.isUniapp()) {
        uni.createSelectorQuery()
            .in(this)
            .select(".uuid-" + this.uuid)
            .boundingClientRect((data) => {
              if (data && data.width) {
                this.containerStyle.width = inSetWidth(data.width + "px");
                this.containerStyle.height = inSetHeight(data.height + "px");
                this.measureRetryCount = 0;
                return;
              }

              if (this.measureRetryCount >= 6) {
                return;
              }

              this.measureRetryCount += 1;
              this.measureRetryTimer = setTimeout(() => {
                this.measureRetryTimer = null;
                this.getContainerStyle();
              }, 32);
            })
            .exec();
        return;
      }

      const element = typeof document !== "undefined"
          ? document.getElementsByClassName("uuid-" + this.uuid)[0]
          : null;
      if (element) {
        this.containerStyle.width = inSetWidth(element.offsetWidth + "px");
        this.containerStyle.height = inSetHeight(element.offsetHeight + "px");
        this.measureRetryCount = 0;
      } else if (this.measureRetryCount < 6) {
        this.measureRetryCount += 1;
        this.measureRetryTimer = setTimeout(() => {
          this.measureRetryTimer = null;
          this.getContainerStyle();
        }, 32);
      }
    }
  }
};
</script>

<style lang="scss">
@import "./naworo-button.css";

.naworo-button {
  -webkit-tap-highlight-color: transparent;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  min-width: var(--naworo-button-min-width);
  padding: var(--naworo-button-padding);
  overflow: hidden;
  border: var(--naworo-button-border-width) solid var(--naworo-button-border-color);
  border-radius: var(--naworo-button-border-radius);
  font-family: var(--naworo-button-font-family);
  font-size: var(--naworo-button-font-size);
  font-weight: var(--naworo-button-font-weight);
  line-height: var(--naworo-button-line-height);
  letter-spacing: var(--naworo-button-letter-spacing);
  color: inherit;
  cursor: pointer;
  transition: color var(--naworo-button-transition-duration) var(--naworo-button-transition-timing-function),
  border-color var(--naworo-button-transition-duration) var(--naworo-button-transition-timing-function),
  box-shadow var(--naworo-button-transition-duration) var(--naworo-button-transition-timing-function),
  opacity var(--naworo-button-transition-duration) var(--naworo-button-transition-timing-function),
  transform var(--naworo-button-transition-duration) var(--naworo-button-transition-timing-function);
}

.naworo-button__content {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  width: auto;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  cursor: inherit;
  transition: opacity var(--naworo-button-status-transition-duration)
  var(--naworo-button-status-transition-timing-function);
  border: none;
  outline: none;
  background-color: transparent;
  box-shadow: none;
  appearance: none;
  -webkit-appearance: none;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  box-sizing: border-box;
}

.naworo-button__content--default {
  position: relative;
  z-index: 1;
  gap: 6px;
  white-space: nowrap;
}

.naworo-button__label,
.naworo-button__prefix,
.naworo-button__suffix {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
}

.naworo-button__label {
  white-space: nowrap;
}

.naworo-button__content--default.is-muted {
  opacity: 0;
}

.naworo-button__content--status {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  opacity: 0;
  pointer-events: none;
}

.naworo-button__content--status.is-visible {
  opacity: 1;
}

.naworo-button__content.is-animated {
  animation: naworo-button-content-enter var(--naworo-button-status-transition-duration)
  var(--naworo-button-status-transition-timing-function) both;
}

.naworo-button__status-text,
.naworo-button__loading {
  white-space: nowrap;
}

.naworo-button__state-bg {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 0;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--naworo-button-status-transition-duration)
  var(--naworo-button-status-transition-timing-function);
}

.naworo-button__state-bg.is-visible {
  opacity: 1;
}

.naworo-button__loading {
  letter-spacing: var(--naworo-button-loading-letter-spacing);
  animation: naworo-button-loading-pulse var(--naworo-button-loading-animation-duration)
  ease-in-out infinite;
}

.naworo-button.is-status-success {
  animation: naworo-button-status-pop var(--naworo-button-status-pop-duration)
  var(--naworo-button-status-transition-timing-function);
}

.naworo-button.is-status-error {
  animation: naworo-button-status-shake var(--naworo-button-status-shake-duration)
  var(--naworo-button-status-transition-timing-function);
}

.naworo-button.is-round {
  border-radius: var(--naworo-button-border-radius-round);
}

.naworo-button.is-block {
  display: flex;
  width: 100%;
}

.naworo-button.is-disabled {
  opacity: var(--naworo-button-disabled-opacity);
  cursor: not-allowed;
}

.naworo-button.is-busy {
  cursor: not-allowed;
}

.naworo-button--xs {
  min-width: var(--naworo-button-min-width-xs);
  height: var(--naworo-button-height-xs);
  padding: var(--naworo-button-padding-xs);
  font-size: var(--naworo-button-font-size-xs);
}

.naworo-button--sm {
  height: var(--naworo-button-height-sm);
  padding: var(--naworo-button-padding-sm);
  font-size: var(--naworo-button-font-size-sm);
}

.naworo-button--md {
  height: var(--naworo-button-height-md);
  padding: var(--naworo-button-padding-md);
  font-size: var(--naworo-button-font-size-md);
}

.naworo-button--lg {
  height: var(--naworo-button-height-lg);
  padding: var(--naworo-button-padding-lg);
  font-size: var(--naworo-button-font-size-lg);
}

.naworo-button--primary {
  background: var(--naworo-button-primary-background);
  border-color: var(--naworo-button-primary-border-color);
  color: var(--naworo-button-primary-text-color);
  box-shadow: var(--naworo-button-primary-shadow);
}

.naworo-button--success {
  background: var(--naworo-button-success-background);
  border-color: var(--naworo-button-success-border-color);
  color: var(--naworo-button-success-text-color);
  box-shadow: var(--naworo-button-success-shadow);
}

.naworo-button--warning {
  background: var(--naworo-button-warning-background);
  border-color: var(--naworo-button-warning-border-color);
  color: var(--naworo-button-warning-text-color);
  box-shadow: var(--naworo-button-warning-shadow);
}

.naworo-button--danger {
  background: var(--naworo-button-danger-background);
  border-color: var(--naworo-button-danger-border-color);
  color: var(--naworo-button-danger-text-color);
  box-shadow: var(--naworo-button-danger-shadow);
}

.naworo-button--default {
  background: var(--naworo-button-default-background);
  border-width: 1px;
  border-color: var(--naworo-button-default-border-color);
  color: var(--naworo-button-default-text-color);
  box-shadow: var(--naworo-button-default-shadow);
}

.naworo-button__state-bg.is-success {
  background: var(--naworo-button-success-background);
}

.naworo-button__state-bg.is-error {
  background: var(--naworo-button-danger-background);
}

.naworo-button.is-plain.naworo-button--primary {
  background: var(--naworo-button-primary-plain-background);
  border-color: var(--naworo-button-primary-plain-border-color);
  color: var(--naworo-button-primary-plain-text-color);
  box-shadow: var(--naworo-button-plain-shadow);
}

.naworo-button.is-plain.naworo-button--success {
  background: var(--naworo-button-success-plain-background);
  border-color: var(--naworo-button-success-plain-border-color);
  color: var(--naworo-button-success-plain-text-color);
  box-shadow: var(--naworo-button-plain-shadow);
}

.naworo-button.is-plain.naworo-button--warning {
  background: var(--naworo-button-warning-plain-background);
  border-color: var(--naworo-button-warning-plain-border-color);
  color: var(--naworo-button-warning-plain-text-color);
  box-shadow: var(--naworo-button-plain-shadow);
}

.naworo-button.is-plain.naworo-button--danger {
  background: var(--naworo-button-danger-plain-background);
  border-color: var(--naworo-button-danger-plain-border-color);
  color: var(--naworo-button-danger-plain-text-color);
  box-shadow: var(--naworo-button-plain-shadow);
}

.naworo-button.is-plain.naworo-button--default {
  background: var(--naworo-button-default-plain-background);
  border-color: var(--naworo-button-default-plain-border-color);
  color: var(--naworo-button-default-plain-text-color);
  box-shadow: var(--naworo-button-plain-shadow);
}

.naworo-button.is-plain .naworo-button__state-bg.is-success {
  background: var(--naworo-button-success-plain-background);
}

.naworo-button.is-plain .naworo-button__state-bg.is-error {
  background: var(--naworo-button-danger-plain-background);
}

.naworo-button.is-status-success,
.naworo-button.is-status-error {
  color: var(--naworo-button-text-color-on-accent);
}

.naworo-button.is-plain.is-status-success {
  color: var(--naworo-button-success-plain-text-color);
}

.naworo-button.is-plain.is-status-error {
  color: var(--naworo-button-danger-plain-text-color);
}

@keyframes naworo-button-content-enter {
  from {
    opacity: 0;
    transform: scale(var(--naworo-button-status-enter-scale));
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes naworo-button-loading-pulse {
  0%, 100% {
    opacity: var(--naworo-button-loading-opacity-min);
  }
  50% {
    opacity: 1;
  }
}

@keyframes naworo-button-status-pop {
  0% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--naworo-button-status-pop-scale));
  }
  100% {
    transform: scale(1);
  }
}

@keyframes naworo-button-status-shake {
  0%, 100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(calc(var(--naworo-button-status-shake-distance) * -1));
  }
  50% {
    transform: translateX(var(--naworo-button-status-shake-distance));
  }
  75% {
    transform: translateX(calc(var(--naworo-button-status-shake-distance) * -0.5));
  }
}
</style>
