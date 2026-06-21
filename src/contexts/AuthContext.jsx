import { createContext, useContext } from 'react';
import React, { useState } from 'react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';

export const AuthContext = createContext();

const AuthContextProvider = ({ children }) => {
  const [authInfo, setAuthInfo] = useLocalStorage('s11d2', {});

  const history = useHistory();

  const axiosInstance = axios.create({
    baseURL: 'https://nextgen-project.onrender.com/api/s11d2',
    timeout: 5000,
    headers: { Authorization: authInfo.token },
  });

  const initAuth = (authFormData) => {
    axiosInstance
      .post('/login', authFormData)
      .then(function (response) {
        console.log('LOGIN', response);
        setAuthInfo(response.data);
        history.push('/friends');
      })
      .catch(function (error) {
        console.log('LOGIN', error);
      });
  };

  const logOut = () => {
    setAuthInfo({});
    localStorage.removeItem('s11d2');
    history.push('/login');
  };
  return (
    <AuthContext.Provider value={{ authInfo, initAuth, logOut, axiosInstance }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContextProvider;
