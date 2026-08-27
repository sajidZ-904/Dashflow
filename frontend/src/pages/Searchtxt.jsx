import { useState, useMemo } from "react";
import { Link } from "react-router-dom";

const PARAGRAPH = `Dashflow is a modern and responsive inventory and sales management dashboard built with MERN stack. It helps small businesses track products, record sales, and understand their numbers from a single place. The applicationsupports secure authentication with JSON web token, protected routes, and a clean responsive interface styled with Tailwind CSS. Users acan add, edit, delete and search items and sales records with instant toast notifications for every action.`;

// Escape any regex metacharacters the user types so the search never breaks.
const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const Searchtxt = () => {
    const [query, setQuery] = useState("");

    // Split the paragraph into matched / unmatched chunks, memoized on the query.
    const { parts, matchCount } = useMemo(() => {
        const term = query.trim();
        if (!term) {
            return {  parts: [{ text: PARAGRAPH, isMatch: false }], matchCount: 0 };
        }

        const regex = new RegExp(`${escapeRegExp(term)}`, "gi");
        const chunks = PARAGRAPH.split(regex).filter((chunk) => chunk !== "");

        const built = chunks.map((chunk) => ({
            text: chunk,
            isMatch: chunk.toLowerCase
        }))

        return {
            parts: built,
            matchCount: built.filter((part) => part.isMatch).length,
        };
    }, [query]);
    
    const hasQuery = query.trim().length > 0;
    const noResults = hasQuery && matchCount === 0;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Search</h1>
                    <Link to="/" className="text-indigo-600 hover:underline text-sm">
                        Back to Home
                    </Link>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    {/* Search Box */}
                   <label
                    htmlFor="search"
                    className="block text-sm font-medium text-gray-700 mb-2"
                   >
                    Search in the paragraph
                   </label>
                   <div className="flex-gap-2">
                    <input
                        id="search"
                        type="text"
                        placeholder="Type any word..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="flex-1 border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {hasQuery && (
                        <button
                            type="button"
                            onClick={() => setQuery("")}
                            className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            Clear
                        </button>
                    )}
                   </div>

                    {/* Match Counter */}
                    {hasQuery && !noResults && (
                        <p className="mt-3 text-sm text-green-600">
                            {matchCount} match{matchCount > 1 ? "es" : ""} found for "{query.trim()}".
                        </p>
                    )}

                    <hr className="my-6" />

                    {/* Paragraph / no result matches */}
                    {noResults ? (
                        <p className="text-red-500 font-medium">No text found .</p>
                    ) : (
                        <p className="text-gray-700 leading-7">
                            {parts.map((part, index) => (
                                part.isMatch ? (
                                    <mark key={index} className="bg-yellow-300 rounded px-0.5">
                                        {part.text}
                                    </mark>
                                ) : (
                                    <span key={index}>{part.text}</span>
                                )
                            ))}
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Searchtxt;