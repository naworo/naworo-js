<template>
  <naworo-container
      :custom-class="customClass"
      :custom-style="mergedCustomStyle"
  >
    <view
        class="naworo-checkbox"
        :class="checkboxClass"
        @click="toggle"
    >
      <view class="naworo-checkbox__icon">
        <view class="naworo-checkbox__mark">
          <slot v-if="indeterminate && $slots.indeterminateIcon" name="indeterminateIcon"></slot>
          <slot v-else-if="modelValue && $slots.checkedIcon" name="checkedIcon"></slot>
          <slot v-else-if="!modelValue && !indeterminate && $slots.uncheckedIcon" name="uncheckedIcon"></slot>
          <text v-else-if="indeterminate" class="naworo-checkbox__mark-text">{{ resolvedIndeterminateMark }}</text>
          <text v-else-if="modelValue" class="naworo-checkbox__mark-text">{{ resolvedCheckedMark }}</text>
          <text v-else-if="showUncheckedMark" class="naworo-checkbox__mark-text">{{ resolvedUncheckedMark }}</text>
        </view>
      </view>

      <view v-if="$slots.default || description" class="naworo-checkbox__content">
        <view v-if="$slots.default" class="naworo-checkbox__label">
          <slot></slot>
        </view>
        <text v-if="description" class="naworo-checkbox__description">{{ description }}</text>
      </view>
    </view>
  </naworo-container>
</template>

<script>
import NaworoContainer from "../naworo-container/naworo-container.vue";

export default {
  name: "naworo-checkbox",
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
    indeterminate: {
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
    description: {
      type: String,
      default: ""
    },
    checkedMark: {
      type: String,
      default: "✓"
    },
    indeterminateMark: {
      type: String,
      default: "-"
    },
    uncheckedMark: {
      type: String,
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
  emits: ["update:modelValue", "change"],
  computed: {
    checkboxClass() {
      return [
        `naworo-checkbox--${this.size}`,
        {
          "is-checked": this.modelValue,
          "is-indeterminate": this.indeterminate,
          "has-unchecked-mark": this.showUncheckedMark,
          "is-disabled": this.disabled
        }
      ];
    },
    resolvedCheckedMark() {
      return this.checkedMark || "✓";
    },
    resolvedIndeterminateMark() {
      return this.indeterminateMark || "-";
    },
    resolvedUncheckedMark() {
      return this.uncheckedMark;
    },
    showUncheckedMark() {
      return !this.modelValue && !this.indeterminate && this.resolvedUncheckedMark !== "";
    },
    mergedCustomStyle() {
      return {
        width: "100%",
        ...this.customStyle
      };
    }
  },
  methods: {
    toggle() {
      if (this.disabled) {
        return;
      }

      const nextValue = this.indeterminate ? true : !this.modelValue;
      this.$emit("update:modelValue", nextValue);
      this.$emit("change", nextValue);
    }
  }
};
</script>

<style lang="scss">
@import "./naworo-checkbox.css";

.naworo-checkbox {
  -webkit-tap-highlight-color: transparent;
  display: inline-flex;
  align-items: flex-start;
  gap: var(--naworo-checkbox-gap);
  width: 100%;
  min-width: 0;
  color: var(--naworo-checkbox-label-color);
  cursor: pointer;
}

.naworo-checkbox.is-disabled {
  opacity: var(--naworo-checkbox-disabled-opacity);
  cursor: not-allowed;
}

.naworo-checkbox__icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  box-sizing: border-box;
  border: var(--naworo-checkbox-border-width) solid var(--naworo-checkbox-border-color);
  border-radius: var(--naworo-checkbox-radius);
  background: var(--naworo-checkbox-background);
  color: transparent;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.naworo-checkbox.is-checked .naworo-checkbox__icon,
.naworo-checkbox.is-indeterminate .naworo-checkbox__icon {
  background: var(--naworo-checkbox-active-background);
  border-color: var(--naworo-checkbox-active-border-color);
  color: var(--naworo-checkbox-check-color);
}

.naworo-checkbox__mark {
  position: absolute;
  top: 50%;
  left: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  font-weight: 700;
  transform: translate(-50%, -50%);
}

.naworo-checkbox__mark-text {
  font-size: inherit;
  line-height: 1;
  font-weight: inherit;
}

.naworo-checkbox__content {
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  flex-direction: column;
  gap: 4px;
}

.naworo-checkbox__label {
  line-height: 1.45;
}

.naworo-checkbox__description {
  color: var(--naworo-checkbox-desc-color);
  font-size: 12px;
  line-height: 1.5;
}

.naworo-checkbox--xs .naworo-checkbox__icon {
  width: var(--naworo-checkbox-size-xs);
  height: var(--naworo-checkbox-size-xs);
}

.naworo-checkbox--xs .naworo-checkbox__mark {
  font-size: 9px;
}

.naworo-checkbox--sm .naworo-checkbox__icon {
  width: var(--naworo-checkbox-size-sm);
  height: var(--naworo-checkbox-size-sm);
}

.naworo-checkbox--sm .naworo-checkbox__mark {
  font-size: 10px;
}

.naworo-checkbox--md .naworo-checkbox__icon {
  width: var(--naworo-checkbox-size-md);
  height: var(--naworo-checkbox-size-md);
}

.naworo-checkbox--lg .naworo-checkbox__icon {
  width: var(--naworo-checkbox-size-lg);
  height: var(--naworo-checkbox-size-lg);
}
</style>
