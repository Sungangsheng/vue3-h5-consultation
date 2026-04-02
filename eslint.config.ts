import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import prettier from 'eslint-plugin-prettier'
import configPrettier from 'eslint-config-prettier'

export default defineConfigWithVueTs([
  // 作用文件
  {
    files: ['**/*.{ts,tsx,vue}']
  },

  // 忽略
  {
    ignores: ['**/dist/**', '**/node_modules/**']
  },

  // Vue + TS 官方推荐
  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  // ✅ 关闭 ESLint 与 Prettier 冲突规则（必须放前面）
  configPrettier,

  // ✅ Prettier 插件（核心）
  {
    plugins: {
      prettier
    },
    rules: {
      // 🔥 让 Prettier 接管格式
      'prettier/prettier': 'warn',

      // 🔥 TS
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-explicit-any': 'off',

      // 🔥 Vue
      'vue/multi-word-component-names': 'off',

      // 🔥 JS
      'no-console': 'off',
      'no-debugger': 'warn'
    }
  }
])
