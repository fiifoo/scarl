import 'bootstrap/dist/css/bootstrap.css'
import React from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { createStore, applyMiddleware } from 'redux'
import { composeWithDevTools } from 'redux-devtools-extension'
import thunk from 'redux-thunk'
import { load } from './api'
import createInitialState from './initialState'
import AppContainer from './components/AppContainer'
import reducer from './reducers/index'

load().then(raw => {
    const store = createStore(
        reducer,
        createInitialState(raw),
        composeWithDevTools(applyMiddleware(thunk))
    )

    const app = (
        <Provider store={store}>
            <AppContainer />
        </Provider>
    )

    ReactDOM.render(
        app,
        document.getElementById('root')
    )
})
