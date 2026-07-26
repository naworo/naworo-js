<template>
  <naworo-container
      :custom-class="customClass"
      :custom-style="mergedCustomStyle"
  >
    <view
        class="naworo-switch"
        :class="switchClass"
        :style="hostStyle"
        @click="toggle"
    >
      <view v-if="$slots.default" class="naworo-switch__main">
        <slot></slot>
      </view>

      <view class="naworo-switch__control">
        <view class="naworo-switch__state">
          <slot v-if="modelValue && $slots.true" name="true"></slot>
          <slot v-else-if="!modelValue && $slots.false" name="false"></slot>
        </view>

        <view class="naworo-switch__track">
          <view class="naworo-switch__thumb">
            <view class="naworo-switch__thumb-content">
              <slot v-if="modelValue && $slots['thumb-true']" name="thumb-true"></slot>
              <slot v-else-if="!modelValue && $slots['thumb-false']" name="thumb-false"></slot>
              <slot v-else-if="$slots.thumb" name="thumb"></slot>
            </view>
          </view>
        </view>
      </view>
    </view>
  </naworo-container>
</template>

<script>
import NaworoContainer from "../naworo-container/naworo-container.vue";

export default {
  name: "naworo-switch",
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
    disabled: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: "md"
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
  emits: ["update:modelValue", "change"],
  computed: {
    switchClass() {
      return [
        `naworo-switch--${this.size}`,
        {
          "is-checked": this.modelValue,
          "is-disabled": this.disabled,
          "has-main": !!this.$slots.default,
          "has-state": !!this.$slots.true || !!this.$slots.false
        }
      ];
    },
    mergedCustomStyle() {
      return {
        width: "100%",
        ...this.customStyle
      };
    },
    hostStyle() {
      return {
        "--naworo-switch-host-width": this.customStyle.width || "100%"
      };
    }
  },
  methods: {
    toggle() {
      if (this.disabled) {
        return;
      }

      const nextValue = !this.modelValue;
      this.$emit("update:modelValue", nextValue);
      this.$emit("change", nextValue);
    }
  }
};
</script>

<style lang="scss">
@import "./naworo-switch.css";

.naworo-switch {
  -webkit-tap-highlight-color: transparent;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--naworo-switch-gap);
  width: var(--naworo-switch-host-width, 100%);
  min-width: 0;
  color: var(--naworo-switch-label-color);
  cursor: pointer;
}

.naworo-switch.is-disabled {
  opacity: var(--naworo-switch-disabled-opacity);
  cursor: not-allowed;
}

.naworo-switch__main {
  flex: 1 1 auto;
  min-width: 0;
}

.naworo-switch__control {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  flex: 0 0 auto;
}

.naworo-switch__state {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  min-width: 0;
  color: var(--naworo-switch-state-color);
  font-size: var(--naworo-font-size-0);
  white-space: nowrap;
}

.naworo-switch__track {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  box-sizing: border-box;
  padding: var(--naworo-switch-padding);
  border-radius: var(--naworo-switch-radius);
  background: var(--naworo-switch-track-off);
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

.naworo-switch.is-checked .naworo-switch__track {
  background: var(--naworo-switch-track-on);
}

.naworo-switch__thumb {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 50%;
  background: var(--naworo-switch-thumb-bg);
  box-shadow: var(--naworo-switch-thumb-shadow);
  transition: transform 0.2s ease;
}

.naworo-switch__thumb-content {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 10px;
  line-height: 1;
  color: var(--naworo-switch-track-on);
  white-space: nowrap;
}

.naworo-switch.is-checked .naworo-switch__thumb-content {
  color: var(--naworo-switch-track-on);
}

.naworo-switch--xs .naworo-switch__track {
  width: var(--naworo-switch-track-width-xs);
  height: var(--naworo-switch-track-height-xs);
}

.naworo-switch--xs .naworo-switch__thumb {
  width: var(--naworo-switch-thumb-size-xs);
  height: var(--naworo-switch-thumb-size-xs);
}

.naworo-switch--xs .naworo-switch__thumb-content {
  font-size: 8px;
}

.naworo-switch--xs.is-checked .naworo-switch__thumb {
  transform: translateX(calc(var(--naworo-switch-track-width-xs) - var(--naworo-switch-thumb-size-xs) - (var(--naworo-switch-padding) * 2)));
}

.naworo-switch--sm .naworo-switch__track {
  width: var(--naworo-switch-track-width-sm);
  height: var(--naworo-switch-track-height-sm);
}

.naworo-switch--sm .naworo-switch__thumb {
  width: var(--naworo-switch-thumb-size-sm);
  height: var(--naworo-switch-thumb-size-sm);
}

.naworo-switch--sm.is-checked .naworo-switch__thumb {
  transform: translateX(calc(var(--naworo-switch-track-width-sm) - var(--naworo-switch-thumb-size-sm) - (var(--naworo-switch-padding) * 2)));
}

.naworo-switch--md .naworo-switch__track {
  width: var(--naworo-switch-track-width-md);
  height: var(--naworo-switch-track-height-md);
}

.naworo-switch--md .naworo-switch__thumb {
  width: var(--naworo-switch-thumb-size-md);
  height: var(--naworo-switch-thumb-size-md);
}

.naworo-switch--md.is-checked .naworo-switch__thumb {
  transform: translateX(calc(var(--naworo-switch-track-width-md) - var(--naworo-switch-thumb-size-md) - (var(--naworo-switch-padding) * 2)));
}

.naworo-switch--lg .naworo-switch__track {
  width: var(--naworo-switch-track-width-lg);
  height: var(--naworo-switch-track-height-lg);
}

.naworo-switch--lg .naworo-switch__thumb {
  width: var(--naworo-switch-thumb-size-lg);
  height: var(--naworo-switch-thumb-size-lg);
}

.naworo-switch--lg.is-checked .naworo-switch__thumb {
  transform: translateX(calc(var(--naworo-switch-track-width-lg) - var(--naworo-switch-thumb-size-lg) - (var(--naworo-switch-padding) * 2)));
}
</style>
