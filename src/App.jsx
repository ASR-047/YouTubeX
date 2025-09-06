import {Provider} from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Body from './components/Body'
import store from './utils/store'
import MainContainer from './components/MainContainer'
import WatchPage from './components/WatchPage'
import Layout from './components/Layout'
import SearchSuggestionPage from './components/SearchSuggestionPage'
import RightSideBar from './components/RigthSideBar'
import { ThemeProvider } from './Context/ThemeContext'

function App() {
  
  const appRouter= createBrowserRouter([{
    path:"/",
    element:<Layout/>,
    children:[
      {
        path:"/",
        element:<MainContainer/>
      },
      {
        path:'/watch',
        element:<WatchPage/>
      },
      {
        path:'/suggestionPage',
        element:<SearchSuggestionPage/>
      },{
        path:"/rightsidebar",
        element:<RightSideBar/>
      }
    ]
  }])

  return (
    
    <Provider store={store}>
      <>
        <ThemeProvider>
        <RouterProvider router={appRouter}/>
         </ThemeProvider>
        
      </>
    </Provider>

   
  )
}

export default App
