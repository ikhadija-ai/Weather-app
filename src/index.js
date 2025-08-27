import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import '@mantine/core/styles.css';
import {createColorSchemeManager, localStorageColorSchemeManager,createTheme, MantineProvider } from '@mantine/core';    // we will impoert mantine here


//without Theme 
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <MantineProvider  >
       <App />
    </MantineProvider>
   
  </React.StrictMode>
);







//with theme
// const theme =createTheme({
//   fontFamily: 'Open Sans, sans-serif',
//   primaryColor: 'red',

// });

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <MantineProvider theme={theme} >
//        <App />
//     </MantineProvider>
   
//   </React.StrictMode>
// );



//custom local stoareg by default  agar ya na bhi ikha to bhi
// const colorschememanager = localStorageColorSchemeManager({
//   key: 'my-app-color-scheme', // custom key
// });
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <MantineProvider  colorschemeManager={colorschememanager}>
//        <App />
//     </MantineProvider>
   
//   </React.StrictMode>
// );



// Custom sessionStorage manager
// const sessionColorSchemeManager = {
//   get: () => window.sessionStorage.getItem('mantine-color-scheme'),
//   set: (value) => window.sessionStorage.setItem('mantine-color-scheme', value),
//   subscribe: () => () => {}, // dummy unsubscribe
// };


// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <MantineProvider
//     withGlobalStyles
//     withNormalizeCSS
//      defaultColorScheme="light"   // <-- add this
//     colorSchemeManager={sessionColorSchemeManager}
    
//   >
//     <App />
//   </MantineProvider>
// );






//defaultColorScheme
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <MantineProvider withGlobalStyles withNormalizeCSS defaultColorScheme="dark">
//       <App />
//     </MantineProvider>
//   </React.StrictMode>
// );


reportWebVitals();
