/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@repo/ui", "react-native-web"],
  webpack: config => {
    // Alias react-native to react-native-web for web builds
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "react-native$": "react-native-web",
      "react-native/Libraries/EventEmitter/NativeEventEmitter$":
        "react-native-web/dist/exports/NativeEventEmitter",
      "react-native/Libraries/vendor/emitter/EventEmitter$":
        "react-native-web/dist/vendor/react-native/emitter/EventEmitter",
      "react-native/Libraries/EventEmitter/RCTDeviceEventEmitter$":
        "react-native-web/dist/vendor/react-native/emitter/EventEmitter",
    }

    // Add react-native-web extensions
    config.resolve.extensions = [
      ".web.js",
      ".web.jsx",
      ".web.ts",
      ".web.tsx",
      ...config.resolve.extensions,
    ]

    // Exclude react-native from being processed by webpack
    config.externals = config.externals || {}
    config.externals["react-native"] = "react-native-web"

    return config
  },
}

module.exports = nextConfig
