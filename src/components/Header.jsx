
function Header({ onLogout, onNavigate }) {
    return (
        <header className="bg-white shadow-md sticky top-0 z-20">
            <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
                <div onClick={() => onNavigate('courses')} className="text-2xl font-bold text-indigo-600 cursor-pointer">
                    <i className="fas fa-graduation-cap mr-2"></i> SkillAcademy AI
                </div>
                <div className="flex items-center space-x-6">
                    <button onClick={() => onNavigate('courses')} className="text-gray-600 hover:text-indigo-600 font-medium">All Courses</button>
                    <button onClick={() => onNavigate('dashboard')} className="text-gray-600 hover:text-indigo-600 font-medium">My Dashboard</button>
                    <button onClick={onLogout} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">Logout</button>
                </div>
            </nav>
        </header>
    );
}

export default Header;

