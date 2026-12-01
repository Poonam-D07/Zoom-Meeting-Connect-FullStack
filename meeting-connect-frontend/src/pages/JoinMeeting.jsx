import { useState } from "react";
import api from "../services/api";

function JoinMeeting() {

    const [meetingUrl, setMeetingUrl] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [validatedUrl, setValidatedUrl] = useState("");

    const handleJoinMeeting = async (e) => {
        e.preventDefault();

        setMessage("");
        setValidatedUrl("");
        setLoading(true);

        try {
            const response = await api.post("/meetings/join", {
                meetingUrl: meetingUrl
            });

            // Read the validated URL from backend response
            const result = response.data;

            const url = typeof result === "string"
                ? result
                : result.meetingUrl || result.url;

            if (!url) {
                setMessage("Meeting link validated, but URL was not returned.");
                return;
            }

            setValidatedUrl(url);
            setMessage("Meeting link validated successfully!");

        } catch (error) {

            if (error.response) {
                setMessage(
                    error.response.data?.message ||
                    "Unable to validate meeting link."
                );
            } else {
                setMessage("Server not available. Please try again.");
            }

        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("name");
        localStorage.removeItem("email");
        window.location.href = "/login";
    };

    const userName = localStorage.getItem("name");

    return (
        <div className="min-h-screen bg-slate-100">

            {/* Navbar */}
            <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">

                <h1 className="text-xl font-bold text-blue-600">
                    MeetingConnect
                </h1>

                <button
                    onClick={handleLogout}
                    className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                >
                    Logout
                </button>

            </nav>

            {/* Dashboard */}
            <div className="flex min-h-[80vh] items-center justify-center px-4">

                <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">

                    <h1 className="mb-3 text-xl font-semibold text-blue-600">
                        Welcome, {userName}!
                    </h1>

                    <h2 className="mb-2 text-2xl font-bold text-slate-800">
                        Join a Meeting
                    </h2>

                    <p className="mb-6 text-sm text-slate-500">
                        Enter your Zoom meeting link to validate it.
                    </p>

                    <form onSubmit={handleJoinMeeting}>

                        <label className="mb-2 block font-medium text-slate-700">
                            Meeting URL
                        </label>

                        <input
                            type="url"
                            value={meetingUrl}
                            onChange={(e) => setMeetingUrl(e.target.value)}
                            placeholder="https://zoom.us/j/..."
                            required
                            className="mb-4 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? "Validating..." : "Validate Meeting Link"}
                        </button>

                    </form>

                    {message && (
                        <p className="mt-4 text-center text-sm text-slate-700">
                            {message}
                        </p>
                    )}

                    {validatedUrl && (
                        <a
                            href={validatedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 block rounded-lg bg-green-600 px-4 py-3 text-center font-semibold text-white hover:bg-green-700"
                        >
                            Open Meeting
                        </a>
                    )}

                </div>

            </div>

        </div>
    );
}

export default JoinMeeting;