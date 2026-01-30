import { computed, toValue } from 'vue';

// @__NO_SIDE_EFFECTS__
function useToString(value) {
  return computed(() => `${toValue(value)}`);
}

export { useToString };
