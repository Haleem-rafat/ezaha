module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  important: true,
  theme: {
    screens: {
      sm: "640px",
      // => @media (min-width: 640px) { ... }

      md: "768px",
      // => @media (min-width: 768px) { ... }

      lg: "1366px",
      // => @media (min-width: 1025px) { ... }

      xl: "1280px",
      // => @media (min-width: 1280px) { ... }

      "2xl": "1536px",
      // => @media (min-width: 1536px) { ... }
    },
    fontFamily: {
      sans: ["ui-sans-serif", "system-ui"],
      serifAR: ["Cairo"],
      serifEN: ["Roboto"],
      mono: ["ui-monospace", "SFMono-Regular"],
      display: ["Oswald"],
      body: ["Almarai"],
    },
    extend: {
      colors: {
        backgroundGray: "#F7F7F7",
        maincolor: "#00A653",
        greenOrder: "#10844A",
        maintext: "#363636",
        border: "#707070",
        label: "#DFDFDF",
        textGray1: "#6F6F6F",
        textGray2: "#828282",
        buttonYllow: "#FAAF19",
        shadow: "#363636AD",
        redBorder: "#C72D2D",
        bordercontaner: "#B3B3B3",
        supink: "#C72D2D0F",
        subgreen: "#00A6530F",
        greenhover: "#00A65314",
        header: "#B3B3B319",
        dropgray: "#E3E3E33D",
        dropyellow: "#FAAF1914",
        dropborderyellow: "#FAAF19",
        darkMood: {
          backgroundBlack: "#18191A",
          whitBlack: "#242526",
          greenBlack: "#178D62",
          textWhitDark: "#CACDD1",
        },
      },
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
};
