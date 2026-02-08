# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Reactrouter 
    it is a third party library not a part of react or react dom
    please note that we need to install v6 strucuture 


react-router-dom.js?v=43df03ec:5403 Uncaught TypeError: Cannot destructure property 'basename' of 'React2.useContext(...)' as it is null.
    at LinkWithRef (react-router-dom.js?v=43df03ec:5403:5)
    at Object.react_stack_bottom_frame (react-dom_client.js?v=43df03ec:18507:20)
    at renderWithHooks (react-dom_client.js?v=43df03ec:5652:24)
    at updateForwardRef (react-dom_client.js?v=43df03ec:7196:21)
    at beginWork (react-dom_client.js?v=43df03ec:8733:20)
    at runWithFiberInDEV (react-dom_client.js?v=43df03ec:995:72)
    at performUnitOfWork (react-dom_client.js?v=43df03ec:12559:98)
    at workLoopSync (react-dom_client.js?v=43df03ec:12422:43)
    at renderRootSync (react-dom_client.js?v=43df03ec:12406:13)
    at performWorkOnRoot (react-dom_client.js?v=43df03ec:11825:37)

This error means you arr trying to render a component

The TypeError: Cannot destructure property 'basename' of 'React2.useContext(...)' as it is null in react-router-dom means a Link component (or similar routing component) is rendered outside of a Router's context. The solution is to wrap your application, or the relevant section, with a BrowserRouter, HashRouter, or other Router component from react-router-dom.

## LINK VS NAVLINK 
    They are in reactrouterdom and how they diifer from a tag
    Note : <a> anchor tag reload the whole page but Link and Navlink don't.

## Our Layout file and <Outlet/>
    Our requiremnt is to keep the Header and Footer as it is and Home about these components change on the basis of different diiferent path.

    To achieve this we use <Outlet/> component.

    We cretad one file Layout.jsx at src root level and import Outlet from react router dom 
## Wrapping all Components using reactrouter dom into ReactProvider
 and note that ReactProvider take one props router that we built using createBrowserRouter from reactRouterdom
```const router = createBrowserRouter (
    [{
      path : '/',
      element : <Layout/>,
      children : [
        {
          path : "",
          element : <Home/>
        },
        {
          path : "about",
          element : <About/>
        }
      ]
    }]
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
```
This path "/" and its children means suppose if url like /home then go under the route / and home for its children it eventuall go to the <Home/>


// one important things to be note here we should always use data? like this with optional operaotor not like this data because useEffect is called after rendering when component is got mounted and then it doesnot have value because we are trying to access data here and it will get after rendering so it will throw an error 

## useParams() , useLoader
1. Both are in react-router-dom library
2. useParams() to match params in dynamic routiong   User component in our project "user/:userId"
3. useLoader() this is the optimized way of calling   API in fetch or any side effects using useEffect() because useEffect() calls the api after rendering the component when component get mounted but useLoader calls the api as soon as you trying to access that route like hover on the Github NavLink in our project and cached the result.

## react-router-dom key points
1. We will wrap all the elememts in ** ReactProvide**
2. **ReactProvider** takes one props called **router**
3. **router** is **createBrowserRouter**
4. to define a route we need three parametre mainly *path* to be followed, *element* to be rendered and *children* for nested routing
5. There are two syntax for create this router , same working
6. dynamic routing "user/:userId" using useParams
7. useLoader to start doing the work even before components started painted in dom and also cached the result.
8. Link tag in place of anchor tag as it not loaded whole page
9. NavLink to access some more properties like changing the colour (or changing the property of the html element ) using isActive conditional and pass attributes in backtick marks rather than single or double quotes. ex. keep the navling highleted on which page we are currently on.
## to attribute in Link and NavLink 
`<NavLink to="/github"` it will take path of the compoment where we will be directed

 <NavLink to="/about"
                                    className={(isActive) =>
                                        `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0 ${isActive ? "text-orange-700" : "text-gray-700"}`
                                    }
                                >
                                    About
                                </NavLink>

 <NavLink to="/"
                                    className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0 ${isActive ?"text-orange-700" : "text-gray-700"}`
                                    }
                                >
                                    Home
                                </NavLink>


Good eye — the reason you see `{({ isActive }) => ...}` in your `className` is because **React Router’s `<NavLink>` lets you pass a function instead of a plain string**.  

### 🔑 Why the braces and `isActive`
- Normally, `className="..."` just takes a string.
- With `<NavLink>`, you can pass a **function** that receives an object containing `isActive` (and `isPending`).
- That function must return the class string you want.
- The curly braces `{}` are required in JSX whenever you want to embed JavaScript instead of a plain string.

### 📊 Example
```jsx
<NavLink
  to="/contact"
  className={({ isActive }) =>
    isActive ? "text-orange-700" : "text-gray-700"
  }
>
  Contact Us
</NavLink>
```

Here:
- `({ isActive }) => ...` is an arrow function.
- React Router calls this function and passes `{ isActive: true/false }`.
- You return the appropriate class string depending on whether the link matches the current route.

### ✅ Why not just `"text-orange-700"`?
If you hardcode a string, the link will always look the same.  
By using a function with `isActive`, you can **conditionally style the link** based on whether the current URL matches the `to` path.

---

👉 In short: the braces let you run JavaScript, and `isActive` is provided by React Router so you can dynamically style active links.  

Would you like me to also show you how to use **`isPending`** (another property React Router gives you) to style links while they’re loading?