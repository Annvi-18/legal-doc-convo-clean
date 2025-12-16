const API_BASE_URL = "http://localhost:8081";

// 1. Handles document upload to the backend
export const uploadDocument = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${API_BASE_URL}/upload`, {
        method: "POST",
        body: formData,
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Unknown upload error." }));
        throw new Error(errorData.message || "Upload failed on the server.");
    }

    return res.json();
};

// 2. Handles sending a question and document ID to the backend chat endpoint
export const sendQuestionToChat = async (docId, question) => {
    const res = await fetch(`${API_BASE_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doc_id: docId, question: question.trim() }),
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Unknown chat error." }));
        throw new Error(errorData.message || "Chat request failed on the server.");
    }

    return res.json();
};