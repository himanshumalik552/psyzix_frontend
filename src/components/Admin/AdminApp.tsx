import { Box } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { Fragment, useEffect, useReducer, useState } from 'react';
import "./App.css";
import type { AppContextType } from "../../utils/types";
import { appReducer, initialAppState } from "../../utils/appState";
import { getToken, hasValidToken } from "../../utils/auth-functions";
import UsersPage from "./user-management/UsersPage";
import HomePage from "./AdminHome/HomePage";
import NavBar from "./navigation/NavBar";
import Login from "./authorization/Login";
import SnackBar from "../common/SnackBar";
import Footer from "../common/Footer";


// Creating context for app state management
export const AppContext = React.createContext<AppContextType>({
    state: initialAppState,
    dispatch: () => { },
});
export const queryClient = new QueryClient();

export default function App() {

    const [state, dispatch] = useReducer(appReducer, initialAppState);
    const { token, selectedPage } = state;

    const accessToken = getToken();
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {
        const isTokenValid = hasValidToken();
        setAuthenticated(isTokenValid);
        dispatch({ type: "setToken", value: accessToken || "" })
    }, [accessToken])

    const isAuthenticated = authenticated && token !== "";
    function getPageLoggedIn() {

        switch (selectedPage) {
            case 'user-management':
                return <UsersPage />
            case 'dashboard':
            default:
                return <HomePage />
        }
    }
    return (
        <Fragment>
            <QueryClientProvider client={queryClient}>
                <AppContext.Provider value={{ state, dispatch }}>
                    {!isAuthenticated ?
                        <Login setAuthenticated={setAuthenticated} /> :
                        <Box>
                            <NavBar />
                            {getPageLoggedIn()}
                            <Footer />
                        </Box>}
                    <SnackBar />
                </AppContext.Provider>
            </QueryClientProvider>
        </Fragment>
    );
}
