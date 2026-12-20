function UserMenu() {
    return (
        <div className="flex items-center gap-2">
            <img
                src="https://ui-avatars.com/api/?name=User"
                alt="User"
                className="w-10 h-10 rounded-full"
            />
            <div>
                <p className="font-semibold">Admin</p>
                <p className="text-sm text-gray-500">Administrator</p>
            </div>
        </div>
    );
}

export default UserMenu;