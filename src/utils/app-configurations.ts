
export const defaultPassword = "newUser@2023";

const appKeyConfigs = () => {
    return {
        keyToken: import.meta.env.REACT_APP_KEY_TOKEN,
        keyUserInfo: import.meta.env.REACT_APP_KEY_USER_INFO,
    }
}

const appConfigs = () => {
  return {
    title: import.meta.env.VITE_APP_TITLE,
    backendUrl: import.meta.env.VITE_APP_BACKEND_URL,
  };
};
export const appConfigurations = appConfigs();

export const appKeyConfigurations = appKeyConfigs();

export const queryOptions = {
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
};

export const queryOptionsRefetchOnMount = {
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
}

export const queryOptionsDisabled = {
    enabled: false
}