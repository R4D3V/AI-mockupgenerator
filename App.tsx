
import React, { useState, useCallback, ChangeEvent } from 'react';
import { generateImageEdit } from './services/geminiService';
import { UploadIcon, DownloadIcon, SparklesIcon, XMarkIcon } from './components/icons';

// --- Helper Components (defined outside main component to prevent re-renders) ---

const Spinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

interface ImageUploaderProps {
    onImageUpload: (file: File) => void;
    previewUrl: string | null;
    onClear: () => void;
    title: string;
    idPrefix: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, previewUrl, onClear, title, idPrefix }) => {
    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onImageUpload(e.target.files[0]);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onImageUpload(e.dataTransfer.files[0]);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    if (previewUrl) {
        return (
            <div className="relative group w-full">
                <p className="text-sm font-semibold text-gray-300 mb-2">{title}</p>
                <img src={previewUrl} alt="Preview" className="w-full h-48 object-contain rounded-lg bg-gray-900 border-2 border-dashed border-gray-700 p-2" />
                <button
                    onClick={onClear}
                    className="absolute top-8 right-2 p-1.5 bg-gray-800 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-200 opacity-0 group-hover:opacity-100"
                    aria-label="Clear image"
                >
                    <XMarkIcon />
                </button>
            </div>
        );
    }

    return (
        <div>
            <p className="text-sm font-semibold text-gray-300 mb-2">{title}</p>
            <label
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-700 border-dashed rounded-lg cursor-pointer bg-gray-800 hover:bg-gray-700 transition-colors"
            >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <UploadIcon />
                    <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                    <p className="text-xs text-gray-500">PNG, JPG, or WEBP</p>
                </div>
                <input id={`${idPrefix}-dropzone-file`} type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
            </label>
        </div>
    );
};


// --- Main App Component ---

