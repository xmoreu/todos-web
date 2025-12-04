import { createHashRouter, Navigate } from "react-router-dom";
import { AutenticationChecker } from "./auth/components/AutenticationChecker";
import AuthLayout from "./auth/layouts/AuthLayout";
import LoginPage from "./auth/pages/LoginPage";
import RegisterPage from "./auth/pages/RegisterPage";
import MainLayout from "./layouts/MainLayout";
import TodosLayout from "./todos/layouts/TodosLayout";
import TodoItemsPage from "./todos/pages/TodoItemsPage";
import TodoListSharePage from "./todos/pages/TodoListSharePage";
import TodoListsPage from "./todos/pages/TodoListsPage";


export const appRouter = createHashRouter([
    {
        path: '/',
        element: <MainLayout />
    },
    {
        path: 'auth',
        element: <AuthLayout />,
        children: [
            {
                index: true,
                element: <Navigate to='/auth/login' />
            },
            {
                path: 'login',
                element: <LoginPage />
            },
            {
                path: 'register',
                element: <RegisterPage />
            },
            {
                path: '*',
                element: <Navigate to='/auth/login' />
            }
        ]

    },
    {
        path: 'todos',
        element: <AutenticationChecker><TodosLayout /></AutenticationChecker>,
        children: [
            {
                index: true,
                element: <TodoListsPage />
            },
            {
                path: 'items',
                element: <TodoItemsPage />
            },
            {
                path:'share',
                element:<TodoListSharePage/>
            },
            {
                path: '*',
                element: <TodoListsPage />
            }
        ]
    }

]
)