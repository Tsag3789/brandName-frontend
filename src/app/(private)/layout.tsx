import ProtectedRoute from "@/components/auth/protected-route"
import { AuthProvider } from "@/context/auth-context"

export default function ProtectedRoutes({
    children
} : {
    children : React.ReactNode
}){

    return (
        
            <ProtectedRoute>
                {children}
            </ProtectedRoute>
        
    )
}