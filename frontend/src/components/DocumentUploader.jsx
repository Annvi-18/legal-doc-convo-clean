import React from 'react';
import { Upload, Loader2, FileText, X } from 'lucide-react';

function DocumentUploader({ file, loading, setLoading, error, setError, handleFileChange, handleUploadSuccess, uploadDocument }) {
    
    const handleUploadClick = async (e) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        setError(null);

        try {
            const data = await uploadDocument(file);
            handleUploadSuccess(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center p-8">
            <h2 className="text-3xl font-extrabold text-indigo-700 mb-6">Upload Your Legal Documents</h2>
            <p className="text-gray-500 mb-8 text-center max-w-sm">
                Securely upload **PDF** or **DOCX** files to begin interaction with advanced Q&A features.
            </p>

            {error && (
                <div className="w-full max-w-md p-3 mb-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex justify-between items-center">
                    <span>{error}</span>
                    <button onClick={() => setError(null)} className="p-1 rounded-full hover:bg-red-200"><X size={20} /></button>
                </div>
            )}

            <form onSubmit={handleUploadClick} className="w-full flex flex-col items-center space-y-4">
                <label className={`w-full max-w-md p-6 border-2 border-dashed rounded-xl cursor-pointer transition duration-300 ${file ? 'border-green-500 bg-green-50' : 'border-indigo-300 hover:border-indigo-500 hover:bg-indigo-50'}`}>
                    <div className="flex flex-col items-center">
                        <FileText size={32} className={`mb-2 ${file ? 'text-green-600' : 'text-indigo-400'}`} />
                        <span className={`text-center font-medium ${file ? 'text-green-700' : 'text-gray-600'}`}>
                            {file ? `File Selected: ${file.name}` : "Click to select file or drag it here"}
                        </span>
                    </div>
                    <input
                        type="file"
                        accept="application/pdf, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleFileChange}
                        className="hidden"
                        disabled={loading}
                    />
                </label>
                <button
                    type="submit"
                    className="flex items-center justify-center w-full max-w-md py-3 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition duration-200 disabled:bg-gray-400"
                    disabled={loading || !file}
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Processing Document...
                        </>
                    ) : (
                        <>
                            <Upload className="mr-2 h-5 w-5" />
                            Upload Document
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}

export default DocumentUploader;