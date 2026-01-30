'use strict';

const vue = require('vue');

// @__NO_SIDE_EFFECTS__
function useToString(value) {
  return vue.computed(() => `${vue.toValue(value)}`);
}

exports.useToString = useToString;
