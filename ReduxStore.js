import {
    legacy_createStore as createStore,
    applyMiddleware,
    compose,
} from "redux";
import thunk from "redux-thunk";
import { reducers } from "../reducers";

// Mock user data
const mockUser = {
    _id: "mock_user_id",
    firstname: "Test",
    lastname: "User",
    email: "test@example.com",
    profilePicture: null,
    coverPicture: null,
    followers: [],
    following: [],
    worksAt: "Test Company"
};

// Initial state
const initialState = {
    authReducer: {
        authData: { user: mockUser },
        loading: false,
        error: false,
        updateLoadng: false
    }
};

function saveToLocalStorage(store) {
    try {
        const serializedStore = JSON.stringify(store);
        window.localStorage.setItem('store', serializedStore);
    } catch (e) {
        console.log(e);
    }
}

function loadFromLocalStorage() {
    try {
        const serializedStore = window.localStorage.getItem('store');
        if (serializedStore === null) return initialState;
        return JSON.parse(serializedStore);
    } catch (e) {
        console.log(e);
        return initialState;
    }
}

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const persistedState = loadFromLocalStorage();

const store = createStore(
    reducers, 
    persistedState, 
    composeEnhancers(applyMiddleware(thunk))
);

store.subscribe(() => saveToLocalStorage(store.getState()));

export default store;