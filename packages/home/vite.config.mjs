import { docsConfig } from '../../shared/vite.config.mjs';
import { generateIntroductions } from './translations/generate.mjs';

export default env => ({
  ...docsConfig('home')(env),
  define: { __INTRO_LANGUAGES__: JSON.stringify(generateIntroductions()) },
});
