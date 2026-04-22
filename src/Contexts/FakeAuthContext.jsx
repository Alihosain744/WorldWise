import { createContext, useContext, useReducer } from "react";

const AuthContext = createContext();

const FAKE_USERS = [
  {
    name: "Jack",
    email: "jack@example.com",
    password: "qwerty",
    avatar: "https://i.pravatar.cc/100?u=zz",
  },
  {
    name: "Ali",
    email: "ali@example.com",
    password: "abcabc",
    avatar: "https://i.pravatar.cc/100?u=zz",
  },
  {
    name: "Ahmad",
    email: "ahmad@example.com",
    password: "cbacba",
    avatar: "https://i.pravatar.cc/100?u=zz",
  },
];

const initialState = {
  user: null,
  isAuthenticated: false,
  error: "",
};
function reducer(state, action) {
  switch (action.type) {
    case "login":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        error: "",
      };

    case "logout":
      return { ...state, user: null, isAuthenticated: false, error: "" };

    case "error":
      return {
        ...state,
        error: action.payload,
      };
    default:
      throw new Error("Unknown action type ");
  }
}

function AuthProvider({ children }) {
  const [{ user, isAuthenticated, error }, dispatch] = useReducer(
    reducer,
    initialState
  );
  /*
  asking for api is done here in real world
  1) check user credential against an api end point.
  2) store his object into state.
     */
  function login(email, password) {
    const fake_user = FAKE_USERS.find(
      (fake_user) =>
        fake_user.email === email && fake_user.password === password
    );
    if (fake_user) {
      dispatch({ type: "login", payload: fake_user });
    } else if (fake_user === undefined) {
      dispatch({ type: "error", payload: "Invalid username or password!" });
    }
  }

  function logout() {
    dispatch({ type: "logout" });
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, login, logout, error }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined)
    throw new Error("Auth Context is used out of AuthProvider ");
  return context;
}

export { AuthProvider, useAuth };
