import { MaybeRefOrGetter, ComputedRef } from 'vue';

/**
 * Reactively convert a ref to string.
 *
 * @see https://vueuse.org/useToString
 *
 * @__NO_SIDE_EFFECTS__
 */
declare function useToString(value: MaybeRefOrGetter<unknown>): ComputedRef<string>;

export { useToString };
