const path = require('path');
const os = require('os');

// Definir diretório temporário personalizado
const customTmpDir = path.join(__dirname, '..', 'temp');

// Sobrescrever o diretório temporário do sistema
os.tmpdir = () => customTmpDir;

module.exports = () => ({
  upload: {
    config: {
      sizeLimit: 250 * 1024 * 1024, // 250mb
    },
  },
});