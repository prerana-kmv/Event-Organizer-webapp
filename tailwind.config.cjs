module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"] ,
  theme: {
    extend: {
      colors: {
        primaryStart: '#6366f1',
        primaryEnd: '#06b6d4',
        magenta: '#f472b6'
      },
      borderRadius: {
        'lg-2': '14px'
      },
      boxShadow: {
        'glass': '0 6px 30px rgba(2,6,23,0.6), inset 0 1px 0 rgba(255,255,255,0.02)'
      }
    }
  },
  plugins: []
}
