<template>
  <naworo-container
      v-if="visible"
      class="naworo-popup-host"
      :custom-style="{
        '--naworo-popup-z-index': `${zIndex}`,
        '--naworo-popup-width': width,
        '--naworo-popup-padding': padding,
        '--naworo-popup-background': bgColor,
        '--naworo-popup-mask-color': maskColor
      }"
  >
    <view
        class="naworo-popup__mask"
        :class="phaseClass"
        @click="handleMaskClick"
    ></view>

    <view
        class="naworo-popup"
        :class="[
          phaseClass,
          {
            'is-round': round
          }
        ]"
        @click.stop
    >
      <view v-if="$slots.header" class="naworo-popup__header">
        <slot name="header"></slot>
      </view>
      <view class="naworo-popup__content">
        <slot></slot>
      </view>
    </view>
  </naworo-container>
</template>

<script>
import NaworoContainer from "../naworo-container/naworo-container.vue";

const ANIMATION_DURATION = 280;

export default {
  name: "naworo-popup",
  options: {
    styleIsolation: "shared"
  },
  components: {
    NaworoContainer
  },
  props: {
    modelValue: {
      type: Boolean,
      default: false
    },
    bgColor: {
      type: String,
      default: "var(--naworo-color-surface)"
    },
    width: {
      type: String,
      default: "500px"
    },
    zIndex: {
      type: Number,
      default: 2000
    },
    round: {
      type: Boolean,
      default: true
    },
    padding: {
      type: String,
      default: "20px"
    },
    maskColor: {
      type: String,
      default: "rgba(17, 19, 24, 0.56)"
    },
    closeOnMask: {
      type: Boolean,
      default: true
    }
  },
  emits: ["update:modelValue", "open", "close", "maskClick"],
  data() {
    return {
      visible: false,
      phase: "closed",
      timer: null
    };
  },
  computed: {
    phaseClass() {
      return `is-${this.phase}`;
    }
  },
  watch: {
    modelValue: {
      immediate: true,
      handler(value) {
        if (value) {
          this.open(false);
          return;
        }
        this.close(false);
      }
    }
  },
  beforeUnmount() {
    this.clearTimer();
  },
  beforeDestroy() {
    this.clearTimer();
  },
  methods: {
    clearTimer() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    },
    syncModelValue(value) {
      if (this.modelValue !== value) {
        this.$emit("update:modelValue", value);
      }
    },
    open(emitModel = true) {
      if (this.visible && (this.phase === "enter" || this.phase === "open")) {
        this.syncModelValue(true);
        return;
      }

      this.clearTimer();
      this.visible = true;

      if (emitModel) {
        this.syncModelValue(true);
      }

      this.$nextTick(() => {
        this.phase = "enter";
        this.timer = setTimeout(() => {
          this.phase = "open";
          this.timer = null;
          this.$emit("open");
        }, ANIMATION_DURATION);
      });
    },
    close(emitModel = true) {
      if (!this.visible && this.phase === "closed") {
        this.syncModelValue(false);
        return;
      }

      if (this.phase === "leave") {
        this.syncModelValue(false);
        return;
      }

      this.clearTimer();

      if (!this.visible) {
        this.phase = "closed";
        if (emitModel) {
          this.syncModelValue(false);
        }
        return;
      }

      this.phase = "leave";

      if (emitModel) {
        this.syncModelValue(false);
      }

      this.timer = setTimeout(() => {
        this.visible = false;
        this.phase = "closed";
        this.timer = null;
        this.$emit("close");
      }, ANIMATION_DURATION);
    },
    toggle() {
      if (this.visible && this.phase !== "leave") {
        this.close();
        return;
      }
      this.open();
    },
    handleMaskClick() {
      this.$emit("maskClick");
      if (this.closeOnMask) {
        this.close();
      }
    }
  }
};
</script>

<style lang="scss">
@import "./naworo-popup.css";

.naworo-popup-host {
  --naworo-popup-z-index: 2000;
  --naworo-popup-animation-duration: 280ms;
}

.naworo-popup__mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: var(--naworo-popup-z-index);
  background: var(--naworo-popup-mask-color);
  opacity: 0;
  animation-fill-mode: both;
  will-change: opacity;
}

.naworo-popup__mask.is-enter {
  animation: naworo-popup-mask-in var(--naworo-popup-animation-duration) ease both;
}

.naworo-popup__mask.is-open {
  opacity: 1;
}

.naworo-popup__mask.is-leave {
  animation: naworo-popup-mask-out var(--naworo-popup-animation-duration) ease both;
}

.naworo-popup {
  position: fixed;
  z-index: calc(var(--naworo-popup-z-index) + 1);
  box-sizing: border-box;
  width: 100%;
  background: var(--naworo-popup-background);
  color: var(--naworo-color-text-primary);
  box-shadow: var(--naworo-popup-shadow);
  opacity: 0;
  animation-fill-mode: both;
  will-change: transform, opacity;
}

.naworo-popup.is-round {
  border-radius: var(--naworo-popup-radius);
}

.naworo-popup__header {
  padding: var(--naworo-popup-padding);
  padding-bottom: 0;
}

.naworo-popup__content {
  box-sizing: border-box;
  max-height: 80vh;
  padding: var(--naworo-popup-padding);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

@media (min-width: 769px) {
  .naworo-popup {
    top: 50%;
    left: 50%;
    width: min(var(--naworo-popup-width), 92vw);
    max-width: 92vw;
    border-radius: var(--naworo-popup-radius);
    transform: translate(-50%, -56%);
  }

  .naworo-popup.is-enter {
    animation: naworo-popup-center-in var(--naworo-popup-animation-duration) ease both;
  }

  .naworo-popup.is-open {
    opacity: 1;
    transform: translate(-50%, -50%);
  }

  .naworo-popup.is-leave {
    animation: naworo-popup-center-out var(--naworo-popup-animation-duration) ease both;
  }
}

@media (max-width: 768px) {
  .naworo-popup {
    right: 0;
    bottom: 0;
    left: 0;
    border-radius: var(--naworo-popup-mobile-radius) var(--naworo-popup-mobile-radius) 0 0;
    transform: translateY(100%);
  }

  .naworo-popup.is-round {
    border-radius: var(--naworo-popup-mobile-radius) var(--naworo-popup-mobile-radius) 0 0;
  }

  .naworo-popup.is-enter {
    animation: naworo-popup-mobile-in var(--naworo-popup-animation-duration) ease both;
  }

  .naworo-popup.is-open {
    opacity: 1;
    transform: translateY(0);
  }

  .naworo-popup.is-leave {
    animation: naworo-popup-mobile-out var(--naworo-popup-animation-duration) ease both;
  }
}

@keyframes naworo-popup-mask-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes naworo-popup-mask-out {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

@keyframes naworo-popup-center-in {
  from {
    opacity: 0;
    transform: translate(-50%, -56%);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
}

@keyframes naworo-popup-center-out {
  from {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
  to {
    opacity: 0;
    transform: translate(-50%, -56%);
  }
}

@keyframes naworo-popup-mobile-in {
  from {
    opacity: 1;
    transform: translateY(100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes naworo-popup-mobile-out {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 1;
    transform: translateY(100%);
  }
}
</style>
