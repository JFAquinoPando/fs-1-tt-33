
import { BrowserRouter, Route, Switch } from "react-router-dom";
import './App.css'
import { Home } from "./paginas/Home";
import { Publicar } from "./paginas/Publicar";
import { Error404 } from "./paginas/404";

function App() {

  return (
    <>
      <BrowserRouter>
            <Switch>
                <Route exact path="/" component={Home} />
                <Route exact path="/publicar" component={Publicar} />
                <Route exact path="*" component={Error404} />
            </Switch>
      </BrowserRouter>
    </>
  )
}

export default App
