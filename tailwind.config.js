/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
      primary: '#CD3752', // Raspberry
      secondary: '#E89EB8', //
      background: '#fcfae2ff', // Cream
      card: '#f8f7e9ff',
      text: '#6d6c6cff', // Light grey
      hover: '#B83149', // Darker raspberry
      buttonsp:'#257c40',
      hoversp:'#1d6334',
      textsp: '#257c40',
      
      thesis: {
  bg: '#fcfae2',       // samma crème
  card: '#f8f7e9',
  text: '#4a4a4a',     // lite mörkare grå
  accent: '#1F5F99',   // blå, ca 6:1 mot crème
  accentHover: '#174B7A',
  highlight: '#DCE9F5' // gul, används bara som fyllnad med mörk text
},}
    },
  },
  plugins: [],
}
/// Old raspberry #D83A56
// text-gray-400 bg-slate-800 previous
// alternative
// primary: '#E30B5D', // Raspberry
//        secondary: '#E89EB8', // Pale Pink
//        background: '#FDFBD4', // Cream
//        text: '#810c39ff', // dark raspberry
//        accent: '#ADEBB3', // MintGreen*/
/*primary: '#E30B5D', // Raspberry
      secondary: '#E89EB8', // bg-slate-700
      background: '#FDFBD4', // bg-slate-800
      card: '#fffeebff',
      text: '#000000ff', // text-black
      alttext: 'rgb(74 222 128)',
      hover: '#E89EB8', // bg-slate-700
  },


// primary: '#E30B5D', // Raspberry
//        secondary: '#334155', // bg-slate-700
//        background: '#1E293B', // bg-slate-800
//        text: '#9CA3AF', // text-gray-400
//        alttext: 'rgb(74 222 128)',
//        hover: '#334155', // bg-slate-700
//      },*/

/*primary: '#ffffff', // Raspberry
      secondary: '#334155', // bg-slate-700
      background: '#1e293b', // bg-slate-800
      card: '#334155',
      text: '#9CA3AF', // text-black
      hover: '#334155', // bg-slate-700
      buttonsp:'#16a34a',
      hoversp:'#15803d',
      textsp: '#4ade80',*/