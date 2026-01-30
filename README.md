<p align="center">
  <img src="https://raw.githubusercontent.com/vuefrag/vue-use-to-string/main/banner.svg" alt="vue-use-to-string" width="100%" />
</p>

<h1 align="center">vue-use-to-string</h1>

<p align="center">A Vue 3 composition API utility that reactively converts any ref value to a string ref using String() conversion.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/vue-use-to-string"><img src="https://img.shields.io/npm/v/vue-use-to-string.svg" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/vue-use-to-string"><img src="https://img.shields.io/npm/dm/vue-use-to-string.svg" alt="npm downloads" /></a>
</p>

## Installation

```bash
npm install vue-use-to-string
```

## Usage

```ts
import { useToString } from 'vue-use-to-string'
import { ref } from 'vue'

const num = ref(123)
const str = useToString(num)

console.log(str.value) // '123'

num.value = 456
console.log(str.value) // '456'
```

## License

MIT

Extracted from [VueUse](https://vueuse.org/) for standalone use.
