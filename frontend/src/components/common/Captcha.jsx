import { useEffect, useState } from "react";

function Captcha({ onValidate }) {
    const [captcha, setCaptcha] = useState("");
    const [input, setInput] = useState("");

    const generateCaptcha = () => {
        const chars =
            "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

        let text = "";

        for (let i = 0; i < 5; i++) {
            text += chars[Math.floor(Math.random() * chars.length)];
        }

        setCaptcha(text);
        setInput("");
        onValidate(false);
    };

    useEffect(() => {
        generateCaptcha();
    }, []);

    useEffect(() => {
        onValidate(input === captcha);
    }, [input, captcha]);

    return (
        <div className="space-y-3">

            <div className="flex items-center justify-between">

                <div className="bg-gray-200 px-5 py-3 rounded-lg font-bold tracking-widest text-xl">
                    {captcha}
                </div>

                <button
                    type="button"
                    onClick={generateCaptcha}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Refresh
                </button>

            </div>

            <input
                type="text"
                placeholder="Enter CAPTCHA"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full border p-3 rounded-lg"
            />

        </div>
    );
}

export default Captcha;