import { useState } from "react";
import { Link } from "react-router-dom";

const INITIAL_FORM = {
    name: "",
    email: "",
    message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contactus = () => {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const { fullName, email, message } = formData;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));

        // Clear the field error as soon as the user starts fixing it
        setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
        setSubmitted(false);
    }

    const validate = () => {
        const newErrors = {};
        if (!fullName.trim()) newErrors.fullName = "Full name is required.";
        else if (fullName.trim().length < 3) newErrors.fullName = "Full name must be at least 3 characters long.";
        if (!email.trim()) {
            newErrors.email = "Email address is required.";
        } else if (!EMAIL_REGEX.test(email.trim())) {
            newErrors.email = "Please enter a valid email address.";
        }
        if (!message.trim()) newErrors.message = "Message is required.";
        else if (message.trim().length < 10) newErrors.message = "Message must be at least 10 characters long.";
        return newErrors;
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            setSubmitted(false);
            return;
        }

        // No email service is wired up here, so the submit is simulated
        // In a real app this is where the API call would go, e.g., await axios.post('/api/contact', formData);
        setLoading(true);

        setTimeout(() => {
            console.log("Contact form submitted:", formData);
            setLoading(false);
            setSubmitted(true);
            setFormData(INITIAL_FORM);
        }, 600);

        const inputClass = (field) => 
            `w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 
             ${errors[field] ? 
                "border-red-500 focus:ring-red-500" :
                 "border-gray-300 focus:ring-blue-500"
            }`;

        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
                    <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                value={fullName}
                                onChange={handleChange}
                                className={inputClass("fullName")}
                            />
                            {errors.fullName && (
                                <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                            )}
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={email}
                                onChange={handleChange}
                                className={inputClass("email")}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                        </div>
                        <div className="mb-4">
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={message}
                                onChange={handleChange}
                                rows={4}
                                className={inputClass("message")}
                            />
                            {errors.message && (
                                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity(50)"
                        >
                            {loading ? "Submitting..." : "Submit"}
                        </button>
                    </form>
                </div>
            </div>
        )
    }
}    

export default Contactus;