<template>
  <naworo-container
      :custom-class="customClass"
      :custom-style="mergedCustomStyle"
  >
    <view
        class="kt-input"
        :class="inputClass"
        :style="hostStyle"
        @click="focusInput"
    >
      <view v-if="$slots.prefix" class="kt-input__prefix">
        <slot name="prefix"></slot>
      </view>

      <textarea
          v-if="isTextarea"
          :id="inputId"
          ref="inputRef"
          class="kt-input__control kt-input__control--textarea"
          :value="displayValue"
          :disabled="disabled"
          :readonly="readonly"
          :maxlength="maxlength"
          :placeholder="placeholder"
          :placeholder-style="placeholderStyle"
          :auto-height="autoHeight"
          :fixed="fixed"
          :show-confirm-bar="showConfirmBar"
          :cursor-spacing="cursorSpacing"
          @input="handleInput"
          @focus="handleFocus"
          @blur="handleBlur"
          @change="handleChange"
          @confirm="handleConfirm"
      />

      <input
          v-else
          :id="inputId"
          ref="inputRef"
          class="kt-input__control"
          :value="displayValue"
          :type="type"
          :password="type === 'password'"
          :disabled="disabled"
          :readonly="readonly"
          :maxlength="maxlength"
          :placeholder="placeholder"
          :placeholder-style="placeholderStyle"
          @input="handleInput"
          @focus="handleFocus"
          @blur="handleBlur"
          @change="handleChange"
          @confirm="handleConfirm"
      />

      <view
          v-if="showClear"
          class="kt-input__clear"
          @click.stop="handleClear"
      >
        <text class="kt-input__clear-text">×</text>
      </view>

      <view v-if="$slots.suffix" class="kt-input__suffix">
        <slot name="suffix"></slot>
      </view>

      <view v-if="showWordCounter" class="kt-input__counter">
        <text class="kt-input__counter-text">{{ currentLength }}/{{ normalizedMaxlength }}</text>
      </view>
    </view>
  </naworo-container>
</template>

<script>
import tool from "@naworo-js/tool";
import NaworoContainer from "../naworo-container/naworo-container.vue";

