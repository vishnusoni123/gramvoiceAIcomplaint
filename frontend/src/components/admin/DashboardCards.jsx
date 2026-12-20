function DashboardCard({

    title,

    value,

    color = "bg-white",

    textColor = "text-black",

    icon,

}) {

    return (

        <div
            className={`${color} rounded-2xl shadow-lg p-6 hover:scale-105 transition-all duration-300`}
        >

            <div className="flex justify-between items-center">

                <div>

                    <h3 className="text-gray-600 font-semibold">

                        {title}

                    </h3>

                    <p className={`text-4xl font-bold mt-3 ${textColor}`}>

                        {value}

                    </p>

                </div>

                <div className="text-5xl opacity-30">

                    {icon}

                </div>

            </div>

        </div>

    );

}

export default DashboardCard;