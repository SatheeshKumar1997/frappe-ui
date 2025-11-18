/// <reference types="vite/client" />
/// <reference types="@histoire/plugin-vue/components" />
// env.d.ts
declare module '*.vue' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, any>
  export default component
}
