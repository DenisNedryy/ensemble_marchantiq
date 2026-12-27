import { AuthPanel } from "../../components/auth/AuthPanel";

export const metadata = {
    title: "Connexion | Marchantiq",
    robots: {
        index: false,
        follow: false
    }
};

export default function AuthPage() {
    return <AuthPanel />;
}