export default function App() {
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
    const [productImageFile, setProductImageFile] = useState<File | null>(null);
    const [productImagePreviewUrl, setProductImagePreviewUrl] = useState<string | null>(null);
    const [prompt, setPrompt] = useState<string>('Place this logo on a black t-shirt worn by a person in a city street style photo.');
    const [numberOfImages, setNumberOfImages] = useState<number>(1);
    const [generatedImageUrls, setGeneratedImageUrls] = useState<string[]>([]);
    const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageUpload = useCallback((file: File) => {
        setLogoFile(file);
        setLogoPreviewUrl(URL.createObjectURL(file));
        setGeneratedImageUrls([]);
        setSelectedImageUrl(null);
        setError(null);
    }, []);
    
    const clearImage = useCallback(() => {
        setLogoFile(null);
        setLogoPreviewUrl(null);
        setGeneratedImageUrls([]);
        setSelectedImageUrl(null);
    }, []);

    const handleProductImageUpload = useCallback((file: File) => {
        setProductImageFile(file);
        setProductImagePreviewUrl(URL.createObjectURL(file));
        setGeneratedImageUrls([]);
        setSelectedImageUrl(null);
        setError(null);
        setPrompt('Realistically place the logo onto the product in the provided image. Adjust lighting and perspective for a natural look.');
    }, []);

    const clearProductImage = useCallback(() => {
        setProductImageFile(null);
        setProductImagePreviewUrl(null);
        setGeneratedImageUrls([]);
        setSelectedImageUrl(null);
        setPrompt('Place this logo on a black t-shirt worn by a person in a city street style photo.');
    }, []);

    const handleGenerate = async () => {
        if (!logoFile || !prompt) {
            setError("Please upload a logo and enter a prompt.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedImageUrls([]);
        setSelectedImageUrl(null);

        try {
            const imagePromises = Array.from(
                { length: numberOfImages },
                () => generateImageEdit(logoFile, prompt, productImageFile)
            );
            const imageUrls = await Promise.all(imagePromises);
            setGeneratedImageUrls(imageUrls);
            setSelectedImageUrl(imageUrls[0] ?? null);
        } catch (err) {
            console.error(err);
            setError("Failed to generate mockups. The model may be unable to process this request. Please try a different prompt or logo.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = () => {
        if (!selectedImageUrl) return;
        const link = document.createElement('a');
        link.href = selectedImageUrl;
        link.download = 'merch-mockup.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    const isGenerateDisabled = !logoFile || !prompt || isLoading;

    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans">
            <main className="container mx-auto px-4 py-8 md:py-12">
                <header className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-600">
                        AI Merch Mockup Generator
                    </h1>
                    <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-400">
                        Instantly create professional product mockups. Upload your logo, describe the scene, and let Gemini bring it to life.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* --- CONTROLS PANEL --- */}
                    <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg flex flex-col gap-6 border border-gray-700">
                        <ImageUploader 
                            title="Your Logo"
                            idPrefix="logo"
                            onImageUpload={handleImageUpload} 
                            previewUrl={logoPreviewUrl} 
                            onClear={clearImage}
                        />
                         <ImageUploader 
                            title="Product Image (Optional)"
                            idPrefix="product"
                            onImageUpload={handleProductImageUpload} 
                            previewUrl={productImagePreviewUrl} 
                            onClear={clearProductImage}
                        />

                        <div>
                            <label htmlFor="prompt" className="text-sm font-semibold text-gray-300 mb-2 block">Describe your mockup</label>
                            <textarea
                                id="prompt"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="e.g., A canvas tote bag with this logo printed in the center."
                                rows={4}
                                className="w-full p-3 bg-gray-900 border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label htmlFor="numberOfImages" className="text-sm font-semibold text-gray-300 mb-2 block">Number of Variations</label>
                            <select
                                id="numberOfImages"
                                value={numberOfImages}
                                onChange={(e) => setNumberOfImages(Number(e.target.value))}
                                className="w-full p-3 bg-gray-900 border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            >
                                <option value={1}>1 Image</option>
                                <option value={2}>2 Images</option>
                                <option value={3}>3 Images</option>
                                <option value={4}>4 Images</option>
                            </select>
                        </div>

                        <button
                            onClick={handleGenerate}
                            disabled={isGenerateDisabled}
                            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-300"
                        >
                            {isLoading ? <><Spinner /> Generating...</> : <><SparklesIcon /> Generate Mockup</>}
                        </button>
                        {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                    </div>

                    {/* --- OUTPUT PANEL --- */}
                    <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg flex flex-col justify-center items-center min-h-[400px] border border-gray-700">
                        {isLoading && (
                            <div className="text-center">
                                <Spinner />
                                <p className="mt-2 text-gray-400">Generating your masterpiece...</p>
                            </div>
                        )}

                        {!isLoading && generatedImageUrls.length === 0 && (
                            <div className="text-center text-gray-500">
                                <SparklesIcon className="w-12 h-12 mx-auto mb-2" />
                                <p>Your generated mockups will appear here.</p>
                            </div>
                        )}

                        {generatedImageUrls.length > 0 && selectedImageUrl && (
                            <div className="w-full flex flex-col items-center gap-4">
                                <img
                                    src={selectedImageUrl}
                                    alt="Selected mockup"
                                    className="max-w-full max-h-[450px] object-contain rounded-lg shadow-2xl"
                                />
                                <button
                                    onClick={handleDownload}
                                    className="flex items-center justify-center gap-2 mt-4 px-5 py-2.5 text-sm font-semibold text-white bg-green-600 rounded-lg hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transition-all"
                                >
                                    <DownloadIcon /> Download Image
                                </button>
                                
                                {generatedImageUrls.length > 1 && (
                                    <div className="w-full max-w-sm pt-4">
                                        <p className="text-sm font-semibold text-gray-300 mb-2 text-center">Variations</p>
                                        <div className="grid grid-cols-4 gap-2">
                                            {generatedImageUrls.map((url, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => setSelectedImageUrl(url)}
                                                    className={`rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 ${selectedImageUrl === url ? 'ring-2 ring-indigo-500' : ''}`}
                                                    aria-label={`Select mockup variation ${index + 1}`}
                                                >
                                                    <img
                                                        src={url}
                                                        alt={`Mockup variation ${index + 1}`}
                                                        className="w-full h-auto object-cover rounded-md cursor-pointer"
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
