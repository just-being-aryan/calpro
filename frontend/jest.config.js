module.exports = {
  preset: 'jest-expo',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native|expo(nent)?|@expo(nent)?/.*|@react-navigation|@gorhom|victory-native)/)',
  ],
  collectCoverageFrom: ['src/**/*.{ts,tsx}'],
};
