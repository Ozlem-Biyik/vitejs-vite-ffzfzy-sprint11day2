import React from 'react';
import './index.css';
import LoginForm from './components/LoginForm';
import Header from './components/Header';
import FriendsList from './components/FriendsList';
import AddFriend from './components/AddFriend';
import { Switch, Route } from 'react-router-dom';
import AuthContextProvider from './contexts/AuthContext';

function App() {
  return (
    <div className="App">
      <AuthContextProvider>
        <Header />
        <Switch>
          <Route exact path="/">
            <FriendsList />
          </Route>
          <Route path="/friends/add">
            <AddFriend />
          </Route>
          <Route path="/friends">
            <FriendsList />
          </Route>
          <Route path="/login">
            <LoginForm />
          </Route>
        </Switch>
      </AuthContextProvider>
    </div>
  );
}

export default App;
