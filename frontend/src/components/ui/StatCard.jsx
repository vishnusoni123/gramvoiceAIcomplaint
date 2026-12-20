function StatCard({
    title,
    value,
    icon: Icon,
    color = "bg-blue-500",
}) {
    return (
        <div className="bg-white rounded-xl shadow-md p-5 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-sm">{title}</p>
                <h2 className="text-3xl font-bold mt-2">{value}</h2>
            </div>

            <div className={`${color} p-3 rounded-xl text-white`}>
                {Icon && <Icon size={28} />}
            </div>
        </div>
    );
}

export default StatCard;