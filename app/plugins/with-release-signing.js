// Expo config plugin: signs release builds with a keystore kept outside the repo.
// Reads a keystore.properties file (storeFile, storePassword, keyAlias, keyPassword)
// from $SNATCHDROP_SIGNING, or from ~/.snatchdrop-release/keystore.properties.
// Without that file, release builds fall back to the debug key so `expo run:android`
// still works on any machine.
const { withAppBuildGradle } = require('expo/config-plugins')

const LOAD = `
def releasePropsFile = file(System.getenv('SNATCHDROP_SIGNING') ?: "\${System.getProperty('user.home')}/.snatchdrop-release/keystore.properties")
def releaseProps = new Properties()
if (releasePropsFile.exists()) { releasePropsFile.withInputStream { releaseProps.load(it) } }
`

module.exports = function withReleaseSigning(config) {
  return withAppBuildGradle(config, (cfg) => {
    let g = cfg.modResults.contents
    if (g.includes('releasePropsFile')) return cfg
    g = g.replace(/\nandroid \{/, `${LOAD}\nandroid {`)
    g = g.replace(
      /signingConfigs \{\n(\s*)debug \{/,
      (m, sp) => `signingConfigs {\n${sp}release {\n${sp}    if (releasePropsFile.exists()) {\n${sp}        storeFile file(releaseProps['storeFile'])\n${sp}        storePassword releaseProps['storePassword']\n${sp}        keyAlias releaseProps['keyAlias']\n${sp}        keyPassword releaseProps['keyPassword']\n${sp}    }\n${sp}}\n${sp}debug {`,
    )
    g = g.replace(
      /(release \{\n(?:\s*\/\/.*\n)*\s*)signingConfig signingConfigs\.debug/,
      '$1signingConfig releasePropsFile.exists() ? signingConfigs.release : signingConfigs.debug',
    )
    cfg.modResults.contents = g
    return cfg
  })
}
