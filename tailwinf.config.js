// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        erase: {
          '0%': { width: '100%' },
          '100%': { width: '0%' },
        },
      },
     animation: {
  erase: 'erase 3s steps(20) infinite alternate',
},
    },
  },
};