function createUid() {
  return `kt-input-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeValue(value) {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value);
}

function getEventValue(event) {
  if (event?.detail?.value !== undefined) {
    return event.detail.value;
  }
  if (event?.target?.value !== undefined) {
    return event.target.value;
  }
  return "";
}

export default {
  name: "kt-input",
  options: {
    styleIsolation: "shared"
  },
  components: {
    NaworoContainer
  },
  props: {
    modelValue: {
      type: [String, Number],
      default: ""
    },
    placeholder: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      default: "text"
    },
    autoHeight: {
      type: Boolean,
      default: true
    },
    minRows: {
      type: Number,
      default: 3
    },
    maxRows: {
      type: Number,
      default: 0
    },
    fixed: {
      type: Boolean,
      default: false
    },
    showConfirmBar: {
      type: Boolean,
      default: true
    },
    cursorSpacing: {
      type: Number,
      default: 0
    },
    size: {
      type: String,
      default: "md"
    },
    disabled: {
      type: Boolean,
      default: false
    },
    readonly: {
      type: Boolean,
      default: false
    },
    clearable: {
      type: Boolean,
      default: false
    },
    showWordLimit: {
      type: Boolean,
      default: false
    },
    maxlength: {
      type: [String, Number],
      default: -1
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
  emits: ["update:modelValue", "input", "focus", "blur", "change", "confirm", "clear"],
  data() {
    return {
      inputId: createUid(),
      isFocused: false
    };
  },
  computed: {
    isTextarea() {
      return this.type === "textarea";
    },
    displayValue() {
      return normalizeValue(this.modelValue);
    },
    hasValue() {
      return this.displayValue.length > 0;
    },
    currentLength() {
      return this.displayValue.length;
    },
    normalizedMaxlength() {
      const value = Number(this.maxlength);
      return Number.isFinite(value) && value >= 0 ? value : -1;
    },
    showClear() {
      return this.clearable && this.hasValue && !this.disabled && !this.readonly;
    },
    showWordCounter() {
      return this.isTextarea && this.showWordLimit && this.normalizedMaxlength >= 0;
    },
    inputClass() {
      return [
        `kt-input--${this.size}`,
        {
          "is-focused": this.isFocused,
          "is-textarea": this.isTextarea,
          "is-disabled": this.disabled,
          "is-readonly": this.readonly,
          "has-counter": this.showWordCounter,
          "has-prefix": !!this.$slots.prefix,
          "has-suffix": !!this.$slots.suffix,
          "has-clear": this.showClear
        }
      ];
    },
    hostStyle() {
      return {
        "--kt-input-host-width": this.customStyle.width || "100%"
      };
    },
    mergedCustomStyle() {
      return {
        width: "100%",
        ...this.customStyle
      };
    },
    placeholderStyle() {
      return [
        `color:${this.disabled ? "var(--kt-input-disabled-text-color)" : "var(--kt-input-placeholder-color)"}`,
        "font:inherit"
      ].join(";");
    }
  },
  methods: {
    isUniappEnvironment() {
      return tool.adaptation.isUniapp();
    },
    emitValue(value, event, emitName = "input") {
      this.$emit("update:modelValue", value);
      this.$emit(emitName, value, event);
    },
    focusInput() {
      if (this.disabled) {
        return;
      }

      const input = this.$refs.inputRef;
      if (input && typeof input.focus === "function") {
        input.focus();
      }
    },
    handleInput(event) {
      this.emitValue(getEventValue(event), event, "input");
      this.$nextTick(() => this.syncTextareaHeight());
    },
    handleFocus(event) {
      this.isFocused = true;
      this.$nextTick(() => this.syncTextareaHeight());
      this.$emit("focus", event);
    },
    handleBlur(event) {
      this.isFocused = false;
      this.$emit("blur", event);
    },
    handleChange(event) {
      const value = getEventValue(event);
      this.$emit("change", value, event);
    },
    handleConfirm(event) {
      const value = getEventValue(event);
      this.$emit("confirm", value, event);
    },
    handleClear() {
      this.emitValue("", null, "input");
      this.$emit("clear");
      this.$nextTick(() => {
        this.syncTextareaHeight();
        this.focusInput();
      });
    },
    getTextareaLineHeight() {
      const lineHeightMap = {
        sm: 20,
        md: 22,
        lg: 24
      };
      return lineHeightMap[this.size] || lineHeightMap.md;
    },
    getTextareaVerticalPadding() {
      const paddingMap = {
        sm: 16,
        md: 20,
        lg: 24
      };
      return paddingMap[this.size] || paddingMap.md;
    },
    syncTextareaHeight() {
      if (!this.isTextarea || !this.autoHeight || this.isUniappEnvironment()) {
        return;
      }

      const textarea = this.$refs.inputRef;
      if (!textarea || typeof textarea.scrollHeight !== "number") {
        return;
      }

      const lineHeight = this.getTextareaLineHeight();
      const verticalPadding = this.getTextareaVerticalPadding();
      const minHeight = Math.max(this.minRows, 1) * lineHeight + verticalPadding;
      const maxHeight = this.maxRows > 0
          ? Math.max(this.maxRows, this.minRows) * lineHeight + verticalPadding
          : Number.POSITIVE_INFINITY;

      textarea.style.height = "auto";
      const nextHeight = Math.min(Math.max(textarea.scrollHeight, minHeight), maxHeight);
      textarea.style.height = `${nextHeight}px`;
    }
  },
  watch: {
    modelValue() {
      this.$nextTick(() => this.syncTextareaHeight());
    },
    size() {
      this.$nextTick(() => this.syncTextareaHeight());
    },
    minRows() {
      this.$nextTick(() => this.syncTextareaHeight());
    },
    maxRows() {
      this.$nextTick(() => this.syncTextareaHeight());
    }
  },
  mounted() {
    this.$nextTick(() => this.syncTextareaHeight());
  }
};
</script>

<style lang="scss">
@import "naworo-input.css";

.kt-input {
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: var(--kt-input-host-width, 100%);
  min-width: 0;
  border: var(--kt-input-border-width) solid var(--kt-input-border-color);
  border-radius: var(--kt-input-radius);
  background: var(--kt-input-background);
  color: var(--kt-input-text-color);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.kt-input.is-textarea {
  align-items: flex-start;
}

.kt-input.is-focused {
  border-color: var(--kt-input-border-color-focus);
  box-shadow: var(--kt-input-shadow-focus);
}

.kt-input.is-disabled {
  background: var(--kt-input-background-disabled);
}

.kt-input__prefix,
.kt-input__suffix,
.kt-input__clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  min-height: 100%;
}

.kt-input__prefix,
.kt-input__suffix {
  color: var(--kt-input-placeholder-color);
}

.kt-input__control {
  flex: 1 1 auto;
  width: 0;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: none;
  background: transparent;
  color: inherit;
  font-family: var(--naworo-font-family);
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  box-sizing: border-box;
}

.kt-input__control--textarea {
  width: 100%;
  min-height: inherit;
  resize: none;
  padding: 0;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--kt-input-scrollbar-thumb) var(--kt-input-scrollbar-track);
}

.kt-input__control--textarea::-webkit-scrollbar {
  width: 8px;
}

.kt-input__control--textarea::-webkit-scrollbar-track {
  background: var(--kt-input-scrollbar-track);
  border-radius: 999px;
}

.kt-input__control--textarea::-webkit-scrollbar-thumb {
  background: var(--kt-input-scrollbar-thumb);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: padding-box;
}

.kt-input__control--textarea::-webkit-scrollbar-thumb:hover {
  background: color-mix(in srgb, var(--kt-input-scrollbar-thumb) 84%, #111318);
  border: 2px solid transparent;
  background-clip: padding-box;
}

.kt-input__clear {
  cursor: pointer;
  color: var(--kt-input-clear-color);
}

.kt-input__counter {
  position: absolute;
  right: 12px;
  bottom: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  pointer-events: none;
  color: var(--kt-input-counter-color);
}

.kt-input__counter-text {
  font-size: 12px;
  line-height: 1;
}

.kt-input__clear-text {
  font-size: 14px;
  line-height: 1;
}

.kt-input.is-disabled .kt-input__control,
.kt-input.is-readonly .kt-input__control {
  color: var(--kt-input-disabled-text-color);
}

.kt-input.is-disabled .kt-input__clear {
  cursor: default;
}

.kt-input--sm {
  height: var(--kt-input-height-sm);
  padding: 0 var(--kt-input-padding-x-sm);
  font-size: var(--kt-input-font-size-sm);
}

.kt-input--md {
  height: var(--kt-input-height-md);
  padding: 0 var(--kt-input-padding-x-md);
  font-size: var(--kt-input-font-size-md);
}

.kt-input--lg {
  height: var(--kt-input-height-lg);
  padding: 0 var(--kt-input-padding-x-lg);
  font-size: var(--kt-input-font-size-lg);
}

.kt-input--sm.is-textarea {
  min-height: var(--kt-input-textarea-min-height-sm);
  height: auto;
  padding: var(--kt-input-padding-y-sm) var(--kt-input-padding-x-sm);
  line-height: 20px;
}

.kt-input--md.is-textarea {
  min-height: var(--kt-input-textarea-min-height-md);
  height: auto;
  padding: var(--kt-input-padding-y-md) var(--kt-input-padding-x-md);
  line-height: 22px;
}

.kt-input--lg.is-textarea {
  min-height: var(--kt-input-textarea-min-height-lg);
  height: auto;
  padding: var(--kt-input-padding-y-lg) var(--kt-input-padding-x-lg);
  line-height: 24px;
}

.kt-input.has-prefix .kt-input__prefix {
  margin-right: 8px;
}

.kt-input.has-suffix .kt-input__suffix {
  margin-left: 8px;
}

.kt-input.has-clear .kt-input__clear {
  margin-left: 8px;
}

.kt-input.is-textarea .kt-input__clear,
.kt-input.is-textarea .kt-input__suffix {
  padding-top: 2px;
}

.kt-input.is-textarea.has-counter {
  padding-bottom: calc(var(--kt-input-padding-y-md) + 18px);
}

.kt-input--sm.is-textarea.has-counter {
  padding-bottom: calc(var(--kt-input-padding-y-sm) + 18px);
}

.kt-input--md.is-textarea.has-counter {
  padding-bottom: calc(var(--kt-input-padding-y-md) + 18px);
}

.kt-input--lg.is-textarea.has-counter {
  padding-bottom: calc(var(--kt-input-padding-y-lg) + 18px);
}
</style>
