module.exports = function (api) {
  api.cache(true);
  const plugins = [];
  // Uncomment the line below to enable the Heap Autocapture plugin for React Native. Run `npm run start -- --clear` to notice the crash.
  // plugins.push("@heap/heap-react-native-autocapture");

  return {
    presets: ["babel-preset-expo"],
    plugins: plugins,
  };
};
