import { useReducer, createContext, useContext } from 'react'

const UserContext = createContext(null)


// Provider 包装组件
export const UserProvider = ({ children }) => {
    const [state, dispatch] = useReducer(handleUser, {
        isLogin: false,
        userInfo: null
    })

    return <UserContext.Provider value={{ state, dispatch }}> {children} </UserContext.Provider>
}

// 自定义 Hook，方便使用
export const useUser = () => useContext(UserContext);