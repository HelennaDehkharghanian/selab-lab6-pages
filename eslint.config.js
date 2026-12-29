import react from 'eslint-plugin-react';
export default [{
  files:['src/**/*.{js,jsx}'],plugins:{react},
  languageOptions:{parserOptions:{ecmaFeatures:{jsx:true}},globals:{window:'readonly',document:'readonly'}},
  rules:{'no-undef':'error','no-debugger':'error','no-unreachable':'error','react/jsx-no-undef':'error','react/jsx-key':'error'}
}];
