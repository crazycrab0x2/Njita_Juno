import {defineConfig} from '@junobuild/config';

export default defineConfig({
  satellite: {
    ids: {
      development: 'xnacz-kyaaa-aaaal-aso4a-cai',
      production: 'xnacz-kyaaa-aaaal-aso4a-cai'
    },
    source: 'dist',
    predeploy: ['npm run build']
  }
});
