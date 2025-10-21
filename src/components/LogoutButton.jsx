import { auth, signOut } from '../config/firebase'
import { useNavigate } from "react-router-dom";
import '@ant-design/v5-patch-for-react-19';
import { message } from 'antd';

function LogoutButton() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            message.success("Logged out successfully!");
            navigate('/');
        } catch (error) {
            console.error("Error signing out:", error);
            message.error("Failed to log out");
        }
    };

    return (
        <button
            className="cursor-pointer w-full bg-gradient-to-r from-rose-500 to-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-rose-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            onClick={handleLogout}
        >
            Logout
        </button>
    );
}

export default LogoutButton;
